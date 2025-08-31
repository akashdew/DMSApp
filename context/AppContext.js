import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppContext = createContext();

const initialState = {
  isAuthenticated: false,
  user: null,
  token: null,
  uploadedDocuments: [],
  tags: ['urgent', 'important', 'draft', 'final', 'review'],
  loading: false,
  error: null,
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
        error: null,
      };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
        error: null,
      };
    case 'ADD_DOCUMENT':
      return {
        ...state,
        uploadedDocuments: [...state.uploadedDocuments, action.payload],
      };
    case 'SET_DOCUMENTS':
      return {
        ...state,
        uploadedDocuments: action.payload,
      };
    case 'ADD_TAG':
      return {
        ...state,
        tags: [...new Set([...state.tags, action.payload])],
      };
    case 'RESTORE_SESSION':
      return {
        ...state,
        isAuthenticated: true,
        token: action.payload.token,
        user: action.payload.user,
      };
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    // Check for existing session on app start
    checkExistingSession();
  }, []);

  const checkExistingSession = async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      const user = await AsyncStorage.getItem('user');
      if (token && user) {
        dispatch({
          type: 'RESTORE_SESSION',
          payload: { token, user: JSON.parse(user) },
        });
      }
    } catch (error) {
      console.error('Error checking session:', error);
    }
  };

  const login = async (mobileNumber, otp) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      // Mock authentication
      if (otp === '1234') {
        const mockUser = { mobileNumber, name: 'User' };
        const mockToken = 'mock_jwt_token_' + Date.now();
        
        await AsyncStorage.setItem('authToken', mockToken);
        await AsyncStorage.setItem('user', JSON.stringify(mockUser));
        
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { user: mockUser, token: mockToken },
        });
        return { success: true };
      } else {
        throw new Error('Invalid OTP');
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('user');
      dispatch({ type: 'LOGOUT' });
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const addDocument = (document) => {
    dispatch({ type: 'ADD_DOCUMENT', payload: document });
  };

  const addTag = (tag) => {
    if (tag && !state.tags.includes(tag)) {
      dispatch({ type: 'ADD_TAG', payload: tag });
    }
  };

  const clearError = () => {
    dispatch({ type: 'SET_ERROR', payload: null });
  };

  const contextValue = {
    state,
    login,
    logout,
    addDocument,
    addTag,
    clearError,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

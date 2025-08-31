import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock API base URL - replace with actual API URL in production
const BASE_URL = 'https://api.dmsapp.com';

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      AsyncStorage.removeItem('authToken');
      AsyncStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

// Mock data for development
const mockDocuments = [
  {
    id: '1',
    name: 'Personal_ID_Copy.pdf',
    type: 'Personal',
    category: 'John',
    tags: ['important', 'id'],
    date: '2024-01-15',
    remarks: 'Identity document copy',
    uri: 'mock://document1.pdf',
    mimeType: 'application/pdf',
  },
  {
    id: '2',
    name: 'HR_Policy_Document.pdf',
    type: 'Professional',
    category: 'HR',
    tags: ['policy', 'draft'],
    date: '2024-01-20',
    remarks: 'Updated HR policies',
    uri: 'mock://document2.pdf',
    mimeType: 'application/pdf',
  },
  {
    id: '3',
    name: 'Project_Screenshot.jpg',
    type: 'Professional',
    category: 'IT',
    tags: ['project', 'screenshot'],
    date: '2024-01-25',
    remarks: 'Project progress screenshot',
    uri: 'mock://document3.jpg',
    mimeType: 'image/jpeg',
  },
];

// API service functions
export const apiService = {
  // Authentication
  login: async (mobileNumber, otp) => {
    // Mock implementation
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (otp === '1234') {
          resolve({
            data: {
              token: 'mock_jwt_token_' + Date.now(),
              user: { mobileNumber, name: 'User' },
            },
          });
        } else {
          reject(new Error('Invalid OTP'));
        }
      }, 1000);
    });
  },

  // Document operations
  uploadDocument: async (documentData) => {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        const newDocument = {
          id: Date.now().toString(),
          ...documentData,
          uploadedAt: new Date().toISOString(),
        };
        resolve({ data: newDocument });
      }, 1500);
    });
  },

  searchDocuments: async (filters) => {
    // Mock implementation with filtering
    return new Promise((resolve) => {
      setTimeout(() => {
        let filteredDocs = [...mockDocuments];

        if (filters.type) {
          filteredDocs = filteredDocs.filter(doc => doc.type === filters.type);
        }
        if (filters.category) {
          filteredDocs = filteredDocs.filter(doc => doc.category === filters.category);
        }
        if (filters.tags && filters.tags.length > 0) {
          filteredDocs = filteredDocs.filter(doc =>
            filters.tags.some(tag => doc.tags.includes(tag))
          );
        }
        if (filters.fromDate) {
          filteredDocs = filteredDocs.filter(doc => doc.date >= filters.fromDate);
        }
        if (filters.toDate) {
          filteredDocs = filteredDocs.filter(doc => doc.date <= filters.toDate);
        }

        resolve({ data: filteredDocs });
      }, 800);
    });
  },

  getDocument: async (documentId) => {
    // Mock implementation
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const document = mockDocuments.find(doc => doc.id === documentId);
        if (document) {
          resolve({ data: document });
        } else {
          reject(new Error('Document not found'));
        }
      }, 500);
    });
  },

  downloadDocument: async (documentId) => {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            downloadUrl: `mock://download/${documentId}`,
            fileName: `document_${documentId}`,
          },
        });
      }, 1000);
    });
  },
};

export default api;

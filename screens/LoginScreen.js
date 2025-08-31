import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  TextInput,
  Button,
  Card,
  Title,
  Paragraph,
  ActivityIndicator,
  Snackbar,
} from 'react-native-paper';
import { useApp } from '../context/AppContext';

const LoginScreen = ({ navigation }) => {
  const { state, login, clearError } = useApp();
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  useEffect(() => {
    if (state.isAuthenticated) {
      navigation.replace('Upload');
    } else {
      // Reset form when user is logged out
      setMobileNumber('');
      setOtp('');
      setOtpSent(false);
    }
  }, [state.isAuthenticated, navigation]);

  const handleSendOTP = () => {
    if (mobileNumber.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit mobile number');
      return;
    }
    setOtpSent(true);
    Alert.alert('OTP Sent', 'OTP sent successfully! Use 1234 for demo.');
  };

  const handleLogin = async () => {
    if (!otp) {
      Alert.alert('Error', 'Please enter OTP');
      return;
    }

    const result = await login(mobileNumber, otp);
    if (result.success) {
      navigation.replace('Upload');
    }
  };

  const resetForm = () => {
    setMobileNumber('');
    setOtp('');
    setOtpSent(false);
    clearError();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <View style={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>DMS App</Title>
            <Paragraph style={styles.subtitle}>
              Document Management System
            </Paragraph>

            <TextInput
              label="Mobile Number"
              value={mobileNumber}
              onChangeText={setMobileNumber}
              mode="outlined"
              keyboardType="numeric"
              maxLength={10}
              style={styles.input}
              disabled={otpSent || state.loading}
            />

            {!otpSent ? (
              <Button
                mode="contained"
                onPress={handleSendOTP}
                style={styles.button}
                disabled={state.loading || mobileNumber.length !== 10}
              >
                Send OTP
              </Button>
            ) : (
              <>
                <TextInput
                  label="Enter OTP"
                  value={otp}
                  onChangeText={setOtp}
                  mode="outlined"
                  keyboardType="numeric"
                  maxLength={6}
                  style={styles.input}
                  disabled={state.loading}
                />

                <View style={styles.buttonContainer}>
                  <Button
                    mode="contained"
                    onPress={handleLogin}
                    style={[styles.button, styles.loginButton]}
                    disabled={state.loading || !otp}
                    loading={state.loading}
                  >
                    {state.loading ? 'Logging in...' : 'Login'}
                  </Button>

                  <Button
                    mode="text"
                    onPress={resetForm}
                    style={styles.resetButton}
                    disabled={state.loading}
                  >
                    Change Mobile Number
                  </Button>
                </View>

                <Paragraph style={styles.helpText}>
                  Demo OTP: 1234
                </Paragraph>
              </>
            )}

            {state.loading && (
              <ActivityIndicator
                animating={true}
                style={styles.loader}
                size="large"
              />
            )}
          </Card.Content>
        </Card>
      </View>

      <Snackbar
        visible={!!state.error}
        onDismiss={clearError}
        duration={4000}
        action={{
          label: 'Dismiss',
          onPress: clearError,
        }}
      >
        {state.error}
      </Snackbar>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    padding: 20,
    elevation: 4,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 16,
    paddingVertical: 8,
  },
  buttonContainer: {
    marginTop: 16,
  },
  loginButton: {
    paddingVertical: 8,
  },
  resetButton: {
    marginTop: 8,
  },
  helpText: {
    textAlign: 'center',
    marginTop: 16,
    color: '#666',
    fontSize: 12,
  },
  loader: {
    marginTop: 20,
  },
});

export default LoginScreen;

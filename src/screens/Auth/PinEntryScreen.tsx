import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics';

const PIN_KEY = '@portfolio_app_pin';
const PIN_SETUP_KEY = '@portfolio_app_pin_setup';
const BIOMETRICS_ENABLED_KEY = '@portfolio_app_biometrics_enabled';

// No default PIN needed for the new flow

const PinEntryScreen = ({ navigation, route }: any) => {
  // Get isFirstTimeSetup from route params
  const { isFirstTimeSetup = false } = route.params || {};
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isPinSetup, setIsPinSetup] = useState(false);
  const [isConfirmation, setIsConfirmation] = useState(false);
  const [isBiometricsAvailable, setIsBiometricsAvailable] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const rnBiometrics = new ReactNativeBiometrics();

  useEffect(() => {
    // If isFirstTimeSetup is true from route params, we don't need to check
    if (!isFirstTimeSetup) {
      checkPinSetup();
    } else {
      // Force isPinSetup to false for first time setup
      setIsPinSetup(false);
    }
    checkBiometricsAvailability();
  }, [isFirstTimeSetup]);

  const checkBiometricsAvailability = async () => {
    try {
      const { available, biometryType } = await rnBiometrics.isSensorAvailable();
      setIsBiometricsAvailable(available);
      
      if (available) {
        console.log(`Biometrics available: ${biometryType}`);
        const isBiometricsEnabled = await AsyncStorage.getItem(BIOMETRICS_ENABLED_KEY);
        
        if (isBiometricsEnabled === 'true') {
          promptBiometricAuth();
        }
      }
    } catch (error) {
      console.error('Error checking biometrics:', error);
    }
  };

  const checkPinSetup = async () => {
    try {
      const pinSetup = await AsyncStorage.getItem(PIN_SETUP_KEY);
      setIsPinSetup(pinSetup === 'true');
    } catch (error) {
      console.error('Error checking PIN setup:', error);
    }
  };

  const promptBiometricAuth = async () => {
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: 'Authenticate to access Portfolio App',
        cancelButtonText: 'Use PIN instead',
      });

      if (success) {
        // Biometric authentication successful
        navigation.replace('Main');
      } else {
        // User canceled or authentication failed, continue with PIN entry
        console.log('Biometric authentication failed or canceled');
      }
    } catch (error) {
      console.error('Biometric authentication error:', error);
    }
  };

  const handleNumberPress = (number: string) => {
    if (!isConfirmation) {
      if (pin.length < 6) {
        setPin(pin + number);
        setErrorMessage('');
      }
    } else {
      if (confirmPin.length < 6) {
        setConfirmPin(confirmPin + number);
        setErrorMessage('');
      }
    }
  };

  const handleDeletePress = () => {
    if (!isConfirmation) {
      setPin(pin.slice(0, -1));
    } else {
      setConfirmPin(confirmPin.slice(0, -1));
    }
    setErrorMessage('');
  };

  const handleContinue = async () => {
    if (!isPinSetup) {
      // First time setup - directly go to confirmation step
      setIsConfirmation(true);
      setErrorMessage('');
    } else {
      // PIN already set up - validate against stored PIN
      try {
        const storedPin = await AsyncStorage.getItem(PIN_KEY);
        if (pin === storedPin) {
          navigation.replace('Main');
        } else {
          setErrorMessage('Incorrect PIN. Please try again.');
          setPin('');
        }
      } catch (error) {
        console.error('Error validating PIN:', error);
        Alert.alert('Error', 'Failed to validate PIN. Please try again.');
      }
    }
  };

  const handleConfirm = async () => {
    if (pin === confirmPin) {
      try {
        await AsyncStorage.setItem(PIN_KEY, pin);
        await AsyncStorage.setItem(PIN_SETUP_KEY, 'true');
        
        if (isBiometricsAvailable) {
          Alert.alert(
            'Enable Biometric Authentication',
            'Would you like to enable fingerprint/face authentication for faster login?',
            [
              {
                text: 'No',
                onPress: () => {
                  AsyncStorage.setItem(BIOMETRICS_ENABLED_KEY, 'false');
                  navigation.replace('Main');
                },
              },
              {
                text: 'Yes',
                onPress: async () => {
                  await AsyncStorage.setItem(BIOMETRICS_ENABLED_KEY, 'true');
                  navigation.replace('Main');
                },
              },
            ]
          );
        } else {
          navigation.replace('Main');
        }
      } catch (error) {
        console.error('Error saving PIN:', error);
        Alert.alert('Error', 'Failed to save PIN. Please try again.');
      }
    } else {
      setErrorMessage('PINs do not match. Please try again.');
      setPin('');
      setConfirmPin('');
      setIsConfirmation(false);
    }
  };

  const renderPinDots = () => {
    const currentPin = isConfirmation ? confirmPin : pin;
    return (
      <View style={styles.dotsContainer}>
        {[...Array(6)].map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index < currentPin.length ? styles.filledDot : {},
            ]}
          />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>
          {!isPinSetup
            ? isConfirmation
              ? 'Confirm Your New PIN'
              : 'Create Your PIN'
            : 'Enter Your PIN'}
        </Text>
        
        {!isPinSetup && !isConfirmation && (
          <Text style={styles.subtitle}>Please create a 6-digit PIN to secure your account</Text>
        )}
        
        {!isPinSetup && isConfirmation && (
          <Text style={styles.subtitle}>Please enter the same PIN again to confirm</Text>
        )}
        
        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
        
        {renderPinDots()}
        
        <View style={styles.keypadContainer}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
            <TouchableOpacity
              key={number}
              style={styles.keypadButton}
              onPress={() => handleNumberPress(number.toString())}
            >
              <Text style={styles.keypadButtonText}>{number}</Text>
            </TouchableOpacity>
          ))}
          
          <TouchableOpacity
            style={styles.keypadButton}
            onPress={() => handleNumberPress('0')}
          >
            <Text style={styles.keypadButtonText}>0</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.keypadButton}
            onPress={handleDeletePress}
          >
            <Text style={styles.keypadButtonText}>⌫</Text>
          </TouchableOpacity>
        </View>
        
        {((!isConfirmation && pin.length === 6) || 
          (isConfirmation && confirmPin.length === 6)) && (
          <TouchableOpacity
            style={styles.continueButton}
            onPress={isConfirmation ? handleConfirm : handleContinue}
          >
            <Text style={styles.continueButtonText}>
              {isConfirmation ? 'Confirm' : 'Continue'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1e293b',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  dotsContainer: {
    flexDirection: 'row',
    marginBottom: 50,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  filledDot: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  keypadContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '80%',
    maxWidth: 300,
  },
  keypadButton: {
    width: '30%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: '1.5%',
    backgroundColor: 'white',
    borderRadius: 40,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  keypadButtonText: {
    fontSize: 24,
    color: '#1e293b',
  },
  continueButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 30,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  continueButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  errorText: {
    color: '#ef4444',
    marginBottom: 20,
    textAlign: 'center',
  },
});

export default PinEntryScreen;

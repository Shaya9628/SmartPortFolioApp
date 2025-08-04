import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  TextInput,
  Modal,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ReactNativeBiometrics from 'react-native-biometrics';

const PIN_KEY = '@portfolio_app_pin';
const BIOMETRICS_ENABLED_KEY = '@portfolio_app_biometrics_enabled';

const SecuritySettings = () => {
  const [isBiometricsEnabled, setIsBiometricsEnabled] = useState(false);
  const [isBiometricsAvailable, setIsBiometricsAvailable] = useState(false);
  const [changePinModalVisible, setChangePinModalVisible] = useState(false);
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmNewPin, setConfirmNewPin] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const rnBiometrics = new ReactNativeBiometrics();

  useEffect(() => {
    checkBiometricsStatus();
  }, []);

  const checkBiometricsStatus = async () => {
    try {
      // Check if biometrics is available on the device
      const { available } = await rnBiometrics.isSensorAvailable();
      setIsBiometricsAvailable(available);

      if (available) {
        // Check if biometrics is enabled in app settings
        const biometricsEnabled = await AsyncStorage.getItem(BIOMETRICS_ENABLED_KEY);
        setIsBiometricsEnabled(biometricsEnabled === 'true');
      }
    } catch (error) {
      console.error('Error checking biometrics status:', error);
    }
  };

  const toggleBiometrics = async (value: boolean) => {
    try {
      if (value && isBiometricsAvailable) {
        // If enabling biometrics, prompt for authentication to confirm
        const { success } = await rnBiometrics.simplePrompt({
          promptMessage: 'Authenticate to enable biometric login',
          cancelButtonText: 'Cancel',
        });

        if (success) {
          await AsyncStorage.setItem(BIOMETRICS_ENABLED_KEY, 'true');
          setIsBiometricsEnabled(true);
          Alert.alert('Success', 'Biometric authentication enabled successfully.');
        } else {
          // If authentication fails, don't enable biometrics
          console.log('Biometric authentication failed or canceled');
        }
      } else {
        // Disabling biometrics
        await AsyncStorage.setItem(BIOMETRICS_ENABLED_KEY, 'false');
        setIsBiometricsEnabled(false);
        Alert.alert('Success', 'Biometric authentication disabled.');
      }
    } catch (error) {
      console.error('Error toggling biometrics:', error);
      Alert.alert('Error', 'Failed to update biometric settings.');
    }
  };

  const handleChangePin = async () => {
    setErrorMessage('');
    
    if (newPin.length !== 6 || !/^\d+$/.test(newPin)) {
      setErrorMessage('PIN must be exactly 6 digits');
      return;
    }

    if (newPin !== confirmNewPin) {
      setErrorMessage('New PINs do not match');
      return;
    }

    try {
      const storedPin = await AsyncStorage.getItem(PIN_KEY);
      
      if (currentPin !== storedPin) {
        setErrorMessage('Current PIN is incorrect');
        return;
      }

      await AsyncStorage.setItem(PIN_KEY, newPin);
      setChangePinModalVisible(false);
      setCurrentPin('');
      setNewPin('');
      setConfirmNewPin('');
      Alert.alert('Success', 'PIN changed successfully.');
    } catch (error) {
      console.error('Error changing PIN:', error);
      Alert.alert('Error', 'Failed to change PIN. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Security Settings</Text>

        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>Change PIN</Text>
          <TouchableOpacity
            style={styles.changeButton}
            onPress={() => setChangePinModalVisible(true)}
          >
            <Text style={styles.changeButtonText}>Change</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>
            Use Biometric Authentication
            {!isBiometricsAvailable && ' (Not Available)'}
          </Text>
          <Switch
            value={isBiometricsEnabled}
            onValueChange={toggleBiometrics}
            disabled={!isBiometricsAvailable}
            trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
            thumbColor={isBiometricsEnabled ? '#2563eb' : '#f4f4f5'}
          />
        </View>

        {/* Change PIN Modal */}
        <Modal
          visible={changePinModalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setChangePinModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Change PIN</Text>
              
              {errorMessage ? (
                <Text style={styles.errorText}>{errorMessage}</Text>
              ) : null}
              
              <TextInput
                style={styles.input}
                placeholder="Current PIN"
                keyboardType="numeric"
                secureTextEntry
                maxLength={6}
                value={currentPin}
                onChangeText={setCurrentPin}
              />
              
              <TextInput
                style={styles.input}
                placeholder="New PIN (6 digits)"
                keyboardType="numeric"
                secureTextEntry
                maxLength={6}
                value={newPin}
                onChangeText={setNewPin}
              />
              
              <TextInput
                style={styles.input}
                placeholder="Confirm New PIN"
                keyboardType="numeric"
                secureTextEntry
                maxLength={6}
                value={confirmNewPin}
                onChangeText={setConfirmNewPin}
              />
              
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => {
                    setChangePinModalVisible(false);
                    setCurrentPin('');
                    setNewPin('');
                    setConfirmNewPin('');
                    setErrorMessage('');
                  }}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.modalButton, styles.saveButton]}
                  onPress={handleChangePin}
                >
                  <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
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
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#1e293b',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  settingLabel: {
    fontSize: 16,
    color: '#334155',
  },
  changeButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  changeButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    width: '85%',
    maxWidth: 400,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1e293b',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: '#f8fafc',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#e2e8f0',
  },
  cancelButtonText: {
    color: '#475569',
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#2563eb',
  },
  saveButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  errorText: {
    color: '#ef4444',
    marginBottom: 16,
    textAlign: 'center',
  },
});

export default SecuritySettings;

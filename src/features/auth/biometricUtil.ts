import ReactNativeBiometrics from 'react-native-biometrics';

const rnBiometrics = new ReactNativeBiometrics();

export const isBiometricAvailable = async (): Promise<boolean> => {
  try {
    const { available } = await rnBiometrics.isSensorAvailable();
    return available;
  } catch (e) {
    console.log('Biometric not available', e);
    return false;
  }
};

export const authenticateBiometric = async (): Promise<boolean> => {
  try {
    const { success } = await rnBiometrics.simplePrompt({
      promptMessage: 'Authenticate to access your portfolio',
    });
    return success;
  } catch (e) {
    console.log('Biometric authentication failed', e);
    return false;
  }
};

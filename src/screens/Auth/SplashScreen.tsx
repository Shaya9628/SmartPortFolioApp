import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppNavigationProp } from '../../navigation/types';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { isBiometricAvailable } from '../../features/auth/biometricUtil';

const SplashScreen: React.FC = () => {
  const navigation = useNavigation<AppNavigationProp>();
  const { isAuthenticated, isBiometricEnabled } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const checkAuth = async () => {
      if (isAuthenticated) {
        navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }] });
        return;
      }

      const canUseBiometrics = await isBiometricAvailable();
      if (isBiometricEnabled && canUseBiometrics) {
        navigation.replace('Biometric');
      } else {
        navigation.replace('Pin');
      }
    };

    checkAuth();
  }, [isAuthenticated, isBiometricEnabled, navigation]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

export default SplashScreen;

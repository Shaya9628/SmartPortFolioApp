import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { authenticateBiometric } from '../../features/auth/biometricUtil';

const BiometricScreen: React.FC = () => {
  const navigation = useNavigation();

  useEffect(() => {
    (async () => {
      const success = await authenticateBiometric();
      if (success) {
        navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }] });
      } else {
        navigation.replace('Pin');
      }
    })();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
      <Text style={styles.text}>Checking biometrics...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { marginTop: 20, fontSize: 16 },
});

export default BiometricScreen;

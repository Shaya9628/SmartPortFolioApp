import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { login, enableBiometric } from '../../features/auth/authSlice';
import { AppNavigationProp } from '../../navigation/types';

const CORRECT_PIN = '123456';

const PinScreen: React.FC = () => {
  const [pin, setPin] = useState('');
  const dispatch = useDispatch();
  const navigation = useNavigation<AppNavigationProp>();

  const handleKeyPress = (num: string) => {
    if (pin.length < 6) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 6) {
        validatePin(newPin);
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  const validatePin = (enteredPin: string) => {
    if (enteredPin === CORRECT_PIN) {
      dispatch(login());
      dispatch(enableBiometric());
      navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }] });
    } else {
      Alert.alert('Invalid PIN', 'Please try again.');
      setPin('');
    }
  };

  const PinDisplay = () => (
    <View style={styles.pinContainer}>
      {Array(6).fill(0).map((_, i) => (
        <View key={i} style={[styles.pinDot, { backgroundColor: i < pin.length ? '#4e79a7' : '#eee' }]} />
      ))}
    </View>
  );

  const Keypad = () => (
    <View style={styles.keypadContainer}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
        <TouchableOpacity key={num} style={styles.key} onPress={() => handleKeyPress(num.toString())}>
          <Text style={styles.keyText}>{num}</Text>
        </TouchableOpacity>
      ))}
      <View style={styles.key} />
      <TouchableOpacity style={styles.key} onPress={() => handleKeyPress('0')}>
        <Text style={styles.keyText}>0</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.key} onPress={handleDelete}>
        <Text style={styles.keyText}>{'<'}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter PIN</Text>
      <PinDisplay />
      <Keypad />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 40 },
  pinContainer: { flexDirection: 'row', marginBottom: 40 },
  pinDot: { width: 20, height: 20, borderRadius: 10, marginHorizontal: 10 },
  keypadContainer: { flexDirection: 'row', flexWrap: 'wrap', width: '80%' },
  key: { width: '33.3%', padding: 20, alignItems: 'center' },
  keyText: { fontSize: 24 },
});

export default PinScreen;

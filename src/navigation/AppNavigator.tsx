import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import SplashScreen from '../screens/Auth/SplashScreen';
import PinEntryScreen from '../screens/Auth/PinEntryScreen';
import DashboardTabs from '../screens/Dashboard/DashboardTabs';

import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isPinSetup, setIsPinSetup] = useState(false);
  
  useEffect(() => {
    // Check if PIN has been set up
    const checkPinSetup = async () => {
      try {
        const pinSetup = await AsyncStorage.getItem('@portfolio_app_pin_setup');
        setIsPinSetup(pinSetup === 'true');
      } catch (error) {
        console.error('Error checking PIN setup:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    checkPinSetup();
  }, []);
  
  if (isLoading) {
    return (
      <NavigationContainer>
        <SplashScreen />
      </NavigationContainer>
    );
  }
  
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Auth" component={PinEntryScreen} initialParams={{ isFirstTimeSetup: !isPinSetup }} />
        <Stack.Screen
          name="Main"
          component={DashboardTabs}
          options={{ headerShown: true, title: 'Dashboard' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

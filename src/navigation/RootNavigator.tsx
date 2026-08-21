import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/theme';

// Auth Screens
import { OnboardingScreen } from '../screens/auth/OnboardingScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { LoadingScreen } from '../screens/auth/LoadingScreen';

// Role Navigators
import { InstituteNavigator } from './InstituteNavigator';
import { AdminNavigator } from './AdminNavigator';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const { isFirstOpen, role, isTransitionLoading } = useApp();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
        animation: 'fade',
      }}
    >
      {isTransitionLoading ? (
        <Stack.Screen name="Loading" component={LoadingScreen} />
      ) : isFirstOpen ? (
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      ) : role === null ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : role === 'institute' ? (
        <Stack.Screen name="InstituteDashboard" component={InstituteNavigator} />
      ) : (
        <Stack.Screen name="AdminDashboard" component={AdminNavigator} />
      )}
    </Stack.Navigator>
  );
};

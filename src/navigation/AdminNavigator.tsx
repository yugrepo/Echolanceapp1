import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/theme';

// Admin Screens
import { AdminOverviewScreen } from '../screens/admin/AdminOverviewScreen';
import { AdminClientsScreen } from '../screens/admin/AdminClientsScreen';
import { AdminOnboardingScreen } from '../screens/admin/AdminOnboardingScreen';
import { AdminSupportScreen } from '../screens/admin/AdminSupportScreen';
import { AdminMoreScreen } from '../screens/admin/AdminMoreScreen';
import { AdminUsageScreen } from '../screens/admin/AdminUsageScreen';
import { AdminBillingScreen } from '../screens/admin/AdminBillingScreen';
import { AdminSettingsScreen } from '../screens/admin/AdminSettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const AdminMoreStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="AdminMoreMain" component={AdminMoreScreen} />
      <Stack.Screen name="AdminUsage" component={AdminUsageScreen} />
      <Stack.Screen name="AdminBilling" component={AdminBillingScreen} />
      <Stack.Screen name="AdminSettings" component={AdminSettingsScreen} />
    </Stack.Navigator>
  );
};

export const AdminNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.cardBorder,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: colors.accentCyan,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'speedometer';

          if (route.name === 'AdminOverviewTab') {
            iconName = focused ? 'speedometer' : 'speedometer-outline';
          } else if (route.name === 'AdminClientsTab') {
            iconName = focused ? 'business' : 'business-outline';
          } else if (route.name === 'AdminPipelineTab') {
            iconName = focused ? 'git-branch' : 'git-branch-outline';
          } else if (route.name === 'AdminSupportTab') {
            iconName = focused ? 'headset' : 'headset-outline';
          } else if (route.name === 'AdminMoreTab') {
            iconName = focused ? 'grid' : 'grid-outline';
          }

          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="AdminOverviewTab"
        component={AdminOverviewScreen}
        options={{ tabBarLabel: 'Overview' }}
      />
      <Tab.Screen
        name="AdminClientsTab"
        component={AdminClientsScreen}
        options={{ tabBarLabel: 'Clients' }}
      />
      <Tab.Screen
        name="AdminPipelineTab"
        component={AdminOnboardingScreen}
        options={{ tabBarLabel: 'Pipeline' }}
      />
      <Tab.Screen
        name="AdminSupportTab"
        component={AdminSupportScreen}
        options={{ tabBarLabel: 'Support' }}
      />
      <Tab.Screen
        name="AdminMoreTab"
        component={AdminMoreStack}
        options={{ tabBarLabel: 'More' }}
      />
    </Tab.Navigator>
  );
};

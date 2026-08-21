import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/theme';

// Screens
import { InstituteHomeScreen } from '../screens/institute/InstituteHomeScreen';
import { StudentsBatchesScreen } from '../screens/institute/StudentsBatchesScreen';
import { FeesScreen } from '../screens/institute/FeesScreen';
import { AttendanceScreen } from '../screens/institute/AttendanceScreen';
import { InstituteMoreScreen } from '../screens/institute/InstituteMoreScreen';
import { ResultsScreen } from '../screens/institute/ResultsScreen';
import { TimetableScreen } from '../screens/institute/TimetableScreen';
import { AnnouncementsScreen } from '../screens/institute/AnnouncementsScreen';
import { AIChatbotScreen } from '../screens/institute/AIChatbotScreen';
import { InstituteProfileScreen } from '../screens/institute/InstituteProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MoreStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="MoreMain" component={InstituteMoreScreen} />
      <Stack.Screen name="Results" component={ResultsScreen} />
      <Stack.Screen name="Timetable" component={TimetableScreen} />
      <Stack.Screen name="Announcements" component={AnnouncementsScreen} />
      <Stack.Screen name="AIChatbot" component={AIChatbotScreen} />
      <Stack.Screen name="Profile" component={InstituteProfileScreen} />
    </Stack.Navigator>
  );
};

export const InstituteNavigator = () => {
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
        tabBarActiveTintColor: colors.primaryLight,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'StudentsTab') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'FeesTab') {
            iconName = focused ? 'cash' : 'cash-outline';
          } else if (route.name === 'AttendanceTab') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'MoreTab') {
            iconName = focused ? 'grid' : 'grid-outline';
          }

          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={InstituteHomeScreen}
        options={{ tabBarLabel: 'Overview' }}
      />
      <Tab.Screen
        name="StudentsTab"
        component={StudentsBatchesScreen}
        options={{ tabBarLabel: 'Students' }}
      />
      <Tab.Screen
        name="FeesTab"
        component={FeesScreen}
        options={{ tabBarLabel: 'Fees' }}
      />
      <Tab.Screen
        name="AttendanceTab"
        component={AttendanceScreen}
        options={{ tabBarLabel: 'Attendance' }}
      />
      <Tab.Screen
        name="MoreTab"
        component={MoreStack}
        options={{ tabBarLabel: 'More' }}
      />
    </Tab.Navigator>
  );
};

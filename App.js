import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Provider as PaperProvider } from 'react-native-paper';

// Import screens
import DashboardScreen from './src/screens/DashboardScreen';
import HealthReportScreen from './src/screens/HealthReportScreen';
import WaterQualityScreen from './src/screens/WaterQualityScreen';
import AlertsScreen from './src/screens/AlertsScreen';
import EducationScreen from './src/screens/EducationScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ImageGalleryScreen from './src/screens/ImageGalleryScreen';
import ReportDetailsScreen from './src/screens/ReportDetailsScreen';

// Import theme
import { theme } from './src/theme/theme';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack Navigator for Health Reports
function HealthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="HealthReportMain" 
        component={HealthReportScreen} 
        options={{ title: 'Health Reports' }}
      />
      <Stack.Screen 
        name="ReportDetails" 
        component={ReportDetailsScreen} 
        options={{ title: 'Report Details' }}
      />
      <Stack.Screen 
        name="ImageGallery" 
        component={ImageGalleryScreen} 
        options={{ title: 'Image Gallery' }}
      />
    </Stack.Navigator>
  );
}

// Main Tab Navigator
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Dashboard') {
            iconName = focused ? 'analytics' : 'analytics-outline';
          } else if (route.name === 'Health Report') {
            iconName = focused ? 'medical' : 'medical-outline';
          } else if (route.name === 'Water Quality') {
            iconName = focused ? 'water' : 'water-outline';
          } else if (route.name === 'Alerts') {
            iconName = focused ? 'notifications' : 'notifications-outline';
          } else if (route.name === 'Education') {
            iconName = focused ? 'library' : 'library-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Health Report" component={HealthStack} />
      <Tab.Screen name="Water Quality" component={WaterQualityScreen} />
      <Tab.Screen name="Alerts" component={AlertsScreen} />
      <Tab.Screen name="Education" component={EducationScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor={theme.colors.primary} />
        <MainTabs />
      </NavigationContainer>
    </PaperProvider>
  );
}
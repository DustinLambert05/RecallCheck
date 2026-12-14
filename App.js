import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import SearchScreen from './src/screens/SearchScreen';
import RecallListScreen from './src/screens/RecallListScreen';
import RecallDetailScreen from './src/screens/RecallDetailScreen';
import SafetyRatingsScreen from './src/screens/SafetyRatingsScreen';
import AboutScreen from './src/screens/AboutScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const BLUE = '#1e6fd9';

// Search -> Recall List -> Details / Safety Ratings
function SearchStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: BLUE },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen name="Search" component={SearchScreen} options={{ title: 'RecallCheck' }} />
      <Stack.Screen name="RecallList" component={RecallListScreen} options={{ title: 'Recalls' }} />
      <Stack.Screen name="RecallDetail" component={RecallDetailScreen} options={{ title: 'Recall Details' }} />
      <Stack.Screen name="SafetyRatings" component={SafetyRatingsScreen} options={{ title: 'Safety Ratings' }} />
    </Stack.Navigator>
  );
}

// Bottom tabs with the search stack and the About screen
export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarActiveTintColor: BLUE,
          tabBarInactiveTintColor: '#888',
          tabBarIcon: ({ color, size }) => {
            const icon = route.name === 'SearchTab' ? 'search' : 'information-circle';
            return <Ionicons name={icon} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="SearchTab"
          component={SearchStack}
          options={{ title: 'Search', headerShown: false }}
        />
        <Tab.Screen
          name="About"
          component={AboutScreen}
          options={{
            headerStyle: { backgroundColor: BLUE },
            headerTintColor: '#fff',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

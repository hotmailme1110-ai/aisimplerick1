import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import CodeSuggestScreen from './screens/CodeSuggestScreen';
import WebSearchScreen from './screens/WebSearchScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={{
            tabBarStyle: { backgroundColor: '#1e1e2e' },
            tabBarActiveTintColor: '#89b4fa',
            tabBarInactiveTintColor: '#a6adc8',
            headerStyle: { backgroundColor: '#11111b' },
            headerTintColor: '#cdd6f4',
          }}
        >
          <Tab.Screen 
            name="Code Suggest" 
            component={CodeSuggestScreen}
            options={{
              tabBarIcon: ({ color }) => '💻',
            }}
          />
          <Tab.Screen 
            name="Web Search" 
            component={WebSearchScreen}
            options={{
              tabBarIcon: ({ color }) => '🔍',
            }}
          />
          <Tab.Screen 
            name="Settings" 
            component={SettingsScreen}
            options={{
              tabBarIcon: ({ color }) => '⚙️',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './src/screens/HomeScreen';
import ARScreen from './src/screens/ARScreen';
import ParcelleDetailScreen from './src/screens/ParcelleDetailScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen 
            name="Home" 
            component={HomeScreen}
            options={{ title: 'FoncierVision AR' }}
          />
          <Stack.Screen 
            name="AR" 
            component={ARScreen}
            options={{ title: 'Vue AR', headerShown: false }}
          />
          <Stack.Screen 
            name="ParcelleDetail" 
            component={ParcelleDetailScreen}
            options={{ title: 'Détails Parcelle' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
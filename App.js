import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import CharactersListScreen from './src/screens/CharactersListScreen';
import CharacterDetailScreen from './src/screens/CharacterDetailScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#24282f" />
      <Stack.Navigator
        initialRouteName="CharactersList"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#24282f',
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="CharactersList"
          component={CharactersListScreen}
          options={{
            title: 'Rick and Morty Characters',
          }}
        />
        <Stack.Screen
          name="CharacterDetail"
          component={CharacterDetailScreen}
          options={{
            title: 'Detalhes do Personagem',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Home from './Home';
import Cambio from './Cambio';
import Temperatura from './Temperatura';
import Conta from './Divisao';
import MediaAritmetica from './Aritmetica';
import MediaPonderada from './Ponderada';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Home"
          component={Home}
        />

        <Stack.Screen
          name="Cambio"
          component={Cambio}
        />

        <Stack.Screen
          name="Temperatura"
          component={Temperatura}
        />

        <Stack.Screen
          name="Conta"
          component={Conta}
        />

        <Stack.Screen
          name="MediaAritmetica"
          component={MediaAritmetica}
        />

        <Stack.Screen
          name="MediaPonderada"
          component={MediaPonderada}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
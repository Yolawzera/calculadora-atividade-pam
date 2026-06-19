import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function Temperatura() {

  const [celsius, setCelsius] = useState('');
  const [resultado, setResultado] = useState('');

  function converter() {

    let c = parseFloat(celsius);

    let f = (c * 9/5) + 32;
    let k = c + 273.15;

    setResultado(
      `Fahrenheit: ${f.toFixed(2)}°F\nKelvin: ${k.toFixed(2)}K`
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Temperatura</Text>

      <TextInput
        style={styles.input}
        placeholder="Temperatura em °C"
        value={celsius}
        onChangeText={setCelsius}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={converter}>
        <Text style={styles.texto}>Converter</Text>
      </TouchableOpacity>

      <Text style={styles.resultado}>
        {resultado}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'white'
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },

  input: {
    borderWidth: 1,
    borderColor: 'grey',
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5
  },

  botao: {
    backgroundColor: 'blue',
    padding: 12,
    borderRadius: 5
  },

  texto: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  },

  resultado: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 20
  }
});
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function Cambio() {

  const [reais, setReais] = useState('');
  const [resultado, setResultado] = useState('');

  function calcularCambio() {

    let valor = parseFloat(reais);
    let cotacao = 5.50;

    setResultado((valor / cotacao).toFixed(2));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Câmbio</Text>

      <TextInput
        style={styles.input}
        placeholder="Valor em reais"
        value={reais}
        onChangeText={setReais}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={calcularCambio}>
        <Text style={styles.texto}>Calcular</Text>
      </TouchableOpacity>

      <Text style={styles.resultado}>
        US$ {resultado}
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
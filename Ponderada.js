import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function MediaPonderada() {

  const [nota1, setNota1] = useState('');
  const [peso1, setPeso1] = useState('');
  const [nota2, setNota2] = useState('');
  const [peso2, setPeso2] = useState('');
  const [resultado, setResultado] = useState('');

  function calcular() {

    let media =
      (
        parseFloat(nota1) * parseFloat(peso1) +
        parseFloat(nota2) * parseFloat(peso2)
      ) /
      (
        parseFloat(peso1) + parseFloat(peso2)
      );

    setResultado(media.toFixed(2));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Média Ponderada</Text>

      <TextInput
        style={styles.input}
        placeholder="Nota 1"
        value={nota1}
        onChangeText={setNota1}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Peso 1"
        value={peso1}
        onChangeText={setPeso1}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Nota 2"
        value={nota2}
        onChangeText={setNota2}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Peso 2"
        value={peso2}
        onChangeText={setPeso2}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={calcular}>
        <Text style={styles.texto}>Calcular</Text>
      </TouchableOpacity>

      <Text style={styles.resultado}>
        Média: {resultado}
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
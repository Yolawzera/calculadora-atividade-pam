import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function MediaAritmetica() {

  const [nota1, setNota1] = useState('');
  const [nota2, setNota2] = useState('');
  const [resultado, setResultado] = useState('');

  function calcularMedia() {

    let media =
      (parseFloat(nota1) + parseFloat(nota2)) / 2;

    setResultado(media.toFixed(2));
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Média Aritmética</Text>

      <TextInput
        style={styles.input}
        placeholder="Nota 1"
        value={nota1}
        onChangeText={setNota1}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Nota 2"
        value={nota2}
        onChangeText={setNota2}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={calcularMedia}>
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
    backgroundColor: '#f2f2f2'
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },

  input: {
    borderWidth: 1,
    borderColor: 'grey ',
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
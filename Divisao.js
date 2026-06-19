import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function Conta() {

  const [valor, setValor] = useState('');
  const [pessoas, setPessoas] = useState('');
  const [resultado, setResultado] = useState('');

  function dividirConta() {

    let total = parseFloat(valor);
    let qtd = parseInt(pessoas);

    setResultado(
      `Cada pessoa paga R$ ${(total/qtd).toFixed(2)}`
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Divisão de Conta</Text>

      <TextInput
        style={styles.input}
        placeholder="Valor da conta"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Quantidade de pessoas"
        value={pessoas}
        onChangeText={setPessoas}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={dividirConta}>
        <Text style={styles.texto}>Dividir conta</Text>
      </TouchableOpacity>

      <Text style={styles.resultado}>
        {resultado}
      </Text>

    </View>
  );}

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
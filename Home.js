import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Calculadora Multifunções
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Cambio')}>
        <Text style={styles.texto}>Câmbio</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Temperatura')}>
        <Text style={styles.texto}>Temperatura</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Conta')}>
        <Text style={styles.texto}>Divisão de Conta</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('MediaAritmetica')}>
        <Text style={styles.texto}>Média Aritmética</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('MediaPonderada')}>
        <Text style={styles.texto}>Média Ponderada</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    padding:20
  },

  titulo:{
    fontSize:28,
    textAlign:'center',
    marginBottom:30
  },

  botao:{
    backgroundColor:'blue',
    padding:15,
    marginBottom:10,
    borderRadius:10
  },

  texto:{
    color:'white',
    textAlign:'center'
  }
});
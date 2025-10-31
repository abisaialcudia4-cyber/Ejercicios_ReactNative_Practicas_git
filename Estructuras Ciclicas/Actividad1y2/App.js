import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, StyleSheet } from 'react-native';

export default function App() {
  const [numero, setNumero] = useState('');
  const [resultado1, setResultado1] = useState([]);
  const [resultado2, setResultado2] = useState([]);

  // Ejercicio 1: mostrar números anteriores
  const generarAnteriores = () => {
    const n = parseInt(numero);
    if (isNaN(n) || n <= 0) {
      setResultado1(['Por favor ingrese un número válido mayor que 0.']);
      return;
    }
    const lista = [];
    for (let i = 1; i < n; i++) {
      lista.push(i);
    }
    setResultado1(lista);
  };

  // Ejercicio 2: imprimir del 1 al 30 con salto cada 7
  const generarNumerosConSaltos = () => {
    const lista = [];
    let linea = '';
    for (let i = 1; i <= 30; i++) {
      linea += i + ' ';
      if (i % 7 === 0) {
        lista.push(linea);
        linea = '';
      }
    }
    if (linea !== '') lista.push(linea);
    setResultado2(lista);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Ejercicios de Estructuras Cíclicas (1 y 2)</Text>

      {/* Ejercicio 1 */}
      <View style={styles.caja}>
        <Text style={styles.subtitulo}>Números anteriores</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa un número"
          keyboardType="numeric"
          value={numero}
          onChangeText={setNumero}
        />
        <Button title="Mostrar números anteriores" onPress={generarAnteriores} />
        {resultado1.length > 0 && (
          <Text style={styles.resultado}>{resultado1.join(', ')}</Text>
        )}
      </View>

      {/* Ejercicio 2 */}
      <View style={styles.caja}>
        <Text style={styles.subtitulo}>Números del 1 al 30 (salto cada 7)</Text>
        <Button title="Mostrar secuencia" onPress={generarNumerosConSaltos} />
        {resultado2.length > 0 &&
          resultado2.map((linea, i) => (
            <Text key={i} style={styles.resultado}>{linea}</Text>
          ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  caja: {
    marginBottom: 25,
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 10,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 8,
    marginBottom: 10,
    borderRadius: 6,
    backgroundColor: '#fff',
  },
  resultado: {
    marginTop: 10,
    fontSize: 15,
  },
});

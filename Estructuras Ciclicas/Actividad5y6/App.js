import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, StyleSheet, Alert } from 'react-native';

export default function App() {
  // --- EJERCICIO 5 ---
  const [nota, setNota] = useState('');
  const [calificaciones, setCalificaciones] = useState([]);

  const agregarCalificacion = () => {
    const valor = parseFloat(nota);
    if (isNaN(valor)) {
      Alert.alert('Error', 'Ingresa un número válido.');
      return;
    }

    if (valor < 6 || valor > 10) {
      Alert.alert('Fuera de rango', 'Solo se aceptan calificaciones entre 6 y 10.');
      setNota('');
      return;
    }

    if (calificaciones.length < 10) {
      setCalificaciones([...calificaciones, valor]);
    } else {
      Alert.alert('Límite alcanzado', 'Ya se ingresaron las 10 calificaciones.');
    }
    setNota('');
  };

  // --- EJERCICIO 6 ---
  const [pares, setPares] = useState([]);

  const generarPares = () => {
    const lista = [];
    for (let i = 2; i <= 15; i++) {
      if (i % 2 === 0) lista.push(i);
    }
    setPares(lista);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Ejercicios de Estructuras Cíclicas (5 y 6)</Text>

      {/* --- EJERCICIO 5 --- */}
      <View style={styles.caja}>
        <Text style={styles.subtitulo}>Calificaciones válidas (6 a 10)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa una calificación"
          keyboardType="numeric"
          value={nota}
          onChangeText={setNota}
        />
        <Button title="Agregar calificación" onPress={agregarCalificacion} />
        <Text style={styles.info}>Calificaciones ingresadas: {calificaciones.length}/10</Text>

        {calificaciones.length > 0 && (
          <Text style={styles.resultado}>
            Lista: {calificaciones.join(', ')}
          </Text>
        )}
      </View>

      {/* --- EJERCICIO 6 --- */}
      <View style={styles.caja}>
        <Text style={styles.subtitulo}>Números pares del 2 al 15</Text>
        <Button title="Mostrar pares" onPress={generarPares} />
        {pares.length > 0 && (
          <Text style={styles.resultado}>
            {pares.join(', ')}
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 20,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  caja: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 10,
    marginBottom: 25,
  },
  subtitulo: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    backgroundColor: '#fff',
    borderRadius: 6,
    padding: 8,
    marginBottom: 10,
  },
  info: {
    marginTop: 5,
    fontSize: 14,
    color: '#333',
  },
  resultado: {
    marginTop: 10,
    fontSize: 15,
  },
});

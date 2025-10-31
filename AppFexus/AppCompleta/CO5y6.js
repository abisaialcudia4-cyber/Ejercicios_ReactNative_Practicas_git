import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function CO5y6() {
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
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, marginBottom: 10, fontWeight: 'bold' },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
  result: { marginTop: 10, fontSize: 16 },
});

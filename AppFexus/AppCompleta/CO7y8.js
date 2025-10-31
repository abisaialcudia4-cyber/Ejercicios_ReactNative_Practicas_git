import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function CO7y8() {
  // --- EJERCICIO 7 ---
  const [numeros, setNumeros] = useState([]);

  const generarDeDiezEnDiez = () => {
    const lista = [];
    for (let i = 0; i <= 100; i += 10) {
      lista.push(i);
    }
    setNumeros(lista);
  };

  // --- EJERCICIO 8 ---
  const [numero, setNumero] = useState('');
  const [tabla, setTabla] = useState([]);

  const generarTabla = () => {
    const n = parseInt(numero);
    if (isNaN(n)) {
      alert('Por favor ingresa un número válido.');
      return;
    }

    const lista = [];
    for (let i = 1; i <= 10; i++) {
      lista.push(`${n} x ${i} = ${n * i}`);
    }
    setTabla(lista);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Ejercicios de Estructuras Cíclicas (7 y 8)</Text>

      {/* --- EJERCICIO 7 --- */}
      <View style={styles.caja}>
        <Text style={styles.subtitulo}>Números del 0 al 100 de diez en diez</Text>
        <Button title="Mostrar números" onPress={generarDeDiezEnDiez} />
        {numeros.length > 0 && (
          <Text style={styles.resultado}>{numeros.join(', ')}</Text>
        )}
      </View>

      {/* --- EJERCICIO 8 --- */}
      <View style={styles.caja}>
        <Text style={styles.subtitulo}>Tabla de multiplicar</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa un número"
          keyboardType="numeric"
          value={numero}
          onChangeText={setNumero}
        />
        <Button title="Mostrar tabla" onPress={generarTabla} />
        {tabla.length > 0 && (
          <View style={{ marginTop: 10 }}>
            {tabla.map((linea, i) => (
              <Text key={i} style={styles.resultado}>{linea}</Text>
            ))}
          </View>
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
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function OperacionBasicas() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultados, setResultados] = useState(null);

  const calcular = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (!isNaN(a) && !isNaN(b)) {
      setResultados({
        suma: a + b,
        resta: a - b,
        multiplicacion: a * b,
        division: b !== 0 ? (a / b).toFixed(2) : '∞',
      });
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
    <View style={styles.container}>
      <Text style={styles.title}>Operaciones Básicas</Text>
      <TextInput placeholder="Número 1" keyboardType="numeric" style={styles.input} onChangeText={setNum1} />
      <TextInput placeholder="Número 2" keyboardType="numeric" style={styles.input} onChangeText={setNum2} />
      <Button title="Calcular" onPress={calcular} />
      {resultados && (
        <View>
          <Text>Suma: {resultados.suma}</Text>
          <Text>Resta: {resultados.resta}</Text>
          <Text>Multiplicación: {resultados.multiplicacion}</Text>
          <Text>División: {resultados.division}</Text>
        </View>
      )}
    </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, marginBottom: 10, fontWeight: 'bold' },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
  result: { marginTop: 10, fontSize: 16 },
});


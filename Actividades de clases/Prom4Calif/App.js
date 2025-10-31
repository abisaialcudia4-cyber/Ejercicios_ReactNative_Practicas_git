import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function PromedioNotas() {
  const [notas, setNotas] = useState(['', '', '', '']);
  const [promedio, setPromedio] = useState(null);

  const calcular = () => {
    const nums = notas.map(n => parseFloat(n));
    if (nums.every(n => !isNaN(n))) {
      const suma = nums.reduce((a, b) => a + b, 0);
      setPromedio((suma / 4).toFixed(2));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Promedio de 4 Calificaciones</Text>
      {notas.map((n, i) => (
        <TextInput
          key={i}
          placeholder={`Nota ${i + 1}`}
          keyboardType="numeric"
          style={styles.input}
          onChangeText={text => {
            const nuevas = [...notas];
            nuevas[i] = text;
            setNotas(nuevas);
          }}
        />
      ))}
      <Button title="Calcular" onPress={calcular} />
      {promedio && <Text>Promedio: {promedio}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, marginBottom: 10 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
});

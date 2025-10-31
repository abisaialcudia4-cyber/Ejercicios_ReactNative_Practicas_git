import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function MinutosVividos() {
  const [edad, setEdad] = useState('');
  const [minutos, setMinutos] = useState(null);

  const calcular = () => {
    const e = parseInt(edad);
    if (!isNaN(e)) setMinutos(e * 365 * 24 * 60);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minutos Vividos</Text>
      <TextInput placeholder="Edad" keyboardType="numeric" style={styles.input} onChangeText={setEdad} />
      <Button title="Calcular" onPress={calcular} />
      {minutos && <Text>Has vivido aproximadamente {minutos} minutos</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, marginBottom: 10 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
});

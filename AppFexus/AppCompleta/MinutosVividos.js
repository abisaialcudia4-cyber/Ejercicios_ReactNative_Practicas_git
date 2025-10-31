import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function MinutosVividos() {
  const [edad, setEdad] = useState('');
  const [minutos, setMinutos] = useState(null);

  const calcular = () => {
    const e = parseInt(edad);
    if (!isNaN(e)) setMinutos(e * 365 * 24 * 60);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
    <View style={styles.container}>
      <Text style={styles.title}>Minutos Vividos</Text>
      <TextInput placeholder="Edad" keyboardType="numeric" style={styles.input} onChangeText={setEdad} />
      <Button title="Calcular" onPress={calcular} />
      {minutos && <Text>Has vivido aproximadamente {minutos} minutos</Text>}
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

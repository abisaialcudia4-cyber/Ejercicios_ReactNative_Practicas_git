import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function CalcularRadio() {
  const [diametro, setDiametro] = useState('');
  const [radio, setRadio] = useState(null);

  const calcular = () => {
    const d = parseFloat(diametro);
    if (!isNaN(d)) setRadio(d / 2);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
    <View style={styles.container}>
      <Text style={styles.title}>Calcular Radio</Text>
      <TextInput
        placeholder="Ingresa el diámetro"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setDiametro}
      />
      <Button title="Calcular" onPress={calcular} />
      {radio !== null && <Text>Radio: {radio}</Text>}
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
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function AreaTriangulo() {
  const [base, setBase] = useState('');
  const [altura, setAltura] = useState('');
  const [area, setArea] = useState(null);

  const calcular = () => {
    const b = parseFloat(base);
    const h = parseFloat(altura);
    if (!isNaN(b) && !isNaN(h)) setArea((b * h) / 2);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
    <View style={styles.container}>
      <Text style={styles.title}>Área del Triángulo</Text>
      <TextInput placeholder="Base" keyboardType="numeric" style={styles.input} onChangeText={setBase} />
      <TextInput placeholder="Altura" keyboardType="numeric" style={styles.input} onChangeText={setAltura} />
      <Button title="Calcular" onPress={calcular} />
      {area && <Text>Área: {area}</Text>}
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

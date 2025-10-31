import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function PerimetroRectangulo() {
  const [base, setBase] = useState('');
  const [altura, setAltura] = useState('');
  const [perimetro, setPerimetro] = useState(null);

  const calcular = () => {
    const b = parseFloat(base);
    const h = parseFloat(altura);
    if (!isNaN(b) && !isNaN(h)) setPerimetro(2 * (b + h));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
    <View style={styles.container}>
      <Text style={styles.title}>Perímetro del Rectángulo</Text>
      <TextInput placeholder="Base" keyboardType="numeric" style={styles.input} onChangeText={setBase} />
      <TextInput placeholder="Altura" keyboardType="numeric" style={styles.input} onChangeText={setAltura} />
      <Button title="Calcular" onPress={calcular} />
      {perimetro && <Text>Perímetro: {perimetro}</Text>}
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
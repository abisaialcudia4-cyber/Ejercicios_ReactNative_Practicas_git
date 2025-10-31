import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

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
    <View style={styles.container}>
      <Text style={styles.title}>Perímetro del Rectángulo</Text>
      <TextInput placeholder="Base" keyboardType="numeric" style={styles.input} onChangeText={setBase} />
      <TextInput placeholder="Altura" keyboardType="numeric" style={styles.input} onChangeText={setAltura} />
      <Button title="Calcular" onPress={calcular} />
      {perimetro && <Text>Perímetro: {perimetro}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, marginBottom: 10 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
});
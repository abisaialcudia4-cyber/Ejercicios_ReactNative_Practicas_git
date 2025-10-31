import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function Hipotenusa() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [hipotenusa, setHipotenusa] = useState(null);

  const calcular = () => {
    const x = parseFloat(a);
    const y = parseFloat(b);
    if (!isNaN(x) && !isNaN(y)) {
      setHipotenusa(Math.sqrt(x * x + y * y).toFixed(2));
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
    <View style={styles.container}>
      <Text style={styles.title}>Calcular Hipotenusa</Text>
      <TextInput placeholder="Cateto A" keyboardType="numeric" style={styles.input} onChangeText={setA} />
      <TextInput placeholder="Cateto B" keyboardType="numeric" style={styles.input} onChangeText={setB} />
      <Button title="Calcular" onPress={calcular} />
      {hipotenusa && <Text>Hipotenusa: {hipotenusa}</Text>}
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


import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function KgALibras() {
  const [kg, setKg] = useState('');
  const [libras, setLibras] = useState(null);

  const convertir = () => {
    const valor = parseFloat(kg);
    if (!isNaN(valor)) setLibras((valor * 2.20462).toFixed(2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kilogramos a Libras</Text>
      <TextInput placeholder="Kilogramos" keyboardType="numeric" style={styles.input} onChangeText={setKg} />
      <Button title="Convertir" onPress={convertir} />
      {libras && <Text>{libras} libras</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, marginBottom: 10 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
});
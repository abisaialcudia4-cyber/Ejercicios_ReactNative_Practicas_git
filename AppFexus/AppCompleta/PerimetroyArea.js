import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function PerimetroyArea() {
  const [lado, setLado] = useState('');
  const [area, setArea] = useState(null);
  const [perimetro, setPerimetro] = useState(null);

  const calcular = () => {
    const l = parseFloat(lado);
    if (!isNaN(l)) {
      setArea(l * l);
      setPerimetro(4 * l);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
    <View style={styles.container}>
      <Text style={styles.title}>Área y Perímetro del Cuadrado</Text>
      <TextInput placeholder="Lado" keyboardType="numeric" style={styles.input} onChangeText={setLado} />
      <Button title="Calcular" onPress={calcular} />
      {area && <Text>Área: {area}</Text>}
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
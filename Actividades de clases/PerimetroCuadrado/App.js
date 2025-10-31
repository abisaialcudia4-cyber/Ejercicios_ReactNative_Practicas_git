import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function PerimetroCuadrado() {
  const [lado, setLado] = useState('');
  const [perimetro, setPerimetro] = useState(null);

  const calcular = () => {
    const l = parseFloat(lado);
    if (!isNaN(l)) setPerimetro(4 * l);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perímetro del Cuadrado</Text>
      <TextInput placeholder="Lado" keyboardType="numeric" style={styles.input} onChangeText={setLado} />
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
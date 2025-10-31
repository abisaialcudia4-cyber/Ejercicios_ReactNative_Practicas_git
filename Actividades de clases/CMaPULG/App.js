import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function CmAPulgadas() {
  const [cm, setCm] = useState('');
  const [pulgadas, setPulgadas] = useState(null);

  const convertir = () => {
    const valor = parseFloat(cm);
    if (!isNaN(valor)) setPulgadas((valor / 2.54).toFixed(2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Centímetros a Pulgadas</Text>
      <TextInput
        placeholder="Centímetros"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setCm}
      />
      <Button title="Convertir" onPress={convertir} />
      {pulgadas && <Text>{pulgadas} pulgadas</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, marginBottom: 10 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
});

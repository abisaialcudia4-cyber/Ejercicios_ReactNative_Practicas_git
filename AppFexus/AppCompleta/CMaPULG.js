import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function CMaPULG() {
  const [cm, setCm] = useState('');
  const [pulgadas, setPulgadas] = useState(null);

  const convertir = () => {
    const valor = parseFloat(cm);
    if (!isNaN(valor)) setPulgadas((valor / 2.54).toFixed(2));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, marginBottom: 10, fontWeight: 'bold' },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
  result: { marginTop: 10, fontSize: 16 },
});

import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function CI7y8() {
  const [lapices, setLapices] = useState('');
  const [costoLapices, setCostoLapices] = useState(null);

  const [bates, setBates] = useState('');
  const [costoBates, setCostoBates] = useState(null);

  const calcularLapices = () => {
    const cantidad = parseInt(lapices);
    let precioUnitario = 0;

    if (cantidad >= 100) {
      precioUnitario = 0.80;
    } else if (cantidad > 50) {
      precioUnitario = 1.20;
    } else if (cantidad >= 30) {
      precioUnitario = 1.50;
    } else {
      precioUnitario = 2.10;
    }

    const total = cantidad * precioUnitario;
    setCostoLapices(
      `Cantidad de lápices: ${cantidad}\n` +
      `Precio unitario aplicado: $${precioUnitario.toFixed(2)}\n` +
      `Cálculo: ${cantidad} x ${precioUnitario.toFixed(2)} = $${total.toFixed(2)}\n` +
      `Costo total: $${total.toFixed(2)}`
    );
  };

  const calcularBates = () => {
    const cantidad = parseInt(bates);
    let total = 0;
    let detalle = '';

    if (cantidad <= 10) {
      total = cantidad * 250;
      detalle = `${cantidad} x $250 = $${total.toFixed(2)}`;
    } else {
      const primeros = 10 * 250;
      const restantes = (cantidad - 10) * 230;
      total = primeros + restantes;
      detalle = `10 x $250 = $${primeros.toFixed(2)}\n` +
                `${cantidad - 10} x $230 = $${restantes.toFixed(2)}\n` +
                `Total = $${total.toFixed(2)}`;
    }

    setCostoBates(
      `Cantidad de bates: ${cantidad}\n` +
      `Cálculo:\n${detalle}\n` +
      `Costo total: $${total.toFixed(2)}`
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Costo de Lápices</Text>
      <TextInput
        placeholder="Cantidad de lápices"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setLapices}
      />
      <Button title="Calcular lápices" onPress={calcularLapices} />
      {costoLapices && <Text style={styles.result}>{costoLapices}</Text>}

      <Text style={styles.title}>Costo de Bates</Text>
      <TextInput
        placeholder="Cantidad de bates"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setBates}
      />
      <Button title="Calcular bates" onPress={calcularBates} />
      {costoBates && <Text style={styles.result}>{costoBates}</Text>}
    </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, marginBottom: 10, fontWeight: 'bold' },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 },
  result: { marginTop: 10, fontSize: 16 },
});

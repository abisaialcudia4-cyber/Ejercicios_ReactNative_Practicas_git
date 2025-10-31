import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function CI9y10() {
  const [horas, setHoras] = useState('');
  const [salario, setSalario] = useState(null);

  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [menor, setMenor] = useState(null);

  const calcularSalario = () => {
    const h = parseFloat(horas);
    let total = 0;
    let detalle = '';

    if (h <= 40) {
      total = h * 50;
      detalle = `${h} x $50 = $${total.toFixed(2)}`;
    } else {
      const normales = 40 * 50;
      const extras = (h - 40) * 70;
      total = normales + extras;
      detalle = `40 x $50 = $${normales.toFixed(2)}\n` +
                `${h - 40} x $70 = $${extras.toFixed(2)}\n` +
                `Total = $${total.toFixed(2)}`;
    }

    setSalario(
      `Horas trabajadas: ${h}\n` +
      `Cálculo:\n${detalle}\n` +
      `Salario total: $${total.toFixed(2)}`
    );
  };

  const compararNumeros = () => {
    const a = parseInt(num1);
    const b = parseInt(num2);

    if (!isNaN(a) && !isNaN(b)) {
      if (a === b) {
        setMenor(`Número 1: ${a}\nNúmero 2: ${b}\nAmbos números son iguales`);
      } else {
        const menorValor = a < b ? a : b;
        setMenor(`Número 1: ${a}\nNúmero 2: ${b}\nEl menor es: ${menorValor}`);
      }
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Salario del Obrero</Text>
      <TextInput
        placeholder="Horas trabajadas"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setHoras}
      />
      <Button title="Calcular salario" onPress={calcularSalario} />
      {salario && <Text style={styles.result}>{salario}</Text>}

      <Text style={styles.title}>Comparar dos números</Text>
      <TextInput
        placeholder="Número 1"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setNum1}
      />
      <TextInput
        placeholder="Número 2"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setNum2}
      />
      <Button title="Comparar" onPress={compararNumeros} />
      {menor && <Text style={styles.result}>{menor}</Text>}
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


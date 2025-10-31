import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from "react-native";

export default function App() {
  const [nums, setNums] = useState(["", "", "", "", ""]);
  const [max, setMax] = useState(null);
  const [numA, setNumA] = useState("");
  const [numB, setNumB] = useState("");
  const [mayor, setMayor] = useState(null);

  const calcularMaximo = () => {
    const numeros = nums.map((n) => parseFloat(n));
    setMax(Math.max(...numeros));
  };

  const calcularMayor = () => {
    setMayor(Math.max(parseFloat(numA), parseFloat(numB)));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Máximo de cinco números</Text>
      {nums.map((n, i) => (
        <TextInput
          key={i}
          style={styles.input}
          placeholder={`Número ${i + 1}`}
          keyboardType="numeric"
          value={n}
          onChangeText={(text) => {
            const copia = [...nums];
            copia[i] = text;
            setNums(copia);
          }}
        />
      ))}
      <Button title="Calcular Máximo" onPress={calcularMaximo} />
      {max !== null && <Text style={styles.result}>El máximo es: {max}</Text>}

      <View style={styles.separator} />
      <Text style={styles.title}>Mayor de dos números</Text>
      <TextInput
        style={styles.input}
        placeholder="Número 1"
        keyboardType="numeric"
        value={numA}
        onChangeText={setNumA}
      />
      <TextInput
        style={styles.input}
        placeholder="Número 2"
        keyboardType="numeric"
        value={numB}
        onChangeText={setNumB}
      />
      <Button title="Calcular Mayor" onPress={calcularMayor} />
      {mayor !== null && <Text style={styles.result}>El mayor es: {mayor}</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 18, fontWeight: "bold", marginTop: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    marginVertical: 5,
    padding: 8,
    borderRadius: 8,
  },
  result: { fontSize: 16, marginTop: 10, color: "green" },
  separator: { height: 1, backgroundColor: "#ccc", marginVertical: 20 },
});


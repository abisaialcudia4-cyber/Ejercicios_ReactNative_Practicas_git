import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from "react-native";

export default function App() {
  const [horas, setHoras] = useState("");
  const [salario, setSalario] = useState(null);

  const [balones, setBalones] = useState("");
  const [detalleBalones, setDetalleBalones] = useState(null);

  // ---- Cálculo del salario con horas extra ----
  const calcularSalario = () => {
    const h = parseFloat(horas);
    if (isNaN(h) || h <= 0) {
      alert("Por favor ingresa un número válido de horas trabajadas.");
      return;
    }

    let pagoBase = 14;
    let pagoExtra = 26;
    let salarioTotal = 0;
    let horasExtras = 0;

    if (h <= 40) {
      salarioTotal = h * pagoBase;
    } else {
      horasExtras = h - 40;
      salarioTotal = 40 * pagoBase + horasExtras * pagoExtra;
    }

    setSalario({
      horas: h,
      horasExtras,
      salarioTotal,
      pagoBase,
      pagoExtra,
    });
  };

  // ---- Cálculo del costo de balones ----
  const calcularBalones = () => {
    const n = parseInt(balones);
    if (isNaN(n) || n <= 0) {
      alert("Por favor ingresa una cantidad válida de balones.");
      return;
    }

    let precioUnitario = 0;
    let mensaje = "";

    if (n > 15) {
      precioUnitario = 85;
      mensaje = "Se aplicó el precio de $85 por comprar más de 15 balones.";
    } else if (n > 10 && n <= 15) {
      precioUnitario = 92;
      mensaje = "Se aplicó el precio de $92 por comprar entre 11 y 15 balones.";
    } else {
      precioUnitario = 99;
      mensaje = "Se aplicó el precio de $99 por comprar 10 o menos balones.";
    }

    const total = n * precioUnitario;

    setDetalleBalones({
      cantidad: n,
      precioUnitario,
      total,
      mensaje,
    });
  };

  return (
    <ScrollView style={styles.container}>
      {/* ---------- HORAS EXTRA ---------- */}
      <Text style={styles.title}>Salario con Horas Extra</Text>
      <TextInput
        style={styles.input}
        placeholder="Horas trabajadas en la semana"
        keyboardType="numeric"
        value={horas}
        onChangeText={setHoras}
      />
      <Button title="Calcular Salario" onPress={calcularSalario} />

      {salario && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}> Detalle del Salario:</Text>
          <Text>Horas trabajadas: {salario.horas}</Text>
          {salario.horasExtras > 0 ? (
            <>
              <Text>Horas normales (40) × ${salario.pagoBase} = ${40 * salario.pagoBase}</Text>
              <Text>Horas extra ({salario.horasExtras}) × ${salario.pagoExtra} = ${salario.horasExtras * salario.pagoExtra}</Text>
            </>
          ) : (
            <Text>Horas trabajadas × ${salario.pagoBase} = ${salario.horas * salario.pagoBase}</Text>
          )}
          <Text style={styles.finalText}>
            Salario total: ${salario.salarioTotal.toFixed(2)}
          </Text>
        </View>
      )}

      {/* ---------- BALONES ---------- */}
      <View style={styles.separator} />
      <Text style={styles.title}>Costo de Balones de Fútbol</Text>
      <TextInput
        style={styles.input}
        placeholder="Cantidad de balones"
        keyboardType="numeric"
        value={balones}
        onChangeText={setBalones}
      />
      <Button title="Calcular Costo" onPress={calcularBalones} />

      {detalleBalones && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>Detalle del Cálculo:</Text>
          <Text>{detalleBalones.mensaje}</Text>
          <Text>Cantidad comprada: {detalleBalones.cantidad}</Text>
          <Text>Precio por unidad: ${detalleBalones.precioUnitario}</Text>
          <Text>
            Operación: {detalleBalones.cantidad} × ${detalleBalones.precioUnitario} = $
            {detalleBalones.total.toFixed(2)}
          </Text>
          <Text style={styles.finalText}>
            Costo total: ${detalleBalones.total.toFixed(2)}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 18, fontWeight: "bold", marginTop: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    marginVertical: 8,
    padding: 8,
    borderRadius: 8,
  },
  resultBox: {
    backgroundColor: "#f1f1f1",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
  resultTitle: { fontWeight: "bold", marginBottom: 5 },
  finalText: { marginTop: 8, color: "green", fontWeight: "bold" },
  separator: { height: 1, backgroundColor: "#ccc", marginVertical: 20 },
});

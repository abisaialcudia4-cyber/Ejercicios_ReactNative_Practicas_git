import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from "react-native";

export default function App() {
  const [pagoHora, setPagoHora] = useState("");
  const [resultado, setResultado] = useState(null);

  const [bates, setBates] = useState("");
  const [detalleBates, setDetalleBates] = useState(null);

  const calcularSalario = () => {
    const hora = parseFloat(pagoHora);
    if (isNaN(hora) || hora <= 0) {
      alert("Por favor ingresa un salario válido por hora.");
      return;
    }

    // Cálculos base
    const salarioDia = hora * 8;
    const salarioSemana = salarioDia * 5;
    const salarioMes = salarioSemana * 4;

    // Cálculos adicionales
    const compensacion = salarioMes * 0.02;
    const imss = salarioMes * 0.015;
    const ispt = salarioMes * 0.012;
    const totalDescuentos = imss + ispt;
    const salarioNeto = salarioMes + compensacion - totalDescuentos;

    setResultado({
      hora,
      salarioDia,
      salarioSemana,
      salarioMes,
      compensacion,
      imss,
      ispt,
      totalDescuentos,
      salarioNeto,
    });
  };

  const calcularBates = () => {
    const n = parseInt(bates);
    if (isNaN(n) || n <= 0) {
      alert("Ingresa una cantidad válida de bates.");
      return;
    }

    const precioUnitario = n >= 10 ? 100 : 108;
    const total = n * precioUnitario;
    const condicion = n >= 10
      ? "Se aplicó el precio de $100 por comprar 10 o más bates."
      : "Se aplicó el precio de $108 por comprar menos de 10 bates.";

    setDetalleBates({
      cantidad: n,
      precioUnitario,
      total,
      condicion,
    });
  };

  return (
    <ScrollView style={styles.container}>
      {/* ---------- SALARIO ---------- */}
      <Text style={styles.title}> Calcular Salario Neto del Obrero</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingresa el pago por hora"
        keyboardType="numeric"
        value={pagoHora}
        onChangeText={setPagoHora}
      />
      <Button title="Calcular Salario Neto" onPress={calcularSalario} />

      {resultado && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}> Detalle de Cálculos:</Text>
          <Text>Pago por hora: ${resultado.hora.toFixed(2)}</Text>
          <Text>Salario diario (8 h): ${resultado.salarioDia.toFixed(2)}</Text>
          <Text>Salario semanal (5 días): ${resultado.salarioSemana.toFixed(2)}</Text>
          <Text>Salario mensual (4 sem): ${resultado.salarioMes.toFixed(2)}</Text>
          <Text>---------------------------------</Text>
          <Text>+ Compensación (2 %): ${resultado.compensacion.toFixed(2)}</Text>
          <Text>− IMSS (1.5 %): ${resultado.imss.toFixed(2)}</Text>
          <Text>− ISPT (1.2 %): ${resultado.ispt.toFixed(2)}</Text>
          <Text>---------------------------------</Text>
          <Text>Total descuentos: ${resultado.totalDescuentos.toFixed(2)}</Text>
          <Text style={styles.finalText}>
             Salario neto mensual: ${resultado.salarioNeto.toFixed(2)}
          </Text>
        </View>
      )}

      {/* ---------- BATES ---------- */}
      <View style={styles.separator} />
      <Text style={styles.title}> Costo de Bates de Béisbol</Text>
      <TextInput
        style={styles.input}
        placeholder="Cantidad de bates"
        keyboardType="numeric"
        value={bates}
        onChangeText={setBates}
      />
      <Button title="Calcular Costo de Bates" onPress={calcularBates} />

      {detalleBates && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}> Detalle del Cálculo:</Text>
          <Text>{detalleBates.condicion}</Text>
          <Text>Cantidad comprada: {detalleBates.cantidad}</Text>
          <Text>Precio por unidad: ${detalleBates.precioUnitario}</Text>
          <Text>
            Operación: {detalleBates.cantidad} × ${detalleBates.precioUnitario} = $
            {detalleBates.total.toFixed(2)}
          </Text>
          <Text style={styles.finalText}>
             Costo total: ${detalleBates.total.toFixed(2)}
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

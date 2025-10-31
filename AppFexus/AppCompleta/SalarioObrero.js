import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function SalarioObrero() {
  const [horasExtras, setHorasExtras] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const extras = parseFloat(horasExtras);
    const horasBase = 8 * 15; // 8 horas por día durante 15 días
    const pagoHora = 50;
    const totalHoras = horasBase + (isNaN(extras) ? 0 : extras);
    const salarioBruto = totalHoras * pagoHora;

    const compensacion = salarioBruto * 0.02;
    const descuentoIMSS = salarioBruto * 0.015;
    const descuentoISPT = salarioBruto * 0.012;

    const salarioFinal = salarioBruto + compensacion - descuentoIMSS - descuentoISPT;

    setResultado({
      horasBase,
      horasExtras: isNaN(extras) ? 0 : extras,
      totalHoras,
      salarioBruto,
      compensacion,
      descuentoIMSS,
      descuentoISPT,
      salarioFinal: salarioFinal.toFixed(2),
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Título descriptivo</Text>
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Salario Neto del Obrero</Text>
      <TextInput
        placeholder="Horas extras trabajadas"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setHorasExtras}
      />
      <Button title="Calcular salario" onPress={calcular} />
      {resultado && (
        <View style={styles.resultado}>
          <Text>🧮 Proceso del cálculo:</Text>
          <Text>- Horas base: {resultado.horasBase}</Text>
          <Text>- Horas extras: {resultado.horasExtras}</Text>
          <Text>- Total de horas: {resultado.totalHoras}</Text>
          <Text>- Salario bruto: ${resultado.salarioBruto.toFixed(2)}</Text>
          <Text>- Compensación (2%): +${resultado.compensacion.toFixed(2)}</Text>
          <Text>- Descuento IMSS (1.5%): -${resultado.descuentoIMSS.toFixed(2)}</Text>
          <Text>- Descuento ISPT (1.2%): -${resultado.descuentoISPT.toFixed(2)}</Text>
          <Text style={styles.final}>💰 Salario neto: ${resultado.salarioFinal}</Text>
        </View>
      )}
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
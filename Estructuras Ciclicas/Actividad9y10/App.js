import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, StyleSheet } from 'react-native';

export default function App() {
  // --- EJERCICIO 9 ---
  const [sumaTexto, setSumaTexto] = useState('');
  const [total, setTotal] = useState(null);

  const sumarDel1al100 = () => {
    let totalTemp = 0;
    let texto = '';

    for (let i = 1; i <= 100; i++) {
      totalTemp += i;
      texto += i;
      if (i < 100) texto += ' + ';
    }

    texto += ` = ${totalTemp}`;
    setSumaTexto(texto);
    setTotal(totalTemp);
  };

  // --- EJERCICIO 10 ---
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState('');

  const verificarPrimo = () => {
    const n = parseInt(numero);
    if (isNaN(n) || n <= 0) {
      setResultado('⚠️ Ingresa un número positivo.');
      return;
    }

    if (n === 1) {
      setResultado('1 no es un número primo.');
      return;
    }

    let esPrimo = true;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) {
        esPrimo = false;
        break;
      }
    }

    setResultado(esPrimo ? `${n} es primo.` : `${n} no es primo.`);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Ejercicios de Estructuras Cíclicas (9 y 10)</Text>

      {/* --- EJERCICIO 9 --- */}
      <View style={styles.caja}>
        <Text style={styles.subtitulo}>Suma del 1 al 100</Text>
        <Button title="Mostrar suma" onPress={sumarDel1al100} />
        {sumaTexto !== '' && (
          <View style={{ marginTop: 10 }}>
            <Text style={styles.resultado}>{sumaTexto}</Text>
          </View>
        )}
      </View>

      {/* --- EJERCICIO 10 --- */}
      <View style={styles.caja}>
        <Text style={styles.subtitulo}>Verificar número primo</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa un número"
          keyboardType="numeric"
          value={numero}
          onChangeText={setNumero}
        />
        <Button title="Comprobar" onPress={verificarPrimo} />
        {resultado !== '' && <Text style={styles.resultado}>{resultado}</Text>}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 20,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  caja: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 10,
    marginBottom: 25,
  },
  subtitulo: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    backgroundColor: '#fff',
    borderRadius: 6,
    padding: 8,
    marginBottom: 10,
  },
  resultado: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
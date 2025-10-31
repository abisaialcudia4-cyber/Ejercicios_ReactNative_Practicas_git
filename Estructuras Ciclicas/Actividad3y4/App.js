import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  // --- EJERCICIO 3 ---
  const [nota, setNota] = useState('');
  const [notaValida, setNotaValida] = useState('');

  const validarNota = () => {
    const valor = parseFloat(nota);
    if (!isNaN(valor) && valor >= 0 && valor <= 10) {
      setNotaValida(`Calificación válida: ${valor}`);
    } else {
      setNotaValida('Calificación fuera del rango (0-10). Intenta de nuevo.');
    }
    setNota('');
  };

  // --- EJERCICIO 4 ---
  const [alumno, setAlumno] = useState(1);
  const [notas, setNotas] = useState([]);
  const [nuevaNota, setNuevaNota] = useState('');

  const agregarNota = () => {
    const valor = parseFloat(nuevaNota);
    if (isNaN(valor) || valor < 0 || valor > 10) {
      alert('La calificación debe estar entre 0 y 10');
      return;
    }

    const nuevas = [...notas];
    if (!nuevas[alumno - 1]) nuevas[alumno - 1] = [];
    nuevas[alumno - 1].push(valor);

    // Pasar al siguiente alumno cuando tenga 3 calificaciones
    if (nuevas[alumno - 1].length === 3 && alumno < 5) {
      setAlumno(alumno + 1);
    }

    setNotas(nuevas);
    setNuevaNota('');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Ejercicios de Estructuras Cíclicas (3 y 4)</Text>

      {/* --- EJERCICIO 3 --- */}
      <View style={styles.caja}>
        <Text style={styles.subtitulo}> Validar Calificación</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa una calificación"
          keyboardType="numeric"
          value={nota}
          onChangeText={setNota}
        />
        <Button title="Validar" onPress={validarNota} />
        {notaValida !== '' && <Text style={styles.resultado}>{notaValida}</Text>}
      </View>

      {/* --- EJERCICIO 4 --- */}
      <View style={styles.caja}>
        <Text style={styles.subtitulo}> Calificaciones de 5 alumnos</Text>
        <Text>Alumno actual: {alumno}</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa calificación"
          keyboardType="numeric"
          value={nuevaNota}
          onChangeText={setNuevaNota}
        />
        <Button title="Agregar calificación" onPress={agregarNota} />

        {notas.length > 0 && (
          <View style={{ marginTop: 10 }}>
            {notas.map((n, i) => (
              <Text key={i}>
                Alumno {i + 1}: {n.join(', ')}
              </Text>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  titulo: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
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
  },
});

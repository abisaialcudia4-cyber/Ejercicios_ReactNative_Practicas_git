import React, { useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';

export default function ActividadPractica() {
  const [mostrarLista, setMostrarLista] = useState(false);

  const elementos = ['React', 'JavaScript', 'Expo', 'Git', 'SQL'];

  const manejarPresion = () => {
    if (mostrarLista) {
      alert('Ocultando la lista...');
    } else {
      alert('Mostrando la lista...');
    }
    setMostrarLista(!mostrarLista);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Actividad práctica</Text>
      <Button
        title={mostrarLista ? 'Ocultar lista' : 'Mostrar lista'}
        onPress={manejarPresion}
      />
      {mostrarLista && (
        <FlatList
          data={elementos}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <Text style={styles.item}>• {item}</Text>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  item: {
    fontSize: 18,
    marginVertical: 5,
    marginLeft: 10,
  },
});
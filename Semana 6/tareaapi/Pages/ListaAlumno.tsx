
import React from 'react';
import { View, Text, FlatList, ActivityIndicator, Button, StyleSheet } from 'react-native';
import { useAlumnos } from '../Context/AlumnoContext';
import type { Alumno } from '../Modelos/Alumno';

export default function ListaAlumno() {
  const { alumnos, loading, error, eliminar, listar } = useAlumnos();

  const renderItem = ({ item }: { item: Alumno }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.nombreAlumno}</Text>
      <Text>Email: {item.emailAlumno}</Text>
      <Text>Clases: {item.cantidadClases}</Text>
      <View style={styles.actions}>
        <Button title="Eliminar" onPress={() => eliminar(item.idAlumno)} />
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text>Cargando alumnos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>Ocurrió un error: {error}</Text>
        <Button title="Reintentar" onPress={listar} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={alumnos}
        keyExtractor={(item) => String(item.idAlumno)}
        renderItem={renderItem}
        ListEmptyComponent={<Text>No hay alumnos.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  card: { borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
  actions: { marginTop: 8 }
});

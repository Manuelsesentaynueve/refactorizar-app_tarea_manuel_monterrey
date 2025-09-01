
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { useAlumnos } from '../Context/AlumnoContext';

export default function AgregarAlumnos() {
  const { agregar } = useAlumnos();
  const [nombreAlumno, setNombreAlumno] = useState('');
  const [emailAlumno, setEmailAlumno] = useState('');
  const [cantidadClase, setCantidadClase] = useState('');

  async function onAgregar() {
    if (!nombreAlumno || !emailAlumno || !cantidadClase) {
      Alert.alert('Campos requeridos', 'Completa todos los campos.');
      return;
    }
    const ok = await agregar({
      nombreAlumno,
      emailAlumno,
      cantidadClases: Number(cantidadClase),
    });
    if (ok) {
      Alert.alert('Éxito', 'Alumno agregado correctamente');
      setNombreAlumno('');
      setEmailAlumno('');
      setCantidadClase('');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nombre del Alumno</Text>
      <TextInput style={styles.input} placeholder="Nombre" value={nombreAlumno} onChangeText={setNombreAlumno} />

      <Text style={styles.label}>Email del Alumno</Text>
      <TextInput style={styles.input} placeholder="Email" value={emailAlumno} onChangeText={setEmailAlumno} />

      <Text style={styles.label}>Cantidad de Clases</Text>
      <TextInput
        style={styles.input}
        placeholder="0"
        keyboardType="numeric"
        value={cantidadClase}
        onChangeText={setCantidadClase}
      />

      <Button title="Agregar Alumno" onPress={onAgregar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  label: { fontWeight: '600' },
  input: { borderWidth: 1, borderRadius: 8, padding: 10 }
});

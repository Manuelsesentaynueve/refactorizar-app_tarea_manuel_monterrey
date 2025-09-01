import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { Alumno } from '../Modelos/Alumno';

type NuevoAlumno = Omit<Alumno, 'idAlumno'>;

interface AlumnoContextValue {
  alumnos: Alumno[];
  loading: boolean;
  error: string | null;
  baseUrl: string;
  setBaseUrl: (url: string) => void;
  listar: () => Promise<void>;
  agregar: (nuevo: NuevoAlumno) => Promise<boolean>;
  eliminar: (id: number) => Promise<boolean>;
}

const AlumnoContext = createContext<AlumnoContextValue | undefined>(undefined);

export const AlumnoProvider: React.FC<{ baseUrl?: string; children: React.ReactNode }> = ({ baseUrl: initialBaseUrl = 'http://192.168.0.7:5000', children }) => {
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [baseUrl, setBaseUrl] = useState<string>(initialBaseUrl);

  const listar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch(`${baseUrl}/alumno`, { method: 'GET', headers: { 'Content-Type': 'application/json' }});
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
     
      const list = Array.isArray(data) ? data : (data?.data ?? data?.alumnos ?? []);
      setAlumnos(list);
    } catch (e: any) {
      setError(e?.message ?? 'Error al listar alumnos');
      Alert.alert('Error', 'No se pudo cargar la lista de alumnos.');
    } finally {
      setLoading(false);
    }
  }, [baseUrl]);

  const agregar = useCallback(async (nuevo: NuevoAlumno) => {
    try {
      const resp = await fetch(`${baseUrl}/alumno`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevo),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      
      await listar();
      return true;
    } catch (e) {
      Alert.alert('Error', 'No se pudo agregar el alumno.');
      return false;
    }
  }, [baseUrl, listar]);

  const eliminar = useCallback(async (id: number) => {
    try {
      const resp = await fetch(`${baseUrl}/alumno/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    
      setAlumnos(prev => prev.filter(a => a.idAlumno !== id));
      return true;
    } catch (e) {
      Alert.alert('Error', 'No se pudo eliminar el alumno.');
      return false;
    }
  }, [baseUrl]);

  useEffect(() => { listar(); }, [listar]);

  const value = useMemo(() => ({
    alumnos, loading, error, baseUrl, setBaseUrl, listar, agregar, eliminar
  }), [alumnos, loading, error, baseUrl, listar, agregar, eliminar]);

  return <AlumnoContext.Provider value={value}>{children}</AlumnoContext.Provider>;
};

export function useAlumnos() {
  const ctx = useContext(AlumnoContext);
  if (!ctx) throw new Error('useAlumnos debe usarse dentro de AlumnoProvider');
  return ctx;
}
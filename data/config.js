window.M2 = window.M2 || {};

M2.config = {
  curso: '2026-27',
  // Dirección del servidor de la Práctica (Cloudflare Worker, ver scripts/servidor/INSTRUCCIONES.md),
  // por ejemplo 'https://practica-mates2.<tu-subdominio>.workers.dev'. Vacía: la Práctica aparece desactivada.
  practicaURL: 'https://practica-mates2.josejmaruce.workers.dev'
};

M2.bloques = [
  { id: 'algebra', nombre: 'Álgebra', icono: 'matrix', temas: ['Matrices', 'Determinantes', 'Sistemas'] },
  { id: 'analisis', nombre: 'Análisis', icono: 'chart', temas: ['Límites', 'Derivadas', 'Aplicaciones de la derivada', 'Integrales'] },
  { id: 'geometria', nombre: 'Geometría', icono: 'cube', temas: ['Vectores', 'Rectas y planos', 'Distancias y ángulos'] },
  { id: 'probabilidad', nombre: 'Probabilidad', icono: 'dice', temas: ['Probabilidad condicionada', 'Probabilidad total y Bayes', 'Distribución normal'] }
];

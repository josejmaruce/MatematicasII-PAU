window.M2 = window.M2 || {};
M2.listado = M2.listado || [];

// Temas del bloque de Análisis (orden de aparición en la web y en el PDF).
M2.temasAnalisis = [
  { id: 'limites', nombre: 'Límites' },
  { id: 'continuidad', nombre: 'Continuidad y derivabilidad' },
  { id: 'tangente', nombre: 'Derivadas y recta tangente' },
  { id: 'parametros', nombre: 'Cálculo de parámetros' },
  { id: 'teoremas', nombre: 'Teoremas: Bolzano, Rolle y valor medio' },
  { id: 'estudio', nombre: 'Estudio y representación de funciones' },
  { id: 'optimizacion', nombre: 'Optimización' },
  { id: 'primitivas', nombre: 'Primitivas y teorema fundamental' },
  { id: 'areas', nombre: 'Integral definida y áreas' }
];

// Series de ejercicios. El número de cada ejercicio es el del dosier original y no debe cambiarse.
// Los problemas de las PAU 2024–2026 continúan la numeración del dosier que les corresponde.
M2.series = {
  cd: { nombre: 'Dosier de continuidad, derivabilidad y aplicaciones' },
  int: { nombre: 'Dosier de integrales' }
};

// Formato compacto de cada ejercicio:
//   n: número, f: convocatoria, t: tema, e: enunciado, p: [[letra, texto, puntos?]], i: idea,
//   s: [[letra, [pasos], resultado]], d: [puntos débiles], sr: serie (si difiere de la de la lista), id: id fijo (opcional)
M2.listar = function (serieLista, items) {
  items.forEach(it => {
    const serie = it.sr || serieLista;
    M2.listado.push({
    id: it.id || `${serie}-${it.n}`,
    serie,
    num: it.n,
    fuente: it.f,
    nota: it.nota || null,
    tema: it.t,
    bloque: 'analisis',
    enunciado: it.e || '',
    partes: (it.p || []).map(([letra, texto, puntos]) => ({ letra, texto, puntos })),
    idea: it.i,
    solucion: (it.s || []).map(([letra, pasos, resultado]) => ({ letra, pasos, resultado })),
    debiles: it.d || [],
    claves: it.claves || null
    });
  });
};

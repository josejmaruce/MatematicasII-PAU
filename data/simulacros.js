window.M2 = window.M2 || {};

// Simulacros: cada apartado referencia problemas del banco (data/problemas.js) por su id.
// No se asigna nota: la corrección es una revisión guiada con soluciones, criterios y errores típicos.
M2.simulacros = [
  {
    id: 'pau-2026-junio',
    titulo: 'PAU Junio 2026',
    subtitulo: 'Propuesta oficial · Castilla y León',
    duracion: 90,
    indicaciones: [
      'Responde a un máximo de cuatro problemas: el obligatorio (apartado 3) y uno de cada uno de los otros tres apartados.',
      'Calculadora científica no programable.',
      'Deben figurar explícitamente las operaciones no triviales.',
      'Respuestas numéricas exactas o con tres dígitos decimales.',
      'Se descuentan 0,1 puntos por falta de ortografía a partir de la tercera.'
    ],
    apartados: [
      { nombre: 'Apartado 1', problemas: [{ etiqueta: '1A', ref: 'pau26j-1a' }, { etiqueta: '1B', ref: 'pau26j-1b' }] },
      { nombre: 'Apartado 2', problemas: [{ etiqueta: '2A', ref: 'pau26j-2a' }, { etiqueta: '2B', ref: 'pau26j-2b' }] },
      { nombre: 'Apartado 3', obligatorio: true, problemas: [{ etiqueta: '3', ref: 'pau26j-3' }] },
      { nombre: 'Apartado 4', problemas: [{ etiqueta: '4A', ref: 'pau26j-4a' }, { etiqueta: '4B', ref: 'pau26j-4b' }] }
    ]
  },
  {
    id: 'pau-2025-junio',
    titulo: 'PAU Junio 2025',
    subtitulo: 'Propuesta oficial · Castilla y León',
    duracion: 90,
    indicaciones: [
      'Responde a un máximo de cuatro problemas: el obligatorio (apartado 2) y uno de cada uno de los otros tres apartados.',
      'Calculadora no programable.',
      'Deben figurar explícitamente las operaciones no triviales.',
      'Se descuentan 0,1 puntos por falta de ortografía a partir de la tercera.'
    ],
    apartados: [
      { nombre: 'Apartado 1', problemas: [{ etiqueta: '1A', ref: 'alg-2025j-1a' }, { etiqueta: '1B', ref: 'alg-2025j-1b' }] },
      { nombre: 'Apartado 2', obligatorio: true, problemas: [{ etiqueta: '2', ref: 'ana-2025j-2' }] },
      { nombre: 'Apartado 3', problemas: [{ etiqueta: '3A', ref: 'geo-2025j-3a' }, { etiqueta: '3B', ref: 'pau25j-3b' }] },
      { nombre: 'Apartado 4', problemas: [{ etiqueta: '4A', ref: 'pau25j-4a' }, { etiqueta: '4B', ref: 'pau25j-4b' }] }
    ]
  }
];

// Comprobaciones generales que se añaden a la autorrevisión de cada problema.
M2.revisionGeneral = [
  'He escrito las operaciones no triviales (se pueden seguir mis cálculos).',
  'He justificado las conclusiones citando teoremas o propiedades.',
  'He respondido exactamente a lo que pregunta cada apartado.',
  'He usado notación correcta y he dado los resultados exactos o con 3 decimales.'
];

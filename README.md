# Mates II · PAU Castilla y León

Web para preparar Matemáticas II (2.º Bachillerato): tests, banco de problemas resueltos, simulacros con revisión guiada (sin nota) y guía de errores típicos según los informes de los tribunales.

- Web estática: HTML, CSS y JavaScript sin dependencias ni compilación.
- Fórmulas con KaTeX (se carga desde CDN).
- Sin cuentas: el progreso de cada estudiante se guarda solo en su navegador (`localStorage`).
- Excepción: la sección **Práctica** usa un código anónimo por alumno y guarda los resultados en un repositorio privado de GitHub a través de un Cloudflare Worker; el profesor los ve en `#/profesor` (ver `scripts/servidor/INSTRUCCIONES.md`).

## Estructura

```
index.html              Página única (la navegación va por #/rutas)
assets/css/styles.css   Diseño (tema claro/oscuro, responsive)
assets/js/app.js        Lógica: rutas, tests, problemas, simulacros, progreso
data/config.js          Curso, fecha de la PAU y bloques
data/tests/*.js         Tests por bloque (teoría y práctica; niveles fácil, medio y difícil; 10 preguntas cada uno)
data/analisis/*.js      Listado de Análisis: dosieres (numeración original); los problemas de las
                        PAU 2024–2026 continúan la numeración de su dosier (derivadas desde el 177,
                        integrales desde el 104). Enunciado, idea, resolución y puntos débiles
data/analisis/graficas.js  Gráficas de GeoGebra: esbozos de funciones y resolución gráfica de áreas (recinto sombreado)
data/problemas.js       Problemas de otros bloques usados por los simulacros
listado.html            Versión imprimible del listado (solo enunciados): listado.html?serie=cd | ?serie=int
descargas/              PDF que descarga el alumnado: problemas-funciones.pdf y problemas-integrales.pdf, cada uno con su índice (se generan con scripts/generar-pdf.ps1)
assets/img/             Icono de la web y fondo vectorial de la portada
                        (fondo.svg se genera con: node scripts/generar-fondo.js)
data/simulacros.js      Simulacros con revisión guiada (referencian problemas del banco por su id)
data/examenes/*.js      Exámenes de la PAU de Matemáticas II 2017–2026 (Castilla y León), solo enunciados,
                        copiados de las propuestas oficiales de la USAL, con enlace a sus criterios
data/errores.js         Errores frecuentes por bloque
data/practica/ejercicios.js  Práctica: 40 plantillas (límites, derivadas, críticos, inflexión), con una versión distinta por alumno
assets/js/practica*.js  Práctica: acceso por código, intérprete de expresiones, corrector y gráficas de progreso
assets/js/profesor.js   Panel del profesor (#/profesor)
scripts/servidor/       Cloudflare Worker que guarda los resultados en un repositorio privado de GitHub, e instrucciones
scripts/probar-practica.js  Comprueba todas las versiones de los ejercicios: node scripts/probar-practica.js
privado/                Códigos de acceso con nombres del alumnado (no se sube: está en .gitignore)
examens_ejercicios/     PDFs originales (no se publican en la web)
```

## Añadir contenido

Todo el contenido está en `data/`. Las fórmulas se escriben en LaTeX entre `$…$` (en línea) o `$$…$$` (centradas). Cada archivo usa `t\`…\`` (String.raw), así que las barras se escriben una sola vez: `t\`$\frac{1}{2}$\``.

**Problema nuevo** (en `data/problemas.js`):

```js
{
  id: 'ana-2027j-2a', bloque: 'analisis', tema: 'Integrales', fuente: 'Junio 2027',
  enunciado: t`Sea $f(x) = x e^x$.`,
  partes: [{ letra: 'a', texto: t`Calcular $\int_0^1 f(x)\,dx$.`, puntos: '1' }],
  pistas: ['Integración por partes.'],
  solucion: [{ letra: 'a', pasos: [t`$u = x$, $dv = e^x dx$…`], resultado: t`$1$` }],
  claves: ['Detallar la integración por partes.']
}
```

`claves` es lo que mira el corrector: aparece en la resolución y como lista de autorrevisión en los simulacros.

**Pregunta de test** (en `data/tests/<bloque>.js`): de opción múltiple (`opciones` y `correcta`, empezando en 0; el orden se baraja al mostrarlas, así que las explicaciones no deben decir «la opción A») o numérica (`tipo: 'numerica'`, `respuesta`, `tolerancia`). Cada test lleva `bloque`, `tipo` (`teoria`/`practica`), `nivel` (`facil`/`medio`/`dificil`) y `tema`.

**Simulacro** (en `data/simulacros.js`): lista de apartados con los `ref` de los problemas del banco.

**Examen de la PAU** (en `data/examenes/<año>.js`): `{ id, anio, conv, propuesta, examen, criterios, indicaciones, bloques }`. `examen` y `criterios` son los nombres de los PDF en `https://usal.es/files/acceso/`. Cada bloque (Opción A, Apartado 2…) tiene `ej: [{ n, b, e, p: [[letra, texto, puntos]], pt }]`. En los textos, `**negrita**`, líneas con `- ` para listas y una línea en blanco para separar párrafos. Si la convocatoria ya es un simulacro con revisión guiada, basta `simulacro: '<id>'`.

**Ejercicio del listado de Análisis** (en `data/analisis/`): formato compacto `{ n, f, t, e, p, i, s, d }` (número, convocatoria, tema, enunciado, apartados, idea, solución y puntos débiles). El número `n` es el del dosier original y no debe cambiarse. Tras modificar el listado, regenera los dos PDF:

```bash
powershell -ExecutionPolicy Bypass -File scripts\generar-pdf.ps1
```

## Versión de los archivos

En `index.html` y `listado.html`, los enlaces a los archivos propios llevan `?v=…` (por ejemplo `app.js?v=20260917`). Tras cualquier cambio, sube ese número en todos los enlaces: así el navegador (y Teams) descargan la versión nueva en lugar de usar una copia guardada.

## Probar en local

```bash
python -m http.server 8080
```

Y abrir http://localhost:8080.

## Publicar en GitHub Pages

1. Crear un repositorio en GitHub (por ejemplo `mates2-pau`) y subir esta carpeta.
2. En el repositorio: Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
3. La web quedará en `https://<usuario>.github.io/mates2-pau/`.

## Añadirla a Teams

En el canal del grupo: **+** (Añadir una pestaña) → **Sitio web** → pegar la URL de GitHub Pages → nombre «Mates II PAU». Para un simulacro concreto se puede enlazar su dirección directa (por ejemplo `…/#/simulacro/pau-2026-junio`) en una Tarea.

## Banco de Álgebra (diciembre de 2026)

94 ejercicios en `data/algebra/banco.js`, agrupados en siete temas. Incluye ideas, resoluciones, puntos débiles y enlaces a los originales. Descargar en `descargas/problemas-algebra.pdf` o imprimir `listado.html?serie=alg`. Alcance y comprobación de convocatorias: `FUENTES-ALGEBRA.md` y `data/algebra/cobertura.json`.

## Práctica con panel del profesor (diciembre de 2026)

Sección *Práctica* (`#/practica`): 40 ejercicios de límites con L'Hôpital, derivadas compuestas, puntos críticos y puntos de inflexión, en niveles básico, medio y avanzado. Cada alumno recibe una versión distinta de cada ejercicio (mismos pasos, otros números).
- El alumno entra con un código anónimo y escribe sus respuestas, que se corrigen al momento.
- Tiene dos intentos por ejercicio, con una pista tras el primero, y gráficas de progreso.
- Cada intento se guarda en un repositorio privado de GitHub mediante un Cloudflare Worker (`scripts/servidor/worker.js`).
- El profesor lo consulta en `#/profesor` con su usuario y contraseña.

Puesta en marcha: `scripts/servidor/INSTRUCCIONES.md`. Mientras `practicaURL` esté vacío en `data/config.js`, la sección aparece desactivada.

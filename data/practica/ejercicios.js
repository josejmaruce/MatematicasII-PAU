window.M2 = window.M2 || {};
M2.practica = M2.practica || {};

// Práctica con corrección automática: límites con L'Hôpital, derivadas compuestas,
// puntos críticos y puntos de inflexión. 40 plantillas en tres niveles.
//
// Cada plantilla tiene una lista de parámetros (al menos 24 combinaciones) y una función `gen`
// que construye el ejercicio concreto. Cada alumno recibe una «variante» (su posición en la lista
// de alumnos del panel): dos alumnos distintos nunca tienen la misma versión de un ejercicio
// mientras la clase no supere el número de combinaciones de la plantilla.
//
// Campos que rellena el alumno:
//   valor     → un número o expresión sin x (1/2, e^2, ln(2), inf, -inf, no existe)
//   expresion → una función de x; se compara con la solución en varios puntos de `dominio`
//   lista     → varios valores separados por punto y coma; «ninguno» si no hay
// `sol` usa la misma sintaxis que el alumno; `ver` es la solución en LaTeX.
// `verif` solo lo usa scripts/probar-practica.js para comprobar cada variante numéricamente.
//
// IMPORTANTE: una vez que el alumnado ha empezado, no cambies los identificadores, el orden de
// `params` ni las fórmulas de una plantilla: cambiaría el ejercicio que ya tiene asignado cada uno.

M2.practica.temas = [
  { id: 'limites', nombre: "Límites con L'Hôpital" },
  { id: 'derivadas', nombre: 'Derivadas compuestas' },
  { id: 'criticos', nombre: 'Puntos críticos y extremos' },
  { id: 'inflexion', nombre: 'Puntos de inflexión' }
];

M2.practica.niveles = [
  { id: 'bajo', nombre: 'Básico' },
  { id: 'medio', nombre: 'Medio' },
  { id: 'avanzado', nombre: 'Avanzado' }
];

(function () {
const t = String.raw;

/* ------------------------------ Utilidades ------------------------------ */

const rango = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const prod = (...listas) => listas.reduce((acc, l) => acc.flatMap(x => l.map(y => x.concat([y]))), [[]]);
const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));

// Fracción simplificada: { s: '3/2' (para el corrector), tex: '\tfrac{3}{2}' }
function fr(p, q) {
  if (q < 0) { p = -p; q = -q; }
  const g = mcd(p, q) || 1;
  p /= g; q /= g;
  if (q === 1) return { s: String(p), tex: String(p) };
  return { s: `${p}/${q}`, tex: `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}` };
}
// Coeficiente delante de una expresión: 1·x → x, -1·x → -x, 3·x → 3x
const co = (c, v) => (c === 1 ? v : c === -1 ? '-' + v : `${c}${v}`);
// Suma de términos [[coef, 'x^2'], …] con signos bien puestos (vale para LaTeX y para el corrector)
function poli(terms) {
  let s = '';
  terms.forEach(([c, v]) => {
    if (!c) return;
    const abs = Math.abs(c);
    const cuerpo = v ? (abs === 1 ? v : `${abs}${v}`) : String(abs);
    s += s ? (c < 0 ? '-' : '+') + cuerpo : (c < 0 ? '-' : '') + cuerpo;
  });
  return s || '0';
}
const L0 = t`\displaystyle\lim_{x\to 0}`;
const L1 = t`\displaystyle\lim_{x\to 1}`;
const LI = t`\displaystyle\lim_{x\to +\infty}`;
const LH = t`\overset{\text{L'H}}{=}`;
const I00 = t`\left(\tfrac00\right)`;
const III = t`\left(\tfrac\infty\infty\right)`;
const lim = (sol, ver) => [{ tipo: 'valor', etiqueta: 'Valor del límite', sol, ver }];
const der = (sol, ver, dominio) => [{ tipo: 'expresion', etiqueta: "$f'(x)=$", sol, ver, dominio }];
const lista = (etiqueta, rol, valores, ver) => ({ tipo: 'lista', etiqueta, rol, sol: valores, ver: valores.length ? ver : 'no tiene' });
const MAX = 'Máximos relativos ($x$)';
const MIN = 'Mínimos relativos ($x$)';
const PI = 'Puntos de inflexión ($x$)';
const trig = { sen: { tex: t`\sin`, d: 'cos', dtex: t`\cos`, signo: 1 }, cos: { tex: t`\cos`, d: 'sen', dtex: t`\sin`, signo: -1 } };

/* --------------------- Resoluciones detalladas (P y I) --------------------- */
// Cada función devuelve { html, info }. `html` es la resolución paso a paso de la versión del
// alumno (derivadas, sustituciones y tabla de signos). `info` guarda las mismas cuentas en número
// para que scripts/probar-practica.js compruebe que todo lo que se escribe es correcto.

const nn = v => (Number.isInteger(v) ? String(v) : String(Math.round(v * 1000) / 1000).replace('.', '{,}'));
const pa = v => (v < 0 ? `(${v})` : `${v}`);
const aprox = v => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : t`\approx ${String(Math.round(v * 1000) / 1000).replace('.', '{,}')}`);
const xm = v => (v === 0 ? 'x' : v < 0 ? `x+${-v}` : `x-${v}`);            // x - v
const fac = v => (v === 0 ? 'x' : `(${xm(v)})`);
const cc = c => (c === 1 ? '' : String(c));                                // coeficiente delante de un paréntesis
const conE = (k, ex) => (ex === 0 ? String(k) : co(k, `e^{${ex}}`));        // k·e^ex
const paso = (titulo, cuerpo) => `<p class="pr-paso"><strong>${titulo}</strong> ${cuerpo}</p>`;
const vinetas = items => `<ul class="pr-lista">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
const conclusion = txt => `<p class="pr-conclusion"><strong>Conclusión.</strong> ${txt}</p>`;
const MAXR = '<strong>máximo relativo</strong>', MINR = '<strong>mínimo relativo</strong>';
const NEG = { x: -Infinity, tex: t`-\infty` }, POS = { x: Infinity, tex: t`+\infty` }, CERO = { x: 0, tex: '0' };
const pt = (x, tex) => ({ x, tex });

// Sustitución en un polinomio: [[coef, exponente], …] en x → «2\cdot(-1)^{3}-6\cdot(-1)^{2}+…»
function subPoli(terms, x) {
  let s = '';
  terms.forEach(([c, k]) => {
    if (!c) return;
    const base = k === 0 ? '' : k === 1 ? pa(x) : `${pa(x)}^{${k}}`;
    const abs = Math.abs(c);
    const cuerpo = k === 0 ? String(abs) : abs === 1 ? base : `${abs}\\cdot ${base}`;
    s += s ? (c < 0 ? '-' : '+') + cuerpo : (c < 0 ? '-' : '') + cuerpo;
  });
  return s || '0';
}
const evalPoli = (terms, x) => terms.reduce((s, [c, k]) => s + c * Math.pow(x, k), 0);
const texPoli = terms => poli(terms.map(([c, k]) => [c, k === 0 ? '' : k === 1 ? 'x' : `x^${k}`]));

// Valor de prueba dentro de un tramo: un entero si cabe (el más cercano al centro); si no, el punto medio.
function prueba(a, b) {
  if (a === -Infinity) return Math.floor(b) - 1;
  if (b === Infinity) return Math.ceil(a) + 1 - (Number.isInteger(a) ? 0 : 0);
  let mejor = null;
  for (let k = Math.floor(a) + 1; k < b; k++) if (k > a && (mejor === null || Math.abs(k - (a + b) / 2) < Math.abs(mejor - (a + b) / 2))) mejor = k;
  if (mejor !== null) return mejor;
  // Sin enteros dentro: el decimal más corto cercano al centro (0,4 mejor que 0,375).
  const medio = (a + b) / 2;
  return [10, 100, 1000].map(k => Math.round(medio * k) / k).find(v => v > a && v < b) || medio;
}

// Tabla de signos de f' (monotonía) o de f'' (curvatura).
function tabla({ ini, fin, cortes, filas, total, tipo, nota }) {
  const bordes = [ini].concat(cortes, [fin]);
  const tramos = bordes.slice(0, -1).map((b, i) => [b, bordes[i + 1]]);
  const ps = tramos.map(([a, b]) => prueba(a.x, b.x));
  const sg = v => (v > 0 ? '$+$' : '$-$');
  const mono = tipo === 'monotonia';
  const fila = (cab, celdas) => `<tr><th scope="row">${cab}</th>${celdas.map(c => `<td>${c}</td>`).join('')}</tr>`;
  const que = mono ? "f'" : "f''";
  return `${nota ? `<p class="pr-paso">${nota}</p>` : ''}<div class="pr-tabla-wrap"><table class="pr-tabla">
    <thead><tr><th scope="col">Tramo</th>${tramos.map(([a, b]) => `<th scope="col">$\\left(${a.tex},\\ ${b.tex}\\right)$</th>`).join('')}</tr></thead>
    <tbody>
      ${fila('Valor de prueba', ps.map(p => `$x=${nn(p)}$`))}
      ${filas.map(f => fila(`Signo de $${f.tex}$`, ps.map(p => sg(f.f(p))))).join('')}
      ${fila(`$${que}$ en el valor de prueba`, ps.map(p => `$${que}(${nn(p)})${aprox(total(p)).startsWith('\\approx') ? '' : '='}${aprox(total(p))}$`))}
      ${fila(`Signo de $${que}$`, ps.map(p => `<strong>${sg(total(p))}</strong>`))}
      ${fila(mono ? '$f$' : 'Curvatura de $f$', ps.map(p => (total(p) > 0 ? (mono ? 'crece $\\nearrow$' : 'convexa $\\cup$') : (mono ? 'decrece $\\searrow$' : 'cóncava $\\cap$'))))}
    </tbody></table></div>`;
}

const R = {};

R.P01 = (a, c) => {
  const A = a * a, terms = [[1, 3], [-3 * A, 1], [c, 0]];
  const f = x => evalPoli(terms, x), fp = x => 3 * x * x - 3 * A, f2 = x => 6 * x;
  const y1 = 2 * a ** 3 + c, y2 = -2 * a ** 3 + c;
  const html = [
    paso('1. Primera derivada.', t`Derivamos término a término: $(x^3)'=3x^2$ y $\left(-${3 * A}x\right)'=-${3 * A}$${c ? t`; la constante $${c}$ tiene derivada $0$` : ''}. Por tanto, $f'(x)=3x^2-${3 * A}$.`),
    paso('2. Puntos críticos.', t`Igualamos la derivada a cero: $3x^2-${3 * A}=0\iff x^2=${A}\iff x=\pm\sqrt{${A}}=\pm${a}$. Hay dos puntos críticos: $x=-${a}$ y $x=${a}$.`),
    paso('3a. Criterio de la segunda derivada.', t`Volvemos a derivar: $f''(x)=6x$. Sustituimos cada punto crítico:`),
    vinetas([t`$f''(-${a})=6\cdot(-${a})=-${6 * a}<0$, luego en $x=-${a}$ hay un ${MAXR}.`,
      t`$f''(${a})=6\cdot ${a}=${6 * a}>0$, luego en $x=${a}$ hay un ${MINR}.`]),
    paso('Ordenadas.', 'Sustituimos en $f$:'),
    vinetas([t`$f(-${a})=${subPoli(terms, -a)}=${y1}$`, t`$f(${a})=${subPoli(terms, a)}=${y2}$`]),
    paso('3b. Tabla de monotonía.', t`Factorizamos: $f'(x)=3(x+${a})(x-${a})$. Los puntos críticos dividen la recta en tres tramos; en cada uno elegimos un valor de prueba y estudiamos el signo de $f'$:`),
    tabla({ ini: NEG, fin: POS, cortes: [pt(-a, `-${a}`), pt(a, `${a}`)], filas: [{ tex: `x+${a}`, f: x => x + a }, { tex: `x-${a}`, f: x => x - a }], total: fp, tipo: 'monotonia' }),
    conclusion(t`$f$ crece en $(-\infty,-${a})$, decrece en $(-${a},${a})$ y crece en $(${a},+\infty)$. Hay un ${MAXR} en $(-${a},\ ${y1})$ y un ${MINR} en $(${a},\ ${y2})$.`)
  ].join('');
  return { html, info: { f, fp, f2, puntos: [{ x: -a, y: y1, d2: -6 * a }, { x: a, y: y2, d2: 6 * a }] } };
};

R.P02 = (a, b) => {
  const s = a + b, p = a * b, terms = [[2, 3], [-3 * s, 2], [6 * p, 1]], t2 = [[12, 1], [-6 * s, 0]];
  const f = x => evalPoli(terms, x), fp = x => 6 * x * x - 6 * s * x + 6 * p, f2 = x => evalPoli(t2, x);
  const ya = f(a), yb = f(b), D = (b - a) ** 2;
  const der = [t`$(2x^3)'=6x^2$`];
  if (s) der.push(t`$\left(${co(-3 * s, 'x^2')}\right)'=${co(-6 * s, 'x')}$`);
  if (p) der.push(t`$\left(${co(6 * p, 'x')}\right)'=${6 * p}$`);
  const html = [
    paso('1. Primera derivada.', t`Derivamos término a término: ${der.join(', ')}. Por tanto, $f'(x)=${texPoli([[6, 2], [-6 * s, 1], [6 * p, 0]])}$.`),
    paso('2. Puntos críticos.', t`Igualamos a cero y dividimos entre $6$: $${texPoli([[1, 2], [-s, 1], [p, 0]])}=0$. Es una ecuación de segundo grado: $\Delta=${pa(-s)}^2-4\cdot ${pa(p)}=${D}$, $\sqrt{\Delta}=${b - a}$ y $x=\dfrac{${s}\pm ${b - a}}{2}$, es decir, $x=${a}$ o $x=${b}$.`),
    paso('3a. Criterio de la segunda derivada.', t`Volvemos a derivar: $f''(x)=${texPoli(t2)}$. Sustituimos cada punto crítico:`),
    vinetas([t`$f''(${a})=${subPoli(t2, a)}=${f2(a)}<0$, luego en $x=${a}$ hay un ${MAXR}.`,
      t`$f''(${b})=${subPoli(t2, b)}=${f2(b)}>0$, luego en $x=${b}$ hay un ${MINR}.`]),
    paso('Ordenadas.', 'Sustituimos en $f$:'),
    vinetas([t`$f(${a})=${subPoli(terms, a)}=${ya}$`, t`$f(${b})=${subPoli(terms, b)}=${yb}$`]),
    paso('3b. Tabla de monotonía.', t`Factorizamos: $f'(x)=6${fac(a)}${fac(b)}$. Estudiamos el signo de $f'$ en cada tramo con un valor de prueba:`),
    tabla({ ini: NEG, fin: POS, cortes: [pt(a, `${a}`), pt(b, `${b}`)], filas: [{ tex: xm(a), f: x => x - a }, { tex: xm(b), f: x => x - b }], total: fp, tipo: 'monotonia' }),
    conclusion(t`$f$ crece en $(-\infty,${a})$, decrece en $(${a},${b})$ y crece en $(${b},+\infty)$. Hay un ${MAXR} en $(${a},\ ${ya})$ y un ${MINR} en $(${b},\ ${yb})$.`)
  ].join('');
  return { html, info: { f, fp, f2, puntos: [{ x: a, y: ya, d2: f2(a) }, { x: b, y: yb, d2: f2(b) }] } };
};

R.P03 = (a, c) => {
  const A = a * a, terms = [[1, 4], [-2 * A, 2], [c, 0]], t2 = [[12, 2], [-4 * A, 0]];
  const f = x => evalPoli(terms, x), fp = x => 4 * x ** 3 - 4 * A * x, f2 = x => evalPoli(t2, x);
  const y0 = c, ya = c - a ** 4;
  const html = [
    paso('1. Primera derivada.', t`Derivamos término a término: $(x^4)'=4x^3$ y $\left(-${2 * A}x^2\right)'=-${4 * A}x$${c ? t`; la constante $${c}$ tiene derivada $0$` : ''}. Por tanto, $f'(x)=4x^3-${4 * A}x$.`),
    paso('2. Puntos críticos.', t`Igualamos a cero y sacamos factor común $4x$: $4x^3-${4 * A}x=4x\left(x^2-${A}\right)=4x(x+${a})(x-${a})=0$. Se anula si $x=0$ o si $x^2=${A}$, es decir, $x=-${a}$, $x=0$ y $x=${a}$.`),
    paso('3a. Criterio de la segunda derivada.', t`Volvemos a derivar: $f''(x)=12x^2-${4 * A}$. Sustituimos cada punto crítico:`),
    vinetas([t`$f''(-${a})=${subPoli(t2, -a)}=${12 * A}-${4 * A}=${8 * A}>0$, luego en $x=-${a}$ hay un ${MINR}.`,
      t`$f''(0)=12\cdot 0^2-${4 * A}=-${4 * A}<0$, luego en $x=0$ hay un ${MAXR}.`,
      t`$f''(${a})=${subPoli(t2, a)}=${12 * A}-${4 * A}=${8 * A}>0$, luego en $x=${a}$ hay un ${MINR}.`]),
    paso('Ordenadas.', 'Sustituimos en $f$:'),
    vinetas([t`$f(-${a})=${subPoli(terms, -a)}=${ya}$`, t`$f(0)=${y0}$`, t`$f(${a})=${subPoli(terms, a)}=${ya}$`]),
    paso('3b. Tabla de monotonía.', t`Con $f'(x)=4x(x+${a})(x-${a})$ estudiamos el signo en los cuatro tramos:`),
    tabla({ ini: NEG, fin: POS, cortes: [pt(-a, `-${a}`), pt(0, '0'), pt(a, `${a}`)], filas: [{ tex: '4x', f: x => x }, { tex: `x+${a}`, f: x => x + a }, { tex: `x-${a}`, f: x => x - a }], total: fp, tipo: 'monotonia' }),
    conclusion(t`$f$ decrece en $(-\infty,-${a})$, crece en $(-${a},0)$, decrece en $(0,${a})$ y crece en $(${a},+\infty)$. Hay dos <strong>mínimos relativos</strong>, en $(-${a},\ ${ya})$ y en $(${a},\ ${ya})$, y un ${MAXR} en $(0,\ ${y0})$.`)
  ].join('');
  return { html, info: { f, fp, f2, puntos: [{ x: -a, y: ya, d2: 8 * A }, { x: 0, y: y0, d2: -4 * A }, { x: a, y: ya, d2: 8 * A }] } };
};

R.P04 = (b, c) => {
  const bx = co(b, 'x'), x0 = fr(-1, b), X0 = -1 / b;
  const uno = t`1${b > 0 ? '+' : '-'}${co(Math.abs(b), 'x')}`, dos = t`2${b > 0 ? '+' : '-'}${co(Math.abs(b), 'x')}`;
  const f = x => c * x * Math.exp(b * x), fp = x => c * (1 + b * x) * Math.exp(b * x), f2 = x => c * b * (2 + b * x) * Math.exp(b * x);
  const y = -c / (b * Math.E), yv = fr(-c, b), d2 = c * b / Math.E, esMin = b > 0;
  const html = [
    paso('1. Primera derivada.', t`Es un producto, $u=${co(c, 'x')}$ y $v=e^{${bx}}$, con $u'=${c}$ y $v'=${b}e^{${bx}}$ (regla de la cadena). Aplicando $(uv)'=u'v+uv'$: $f'(x)=${co(c, `e^{${bx}}`)}+${co(c, 'x')}\cdot ${pa(b)}e^{${bx}}=${cc(c)}\left(${uno}\right)e^{${bx}}$.`),
    paso('2. Puntos críticos.', t`La exponencial nunca se anula ($e^{${bx}}>0$), así que $f'(x)=0\iff ${uno}=0\iff x=${x0.tex}$.`),
    paso('3a. Criterio de la segunda derivada.', t`Derivamos $f'(x)=${cc(c)}\left(${uno}\right)e^{${bx}}$, otra vez como producto: $f''(x)=${cc(c)}\left[${b}e^{${bx}}+\left(${uno}\right)\cdot ${pa(b)}e^{${bx}}\right]=${c * b}\left(${dos}\right)e^{${bx}}$. Sustituimos $x=${x0.tex}$ (ahí $${bx}=-1$):`),
    vinetas([t`$f''\left(${x0.tex}\right)=${c * b}\cdot(2-1)\cdot e^{-1}=\dfrac{${c * b}}{e}${esMin ? '>0' : '<0'}$, luego en $x=${x0.tex}$ hay un ${esMin ? MINR : MAXR}.`]),
    paso('Ordenada.', t`$f\left(${x0.tex}\right)=${co(c, '')}${c === 1 ? '' : '\\cdot '}\left(${x0.tex}\right)\cdot e^{-1}=${yv.tex}\,e^{-1}\approx ${nn(y)}$.`),
    paso('3b. Tabla de monotonía.', ''),
    tabla({ ini: NEG, fin: POS, cortes: [pt(X0, x0.tex)], filas: [{ tex: uno, f: x => 1 + b * x }], total: fp, tipo: 'monotonia',
      nota: t`Como $e^{${bx}}>0$${c > 1 ? t` y $${c}>0$` : ''}, el signo de $f'$ es el de $${uno}$:` }),
    conclusion(esMin
      ? t`$f$ decrece en $\left(-\infty,${x0.tex}\right)$ y crece en $\left(${x0.tex},+\infty\right)$. Hay un ${MINR} en $\left(${x0.tex},\ ${yv.tex}\,e^{-1}\right)$ y no hay máximos.`
      : t`$f$ crece en $\left(-\infty,${x0.tex}\right)$ y decrece en $\left(${x0.tex},+\infty\right)$. Hay un ${MAXR} en $\left(${x0.tex},\ ${yv.tex}\,e^{-1}\right)$ y no hay mínimos.`)
  ].join('');
  return { html, info: { f, fp, f2, puntos: [{ x: X0, y, d2 }] } };
};

R.P05 = (a, c) => {
  const ax = co(a, 'x'), x0 = fr(2, a), X0 = 2 / a;
  const f = x => c * x * x * Math.exp(-a * x), fp = x => c * x * (2 - a * x) * Math.exp(-a * x), f2 = x => c * (a * a * x * x - 4 * a * x + 2) * Math.exp(-a * x);
  const y = 4 * c / (a * a) * Math.exp(-2), yv = fr(4 * c, a * a);
  const html = [
    paso('1. Primera derivada.', t`Es un producto, $u=${co(c, 'x^2')}$ y $v=e^{-${ax}}$, con $u'=${co(2 * c, 'x')}$ y $v'=-${co(a, '')}e^{-${ax}}$. Aplicando $(uv)'=u'v+uv'$: $f'(x)=${co(2 * c, 'x')}e^{-${ax}}-${co(a * c, 'x^2')}e^{-${ax}}=${cc(c)}x\left(2-${ax}\right)e^{-${ax}}$.`),
    paso('2. Puntos críticos.', t`Como $e^{-${ax}}>0$: $f'(x)=0\iff x\left(2-${ax}\right)=0\iff x=0$ o $x=${x0.tex}$.`),
    paso('3a. Criterio de la segunda derivada.', t`Escribimos $f'(x)=${cc(c)}\left(2x-${co(a, 'x^2')}\right)e^{-${ax}}$ y derivamos como producto: $f''(x)=${cc(c)}\left[\left(2-${co(2 * a, 'x')}\right)e^{-${ax}}+\left(2x-${co(a, 'x^2')}\right)\cdot\left(-${a}\right)e^{-${ax}}\right]=${cc(c)}\left(${poli([[a * a, 'x^2'], [-4 * a, 'x'], [2, '']])}\right)e^{-${ax}}$. Sustituimos:`),
    vinetas([t`$f''(0)=${cc(c)}${c === 1 ? '' : '\\cdot '}(0-0+2)\cdot e^{0}=${2 * c}>0$, luego en $x=0$ hay un ${MINR}.`,
      t`$f''\left(${x0.tex}\right)=${cc(c)}${c === 1 ? '' : '\\cdot '}\left(${a * a}\cdot\tfrac{4}{${a * a}}-${4 * a}\cdot ${x0.tex}+2\right)e^{-2}=${cc(c)}${c === 1 ? '' : '\\cdot '}(4-8+2)\,e^{-2}=-${2 * c}e^{-2}<0$, luego en $x=${x0.tex}$ hay un ${MAXR}.`]),
    paso('Ordenadas.', t`$f(0)=0$ y $f\left(${x0.tex}\right)=${co(c, '')}${c === 1 ? '' : '\\cdot '}\left(${x0.tex}\right)^2e^{-2}=${yv.tex}\,e^{-2}\approx ${nn(y)}$.`),
    paso('3b. Tabla de monotonía.', ''),
    tabla({ ini: NEG, fin: POS, cortes: [pt(0, '0'), pt(X0, x0.tex)], filas: [{ tex: 'x', f: x => x }, { tex: `2-${ax}`, f: x => 2 - a * x }], total: fp, tipo: 'monotonia',
      nota: t`Como $e^{-${ax}}>0$${c > 1 ? t` y $${c}>0$` : ''}, el signo de $f'$ es el de $x\left(2-${ax}\right)$:` }),
    conclusion(t`$f$ decrece en $(-\infty,0)$, crece en $\left(0,${x0.tex}\right)$ y decrece en $\left(${x0.tex},+\infty\right)$. Hay un ${MINR} en $(0,\ 0)$ y un ${MAXR} en $\left(${x0.tex},\ ${yv.tex}\,e^{-2}\right)$.`)
  ].join('');
  return { html, info: { f, fp, f2, puntos: [{ x: 0, y: 0, d2: 2 * c }, { x: X0, y, d2: -2 * c * Math.exp(-2) }] } };
};

R.P06 = (a, n) => {
  const ln = t`\ln(${co(a, 'x')})`, xn = n === 1 ? 'x' : `x^{${n}}`, dn = n === 1 ? '1' : `${n}x^{${n - 1}}`;
  const ex = n === 1 ? 'e' : `e^{1/${n}}`, x0 = a === 1 ? ex : t`\dfrac{${ex}}{${a}}`, X0 = Math.exp(1 / n) / a;
  const f = x => Math.log(a * x) / x ** n, fp = x => (1 - n * Math.log(a * x)) / x ** (n + 1);
  const f2 = x => (-n - (n + 1) * (1 - n * Math.log(a * x))) / x ** (n + 2);
  const y = a ** n / (n * Math.E), yT = t`\dfrac{${a ** n}}{${n === 1 ? '' : n}e}`;
  const html = [
    paso('1. Primera derivada.', t`Es un cociente. El numerador $${ln}$ tiene derivada $${a === 1 ? '' : t`\dfrac{${a}}{${co(a, 'x')}}=`}\dfrac1x$ y el denominador $${xn}$ tiene derivada $${dn}$. Con $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$: $f'(x)=\dfrac{\frac1x\cdot ${xn}-${ln}\cdot ${dn}}{x^{${2 * n}}}$. ${n === 1 ? '' : t`Sacando factor común $x^{${n - 1}}$ en el numerador y simplificando: `}$f'(x)=\dfrac{1-${co(n, ln)}}{x^{${n + 1}}}$.`),
    paso('2. Puntos críticos.', t`El dominio es $x>0$, donde el denominador $x^{${n + 1}}$ es positivo. $f'(x)=0\iff 1-${co(n, ln)}=0\iff ${ln}=${fr(1, n).tex}\iff ${a === 1 ? '' : t`${co(a, 'x')}=${ex}\iff `}x=${x0}\approx ${nn(X0)}$.`),
    paso('3a. Criterio de la segunda derivada.', t`Escribimos $f'(x)=\left(1-${co(n, ln)}\right)x^{-${n + 1}}$ y derivamos como producto: $f''(x)=-\dfrac{${n}}{x}\cdot x^{-${n + 1}}+\left(1-${co(n, ln)}\right)\cdot\left(-${n + 1}\right)x^{-${n + 2}}=\dfrac{-${n}-${n + 1}\left(1-${co(n, ln)}\right)}{x^{${n + 2}}}$.`),
    vinetas([t`En $x=${x0}$ se cumple $1-${co(n, ln)}=0$, así que $f''\left(${x0}\right)=\dfrac{-${n}-${n + 1}\cdot 0}{\left(${x0}\right)^{${n + 2}}}=\dfrac{-${n}}{\left(${x0}\right)^{${n + 2}}}<0$ (el denominador es positivo). Hay un ${MAXR}.`]),
    paso('Ordenada.', t`$f\left(${x0}\right)=\dfrac{\ln\left(${ex}\right)}{\left(${x0}\right)^{${n}}}=\dfrac{${fr(1, n).tex}}{\left(${x0}\right)^{${n}}}=${yT}\approx ${nn(y)}$.`),
    paso('3b. Tabla de monotonía.', ''),
    tabla({ ini: CERO, fin: POS, cortes: [pt(X0, x0)], filas: [{ tex: `1-${co(n, ln)}`, f: x => 1 - n * Math.log(a * x) }], total: fp, tipo: 'monotonia',
      nota: t`Como $x>0$, el denominador $x^{${n + 1}}$ es positivo y el signo de $f'$ es el de $1-${co(n, ln)}$:` }),
    conclusion(t`$f$ crece en $\left(0,${x0}\right)$ y decrece en $\left(${x0},+\infty\right)$. Hay un ${MAXR} en $\left(${x0},\ ${yT}\right)$ y no hay mínimos.`)
  ].join('');
  return { html, info: { f, fp, f2, puntos: [{ x: X0, y, d2: -n / X0 ** (n + 2) }] } };
};

R.P07 = (m, M) => {
  const q = -(m + M) - 2, r = m * M + m + M + 2;
  const pol = [[1, 2], [q, 1], [r, 0]], dp = [[1, 2], [q + 2, 1], [q + r, 0]], d2 = [[1, 2], [q + 4, 1], [2 * q + r + 2, 0]];
  const f = x => evalPoli(pol, x) * Math.exp(x), fp = x => evalPoli(dp, x) * Math.exp(x), f2 = x => evalPoli(d2, x) * Math.exp(x);
  const k1 = M - m + 2, k2 = m - M + 2;
  const html = [
    paso('1. Primera derivada.', t`Es un producto, $u=${texPoli(pol)}$ y $v=e^{x}$, con $u'=${texPoli([[2, 1], [q, 0]])}$ y $v'=e^{x}$. Aplicando $(uv)'=u'v+uv'$: $f'(x)=\left(${texPoli([[2, 1], [q, 0]])}\right)e^{x}+\left(${texPoli(pol)}\right)e^{x}=\left(${texPoli(dp)}\right)e^{x}$.`),
    paso('2. Puntos críticos.', t`Como $e^{x}>0$, $f'(x)=0\iff ${texPoli(dp)}=0$. Ecuación de segundo grado: $\Delta=${pa(q + 2)}^2-4\cdot ${pa(q + r)}=${(M - m) ** 2}$, $\sqrt{\Delta}=${M - m}$ y $x=\dfrac{${m + M}\pm ${M - m}}{2}$, es decir, $x=${m}$ o $x=${M}$. Por tanto, $f'(x)=${fac(m)}${fac(M)}e^{x}$.`),
    paso('3a. Criterio de la segunda derivada.', t`$f'(x)=\left(${texPoli(dp)}\right)e^{x}$ es otro producto: $f''(x)=\left(${texPoli([[2, 1], [q + 2, 0]])}\right)e^{x}+\left(${texPoli(dp)}\right)e^{x}=\left(${texPoli(d2)}\right)e^{x}$. Sustituimos:`),
    vinetas([t`$f''(${m})=\left(${subPoli(d2, m)}\right)e^{${m}}=${conE(m - M, m)}<0$, luego en $x=${m}$ hay un ${MAXR}.`,
      t`$f''(${M})=\left(${subPoli(d2, M)}\right)e^{${M}}=${conE(M - m, M)}>0$, luego en $x=${M}$ hay un ${MINR}.`]),
    paso('Ordenadas.', 'Sustituimos en $f$:'),
    vinetas([t`$f(${m})=\left(${subPoli(pol, m)}\right)e^{${m}}=${conE(k1, m)}\approx ${nn(k1 * Math.exp(m))}$`,
      t`$f(${M})=\left(${subPoli(pol, M)}\right)e^{${M}}=${conE(k2, M)}\approx ${nn(k2 * Math.exp(M))}$`]),
    paso('3b. Tabla de monotonía.', ''),
    tabla({ ini: NEG, fin: POS, cortes: [pt(m, `${m}`), pt(M, `${M}`)], filas: [{ tex: xm(m), f: x => x - m }, { tex: xm(M), f: x => x - M }], total: fp, tipo: 'monotonia',
      nota: t`Como $e^{x}>0$, el signo de $f'$ es el de $${fac(m)}${fac(M)}$:` }),
    conclusion(t`$f$ crece en $(-\infty,${m})$, decrece en $(${m},${M})$ y crece en $(${M},+\infty)$. Hay un ${MAXR} en $\left(${m},\ ${conE(k1, m)}\right)$ y un ${MINR} en $\left(${M},\ ${conE(k2, M)}\right)$.`)
  ].join('');
  return { html, info: { f, fp, f2, puntos: [{ x: m, y: k1 * Math.exp(m), d2: (m - M) * Math.exp(m) }, { x: M, y: k2 * Math.exp(M), d2: (M - m) * Math.exp(M) }] } };
};

R.P08 = (a, c) => {
  const ax = co(a, 'x'), x0 = fr(3, a), X0 = 3 / a;
  const f = x => c * x ** 3 * Math.exp(-a * x), fp = x => c * x * x * (3 - a * x) * Math.exp(-a * x);
  const f2 = x => c * x * (a * a * x * x - 6 * a * x + 6) * Math.exp(-a * x);
  const y = 27 * c / a ** 3 * Math.exp(-3), yv = fr(27 * c, a ** 3), d2v = fr(-9 * c, a);
  const html = [
    paso('1. Primera derivada.', t`Es un producto, $u=${co(c, 'x^3')}$ y $v=e^{-${ax}}$, con $u'=${co(3 * c, 'x^2')}$ y $v'=-${co(a, '')}e^{-${ax}}$. Aplicando $(uv)'=u'v+uv'$: $f'(x)=${co(3 * c, 'x^2')}e^{-${ax}}-${co(a * c, 'x^3')}e^{-${ax}}=${cc(c)}x^2\left(3-${ax}\right)e^{-${ax}}$.`),
    paso('2. Puntos críticos.', t`Como $e^{-${ax}}>0$: $f'(x)=0\iff x^2\left(3-${ax}\right)=0\iff x=0$ (raíz doble) o $x=${x0.tex}$.`),
    paso('3a. Criterio de la segunda derivada.', t`Escribimos $f'(x)=${cc(c)}\left(3x^2-${co(a, 'x^3')}\right)e^{-${ax}}$ y derivamos como producto: $f''(x)=${cc(c)}\left[\left(6x-${co(3 * a, 'x^2')}\right)e^{-${ax}}+\left(3x^2-${co(a, 'x^3')}\right)\cdot\left(-${a}\right)e^{-${ax}}\right]=${cc(c)}x\left(${poli([[a * a, 'x^2'], [-6 * a, 'x'], [6, '']])}\right)e^{-${ax}}$. Sustituimos:`),
    vinetas([t`$f''\left(${x0.tex}\right)=${cc(c)}${c === 1 ? '' : '\\cdot '}${x0.tex}\cdot\left(${a * a}\cdot\left(${x0.tex}\right)^2-${6 * a}\cdot ${x0.tex}+6\right)e^{-3}=${cc(c)}${c === 1 ? '' : '\\cdot '}${x0.tex}\cdot(9-18+6)\,e^{-3}=${d2v.tex}\,e^{-3}<0$, luego en $x=${x0.tex}$ hay un ${MAXR}.`,
      t`$f''(0)=0$: con la segunda derivada <strong>no se puede decidir</strong> qué pasa en $x=0$. Lo resolvemos con la tabla.`]),
    paso('Ordenada.', t`$f\left(${x0.tex}\right)=${co(c, '')}${c === 1 ? '' : '\\cdot '}\left(${x0.tex}\right)^3e^{-3}=${yv.tex}\,e^{-3}\approx ${nn(y)}$.`),
    paso('3b. Tabla de monotonía.', ''),
    tabla({ ini: NEG, fin: POS, cortes: [pt(0, '0'), pt(X0, x0.tex)], filas: [{ tex: 'x^2', f: x => x * x }, { tex: `3-${ax}`, f: x => 3 - a * x }], total: fp, tipo: 'monotonia',
      nota: t`Como $e^{-${ax}}>0$${c > 1 ? t` y $${c}>0$` : ''}, el signo de $f'$ es el de $x^2\left(3-${ax}\right)$. El factor $x^2$ nunca es negativo:` }),
    conclusion(t`$f$ crece en $(-\infty,0)$ y en $\left(0,${x0.tex}\right)$, y decrece en $\left(${x0.tex},+\infty\right)$. En $x=0$ la derivada se anula pero <strong>no cambia de signo</strong>: no es un extremo. Hay un ${MAXR} en $\left(${x0.tex},\ ${yv.tex}\,e^{-3}\right)$ y no hay mínimos.`)
  ].join('');
  return { html, info: { f, fp, f2, puntos: [{ x: 0, y: 0, d2: 0 }, { x: X0, y, d2: -9 * c / a * Math.exp(-3) }] } };
};

/* Puntos de inflexión */

const inflexionFin = (txt) => conclusion(txt);

R.I01 = (a, b) => {
  const terms = [[1, 3], [-3 * a, 2], [b, 1], [1, 0]], t1 = [[3, 2], [-6 * a, 1], [b, 0]], t2 = [[6, 1], [-6 * a, 0]];
  const f = x => evalPoli(terms, x), fp = x => evalPoli(t1, x), f2 = x => evalPoli(t2, x), y = f(a);
  const html = [
    paso('1. Primera derivada.', t`Término a término: $f'(x)=${texPoli(t1)}$.`),
    paso('2. Segunda derivada.', t`Volvemos a derivar: $f''(x)=${texPoli(t2)}$.`),
    paso('3. Candidatos.', t`$f''(x)=0\iff ${texPoli(t2)}=0\iff 6x=${6 * a}\iff x=${a}$.`),
    paso('4. Tabla de curvatura.', t`Estudiamos el signo de $f''(x)=6${fac(a)}$ a cada lado de $x=${a}$:`),
    tabla({ ini: NEG, fin: POS, cortes: [pt(a, `${a}`)], filas: [{ tex: xm(a), f: x => x - a }], total: f2, tipo: 'curvatura' }),
    paso('5. Ordenada.', t`$f(${a})=${subPoli(terms, a)}=${y}$.`),
    inflexionFin(t`$f''$ cambia de signo en $x=${a}$ (además, $f'''(x)=6\neq 0$): hay un <strong>punto de inflexión en $(${a},\ ${y})$</strong>. $f$ es cóncava en $(-\infty,${a})$ y convexa en $(${a},+\infty)$.`)
  ].join('');
  return { html, info: { f, fp, f2, inflexion: [{ x: a, y }] } };
};

R.I02 = (a, c) => {
  const A = a * a, terms = [[1, 4], [-6 * A, 2], [c, 0]];
  const f = x => evalPoli(terms, x), fp = x => 4 * x ** 3 - 12 * A * x, f2 = x => 12 * x * x - 12 * A, y = c - 5 * a ** 4;
  const html = [
    paso('1. Primera derivada.', t`Término a término: $f'(x)=4x^3-${12 * A}x$.`),
    paso('2. Segunda derivada.', t`Volvemos a derivar: $f''(x)=12x^2-${12 * A}$.`),
    paso('3. Candidatos.', t`$f''(x)=0\iff 12x^2=${12 * A}\iff x^2=${A}\iff x=\pm${a}$. Factorizado: $f''(x)=12(x+${a})(x-${a})$.`),
    paso('4. Tabla de curvatura.', ''),
    tabla({ ini: NEG, fin: POS, cortes: [pt(-a, `-${a}`), pt(a, `${a}`)], filas: [{ tex: `x+${a}`, f: x => x + a }, { tex: `x-${a}`, f: x => x - a }], total: f2, tipo: 'curvatura' }),
    paso('5. Ordenadas.', ''),
    vinetas([t`$f(-${a})=${subPoli(terms, -a)}=${y}$`, t`$f(${a})=${subPoli(terms, a)}=${y}$`]),
    inflexionFin(t`$f''$ cambia de signo en los dos puntos: hay <strong>puntos de inflexión en $(-${a},\ ${y})$ y $(${a},\ ${y})$</strong>. $f$ es convexa en $(-\infty,-${a})$, cóncava en $(-${a},${a})$ y convexa en $(${a},+\infty)$.`)
  ].join('');
  return { html, info: { f, fp, f2, inflexion: [{ x: -a, y }, { x: a, y }] } };
};

R.I03 = (a, c) => {
  const ax = co(a, 'x'), x0 = fr(-2, a), X0 = -2 / a;
  const uno = t`1${a > 0 ? '+' : '-'}${co(Math.abs(a), 'x')}`, dos = t`2${a > 0 ? '+' : '-'}${co(Math.abs(a), 'x')}`;
  const f = x => c * x * Math.exp(a * x), fp = x => c * (1 + a * x) * Math.exp(a * x), f2 = x => c * a * (2 + a * x) * Math.exp(a * x);
  const y = -2 * c / a * Math.exp(-2), yv = fr(-2 * c, a);
  const filas = [{ tex: dos, f: x => 2 + a * x }];
  if (c * a < 0) filas.unshift({ tex: String(c * a), f: () => c * a });
  const html = [
    paso('1. Primera derivada.', t`Producto, con $u=${co(c, 'x')}$ y $v=e^{${ax}}$: $f'(x)=${co(c, `e^{${ax}}`)}+${co(c, 'x')}\cdot ${pa(a)}e^{${ax}}=${cc(c)}\left(${uno}\right)e^{${ax}}$.`),
    paso('2. Segunda derivada.', t`Otra vez como producto: $f''(x)=${cc(c)}\left[${a}e^{${ax}}+\left(${uno}\right)\cdot ${pa(a)}e^{${ax}}\right]=${c * a}\left(${dos}\right)e^{${ax}}$.`),
    paso('3. Candidatos.', t`Como $e^{${ax}}>0$: $f''(x)=0\iff ${dos}=0\iff x=${x0.tex}$.`),
    paso('4. Tabla de curvatura.', ''),
    tabla({ ini: NEG, fin: POS, cortes: [pt(X0, x0.tex)], filas, total: f2, tipo: 'curvatura',
      nota: t`Como $e^{${ax}}>0$, el signo de $f''$ es el de $${c * a}\left(${dos}\right)$:` }),
    paso('5. Ordenada.', t`$f\left(${x0.tex}\right)=${co(c, '')}${c === 1 ? '' : '\\cdot '}\left(${x0.tex}\right)e^{-2}=${yv.tex}\,e^{-2}\approx ${nn(y)}$.`),
    inflexionFin(t`$f''$ cambia de signo en $x=${x0.tex}$: hay un <strong>punto de inflexión en $\left(${x0.tex},\ ${yv.tex}\,e^{-2}\right)$</strong>.`)
  ].join('');
  return { html, info: { f, fp, f2, inflexion: [{ x: X0, y }] } };
};

R.I04 = (a, c) => {
  const s = 2 * a, raiz = Math.sqrt(s), exacta = Number.isInteger(raiz);
  const vT = exacta ? t`\tfrac{1}{${raiz}}` : t`\tfrac{1}{\sqrt{${s}}}`, X0 = 1 / raiz, ex = t`e^{-${co(a, 'x^2')}}`;
  const f = x => c * Math.exp(-a * x * x), fp = x => -2 * a * c * x * Math.exp(-a * x * x), f2 = x => 2 * a * c * (2 * a * x * x - 1) * Math.exp(-a * x * x);
  const y = c * Math.exp(-0.5);
  const html = [
    paso('1. Primera derivada.', t`Regla de la cadena: $f'(x)=${co(c, ex)}\cdot\left(-${co(2 * a, 'x')}\right)=-${co(2 * a * c, 'x')}\,${ex}$.`),
    paso('2. Segunda derivada.', t`Producto de $-${co(2 * a * c, 'x')}$ y $${ex}$: $f''(x)=-${2 * a * c}\,${ex}-${co(2 * a * c, 'x')}\cdot\left(-${co(2 * a, 'x')}\right)${ex}=${2 * a * c}\left(${co(2 * a, 'x^2')}-1\right)${ex}$.`),
    paso('3. Candidatos.', t`Como $${ex}>0$: $f''(x)=0\iff ${co(2 * a, 'x^2')}-1=0\iff x^2=${fr(1, 2 * a).tex}\iff x=\pm${vT}\approx\pm ${nn(X0)}$.`),
    paso('4. Tabla de curvatura.', ''),
    tabla({ ini: NEG, fin: POS, cortes: [pt(-X0, `-${vT}`), pt(X0, vT)], filas: [{ tex: `${co(2 * a, 'x^2')}-1`, f: x => 2 * a * x * x - 1 }], total: f2, tipo: 'curvatura',
      nota: t`Como $${2 * a * c}\,${ex}>0$, el signo de $f''$ es el de $${co(2 * a, 'x^2')}-1$:` }),
    paso('5. Ordenadas.', t`$f\left(\pm${vT}\right)=${co(c, '')}${c === 1 ? '' : '\\cdot '}e^{-${a}\cdot ${fr(1, 2 * a).tex}}=${co(c, 'e^{-1/2}')}\approx ${nn(y)}$.`),
    inflexionFin(t`$f''$ cambia de signo en los dos puntos: hay <strong>puntos de inflexión en $\left(-${vT},\ ${co(c, 'e^{-1/2}')}\right)$ y $\left(${vT},\ ${co(c, 'e^{-1/2}')}\right)$</strong>.`)
  ].join('');
  return { html, info: { f, fp, f2, inflexion: [{ x: -X0, y }, { x: X0, y }] } };
};

R.I05 = (a, c) => {
  const A = a * a, den = t`(x^2+${A})`;
  const f = x => Math.log(x * x + A) + c, fp = x => 2 * x / (x * x + A), f2 = x => 2 * (A - x * x) / (x * x + A) ** 2;
  const y = Math.log(2 * A) + c, yT = c ? t`\ln ${2 * A}+${c}` : t`\ln ${2 * A}`;
  const html = [
    paso('1. Primera derivada.', t`$(\ln u)'=\dfrac{u'}{u}$ con $u=x^2+${A}$: $f'(x)=\dfrac{2x}{x^2+${A}}$${c ? t` (la constante $${c}$ desaparece)` : ''}.`),
    paso('2. Segunda derivada.', t`Regla del cociente: $f''(x)=\dfrac{2\cdot(x^2+${A})-2x\cdot 2x}{${den}^2}=\dfrac{${2 * A}-2x^2}{${den}^2}=\dfrac{2(${A}-x^2)}{${den}^2}$.`),
    paso('3. Candidatos.', t`El denominador es siempre positivo, así que $f''(x)=0\iff ${A}-x^2=0\iff x=\pm${a}$.`),
    paso('4. Tabla de curvatura.', ''),
    tabla({ ini: NEG, fin: POS, cortes: [pt(-a, `-${a}`), pt(a, `${a}`)], filas: [{ tex: `${A}-x^2`, f: x => A - x * x }], total: f2, tipo: 'curvatura',
      nota: t`Como el denominador es positivo, el signo de $f''$ es el de $${A}-x^2$:` }),
    paso('5. Ordenadas.', t`$f(\pm${a})=\ln\left(${A}+${A}\right)${c ? '+' + c : ''}=${yT}\approx ${nn(y)}$.`),
    inflexionFin(t`$f''$ cambia de signo en los dos puntos: hay <strong>puntos de inflexión en $\left(-${a},\ ${yT}\right)$ y $\left(${a},\ ${yT}\right)$</strong>. $f$ es cóncava en $(-\infty,-${a})$, convexa en $(-${a},${a})$ y cóncava en $(${a},+\infty)$.`)
  ].join('');
  return { html, info: { f, fp, f2, inflexion: [{ x: -a, y }, { x: a, y }] } };
};

R.I06 = (a, c) => {
  const ln = t`\ln(${co(a, 'x')})`, x0 = a === 1 ? 'e^{-3/2}' : t`\dfrac{e^{-3/2}}{${a}}`, X0 = Math.exp(-1.5) / a;
  const f = x => c * x * x * Math.log(a * x), fp = x => c * (2 * x * Math.log(a * x) + x), f2 = x => c * (2 * Math.log(a * x) + 3);
  const y = -1.5 * c * X0 * X0, yv = fr(-3 * c, 2 * a * a);
  const html = [
    paso('1. Primera derivada.', t`Producto de $${co(c, 'x^2')}$ y $${ln}$ (cuya derivada es $${a === 1 ? '' : t`\dfrac{${a}}{${co(a, 'x')}}=`}\dfrac1x$): $f'(x)=${cc(c)}\left(2x\,${ln}+x^2\cdot\dfrac1x\right)=${cc(c)}\left(2x\,${ln}+x\right)$.`),
    paso('2. Segunda derivada.', t`$f''(x)=${cc(c)}\left(2${ln}+2x\cdot\dfrac1x+1\right)=${cc(c)}\left(2${ln}+3\right)$.`),
    paso('3. Candidatos.', t`$f''(x)=0\iff 2${ln}+3=0\iff ${ln}=-\tfrac32\iff ${a === 1 ? '' : t`${co(a, 'x')}=e^{-3/2}\iff `}x=${x0}\approx ${nn(X0)}$.`),
    paso('4. Tabla de curvatura.', ''),
    tabla({ ini: CERO, fin: POS, cortes: [pt(X0, x0)], filas: [{ tex: t`2${ln}+3`, f: x => 2 * Math.log(a * x) + 3 }], total: f2, tipo: 'curvatura',
      nota: c > 1 ? t`Como $${c}>0$, el signo de $f''$ es el de $2${ln}+3$ (el dominio es $x>0$):` : 'El dominio es $x>0$:' }),
    paso('5. Ordenada.', t`$f\left(${x0}\right)=${co(c, '')}${c === 1 ? '' : '\\cdot '}\left(${x0}\right)^2\cdot\left(-\tfrac32\right)=${yv.tex}\,e^{-3}\approx ${nn(y)}$.`),
    inflexionFin(t`$f''$ cambia de signo en $x=${x0}$: hay un <strong>punto de inflexión en $\left(${x0},\ ${yv.tex}\,e^{-3}\right)$</strong>. $f$ es cóncava en $\left(0,${x0}\right)$ y convexa en $\left(${x0},+\infty\right)$.`)
  ].join('');
  return { html, info: { f, fp, f2, inflexion: [{ x: X0, y }] } };
};

M2.practica.resolver = R;


const P = [

  /* ------------------------------- Límites ------------------------------- */

  { id: 'L01', tema: 'limites', nivel: 'bajo',
    params: prod(rango(2, 9), rango(1, 5)).filter(([a, b]) => a !== b),
    gen: ([a, b]) => { const v = fr(a, b); return {
      enunciado: t`Calcula $${L0}\frac{\sin(${a}x)}{${co(b, 'x')}}$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Al sustituir sale $\frac00$. Aplica L'Hôpital: deriva el numerador y el denominador por separado (no como un cociente). Recuerda que $(\sin u)'=\cos u\cdot u'$.`,
      solucion: t`$${L0}\frac{\sin(${a}x)}{${co(b, 'x')}}\ ${I00}${LH}${L0}\frac{${a}\cos(${a}x)}{${b}}=${v.tex}$`,
      verif: { tipo: 'limite', f: `sen(${a}x)/(${b}x)`, a: 0 } }; } },

  { id: 'L02', tema: 'limites', nivel: 'bajo',
    params: prod(rango(2, 7), rango(1, 5)).filter(([a, b]) => a !== b),
    gen: ([a, b]) => { const v = fr(a, b); return {
      enunciado: t`Calcula $${L0}\frac{e^{${a}x}-1}{${co(b, 'x')}}$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Indeterminación $\frac00$: aplica L'Hôpital. Recuerda que $\left(e^{u}\right)'=e^{u}\cdot u'$.`,
      solucion: t`$${L0}\frac{e^{${a}x}-1}{${co(b, 'x')}}\ ${I00}${LH}${L0}\frac{${a}e^{${a}x}}{${b}}=${v.tex}$`,
      verif: { tipo: 'limite', f: `(e^(${a}x)-1)/(${b}x)`, a: 0 } }; } },

  { id: 'L03', tema: 'limites', nivel: 'bajo',
    params: prod(rango(2, 6), rango(1, 5)),
    gen: ([n, c]) => { const v = fr(c, n); return {
      enunciado: t`Calcula $${L1}\frac{${co(c, t`\ln x`)}}{x^{${n}}-1}$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Sustituye $x=1$ para ver qué indeterminación aparece y aplica L'Hôpital. Recuerda que $(\ln x)'=\frac1x$ y $(x^n)'=n\,x^{n-1}$.`,
      solucion: t`$${L1}\frac{${co(c, t`\ln x`)}}{x^{${n}}-1}\ ${I00}${LH}${L1}\frac{${c}/x}{${n}x^{${n - 1}}}=\frac{${c}}{${n}}=${v.tex}$`,
      verif: { tipo: 'limite', f: `${c}ln(x)/(x^${n}-1)`, a: 1 } }; } },

  { id: 'L04', tema: 'limites', nivel: 'bajo',
    params: prod(rango(1, 7), rango(2, 6)).filter(([a, b]) => a !== b),
    gen: ([a, b]) => { const v = fr(a, b); return {
      enunciado: t`Calcula $${LI}\frac{${co(a, 'x')}+\ln x}{${b}x}$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Es una indeterminación $\frac\infty\infty$: L'Hôpital también se puede aplicar en este caso.`,
      solucion: t`$${LI}\frac{${co(a, 'x')}+\ln x}{${b}x}\ ${III}${LH}${LI}\frac{${a}+\frac1x}{${b}}=${v.tex}$`,
      verif: { tipo: 'limite', f: `(${a}x+ln(x))/(${b}x)`, a: 'inf' } }; } },

  { id: 'L05', tema: 'limites', nivel: 'bajo',
    params: prod(rango(2, 6), rango(1, 5)),
    gen: ([n, c]) => { const v = fr(n, c); return {
      enunciado: t`Calcula $${L1}\frac{x^{${n}}-1}{${co(c, t`\ln x`)}}$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Sustituye $x=1$: sale $\frac00$. Deriva numerador y denominador por separado y simplifica antes de sustituir.`,
      solucion: t`$${L1}\frac{x^{${n}}-1}{${co(c, t`\ln x`)}}\ ${I00}${LH}${L1}\frac{${n}x^{${n - 1}}}{${c}/x}=${L1}\frac{${n}x^{${n}}}{${c}}=${v.tex}$`,
      verif: { tipo: 'limite', f: `(x^${n}-1)/(${c}ln(x))`, a: 1 } }; } },

  { id: 'L06', tema: 'limites', nivel: 'medio',
    params: prod(rango(2, 6), rango(1, 5)),
    gen: ([a, c]) => { const v = fr(a * a, 2 * c); return {
      enunciado: t`Calcula $${L0}\frac{1-\cos(${a}x)}{${co(c, 'x^2')}}$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Tras aplicar L'Hôpital una vez vuelve a salir $\frac00$: aplícalo otra vez. Recuerda que $(\cos u)'=-\sin u\cdot u'$.`,
      solucion: t`$${L0}\frac{1-\cos(${a}x)}{${co(c, 'x^2')}}\ ${I00}${LH}${L0}\frac{${a}\sin(${a}x)}{${2 * c}x}\ ${I00}${LH}${L0}\frac{${a * a}\cos(${a}x)}{${2 * c}}=${v.tex}$`,
      verif: { tipo: 'limite', f: `(1-cos(${a}x))/(${c}x^2)`, a: 0 } }; } },

  { id: 'L07', tema: 'limites', nivel: 'medio',
    params: prod(rango(2, 6), rango(1, 5)),
    gen: ([a, c]) => { const v = fr(a * a, 2 * c); return {
      enunciado: t`Calcula $${L0}\frac{e^{${a}x}-1-${a}x}{${co(c, 'x^2')}}$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Hay que aplicar L'Hôpital dos veces. Comprueba antes de cada una que sigue siendo una indeterminación.`,
      solucion: t`$${L0}\frac{e^{${a}x}-1-${a}x}{${co(c, 'x^2')}}\ ${I00}${LH}${L0}\frac{${a}e^{${a}x}-${a}}{${2 * c}x}\ ${I00}${LH}${L0}\frac{${a * a}e^{${a}x}}{${2 * c}}=${v.tex}$`,
      verif: { tipo: 'limite', f: `(e^(${a}x)-1-${a}x)/(${c}x^2)`, a: 0 } }; } },

  { id: 'L08', tema: 'limites', nivel: 'medio',
    params: prod(rango(2, 6), rango(1, 5)),
    gen: ([a, c]) => { const v = fr(a * a, c); return {
      enunciado: t`Calcula $${L0}\frac{e^{${a}x}+e^{-${a}x}-2}{${co(c, 'x^2')}}$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Dos veces L'Hôpital. Cuidado con el signo al derivar una exponencial con exponente negativo: $\left(e^{-u}\right)'=-u'\,e^{-u}$.`,
      solucion: t`$${L0}\frac{e^{${a}x}+e^{-${a}x}-2}{${co(c, 'x^2')}}\ ${I00}${LH}${L0}\frac{${a}e^{${a}x}-${a}e^{-${a}x}}{${2 * c}x}\ ${I00}${LH}${L0}\frac{${a * a}e^{${a}x}+${a * a}e^{-${a}x}}{${2 * c}}=${v.tex}$`,
      verif: { tipo: 'limite', f: `(e^(${a}x)+e^(-${a}x)-2)/(${c}x^2)`, a: 0 } }; } },

  { id: 'L09', tema: 'limites', nivel: 'medio',
    params: prod(rango(1, 4), rango(1, 4), rango(2, 3)),
    gen: ([a, b, c]) => { const v = fr(a + b, c); return {
      enunciado: t`Calcula $${L0}\frac{e^{${co(a, 'x')}}-e^{-${co(b, 'x')}}}{\sin(${c}x)}$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Indeterminación $\frac00$: aplica L'Hôpital. Cuidado con el signo al derivar la exponencial con exponente negativo.`,
      solucion: t`$${L0}\frac{e^{${co(a, 'x')}}-e^{-${co(b, 'x')}}}{\sin(${c}x)}\ ${I00}${LH}${L0}\frac{${co(a, '')}e^{${co(a, 'x')}}+${co(b, '')}e^{-${co(b, 'x')}}}{${c}\cos(${c}x)}=\frac{${a + b}}{${c}}=${v.tex}$`,
      verif: { tipo: 'limite', f: `(e^(${a}x)-e^(-${b}x))/sen(${c}x)`, a: 0 } }; } },

  { id: 'L10', tema: 'limites', nivel: 'medio',
    params: prod(rango(1, 6), rango(1, 4)),
    gen: ([a, b]) => { const v = fr(-a * a, 2 * b); const ax = co(a, 'x'), bx = co(b, 'x'); return {
      enunciado: t`Calcula $${L0}\frac{\cos(${ax})-1}{x\sin(${bx})}$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Dos veces L'Hôpital. El denominador es un producto: derívalo con $(uv)'=u'v+uv'$.`,
      solucion: t`$${L0}\frac{\cos(${ax})-1}{x\sin(${bx})}\ ${I00}${LH}${L0}\frac{-${co(a, '')}\sin(${ax})}{\sin(${bx})+${co(b, '')}x\cos(${bx})}\ ${I00}${LH}${L0}\frac{-${a * a}\cos(${ax})}{${2 * b}\cos(${bx})-${b * b}x\sin(${bx})}=${v.tex}$`,
      verif: { tipo: 'limite', f: `(cos(${a}x)-1)/(x sen(${b}x))`, a: 0 } }; } },

  { id: 'L11', tema: 'limites', nivel: 'avanzado',
    params: prod(rango(2, 9), rango(1, 3)),
    gen: ([a, c]) => ({
      enunciado: t`Calcula $${LI}${co(c, 'x')}\,\sin\!\left(\frac{${a}}{x}\right)$.`,
      campos: lim(String(a * c), `$${a * c}$`),
      pista: t`Es una indeterminación $\infty\cdot0$. Escríbela como cociente (el factor $x$ pasa al denominador como $\frac1x$) y aplica L'Hôpital.`,
      solucion: t`$${LI}\frac{${c}\sin(${a}/x)}{1/x}\ ${I00}${LH}${LI}\frac{${c}\cos(${a}/x)\cdot\left(-\frac{${a}}{x^2}\right)}{-\frac{1}{x^2}}=${LI}${a * c}\cos\frac{${a}}{x}=${a * c}$`,
      verif: { tipo: 'limite', f: `${c}x sen(${a}/x)`, a: 'inf' } }) },

  { id: 'L12', tema: 'limites', nivel: 'avanzado',
    params: prod(rango(2, 6), rango(1, 5)),
    gen: ([a, b]) => { const v = fr(a * b, 2); return {
      enunciado: t`Calcula $${L0}\left(\frac{${b}}{x}-\frac{${a * b}}{e^{${a}x}-1}\right)$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Es $\infty-\infty$. Haz la resta con denominador común: obtendrás $\frac00$ y podrás aplicar L'Hôpital (dos veces).`,
      solucion: t`$\frac{${b}}{x}-\frac{${a * b}}{e^{${a}x}-1}=\frac{${b}\left(e^{${a}x}-1-${a}x\right)}{x\left(e^{${a}x}-1\right)}\ ${I00}\overset{\text{L'H}}{\to}\frac{${b}\left(${a}e^{${a}x}-${a}\right)}{e^{${a}x}-1+${a}xe^{${a}x}}\ ${I00}\overset{\text{L'H}}{\to}\frac{${a * a * b}e^{${a}x}}{${2 * a}e^{${a}x}+${a * a}xe^{${a}x}}\to\frac{${a * a * b}}{${2 * a}}=${v.tex}$`,
      verif: { tipo: 'limite', f: `${b}/x-${a * b}/(e^(${a}x)-1)`, a: 0 } }; } },

  { id: 'L13', tema: 'limites', nivel: 'avanzado',
    params: prod(rango(1, 6), rango(1, 4)),
    gen: ([a, b]) => { const v = fr(2 * a, b * b); const bx = co(b, 'x'); return {
      enunciado: t`Calcula $${L0}\frac{\ln\left(1+${co(a, 'x^2')}\right)}{1-\cos(${bx})}$.`,
      campos: lim(v.s, `$${v.tex}$`),
      pista: t`Tras la primera aplicación de L'Hôpital sigue saliendo $\frac00$. Simplifica la fracción antes de volver a derivar.`,
      solucion: t`$${L0}\frac{\ln(1+${co(a, 'x^2')})}{1-\cos(${bx})}${LH}${L0}\frac{${2 * a}x}{(1+${co(a, 'x^2')})\,${co(b, '')}\sin(${bx})}${LH}${L0}\frac{${2 * a}}{${2 * a * b}x\sin(${bx})+(1+${co(a, 'x^2')})${co(b * b, t`\cos(${bx})`)}}=\frac{${2 * a}}{${b * b}}=${v.tex}$`,
      verif: { tipo: 'limite', f: `ln(1+${a}x^2)/(1-cos(${b}x))`, a: 0 } }; } },

  { id: 'L14', tema: 'limites', nivel: 'avanzado',
    params: prod(rango(1, 6), rango(1, 4)),
    gen: ([a, b]) => { const v = fr(a, b); const ex = b === 1 ? '1/x' : t`\frac{1}{${b}x}`; return {
      enunciado: t`Calcula $${L0}\left(1+${co(a, 'x')}\right)^{${ex}}$.`,
      campos: lim(`e^(${v.s})`, `$e^{${v.tex}}$`),
      pista: t`Es $1^\infty$. Llama $L$ al límite, toma logaritmos ($\ln L$ es el límite de un cociente) y aplica L'Hôpital. Al final, $L=e^{\ln L}$.`,
      solucion: t`$\ln L=${L0}\frac{\ln(1+${co(a, 'x')})}{${co(b, 'x')}}\ ${I00}${LH}${L0}\frac{${a}}{${b}(1+${co(a, 'x')})}=${v.tex}\ \Rightarrow\ L=e^{${v.tex}}$`,
      verif: { tipo: 'limite', f: `(1+${a}x)^(1/(${b}x))`, a: 0 } }; } },

  /* ------------------------- Derivadas compuestas ------------------------- */

  { id: 'D01', tema: 'derivadas', nivel: 'bajo',
    params: prod(rango(2, 5), rango(1, 5), rango(3, 6)).filter((p, i) => i % 2 === 0),
    gen: ([a, b, n]) => ({
      enunciado: t`Deriva $f(x)=(${a}x^2+${b})^{${n}}$.`,
      campos: der(`${2 * a * n}x(${a}x^2+${b})^${n - 1}`, t`$f'(x)=${2 * a * n}x\,(${a}x^2+${b})^{${n - 1}}$`, [-1, 1]),
      pista: t`Regla de la cadena: deriva la potencia y multiplica por la derivada de lo de dentro, $(u^n)'=n\,u^{n-1}\cdot u'$.`,
      solucion: t`$f'(x)=${n}(${a}x^2+${b})^{${n - 1}}\cdot ${2 * a}x=${2 * a * n}x\,(${a}x^2+${b})^{${n - 1}}$`,
      verif: { tipo: 'derivada', f: `(${a}x^2+${b})^${n}` } }) },

  { id: 'D02', tema: 'derivadas', nivel: 'bajo',
    params: prod(['sen', 'cos'], rango(2, 9), rango(1, 3)),
    gen: ([fn, a, c]) => { const T = trig[fn]; const k = T.signo * a * c; return {
      enunciado: t`Deriva $f(x)=${co(c, T.tex)}(${a}x)$.`,
      campos: der(`${k}${T.d}(${a}x)`, t`$f'(x)=${k}${T.dtex}(${a}x)$`, [-3, 3]),
      pista: t`Regla de la cadena: $(\sin u)'=\cos u\cdot u'$ y $(\cos u)'=-\sin u\cdot u'$.`,
      solucion: t`$f'(x)=${c === 1 ? '' : c + '\\cdot '}${T.signo < 0 ? '(-' : ''}${T.dtex}(${a}x)${T.signo < 0 ? ')' : ''}\cdot ${a}=${k}${T.dtex}(${a}x)$`,
      verif: { tipo: 'derivada', f: `${c}${fn}(${a}x)` } }; } },

  { id: 'D03', tema: 'derivadas', nivel: 'bajo',
    params: prod([1, 2, 3, 4, -1, -2, -3, -4], rango(0, 3)),
    gen: ([k, d]) => { const ex = poli([[k, 'x^2'], [d, 'x']]); const de = poli([[2 * k, 'x'], [d, '']]); return {
      enunciado: t`Deriva $f(x)=e^{${ex}}$.`,
      campos: der(`(${de})e^(${ex})`, t`$f'(x)=${d ? `(${de})` : de}\,e^{${ex}}$`, [-1, 1]),
      pista: t`$\left(e^{u}\right)'=e^{u}\cdot u'$: la exponencial se queda igual y se multiplica por la derivada del exponente.`,
      solucion: t`$f'(x)=e^{${ex}}\cdot(${de})$`,
      verif: { tipo: 'derivada', f: `e^(${ex})` } }; } },

  { id: 'D04', tema: 'derivadas', nivel: 'bajo',
    params: prod(rango(2, 5), rango(1, 9)),
    gen: ([a, b]) => ({
      enunciado: t`Deriva $f(x)=\ln(${a}x^2+${b})$.`,
      campos: der(`${2 * a}x/(${a}x^2+${b})`, t`$f'(x)=\dfrac{${2 * a}x}{${a}x^2+${b}}$`, [-3, 3]),
      pista: t`$(\ln u)'=\dfrac{u'}{u}$.`,
      solucion: t`$f'(x)=\dfrac{1}{${a}x^2+${b}}\cdot ${2 * a}x=\dfrac{${2 * a}x}{${a}x^2+${b}}$`,
      verif: { tipo: 'derivada', f: `ln(${a}x^2+${b})` } }) },

  { id: 'D05', tema: 'derivadas', nivel: 'medio',
    params: prod(rango(1, 4), rango(1, 9)),
    gen: ([a, b]) => ({
      enunciado: t`Deriva $f(x)=\sqrt{${co(a, 'x^2')}+${b}}$.`,
      campos: der(`${a}x/sqrt(${a}x^2+${b})`, t`$f'(x)=\dfrac{${co(a, 'x')}}{\sqrt{${co(a, 'x^2')}+${b}}}$`, [-3, 3]),
      pista: t`$\left(\sqrt{u}\right)'=\dfrac{u'}{2\sqrt{u}}$.`,
      solucion: t`$f'(x)=\dfrac{${2 * a}x}{2\sqrt{${co(a, 'x^2')}+${b}}}=\dfrac{${co(a, 'x')}}{\sqrt{${co(a, 'x^2')}+${b}}}$`,
      verif: { tipo: 'derivada', f: `sqrt(${a}x^2+${b})` } }) },

  { id: 'D06', tema: 'derivadas', nivel: 'medio',
    params: prod(['cos', 'sen'], rango(1, 5), rango(1, 3)),
    gen: ([fn, a, c]) => { const T = trig[fn]; const k = 2 * a * c * T.signo; const ax = co(a, 'x'); return {
      enunciado: t`Deriva $f(x)=${co(c, T.tex)}^2(${ax})$.`,
      campos: der(`${k}sen(${a}x)cos(${a}x)`, t`$f'(x)=${k}\sin(${ax})\cos(${ax})=${co(k / 2, t`\sin`)}(${co(2 * a, 'x')})$`, [-3, 3]),
      pista: t`Es una potencia de una función trigonométrica, $\big(f(u)\big)^2$: primero la potencia, después la función y por último lo de dentro.`,
      solucion: t`$f'(x)=${c === 1 ? '' : c + '\\cdot '}2${T.tex}(${ax})\cdot\left(${T.signo < 0 ? '-' : ''}${co(a, '')}${T.dtex}(${ax})\right)=${k}\sin(${ax})\cos(${ax})$`,
      verif: { tipo: 'derivada', f: `${c}${fn}(${a}x)^2` } }; } },

  { id: 'D07', tema: 'derivadas', nivel: 'medio',
    params: prod(['sen', 'cos'], rango(1, 5), rango(1, 3)),
    gen: ([fn, a, c]) => { const T = trig[fn]; const k = T.signo * a * c; const ax = co(a, 'x'); const u = co(c, `${T.tex}(${ax})`); const up = co(c, `${fn}(${a}x)`); return {
      enunciado: t`Deriva $f(x)=e^{${u}}$.`,
      campos: der(`${k}${T.d}(${a}x)e^(${up})`, t`$f'(x)=${co(k, T.dtex)}(${ax})\,e^{${u}}$`, [-3, 3]),
      pista: t`$\left(e^{u}\right)'=e^{u}\cdot u'$, donde $u$ es todo el exponente.`,
      solucion: t`$f'(x)=e^{${u}}\cdot ${k < 0 ? '(' : ''}${co(k, T.dtex)}(${ax})${k < 0 ? ')' : ''}$`,
      verif: { tipo: 'derivada', f: `e^(${up})` } }; } },

  { id: 'D08', tema: 'derivadas', nivel: 'medio',
    params: prod(rango(1, 4), rango(1, 6)),
    gen: ([a, c]) => { const ax = co(a, 'x'); return {
      enunciado: t`Deriva $f(x)=${co(c, t`\ln`)}\left(\cos(${ax})\right)$ para $|x|<\frac{\pi}{${2 * a}}$.`,
      campos: der(`-${a * c}tg(${a}x)`, t`$f'(x)=-${a * c}\tan(${ax})$`, [-1.3 / a, 1.3 / a]),
      pista: t`$(\ln u)'=\dfrac{u'}{u}$, con $u$ el coseno. Recuerda que $(\cos v)'=-\sin v\cdot v'$.`,
      solucion: t`$f'(x)=${c === 1 ? '' : c + '\\cdot '}\dfrac{-${co(a, '')}\sin(${ax})}{\cos(${ax})}=-${a * c}\tan(${ax})$`,
      verif: { tipo: 'derivada', f: `${c}ln(cos(${a}x))` } }; } },

  { id: 'D09', tema: 'derivadas', nivel: 'avanzado',
    params: prod(['sen', 'cos'], rango(3, 5), rango(2, 5)),
    gen: ([fn, n, a]) => { const T = trig[fn]; const k = T.signo * n * a; return {
      enunciado: t`Deriva $f(x)=${T.tex}^{${n}}(${a}x)$.`,
      campos: der(`${k}${fn}(${a}x)^${n - 1}${T.d}(${a}x)`, t`$f'(x)=${k}${T.tex}^{${n - 1}}(${a}x)\,${T.dtex}(${a}x)$`, [-2, 2]),
      pista: t`Hay tres capas: la potencia, la función trigonométrica y su argumento. Multiplica las tres derivadas.`,
      solucion: t`$f'(x)=${n}${T.tex}^{${n - 1}}(${a}x)\cdot ${T.signo < 0 ? '(-' : ''}${T.dtex}(${a}x)${T.signo < 0 ? ')' : ''}\cdot ${a}=${k}${T.tex}^{${n - 1}}(${a}x)${T.dtex}(${a}x)$`,
      verif: { tipo: 'derivada', f: `${fn}(${a}x)^${n}` } }; } },

  { id: 'D10', tema: 'derivadas', nivel: 'avanzado',
    params: prod(rango(1, 5), rango(1, 5)),
    gen: ([a, b]) => ({
      enunciado: t`Deriva $f(x)=\ln\!\left(\dfrac{x-${a}}{x+${b}}\right)$ para $x>${a}$.`,
      campos: der(`1/(x-${a})-1/(x+${b})`, t`$f'(x)=\dfrac{1}{x-${a}}-\dfrac{1}{x+${b}}=\dfrac{${a + b}}{(x-${a})(x+${b})}$`, [a + 0.3, a + 4]),
      pista: t`Usa las propiedades del logaritmo para convertir el cociente en una resta de logaritmos antes de derivar.`,
      solucion: t`$f'(x)=\dfrac{1}{x-${a}}-\dfrac{1}{x+${b}}=\dfrac{(x+${b})-(x-${a})}{(x-${a})(x+${b})}=\dfrac{${a + b}}{(x-${a})(x+${b})}$`,
      verif: { tipo: 'derivada', f: `ln((x-${a})/(x+${b}))`, dominio: [a + 0.3, a + 4] } }) },

  { id: 'D11', tema: 'derivadas', nivel: 'avanzado',
    params: prod(['sen', 'cos'], rango(1, 3), rango(2, 6)),
    gen: ([fn, a, b]) => { const T = trig[fn]; const ex = `-${co(a, 'x^2')}`; const s1 = T.signo < 0 ? '-' : ''; return {
      enunciado: t`Deriva $f(x)=e^{${ex}}\,${T.tex}(${b}x)$.`,
      campos: der(`e^(-${a}x^2)(${s1}${b}${T.d}(${b}x)-${2 * a}x ${fn}(${b}x))`,
        t`$f'(x)=e^{${ex}}\big(${s1}${b}${T.dtex}(${b}x)-${2 * a}x${T.tex}(${b}x)\big)$`, [-1.5, 1.5]),
      pista: t`Es un producto: $(uv)'=u'v+uv'$. Cada factor se deriva con la regla de la cadena.`,
      solucion: t`$f'(x)=-${2 * a}x\,e^{${ex}}${T.tex}(${b}x)+e^{${ex}}\cdot\left(${s1}${b}${T.dtex}(${b}x)\right)=e^{${ex}}\big(${s1}${b}${T.dtex}(${b}x)-${2 * a}x${T.tex}(${b}x)\big)$`,
      verif: { tipo: 'derivada', f: `e^(-${a}x^2)${fn}(${b}x)` } }; } },

  { id: 'D12', tema: 'derivadas', nivel: 'avanzado',
    params: prod(rango(2, 5), rango(1, 6)),
    gen: ([a, b]) => ({
      enunciado: t`Deriva $f(x)=\ln^2(${a}x+${b})$ para $x>-\tfrac{${b}}{${a}}$.`,
      campos: der(`${2 * a}ln(${a}x+${b})/(${a}x+${b})`, t`$f'(x)=\dfrac{${2 * a}\ln(${a}x+${b})}{${a}x+${b}}$`, [0, 3]),
      pista: t`$\ln^2(u)$ significa $\big(\ln u\big)^2$: deriva la potencia, el logaritmo y lo de dentro.`,
      solucion: t`$f'(x)=2\ln(${a}x+${b})\cdot\dfrac{${a}}{${a}x+${b}}=\dfrac{${2 * a}\ln(${a}x+${b})}{${a}x+${b}}$`,
      verif: { tipo: 'derivada', f: `ln(${a}x+${b})^2`, dominio: [0, 3] } }) },

  /* ---------------------- Puntos críticos y extremos ---------------------- */

  { id: 'P01', tema: 'criticos', nivel: 'bajo',
    params: prod(rango(1, 5), rango(0, 4)),
    gen: ([a, c]) => { const f = poli([[1, 'x^3'], [-3 * a * a, 'x'], [c, '']]); return {
      enunciado: t`Halla los máximos y mínimos relativos de $f(x)=${f}$. Escribe solo sus abscisas.`,
      campos: [lista(MAX, 'max', [`${-a}`], `$x=${-a}$`), lista(MIN, 'min', [`${a}`], `$x=${a}$`)],
      pista: t`Calcula $f'$, iguálala a cero y clasifica cada punto con el signo de $f'$ o con $f''$.`,
      solucion: R.P01(a, c).html,
      verif: { tipo: 'criticos', f, rango: [-8, 8] } }; } },

  { id: 'P02', tema: 'criticos', nivel: 'bajo',
    params: prod(rango(-4, 4), rango(-4, 4)).filter(([a, b]) => a < b),
    gen: ([a, b]) => { const f = poli([[2, 'x^3'], [-3 * (a + b), 'x^2'], [6 * a * b, 'x']]); const fp = poli([[6, 'x^2'], [-6 * (a + b), 'x'], [6 * a * b, '']]); return {
      enunciado: t`Halla los máximos y mínimos relativos de $f(x)=${f}$. Escribe solo sus abscisas.`,
      campos: [lista(MAX, 'max', [`${a}`], `$x=${a}$`), lista(MIN, 'min', [`${b}`], `$x=${b}$`)],
      pista: t`Iguala $f'$ a cero (saca factor común) y estudia el signo de $f'$ a ambos lados de cada solución.`,
      solucion: R.P02(a, b).html,
      verif: { tipo: 'criticos', f, rango: [-8, 8] } }; } },

  { id: 'P03', tema: 'criticos', nivel: 'bajo',
    params: prod(rango(1, 4), rango(0, 5)),
    gen: ([a, c]) => { const f = poli([[1, 'x^4'], [-2 * a * a, 'x^2'], [c, '']]); return {
      enunciado: t`Halla los máximos y mínimos relativos de $f(x)=${f}$. Escribe solo sus abscisas.`,
      campos: [lista(MAX, 'max', ['0'], '$x=0$'), lista(MIN, 'min', [`${-a}`, `${a}`], `$x=-${a}$ y $x=${a}$`)],
      pista: t`Saca factor común en $f'$: aparecen varios puntos críticos. Clasifícalos todos.`,
      solucion: R.P03(a, c).html,
      verif: { tipo: 'criticos', f, rango: [-8, 8] } }; } },

  { id: 'P04', tema: 'criticos', nivel: 'medio',
    params: prod([1, 2, 3, 4, -1, -2, -3, -4], rango(1, 3)),
    gen: ([b, c]) => { const x0 = fr(-1, b); const f = t`${co(c, 'x')}e^{${co(b, 'x')}}`; const esMin = b > 0; return {
      enunciado: t`Halla los máximos y mínimos relativos de $f(x)=${f}$. Escribe solo sus abscisas («ninguno» si no hay).`,
      campos: [lista(MAX, 'max', esMin ? [] : [x0.s], `$x=${x0.tex}$`), lista(MIN, 'min', esMin ? [x0.s] : [], `$x=${x0.tex}$`)],
      pista: t`Deriva el producto y saca factor común la exponencial, que nunca se anula. Escribe «ninguno» donde no haya.`,
      solucion: R.P04(b, c).html,
      verif: { tipo: 'criticos', f: `${c}x e^(${b}x)`, rango: [-6, 6] } }; } },

  { id: 'P05', tema: 'criticos', nivel: 'medio',
    params: prod(rango(1, 6), rango(1, 4)),
    gen: ([a, c]) => { const x0 = fr(2, a); return {
      enunciado: t`Halla los máximos y mínimos relativos de $f(x)=${co(c, 'x^2')}e^{-${co(a, 'x')}}$. Escribe solo sus abscisas.`,
      campos: [lista(MAX, 'max', [x0.s], `$x=${x0.tex}$`), lista(MIN, 'min', ['0'], '$x=0$')],
      pista: t`Deriva el producto y saca factor común la exponencial y la $x$. Estudia el signo de lo que queda.`,
      solucion: R.P05(a, c).html,
      verif: { tipo: 'criticos', f: `${c}x^2 e^(-${a}x)`, rango: [-6, 8] } }; } },

  { id: 'P06', tema: 'criticos', nivel: 'medio',
    params: prod(rango(1, 6), rango(1, 4)),
    gen: ([a, n]) => { const ex = n === 1 ? 'e' : `e^{1/${n}}`; const sol = a === 1 ? `e^(1/${n})` : `e^(1/${n})/${a}`; const ver = a === 1 ? ex : t`\dfrac{${ex}}{${a}}`; const ln = t`\ln(${co(a, 'x')})`; return {
      enunciado: t`Halla los máximos y mínimos relativos de $f(x)=\dfrac{${ln}}{${n === 1 ? 'x' : `x^{${n}}`}}$, con $x>0$. Escribe solo sus abscisas («ninguno» si no hay).`,
      campos: [lista(MAX, 'max', [sol], `$x=${ver}$`), lista(MIN, 'min', [], '')],
      pista: t`Deriva el cociente y simplifica. Iguala a cero y despeja el logaritmo. El número $e$ se escribe «e».`,
      solucion: R.P06(a, n).html,
      verif: { tipo: 'criticos', f: `ln(${a}x)/x^${n}`, rango: [0.005, 12] } }; } },

  { id: 'P07', tema: 'criticos', nivel: 'avanzado',
    params: prod(rango(-5, 3), [1, 3, 4]).map(([m, d]) => [m, m + d]).filter(([, M]) => M <= 5),
    gen: ([m, M]) => {
      const q = -(m + M) - 2, r = m * M + m + M + 2, k = m - M + 2;
      const pol = poli([[1, 'x^2'], [q, 'x'], [r, '']]);
      const valS = M === 0 ? `${k}` : `${k}e^${M}`;
      const valT = M === 0 ? `${k}` : `${co(k, `e^{${M}}`)}`;
      const dp = poli([[1, 'x^2'], [q + 2, 'x'], [q + r, '']]);
      return {
        enunciado: t`Halla los máximos y mínimos relativos de $f(x)=\left(${pol}\right)e^{x}$ y el valor de $f$ en el mínimo.`,
        campos: [lista(MAX, 'max', [`${m}`], `$x=${m}$`), lista(MIN, 'min', [`${M}`], `$x=${M}$`),
          { tipo: 'valor', etiqueta: 'Valor de $f$ en el mínimo', rol: 'fmin', sol: valS, ver: `$f(${M})=${valT}$` }],
        pista: t`Deriva el producto: la exponencial queda como factor común. Factoriza el polinomio que queda. El valor de $f$ se calcula en la función original.`,
        solucion: R.P07(m, M).html,
        verif: { tipo: 'criticos', f: `(${pol})e^x`, rango: [-9, 9] } }; } },

  { id: 'P08', tema: 'criticos', nivel: 'avanzado',
    params: prod(rango(1, 4), rango(1, 6)),
    gen: ([a, c]) => { const x0 = fr(3, a); return {
      enunciado: t`Sea $f(x)=${co(c, 'x^3')}e^{-${co(a, 'x')}}$. Halla todos sus puntos críticos y clasifícalos. Escribe solo abscisas («ninguno» si no hay).`,
      campos: [lista('Puntos críticos ($x$)', 'criticos', ['0', x0.s], `$x=0$ y $x=${x0.tex}$`),
        lista(MAX, 'max', [x0.s], `$x=${x0.tex}$`), lista(MIN, 'min', [], '')],
      pista: t`Un punto crítico no siempre es un extremo: mira si $f'$ cambia de signo en él.`,
      solucion: R.P08(a, c).html,
      verif: { tipo: 'criticos', f: `${c}x^3 e^(-${a}x)`, rango: [-4, 10] } }; } },

  /* -------------------------- Puntos de inflexión -------------------------- */

  { id: 'I01', tema: 'inflexion', nivel: 'bajo',
    params: prod([1, 2, 3, 4, -1, -2, -3, -4], rango(-2, 2)),
    gen: ([a, b]) => { const f = poli([[1, 'x^3'], [-3 * a, 'x^2'], [b, 'x'], [1, '']]); return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=${f}$. Escribe solo sus abscisas.`,
      campos: [lista(PI, 'inflexion', [`${a}`], `$x=${a}$`)],
      pista: t`Calcula $f''$, iguálala a cero y comprueba que cambia de signo.`,
      solucion: R.I01(a, b).html,
      verif: { tipo: 'inflexion', f, rango: [-8, 8] } }; } },

  { id: 'I02', tema: 'inflexion', nivel: 'bajo',
    params: prod(rango(1, 4), rango(0, 5)),
    gen: ([a, c]) => { const f = poli([[1, 'x^4'], [-6 * a * a, 'x^2'], [c, '']]); return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=${f}$. Escribe solo sus abscisas.`,
      campos: [lista(PI, 'inflexion', [`${-a}`, `${a}`], `$x=-${a}$ y $x=${a}$`)],
      pista: t`Calcula $f''$ e iguálala a cero. Comprueba el cambio de signo en cada solución.`,
      solucion: R.I02(a, c).html,
      verif: { tipo: 'inflexion', f, rango: [-8, 8] } }; } },

  { id: 'I03', tema: 'inflexion', nivel: 'medio',
    params: prod([1, 2, 3, 4, -1, -2, -3, -4], rango(1, 3)),
    gen: ([a, c]) => { const x0 = fr(-2, a); return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=${co(c, 'x')}e^{${co(a, 'x')}}$. Escribe solo sus abscisas.`,
      campos: [lista(PI, 'inflexion', [x0.s], `$x=${x0.tex}$`)],
      pista: t`Deriva dos veces como un producto y saca factor común la exponencial.`,
      solucion: R.I03(a, c).html,
      verif: { tipo: 'inflexion', f: `${c}x e^(${a}x)`, rango: [-8, 8] } }; } },

  { id: 'I04', tema: 'inflexion', nivel: 'medio',
    params: prod(rango(1, 6), rango(1, 4)),
    gen: ([a, c]) => { const s = 2 * a; const raiz = Math.sqrt(s); const exacta = Number.isInteger(raiz);
      const vS = exacta ? `1/${raiz}` : `1/sqrt(${s})`; const vT = exacta ? t`\tfrac{1}{${raiz}}` : t`\tfrac{1}{\sqrt{${s}}}`; return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=${co(c, `e^{-${co(a, 'x^2')}}`)}$. Escribe solo sus abscisas.`,
      campos: [lista(PI, 'inflexion', [`-${vS}`, vS], `$x=\pm${vT}$`)],
      pista: t`Deriva dos veces con la regla de la cadena y la del producto. La raíz se escribe con el botón de raíz de GeoGebra o como sqrt( ).`,
      solucion: R.I04(a, c).html,
      verif: { tipo: 'inflexion', f: `${c}e^(-${a}x^2)`, rango: [-4, 4] } }; } },

  { id: 'I05', tema: 'inflexion', nivel: 'avanzado',
    params: prod(rango(1, 6), rango(0, 3)),
    gen: ([a, c]) => { const ord = c ? `ln(${2 * a * a})+${c}` : `ln(${2 * a * a})`; const ordT = c ? t`\ln ${2 * a * a}+${c}` : t`\ln ${2 * a * a}`; return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=\ln(x^2+${a * a})${c ? '+' + c : ''}$ y la ordenada del de abscisa positiva.`,
      campos: [lista(PI, 'inflexion', [`${-a}`, `${a}`], `$x=-${a}$ y $x=${a}$`),
        { tipo: 'valor', etiqueta: 'Ordenada del punto con $x>0$', rol: 'ordenada', sol: ord, ver: `$f(${a})=${ordT}$` }],
      pista: t`Deriva como un cociente para obtener $f''$. La ordenada se calcula sustituyendo en $f$, no en $f''$.`,
      solucion: R.I05(a, c).html,
      verif: { tipo: 'inflexion', f: `ln(x^2+${a * a})+${c}`, rango: [-12, 12] } }; } },

  { id: 'I06', tema: 'inflexion', nivel: 'avanzado',
    params: prod(rango(1, 6), rango(1, 4)),
    gen: ([a, c]) => { const sol = a === 1 ? 'e^(-3/2)' : `e^(-3/2)/${a}`; const ver = a === 1 ? 'e^{-3/2}' : t`\dfrac{e^{-3/2}}{${a}}`; const ln = t`\ln(${co(a, 'x')})`; return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=${co(c, 'x^2')}${ln}$, con $x>0$. Escribe solo sus abscisas.`,
      campos: [lista(PI, 'inflexion', [sol], `$x=${ver}\approx ${(Math.exp(-1.5) / a).toFixed(3).replace('.', '{,}')}$`)],
      pista: t`Deriva el producto dos veces, iguala $f''$ a cero y despeja el logaritmo. El número $e$ se escribe «e».`,
      solucion: R.I06(a, c).html,
      verif: { tipo: 'inflexion', f: `${c}x^2 ln(${a}x)`, rango: [0.002, 6] } }; } }
];

/* ---------------------------- Asignación ---------------------------- */

// Generador pseudoaleatorio con semilla (para barajar siempre igual).
function semilla(s) {
  let h = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  return function () {
    h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
const orden = {};
function permutacion(id, n) {
  if (orden[id]) return orden[id];
  const r = semilla('practica:' + id);
  const p = rango(0, n - 1);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  return (orden[id] = p);
}

M2.practica.plantillas = P;

// Ejercicios concretos de una variante (posición del alumno en la lista, desde 0).
const cache = {};
M2.practica.generar = function (variante) {
  const v = Math.max(0, Number(variante) || 0);
  if (cache[v]) return cache[v];
  return (cache[v] = P.map(pl => {
    const k = permutacion(pl.id, pl.params.length)[v % pl.params.length];
    const params = pl.params[k];
    return { id: pl.id, tema: pl.tema, nivel: pl.nivel, params, ...pl.gen(params) };
  }));
};
})();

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
      solucion: t`$f'(x)=3(x^2-${a * a})=3(x-${a})(x+${a})=0\Rightarrow x=\pm${a}$. $f''(-${a})=-${6 * a}<0$: máximo en $x=-${a}$; $f''(${a})=${6 * a}>0$: mínimo en $x=${a}$.`,
      verif: { tipo: 'criticos', f, rango: [-8, 8] } }; } },

  { id: 'P02', tema: 'criticos', nivel: 'bajo',
    params: prod(rango(-4, 4), rango(-4, 4)).filter(([a, b]) => a < b),
    gen: ([a, b]) => { const f = poli([[2, 'x^3'], [-3 * (a + b), 'x^2'], [6 * a * b, 'x']]); const fp = poli([[6, 'x^2'], [-6 * (a + b), 'x'], [6 * a * b, '']]); return {
      enunciado: t`Halla los máximos y mínimos relativos de $f(x)=${f}$. Escribe solo sus abscisas.`,
      campos: [lista(MAX, 'max', [`${a}`], `$x=${a}$`), lista(MIN, 'min', [`${b}`], `$x=${b}$`)],
      pista: t`Iguala $f'$ a cero (saca factor común) y estudia el signo de $f'$ a ambos lados de cada solución.`,
      solucion: t`$f'(x)=6\left(${poli([[1, 'x^2'], [-(a + b), 'x'], [a * b, '']])}\right)=0\Rightarrow x=${a},\ x=${b}$. El signo de $f'$ es $+,-,+$: máximo en $x=${a}$ y mínimo en $x=${b}$.`,
      verif: { tipo: 'criticos', f, rango: [-8, 8] } }; } },

  { id: 'P03', tema: 'criticos', nivel: 'bajo',
    params: prod(rango(1, 4), rango(0, 5)),
    gen: ([a, c]) => { const f = poli([[1, 'x^4'], [-2 * a * a, 'x^2'], [c, '']]); return {
      enunciado: t`Halla los máximos y mínimos relativos de $f(x)=${f}$. Escribe solo sus abscisas.`,
      campos: [lista(MAX, 'max', ['0'], '$x=0$'), lista(MIN, 'min', [`${-a}`, `${a}`], `$x=-${a}$ y $x=${a}$`)],
      pista: t`Saca factor común en $f'$: aparecen varios puntos críticos. Clasifícalos todos.`,
      solucion: t`$f'(x)=4x(x-${a})(x+${a})=0\Rightarrow x=0,\ \pm${a}$. $f''(x)=12x^2-${4 * a * a}$: $f''(0)<0$ (máximo), $f''(\pm${a})=${8 * a * a}>0$ (mínimos).`,
      verif: { tipo: 'criticos', f, rango: [-8, 8] } }; } },

  { id: 'P04', tema: 'criticos', nivel: 'medio',
    params: prod([1, 2, 3, 4, -1, -2, -3, -4], rango(1, 3)),
    gen: ([b, c]) => { const x0 = fr(-1, b); const f = t`${co(c, 'x')}e^{${co(b, 'x')}}`; const esMin = b > 0; return {
      enunciado: t`Halla los máximos y mínimos relativos de $f(x)=${f}$. Escribe solo sus abscisas («ninguno» si no hay).`,
      campos: [lista(MAX, 'max', esMin ? [] : [x0.s], `$x=${x0.tex}$`), lista(MIN, 'min', esMin ? [x0.s] : [], `$x=${x0.tex}$`)],
      pista: t`Deriva el producto y saca factor común la exponencial, que nunca se anula. Escribe «ninguno» donde no haya.`,
      solucion: t`$f'(x)=${c === 1 ? '' : c}(1${b > 0 ? '+' : ''}${co(b, 'x')})e^{${co(b, 'x')}}=0\Rightarrow x=${x0.tex}$. $f'$ pasa de ${esMin ? '$-$ a $+$: mínimo' : '$+$ a $-$: máximo'} en $x=${x0.tex}$. No hay ${esMin ? 'máximos' : 'mínimos'}.`,
      verif: { tipo: 'criticos', f: `${c}x e^(${b}x)`, rango: [-6, 6] } }; } },

  { id: 'P05', tema: 'criticos', nivel: 'medio',
    params: prod(rango(1, 6), rango(1, 4)),
    gen: ([a, c]) => { const x0 = fr(2, a); return {
      enunciado: t`Halla los máximos y mínimos relativos de $f(x)=${co(c, 'x^2')}e^{-${co(a, 'x')}}$. Escribe solo sus abscisas.`,
      campos: [lista(MAX, 'max', [x0.s], `$x=${x0.tex}$`), lista(MIN, 'min', ['0'], '$x=0$')],
      pista: t`Deriva el producto y saca factor común la exponencial y la $x$. Estudia el signo de lo que queda.`,
      solucion: t`$f'(x)=${c === 1 ? '' : c}\,x(2-${co(a, 'x')})e^{-${co(a, 'x')}}=0\Rightarrow x=0,\ x=${x0.tex}$. Signo de $f'$: $-,+,-$. Mínimo en $x=0$ y máximo en $x=${x0.tex}$.`,
      verif: { tipo: 'criticos', f: `${c}x^2 e^(-${a}x)`, rango: [-6, 8] } }; } },

  { id: 'P06', tema: 'criticos', nivel: 'medio',
    params: prod(rango(1, 6), rango(1, 4)),
    gen: ([a, n]) => { const ex = n === 1 ? 'e' : `e^{1/${n}}`; const sol = a === 1 ? `e^(1/${n})` : `e^(1/${n})/${a}`; const ver = a === 1 ? ex : t`\dfrac{${ex}}{${a}}`; const ln = t`\ln(${co(a, 'x')})`; return {
      enunciado: t`Halla los máximos y mínimos relativos de $f(x)=\dfrac{${ln}}{${n === 1 ? 'x' : `x^{${n}}`}}$, con $x>0$. Escribe solo sus abscisas («ninguno» si no hay).`,
      campos: [lista(MAX, 'max', [sol], `$x=${ver}$`), lista(MIN, 'min', [], '')],
      pista: t`Deriva el cociente y simplifica. Iguala a cero y despeja el logaritmo. El número $e$ se escribe «e».`,
      solucion: t`$f'(x)=\dfrac{1-${co(n, ln)}}{x^{${n + 1}}}=0\Rightarrow ${ln}=${fr(1, n).tex}\Rightarrow x=${ver}$. $f'>0$ antes y $f'<0$ después: máximo. No hay mínimos.`,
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
        solucion: t`$f'(x)=\left(${dp}\right)e^{x}=(x${m < 0 ? '+' + -m : m ? '-' + m : ''})(x${M < 0 ? '+' + -M : M ? '-' + M : ''})e^{x}=0\Rightarrow x=${m},\ x=${M}$. Signo de $f'$: $+,-,+$. Máximo en $x=${m}$ y mínimo en $x=${M}$, con $f(${M})=${valT}$.`,
        verif: { tipo: 'criticos', f: `(${pol})e^x`, rango: [-9, 9] } }; } },

  { id: 'P08', tema: 'criticos', nivel: 'avanzado',
    params: prod(rango(1, 4), rango(1, 6)),
    gen: ([a, c]) => { const x0 = fr(3, a); return {
      enunciado: t`Sea $f(x)=${co(c, 'x^3')}e^{-${co(a, 'x')}}$. Halla todos sus puntos críticos y clasifícalos. Escribe solo abscisas («ninguno» si no hay).`,
      campos: [lista('Puntos críticos ($x$)', 'criticos', ['0', x0.s], `$x=0$ y $x=${x0.tex}$`),
        lista(MAX, 'max', [x0.s], `$x=${x0.tex}$`), lista(MIN, 'min', [], '')],
      pista: t`Un punto crítico no siempre es un extremo: mira si $f'$ cambia de signo en él.`,
      solucion: t`$f'(x)=${c === 1 ? '' : c}\,x^2(3-${co(a, 'x')})e^{-${co(a, 'x')}}=0\Rightarrow x=0,\ x=${x0.tex}$. En $x=0$ el factor $x^2$ no cambia de signo: no es extremo. En $x=${x0.tex}$, $f'$ pasa de $+$ a $-$: máximo. No hay mínimos.`,
      verif: { tipo: 'criticos', f: `${c}x^3 e^(-${a}x)`, rango: [-4, 10] } }; } },

  /* -------------------------- Puntos de inflexión -------------------------- */

  { id: 'I01', tema: 'inflexion', nivel: 'bajo',
    params: prod([1, 2, 3, 4, -1, -2, -3, -4], rango(-2, 2)),
    gen: ([a, b]) => { const f = poli([[1, 'x^3'], [-3 * a, 'x^2'], [b, 'x'], [1, '']]); return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=${f}$. Escribe solo sus abscisas.`,
      campos: [lista(PI, 'inflexion', [`${a}`], `$x=${a}$`)],
      pista: t`Calcula $f''$, iguálala a cero y comprueba que cambia de signo.`,
      solucion: t`$f'(x)=${poli([[3, 'x^2'], [-6 * a, 'x'], [b, '']])}$, $f''(x)=${poli([[6, 'x'], [-6 * a, '']])}=0\Rightarrow x=${a}$. $f''$ cambia de signo en $x=${a}$: punto de inflexión.`,
      verif: { tipo: 'inflexion', f, rango: [-8, 8] } }; } },

  { id: 'I02', tema: 'inflexion', nivel: 'bajo',
    params: prod(rango(1, 4), rango(0, 5)),
    gen: ([a, c]) => { const f = poli([[1, 'x^4'], [-6 * a * a, 'x^2'], [c, '']]); return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=${f}$. Escribe solo sus abscisas.`,
      campos: [lista(PI, 'inflexion', [`${-a}`, `${a}`], `$x=-${a}$ y $x=${a}$`)],
      pista: t`Calcula $f''$ e iguálala a cero. Comprueba el cambio de signo en cada solución.`,
      solucion: t`$f''(x)=12(x^2-${a * a})=12(x-${a})(x+${a})=0\Rightarrow x=\pm${a}$. El signo de $f''$ es $+,-,+$: los dos son puntos de inflexión.`,
      verif: { tipo: 'inflexion', f, rango: [-8, 8] } }; } },

  { id: 'I03', tema: 'inflexion', nivel: 'medio',
    params: prod([1, 2, 3, 4, -1, -2, -3, -4], rango(1, 3)),
    gen: ([a, c]) => { const x0 = fr(-2, a); return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=${co(c, 'x')}e^{${co(a, 'x')}}$. Escribe solo sus abscisas.`,
      campos: [lista(PI, 'inflexion', [x0.s], `$x=${x0.tex}$`)],
      pista: t`Deriva dos veces como un producto y saca factor común la exponencial.`,
      solucion: t`$f''(x)=${c === 1 ? '' : c}\left(${2 * a}${a * a > 0 ? '+' : ''}${a * a}x\right)e^{${co(a, 'x')}}=0\Rightarrow x=${x0.tex}$, y $f''$ cambia de signo: punto de inflexión.`,
      verif: { tipo: 'inflexion', f: `${c}x e^(${a}x)`, rango: [-8, 8] } }; } },

  { id: 'I04', tema: 'inflexion', nivel: 'medio',
    params: prod(rango(1, 6), rango(1, 4)),
    gen: ([a, c]) => { const s = 2 * a; const raiz = Math.sqrt(s); const exacta = Number.isInteger(raiz);
      const vS = exacta ? `1/${raiz}` : `1/sqrt(${s})`; const vT = exacta ? t`\tfrac{1}{${raiz}}` : t`\tfrac{1}{\sqrt{${s}}}`; return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=${co(c, `e^{-${co(a, 'x^2')}}`)}$. Escribe solo sus abscisas.`,
      campos: [lista(PI, 'inflexion', [`-${vS}`, vS], `$x=\pm${vT}$`)],
      pista: t`Deriva dos veces con la regla de la cadena y la del producto. La raíz se escribe con el botón de raíz de GeoGebra o como sqrt( ).`,
      solucion: t`$f''(x)=${c === 1 ? '' : c}\left(${4 * a * a}x^2-${2 * a}\right)e^{-${co(a, 'x^2')}}=0\Rightarrow x^2=${fr(1, 2 * a).tex}\Rightarrow x=\pm${vT}$. $f''$ cambia de signo en los dos: son puntos de inflexión.`,
      verif: { tipo: 'inflexion', f: `${c}e^(-${a}x^2)`, rango: [-4, 4] } }; } },

  { id: 'I05', tema: 'inflexion', nivel: 'avanzado',
    params: prod(rango(1, 6), rango(0, 3)),
    gen: ([a, c]) => { const ord = c ? `ln(${2 * a * a})+${c}` : `ln(${2 * a * a})`; const ordT = c ? t`\ln ${2 * a * a}+${c}` : t`\ln ${2 * a * a}`; return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=\ln(x^2+${a * a})${c ? '+' + c : ''}$ y la ordenada del de abscisa positiva.`,
      campos: [lista(PI, 'inflexion', [`${-a}`, `${a}`], `$x=-${a}$ y $x=${a}$`),
        { tipo: 'valor', etiqueta: 'Ordenada del punto con $x>0$', rol: 'ordenada', sol: ord, ver: `$f(${a})=${ordT}$` }],
      pista: t`Deriva como un cociente para obtener $f''$. La ordenada se calcula sustituyendo en $f$, no en $f''$.`,
      solucion: t`$f''(x)=\dfrac{2(${a * a}-x^2)}{(x^2+${a * a})^2}=0\Rightarrow x=\pm${a}$, y $f''$ cambia de signo en ambos. $f(${a})=\ln(${a * a}+${a * a})${c ? '+' + c : ''}=${ordT}$.`,
      verif: { tipo: 'inflexion', f: `ln(x^2+${a * a})+${c}`, rango: [-12, 12] } }; } },

  { id: 'I06', tema: 'inflexion', nivel: 'avanzado',
    params: prod(rango(1, 6), rango(1, 4)),
    gen: ([a, c]) => { const sol = a === 1 ? 'e^(-3/2)' : `e^(-3/2)/${a}`; const ver = a === 1 ? 'e^{-3/2}' : t`\dfrac{e^{-3/2}}{${a}}`; const ln = t`\ln(${co(a, 'x')})`; return {
      enunciado: t`Halla los puntos de inflexión de $f(x)=${co(c, 'x^2')}${ln}$, con $x>0$. Escribe solo sus abscisas.`,
      campos: [lista(PI, 'inflexion', [sol], `$x=${ver}\approx ${(Math.exp(-1.5) / a).toFixed(3).replace('.', '{,}')}$`)],
      pista: t`Deriva el producto dos veces, iguala $f''$ a cero y despeja el logaritmo. El número $e$ se escribe «e».`,
      solucion: t`$f''(x)=${c === 1 ? '' : c}\left(2${ln}+3\right)=0\Rightarrow ${ln}=-\tfrac32\Rightarrow x=${ver}$. $f''$ pasa de $-$ a $+$: punto de inflexión.`,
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

(function () {
const t = String.raw;

// Problemas de Análisis de las PAU de Castilla y León 2024–2026.
// Continúan la numeración de su dosier: los de derivadas desde el 177 y los de integrales desde el 104.
// Algunos ids se mantienen fijos porque los usan los simulacros.
M2.listar('cd', [
  /* ---------- 2024 · Junio (fase general, propuesta 1) ---------- */
  { n: 177, sr: 'cd', f: 'Junio 2024', t: 'teoremas',
    e: t`Probar que la ecuación $e^{-x}(x-1) = 1$ no tiene solución para $x\in\mathbb R$.`,
    i: t`Estudiar el máximo absoluto de $g(x) = e^{-x}(x-1)$.`,
    s: [['', [
      t`$g'(x) = (2-x)e^{-x}$: crece en $(-\infty,2)$ y decrece en $(2,\infty)$, así que el máximo absoluto está en $x=2$.`,
      t`$g(2) = e^{-2}\approx0{,}135<1$, luego $g(x)<1$ para todo $x$.`
    ], 'No tiene solución']],
    d: ['Intentar resolver la ecuación algebraicamente.', 'No justificar que el máximo relativo es absoluto.'] },

  { n: 178, sr: 'cd', f: 'Junio 2024', t: 'parametros',
    e: t`Se considera la función $f(x) = x^3+Ax^2+Bx+C$. Determinar el valor de los parámetros $A$, $B$ y $C$ tales que $f(-1) = 0$, la función $f$ presenta un extremo relativo en $x=0$ y la recta tangente a la gráfica de la función $f$ en $x=-1$ es paralela a la recta de ecuación $y+3x = 0$.`,
    i: "f′(0) = 0, f′(−1) = −3 y f(−1) = 0.",
    s: [['', [t`$f'(0) = B = 0$.`, t`$f'(-1) = 3-2A = -3\Rightarrow A = 3$.`, t`$f(-1) = -1+3+C = 0\Rightarrow C = -2$. ($f''(0) = 6\neq0$: es extremo.)`], t`$A = 3,\ B = 0,\ C = -2$`]],
    d: ['Tomar mal la pendiente de y + 3x = 0 (es −3).'] },

  { n: 179, sr: 'cd', f: 'Junio 2024', t: 'estudio',
    e: t`Dada la función $f(x) = e^xx^{-1}$, determinar su dominio de definición, asíntotas verticales y horizontales, intervalos de crecimiento y decrecimiento y extremos relativos. Esbozar su gráfica.`,
    i: t`$f(x) = \frac{e^x}{x}$, $f'(x) = \frac{e^x(x-1)}{x^2}$.`,
    s: [['', [
      t`Dominio $\mathbb R\setminus\{0\}$. Vertical $x=0$ ($-\infty$ por la izquierda, $+\infty$ por la derecha).`,
      t`Horizontal $y=0$ en $-\infty$; en $+\infty$ no hay.`,
      t`Decrece en $(-\infty,0)\cup(0,1)$, crece en $(1,\infty)$; mínimo $(1,e)$.`
    ]]],
    d: ['Leer x⁻¹ como −x.', 'Poner asíntota horizontal en +∞.'] },

  { n: 180, sr: 'cd', f: 'Junio 2024', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0}\frac{x(e^x-1)}{\cos(x)-1}$.`], ['b', t`Calcular $\displaystyle\int_0^2e^{-x}(x-1)\,dx$.`]],
    i: 'a) Infinitésimos o L\'Hôpital. b) Partes.',
    s: [
      ['a', [t`$\dfrac{x\cdot x}{-x^2/2}$.`], '−2'],
      ['b', [t`$\int(x-1)e^{-x}dx = -xe^{-x}$. $\left[-xe^{-x}\right]_0^2$.`], t`$-\frac{2}{e^2}\approx-0{,}271$`]
    ],
    d: ['En b), dar el valor absoluto: se pide una integral, no un área.'] },

  /* ---------- 2024 · Julio (fase general, propuesta 2) ---------- */
  { n: 184, sr: 'cd', f: 'Julio 2024', t: 'teoremas',
    e: t`Dada la función $f(x) = e^x+x^3-2$, demostrar que $f(x)$ se anula para algún valor de $x$ y que ese valor es único.`,
    i: 'Bolzano y monotonía.',
    s: [['', [t`$f(0) = -1<0$ y $f(1) = e-1>0$; $f$ continua: Bolzano.`, t`$f'(x) = e^x+3x^2>0$: estrictamente creciente, raíz única.`]]],
    d: ['Probar solo la existencia.'] },

  { n: 185, sr: 'cd', f: 'Julio 2024', t: 'continuidad',
    e: t`Dada la función $f(x) = \begin{cases}\dfrac{\cos x-a}{bx^2} & x\neq0\\ 1 & x=0\end{cases}$, ¿qué valores tienen que tomar los parámetros $a\in\mathbb R$ y $b\in\mathbb R\setminus\{0\}$ para que esta función sea continua en todo $\mathbb R$?`,
    i: 'El numerador debe anularse en 0 para que el límite sea finito.',
    s: [['', [t`Si $a\neq1$, el límite es infinito. Con $a=1$: $\frac{\cos x-1}{bx^2}\to-\frac1{2b}$.`, t`$-\frac1{2b} = 1$.`], t`$a = 1,\ b = -\frac12$`]],
    d: ['Aplicar L\'Hôpital sin comprobar que es 0/0.'] },

  { n: 186, sr: 'cd', f: 'Julio 2024', t: 'parametros',
    e: t`Calcular los valores de $a$, $b$ y $c$ para los cuales la función $f(x) = x^3+ax^2+bx+c$ tiene extremos relativos en $x=0$ y $x=2$ y además la gráfica de $f(x)$ corta al eje de abscisas para $x=1$.`,
    i: "f′(0) = 0, f′(2) = 0 y f(1) = 0.",
    s: [['', [t`$f'(0) = b = 0$; $f'(2) = 12+4a = 0\Rightarrow a = -3$.`, t`$f(1) = 1-3+c = 0\Rightarrow c = 2$.`], t`$f(x) = x^3-3x^2+2$`]],
    d: ['No comprobar con f″ que son extremos.'] },

  { n: 187, sr: 'cd', f: 'Julio 2024', t: 'estudio',
    p: [['a', t`Dada la función $f(x) = \dfrac{\ln x}{x^2-3x+2}$, hallar su dominio de definición y determinar sus asíntotas horizontales y verticales.`], ['b', t`Calcular $\displaystyle\int\frac{1}{x^2-3x+2}\,dx$.`]],
    i: 'En x = 1 numerador y denominador se anulan: no hay asíntota.',
    s: [
      ['a', [t`Dominio $(0,1)\cup(1,2)\cup(2,\infty)$.`, t`$x=0$: $f\to-\infty$ (vertical). $x=2$: vertical. $x=1$: $\frac{\ln x}{(x-1)(x-2)}\to\frac{1}{-1}$, finito.`, t`Horizontal $y = 0$.`]],
      ['b', [t`$\frac1{(x-1)(x-2)} = \frac1{x-2}-\frac1{x-1}$.`], t`$\ln\left|\dfrac{x-2}{x-1}\right|+C$`]
    ],
    d: ['Poner asíntota vertical en x = 1.', 'Olvidar x = 0 como asíntota.'] },

  /* ---------- 2024 · Junio (mejora de nota, propuesta 3) ---------- */
  { n: 181, sr: 'cd', f: 'Junio 2024 (mejora de nota)', t: 'continuidad',
    e: t`Sea $f(x) = \begin{cases}xe^x & x<0\\ a\sin(x)+b & x\ge0\end{cases}$. Calcular $a$ y $b$ para que $f$ sea continua y derivable en 0.`,
    i: 'Continuidad da b; derivadas laterales dan a.',
    s: [['', [t`Continuidad: $\lim_{x\to0^-}xe^x = 0 = b$.`, t`$f'(0^-) = (1+x)e^x\big|_0 = 1$; $f'(0^+) = a\cos0 = a$.`], t`$a = 1,\ b = 0$`]],
    d: ['Derivar xeˣ olvidando un término.'] },

  { n: 182, sr: 'cd', f: 'Junio 2024 (mejora de nota)', t: 'estudio',
    e: t`Dada la función $f(x) = e^{x^2}$, determinar su dominio de definición, puntos de corte de su gráfica con los ejes, intervalos de crecimiento y decrecimiento y extremos relativos. Esbozar su gráfica.`,
    i: t`$f' = 2xe^{x^2}$.`,
    s: [['', [t`Dominio $\mathbb R$; corta a OY en $(0,1)$ y no corta a OX.`, t`Decrece en $(-\infty,0)$, crece en $(0,\infty)$; mínimo $(0,1)$.`]]],
    d: ['Decir que corta al eje OX.'] },

  { n: 183, sr: 'cd', f: 'Junio 2024 (mejora de nota)', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0}\frac{\cos(x^2)-1}{\sin^2(x)}$.`], ['b', t`Calcular $\displaystyle\int_0^1xe^x\,dx$.`]],
    i: t`a) $\cos(x^2)-1\sim-\frac{x^4}{2}$. b) Partes.`,
    s: [
      ['a', [t`$\dfrac{-x^4/2}{x^2} = -\frac{x^2}2\to0$.`], '0'],
      ['b', [t`$[(x-1)e^x]_0^1 = 0-(-1)$.`], '1']
    ],
    d: [t`Usar $\cos(x^2)-1\sim-\frac{x^2}{2}$ en lugar de $-\frac{x^4}{2}$.`] },

  { n: 104, sr: 'int', f: 'Junio 2024 (mejora de nota)', t: 'areas',
    e: t`Dadas las funciones $f(x) = x$ y $g(x) = x^3$:`,
    p: [['a', t`Comprobar que sólo se cortan en $x=-1$, $x=0$ y $x=1$.`], ['b', 'Hallar el área de la parte del plano limitada por las gráficas de dichas funciones.']],
    i: 'Dos recintos simétricos respecto al origen.',
    s: [
      ['a', [t`$x^3-x = x(x-1)(x+1) = 0$.`]],
      ['b', [t`$2\int_0^1(x-x^3)dx = 2\left(\frac12-\frac14\right)$.`], t`$\frac12\ u^2$`]
    ],
    d: ['Integrar de −1 a 1 sin separar y obtener 0.'] },

  /* ---------- 2024 · Julio (mejora de nota, propuesta 5) ---------- */
  { n: 188, sr: 'cd', f: 'Julio 2024 (mejora de nota)', t: 'teoremas',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0}\frac{\tan x-\sin x}{x\sin x}$.`], ['b', t`Demostrar que la ecuación $x\cdot\sin x = 1$ tiene alguna solución.`]],
    i: t`a) $\tan x-\sin x = \sin x\cdot\frac{1-\cos x}{\cos x}$. b) Bolzano en $[0,\frac\pi2]$.`,
    s: [
      ['a', [t`$\dfrac{\sin x(1-\cos x)}{\cos x\cdot x\sin x} = \dfrac{1-\cos x}{x\cos x}\to0$.`], '0'],
      ['b', [t`$g(x) = x\sin x-1$: $g(0) = -1<0$, $g\left(\frac\pi2\right) = \frac\pi2-1>0$.`], 'Tiene solución en (0, π/2)']
    ],
    d: ['Aplicar L\'Hôpital con derivadas largas y equivocarse.'] },

  { n: 189, sr: 'cd', f: 'Julio 2024 (mejora de nota)', t: 'estudio',
    e: t`Dada la función $f(x) = \dfrac{2x}{(x+1)^2}$, se pide:`,
    p: [['a', 'Determinar sus extremos relativos e intervalos de crecimiento y decrecimiento.'], ['b', t`Calcular $\displaystyle\int\frac{2x}{(x+1)^2}\,dx$.`]],
    i: t`$f' = \frac{2-2x}{(x+1)^3}$ y $\frac{2x}{(x+1)^2} = \frac2{x+1}-\frac2{(x+1)^2}$.`,
    s: [
      ['a', [t`Decrece en $(-\infty,-1)\cup(1,\infty)$, crece en $(-1,1)$.`], t`Máximo $\left(1,\frac12\right)$`],
      ['b', [t`$\int\left(\frac2{x+1}-\frac2{(x+1)^2}\right)dx$.`], t`$2\ln|x+1|+\dfrac{2}{x+1}+C$`]
    ],
    d: ['No tener en cuenta el signo del denominador (x + 1)³.'] },

  { n: 190, sr: 'cd', f: 'Julio 2024 (mejora de nota)', t: 'continuidad',
    e: t`Dada la función $f(x) = \begin{cases}x^2+ax+b & x\le0\\ e^{2x} & x>0\end{cases}$:`,
    p: [['a', 'Hallar de forma razonada los valores de a y b para los que la función f(x) sea continua y derivable en x = 0.'], ['b', 'Hallar la recta tangente a la función en x = 1.']],
    i: 'Continuidad da b; derivabilidad da a.',
    s: [
      ['a', [t`$f(0) = b$, $\lim_{x\to0^+}e^{2x} = 1\Rightarrow b = 1$.`, t`$f'(0^-) = a$, $f'(0^+) = 2e^0 = 2$.`], t`$a = 2,\ b = 1$`],
      ['b', [t`$f(1) = e^2$, $f'(1) = 2e^2$.`], t`$y = 2e^2x-e^2$`]
    ],
    d: [t`Derivar $e^{2x}$ sin el factor 2.`] },

  { n: 191, sr: 'cd', f: 'Julio 2024 (mejora de nota)', t: 'parametros',
    p: [['a', t`Calcular los valores de $a$, $b$ y $c$ necesarios para que la función $f(x) = ax^3-bx+c$ presente en el punto $(1,2)$ un extremo local y además se cumpla que $\int_0^1f(x)\,dx = 1$.`], ['b', '¿El extremo del apartado anterior es un máximo o un mínimo? ¿Por qué?']],
    i: "f′(1) = 0, f(1) = 2 e integral igual a 1.",
    s: [
      ['a', [t`$3a-b = 0$; $a-b+c = 2$; $\frac a4-\frac b2+c = 1$.`, t`$b = 3a$, $c = 2+2a$ y $\frac34a = -1$.`], t`$a = -\frac43,\ b = -4,\ c = -\frac23$`],
      ['b', [t`$f''(x) = 6ax = -8x$; $f''(1) = -8<0$.`], 'Máximo']
    ],
    d: ['Errores con fracciones al resolver el sistema.'] },

  /* ---------- 2025 ---------- */
  { n: 192, sr: 'cd', id: 'ana-2025j-2', f: 'Junio 2025', t: 'estudio',
    e: t`Se considera la función $f(x) = 2x\,e^{-2x^2}$.`,
    p: [['a', 'Determinar su dominio de definición, intervalos de crecimiento y decrecimiento, sus máximos y mínimos relativos y sus asíntotas.', '1,5'], ['b', t`Calcular el área de la región limitada por la gráfica de la función $f$ y el eje de abscisas en el intervalo $[0,2]$.`, '1']],
    i: t`$f'(x) = (2-8x^2)e^{-2x^2}$; en $[0,2]$ la función es no negativa.`,
    s: [
      ['a', [t`Dominio $\mathbb R$. $f'=0$ en $x = \pm\frac12$.`, t`Decrece en $(-\infty,-\frac12)\cup(\frac12,\infty)$, crece en $(-\frac12,\frac12)$.`, t`Mínimo $\left(-\frac12,-\frac1{\sqrt e}\right)$, máximo $\left(\frac12,\frac1{\sqrt e}\right)$. Asíntota $y=0$.`]],
      ['b', [t`$\int_0^22xe^{-2x^2}dx = \left[-\frac12e^{-2x^2}\right]_0^2$.`], t`$\frac12(1-e^{-8})\approx0{,}500\ u^2$`]
    ],
    d: ['Derivar el producto sin la regla de la cadena en la exponencial.', 'No justificar el signo de f en [0, 2].'],
    claves: ['Derivar el producto y la exponencial con la regla de la cadena.', 'Justificar máximos y mínimos con el cambio de signo de f′.', 'Escribir la ecuación de la asíntota horizontal.', 'Justificar el signo de f en el intervalo del área.'] },

  { n: 105, sr: 'int', f: 'Julio 2025', t: 'areas',
    e: t`Sea la función $f(x) = 12x+3x^2-2x^3$.`,
    p: [['a', t`Calcular el área del recinto limitado por la gráfica de $f(x)$ y su recta tangente en el punto $x=1$.`], ['b', t`Calcular $\displaystyle\lim_{x\to0}\frac{\ln(1+x^2)}{xf(x)}$.`]],
    i: t`Tangente $y = 12x+1$; la diferencia es $-(x-1)^2(2x+1)$.`,
    s: [
      ['a', [t`$f(1) = 13$, $f'(1) = 12$: tangente $y = 12x+1$.`, t`$f(x)-(12x+1) = -(2x^3-3x^2+1) = -(x-1)^2(2x+1)$: cortes en $1$ y $-\frac12$; la tangente queda arriba.`, t`$\int_{-1/2}^1(2x^3-3x^2+1)dx = \left[\frac{x^4}2-x^3+x\right]_{-1/2}^1 = \frac12+\frac{11}{32}$.`], t`$\frac{27}{32}\ u^2$`],
      ['b', [t`$\dfrac{\ln(1+x^2)}{x(12x+3x^2-2x^3)}\sim\dfrac{x^2}{12x^2}$.`], t`$\frac1{12}$`]
    ],
    d: ['No factorizar la cúbica sabiendo que x = 1 es raíz doble.'] },

  { n: 193, sr: 'cd', f: 'Julio 2025', t: 'estudio',
    e: t`Se considera la función $f(x) = x^2e^{-x}$.`,
    p: [['a', 'Determinar su dominio de definición, intervalos de crecimiento y decrecimiento, sus máximos y mínimos relativos y sus asíntotas.'], ['b', t`Calcular el área de la región limitada por la gráfica de la función $f$ y el eje de abscisas en el intervalo $[0,2]$.`]],
    i: t`$f' = x(2-x)e^{-x}$; primitiva por partes dos veces.`,
    s: [
      ['a', [t`Dominio $\mathbb R$. Decrece en $(-\infty,0)\cup(2,\infty)$, crece en $(0,2)$.`, t`Mínimo $(0,0)$, máximo $\left(2,\frac4{e^2}\right)$. Asíntota $y=0$ en $+\infty$.`]],
      ['b', [t`$\int x^2e^{-x}dx = -(x^2+2x+2)e^{-x}$.`, t`$\left[-(x^2+2x+2)e^{-x}\right]_0^2 = -\frac{10}{e^2}+2$.`], t`$2-\frac{10}{e^2}\approx0{,}647\ u^2$`]
    ],
    d: ['Errores de signo en la doble integración por partes.'] },

  /* ---------- 2026 ---------- */
  { n: 106, sr: 'int', id: 'pau26j-2a', f: 'Junio 2026', t: 'areas',
    p: [['a', t`Calcular $\displaystyle\int_0^1\frac{x^3-5}{\sqrt x}\,dx$.`, '1,25'], ['b', t`Probar que la función $f(x) = 2-e^x$ posee una sola raíz real, encontrando un intervalo que la contenga.`, '1,25']],
    i: 'a) Separar en potencias. b) Bolzano y monotonía.',
    s: [
      ['a', [t`$\int_0^1\left(x^{5/2}-5x^{-1/2}\right)dx = \left[\frac27x^{7/2}-10x^{1/2}\right]_0^1$.`], t`$-\frac{68}{7}\approx-9{,}714$`],
      ['b', [t`$f(0) = 1>0$, $f(1) = 2-e<0$: raíz en $(0,1)$.`, t`$f'(x) = -e^x<0$: estrictamente decreciente, raíz única ($x = \ln2$).`]]
    ],
    d: ['En a), dar el resultado en valor absoluto como si fuera un área.', 'En b), probar existencia pero no unicidad.'],
    claves: ['Escribir la primitiva y aplicar Barrow en orden: F(1) − F(0).', 'Enunciar y comprobar las hipótesis de Bolzano.', 'Justificar la unicidad (monotonía o Rolle), no solo la existencia.'] },

  { n: 194, sr: 'cd', id: 'pau26j-2b', f: 'Junio 2026', t: 'estudio',
    p: [['a', t`Dada la función $f(x) = \dfrac{1}{1+e^x}$, determinar su dominio de definición, su monotonía y sus asíntotas. Justifica la existencia o no de extremos relativos.`, '1,5'], ['b', t`Calcular $\displaystyle\int_0^{\pi/2}\sin(x)\cos(x)\,dx$.`, '1']],
    i: t`$f'(x) = \frac{-e^x}{(1+e^x)^2}<0$; límites distintos en $\pm\infty$.`,
    s: [
      ['a', [t`Dominio $\mathbb R$. $f'<0$: decreciente en $\mathbb R$; $f'$ no se anula, así que no hay extremos.`, t`Horizontal $y=0$ en $+\infty$ e $y=1$ en $-\infty$. Sin verticales.`]],
      ['b', [t`$\left[\frac{\sin^2x}{2}\right]_0^{\pi/2}$.`], t`$\frac12$`]
    ],
    d: ['No distinguir la asíntota horizontal en +∞ y en −∞.', 'No justificar la ausencia de extremos.'],
    claves: ['Justificar la ausencia de extremos (f′ nunca es cero).', 'Distinguir la asíntota horizontal en +∞ y en −∞ y escribir sus ecuaciones.', 'Detallar la primitiva antes de aplicar Barrow.'] },

  { n: 195, sr: 'cd', f: 'Julio 2026', t: 'estudio',
    e: t`Sea la función $f(x) = \begin{cases}\dfrac{4(x+1)}{(4+x^2)^2} & x<0\\ \dfrac{e^x}{(1+e^x)^2}+\dfrac x4 & x\ge0\end{cases}$`,
    p: [['a', 'Estudiar las asíntotas de f(x).'], ['b', t`Calcular $\int_0^1f(x)\,dx$.`]],
    i: 'Cada lado tiene un comportamiento distinto en el infinito.',
    s: [
      ['a', [t`No hay verticales (los denominadores no se anulan).`, t`$x\to-\infty$: $f\to0$, horizontal $y=0$.`, t`$x\to+\infty$: $\frac{e^x}{(1+e^x)^2}\to0$, así que $m = \lim\frac{f(x)}{x} = \frac14$ y $n = \lim\left(f(x)-\frac x4\right) = 0$: oblicua $y = \frac x4$.`]],
      ['b', [t`$\int_0^1\left(\frac{e^x}{(1+e^x)^2}+\frac x4\right)dx = \left[-\frac1{1+e^x}+\frac{x^2}8\right]_0^1$.`], t`$\frac58-\frac1{1+e}\approx0{,}356$`]
    ],
    d: ['Buscar la misma asíntota en ambos lados.', 'No reconocer la primitiva del tipo u′/u².'] },

  { n: 107, sr: 'int', f: 'Julio 2026', nota: 'Propuesto en la Comunidad de Cantabria en junio de 2024.', t: 'areas',
    e: t`Considere la función $f(x) = x\ln(x)$, con $x>0$.`,
    p: [['a', 'Calcular la derivada de f(x).'], ['b', 'Calcular una primitiva de f(x).'], ['c', 'Calcular el área del recinto limitado por f(x), el eje OX (abscisas) y las dos rectas x = 1 y x = 2.']],
    i: 'Producto para derivar; partes para integrar; f ≥ 0 en [1, 2].',
    s: [
      ['a', [t`$f'(x) = \ln x+1$.`]],
      ['b', [t`Partes con $u = \ln x$, $dv = x\,dx$.`], t`$\frac{x^2}2\ln x-\frac{x^2}4$`],
      ['c', [t`$\left[\frac{x^2}2\ln x-\frac{x^2}4\right]_1^2 = (2\ln2-1)+\frac14$.`], t`$2\ln2-\frac34\approx0{,}636\ u^2$`]
    ],
    d: ['No justificar que f es no negativa en [1, 2].'] }
]);
})();

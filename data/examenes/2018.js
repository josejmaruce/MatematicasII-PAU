window.M2 = window.M2 || {};
(() => {
  const t = String.raw;
  const optatividad = t`**Optatividad:** El alumno deberá escoger una de las dos opciones, pudiendo desarrollar los cinco ejercicios de la misma en el orden que desee.`;
  const calculadora = t`**Calculadora:** Se permitirá el uso de calculadoras no programables (que no admitan memoria para texto ni representaciones gráficas).`;
  const aspectos = t`Se observarán fundamentalmente los siguientes aspectos: Correcta utilización de los conceptos, definiciones y propiedades relacionadas con la naturaleza de la situación que se trata de resolver. Justificaciones teóricas que se aporten para el desarrollo de las respuestas. Claridad y coherencia en la exposición. Precisión en los cálculos y en las notaciones. Deben figurar explícitamente las operaciones no triviales, de modo que puedan reconstruirse la argumentación lógica y los cálculos.`;

  M2.examenesPAU = (M2.examenesPAU || []).concat([
    {
      id: 'pau-2018-junio', anio: 2018, conv: 'Junio', propuesta: 'Propuesta 3/2018',
      examen: 'matematicas_ii_jun_2018.pdf', tablaNormal: true,
      indicaciones: [optatividad, calculadora,
        t`**Criterios generales de evaluación:** Los 4 primeros ejercicios se puntuarán sobre un máximo de 2,25 puntos, y el quinto ejercicio sobre un máximo de 1 punto. ${aspectos}`],
      bloques: [
        { nombre: 'Opción A', ej: [
          { n: 'E1', p: [
            ['a', t`Discutir el sistema de ecuaciones lineales según los valores del parámetro $\lambda$:
$$\begin{cases} \lambda x + z = 1 \\ x + y + \lambda z = 1 \\ x - y + z = 1 \end{cases}$$`, '1,2 puntos'],
            ['b', t`Resolverlo para $\lambda = 1$.`, '0,8 puntos']] },
          { n: 'E2', e: t`Determinar la recta $s$ que es simétrica de $r \equiv x + 2 = y = z - 2$, respecto del plano $\pi \equiv x - z + 2 = 0$.`, pt: '2 puntos' },
          { n: 'E3', e: t`Dada la función $f(x) = 3x^4 + x^3 - 1$, determínense sus intervalos de crecimiento y decrecimiento, sus extremos relativos y el número total de puntos en los que $f(x)$ se anula.`, pt: '2 puntos' },
          { n: 'E4', e: t`Calcular el área del recinto limitado por la gráfica de la función $f(x) = x\cos x$ y el eje de las $x$, cuando $x$ pertenece al intervalo $\left[0, \frac{\pi}{2}\right]$.`, pt: '2 puntos' },
          { n: 'E5', p: [
            ['a', t`Se tira una moneda tres veces. Calcular la probabilidad de que, sin tener en cuenta el orden, salgan una cara y dos cruces.`, '1 punto'],
            ['b', t`Una persona elige al azar, sin verlas, dos cartas de una baraja española (de 40 cartas, de las cuales 10 son de cada uno de los 4 palos: oros, copas, espadas y bastos). Calcular la probabilidad de que ninguna de las dos cartas elegidas sea de copas.`, '1 punto']] }
        ] },
        { nombre: 'Opción B', ej: [
          { n: 'E1', e: t`Dadas las matrices $A = \begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ y $M = \begin{pmatrix} 1 & 1 \\ a & b \end{pmatrix}$, calcúlense $a$ y $b$ para que se verifiquen $|MA| = 2$ y $|M + B| = 3$, donde se está usando la notación habitual (con barras verticales) para denotar al determinante de una matriz.`, pt: '2 puntos' },
          { n: 'E2', e: t`Dada la recta $r \equiv x - 1 = \dfrac{y+1}{2} = z - 1$ y el plano $\pi \equiv x - y + z = 0$, se pide:`, p: [
            ['a', t`Determinar la posición relativa de $r$ y $\pi$.`, '0,8 puntos'],
            ['b', t`Hallar el plano paralelo a $\pi$ situado a la misma distancia de $r$ que $\pi$.`, '1,2 puntos']] },
          { n: 'E3', e: t`Dada la función $f(x) = xe^{-x}$, determínense su dominio de definición, asíntotas, intervalos de crecimiento y decrecimiento, extremos relativos, intervalos de concavidad y convexidad y puntos de inflexión. Esbócese también su gráfica.`, pt: '2 puntos' },
          { n: 'E4', p: [
            ['a', t`Calcular $\displaystyle\lim_{x \to 0} \frac{e^x - \cos x}{\ln(1+x)}$.`, '1 punto'],
            ['b', t`Calcular $\displaystyle\int \frac{(\ln x)^2}{x}\,dx$.`, '1 punto']] },
          { n: 'E5', e: t`La variable aleatoria IMC (índice de masa corporal, de modo abreviado) de las personas adultas de un determinado país sigue una distribución normal de media 26 y desviación típica de 6. Si tener un IMC superior a 35 significa ser obeso, encontrar la proporción de personas adultas obesas de ese país.`, pt: '2 puntos' }
        ] }
      ]
    },
    {
      id: 'pau-2018-julio', anio: 2018, conv: 'Julio', propuesta: 'Propuesta 4/2018',
      examen: 'matematicas_julio_2018.pdf', criterios: 'criterios_matematicas_ii_julio_2018.pdf', tablaNormal: true,
      indicaciones: [optatividad, calculadora,
        t`**Criterios generales de evaluación:** Cada uno de los ejercicios se puntuará sobre un máximo de 2 puntos. ${aspectos}`],
      bloques: [
        { nombre: 'Opción A', ej: [
          { n: 'E1', e: t`Tres números $x, y, z$ cumplen lo siguiente:
- El primero de ellos, $x$, es la suma de los otros dos.
- El segundo, $y$, es la mitad del primero más el triple del tercero.`, p: [
            ['a', t`Demostrar que hay infinitos números que cumplen estas condiciones, encontrando una expresión general de la solución.`, '1,5 puntos'],
            ['b', t`Encontrar tres números concretos que cumplan estas condiciones.`, '0,5 puntos']] },
          { n: 'E2', e: t`Dados el plano $\pi \equiv 2x + y + z - 3 = 0$ y la recta $r \equiv \begin{cases} x + y + z = 0 \\ x - y + z = 2 \end{cases}$`, p: [
            ['a', t`Calcular el punto de intersección del plano $\pi$ y de la recta $r$.`, '1 punto'],
            ['b', t`Encontrar la ecuación de la recta $s$ contenida en el plano $\pi$ y que corta perpendicularmente a $r$.`, '1 punto']] },
          { n: 'E3', e: t`Sea la función $f(x) = \dfrac{1}{x} + ax + b$`, p: [
            ['a', t`Encontrar $a$ y $b$ para que la función tenga un mínimo relativo en el punto $\left(\frac12, 6\right)$.`, '1 punto'],
            ['b', t`Suponiendo que $a = 4$ y $b = 2$, estudia su continuidad y, en el caso de tenerlas, sus asíntotas.`, '1 punto']] },
          { n: 'E4', e: t`Sea la función $f(x) = \sin x$`, p: [
            ['a', t`Encontrar las rectas tangentes a la gráfica de la función $f(x)$ en los puntos $x = 0$ y $x = \pi$. Encontrar el punto en que se cortan ambas rectas tangentes.`, '1 punto'],
            ['b', t`Hallar el área comprendida entre la gráfica de $f(x)$ y las rectas de ecuaciones: $y = x$ e $y = -x + \pi$.`, '1 punto']] },
          { n: 'E5', e: t`Se lanzan tres monedas al aire:`, p: [
            ['a', t`Halla el espacio muestral.`, '1 punto'],
            ['b', t`Halla la probabilidad de: **i)** Obtener más caras que cruces. **ii)** Obtener las mismas caras que cruces.`, '1 punto']] }
        ] },
        { nombre: 'Opción B', ej: [
          { n: 'E1', e: t`Dadas las matrices: $A = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & k \end{pmatrix}$ $B = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 2 \\ 1 & 1 & 2 \end{pmatrix}$`, p: [
            ['a', t`Discutir, según los valores de $k$, cuándo $A$ tiene inversa y calcularla para $k = 2$.`, '1 punto'],
            ['b', t`Para $k = 2$, resolver la siguiente ecuación matricial: $AX + B = AB$.`, '1 punto']] },
          { n: 'E2', e: t`Dados el plano $\pi \equiv ax + y - z + b = 0$ y la recta $r \equiv \dfrac{x-1}{1} = \dfrac{y-2}{-1} = \dfrac{z-3}{1}$.`, p: [
            ['a', t`Encontrar $a$ y $b$ para que la recta este contenida en el plano.`, '1 punto'],
            ['b', t`¿Existen valores $a$ y $b$ para que la recta sea perpendicular al plano? Razonar la posible respuesta negativa o encontrarlos en su caso.`, '1 punto']] },
          { n: 'E3', e: t`De todos los rectángulos cuyo perímetro es 40 cm, encontrar el que tiene la diagonal de menor longitud.`, pt: '2 puntos' },
          { n: 'E4', p: [
            ['a', t`Calcular $\displaystyle\lim_{x \to +\infty} \frac{3e^x - \sin x}{e^x + x}$.`, '1 punto'],
            ['b', t`Encontrar el área del recinto limitado por las funciones $f(x) = |x| - 1$ y $g(x) = 1 - x^2$.`, '1 punto']] },
          { n: 'E5', e: t`El diámetro del interior de un anillo se distribuye normalmente con una media de 10 cm y una desviación típica de 0,03.`, p: [
            ['a', t`¿Cuál es la probabilidad de que un anillo tenga un diámetro mayor de 10,075?`, '1 punto'],
            ['b', t`¿Cuál es la probabilidad de que un anillo tenga un diámetro entre 9,97 y 10,03?`, '1 punto']] }
        ] }
      ]
    }
  ]);
})();

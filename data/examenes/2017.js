window.M2 = window.M2 || {};
(() => {
  const t = String.raw;
  const indicaciones = [
    t`**Optatividad:** El alumno deberá escoger una de las dos opciones, pudiendo desarrollar los cuatro ejercicios de la misma en el orden que desee.`,
    t`**Calculadora:** Se permitirá el uso de calculadoras no programables (que no admitan memoria para texto ni representaciones gráficas).`,
    t`**Criterios generales de evaluación:** Los 4 primeros ejercicios se puntuarán sobre un máximo de 2,25 puntos, y el quinto ejercicio sobre un máximo de 1 punto. Se observarán fundamentalmente los siguientes aspectos: Correcta utilización de los conceptos, definiciones y propiedades relacionadas con la naturaleza de la situación que se trata de resolver. Justificaciones teóricas que se aporten para el desarrollo de las respuestas. Claridad y coherencia en la exposición. Precisión en los cálculos y en las notaciones. Deben figurar explícitamente las operaciones no triviales, de modo que puedan reconstruirse la argumentación lógica y los cálculos.`
  ];

  M2.examenesPAU = (M2.examenesPAU || []).concat([
    {
      id: 'pau-2017-junio', anio: 2017, conv: 'Junio', propuesta: 'Propuesta 3/2017',
      examen: 'Matem%C3%A1ticas_Jun_2017.pdf',
      indicaciones,
      bloques: [
        { nombre: 'Opción A', ej: [
          { n: 'E1', e: t`Sean $A = \begin{pmatrix} 1 & -4 \\ -1 & 3 \end{pmatrix}$ y $B = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$.`, p: [
            ['a', t`Estudiar si $A$ y $B$ tienen inversa y calcularla cuando sea posible.`, '1 punto'],
            ['b', t`Determinar $X$ tal que $AX = 2B + I$ siendo $I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$.`, '1,25 puntos']] },
          { n: 'E2', e: t`Determinar la recta $r$ que es paralela al plano $\pi \equiv x - y - z = 0$ y que corta perpendicularmente a la recta $s \equiv \dfrac{x-1}{1} = \dfrac{y+3}{2} = \dfrac{z-2}{-4}$ en el punto $P(2,-1,-2)$.`, pt: '2,25 puntos' },
          { n: 'E3', p: [
            ['a', t`Enunciar el teorema de Bolzano e interpretarlo geométricamente.`, '1 punto'],
            ['b', t`Encontrar un intervalo en el que $P(x) = x^6 + x^4 - 1$ tenga al menos una raíz.`, '1,25 puntos']] },
          { n: 'E4', p: [
            ['a', t`Calcular la recta tangente a la curva $f(x) = 4e^{x-1}$ en el punto $\left(1, f(1)\right)$.`, '1 punto'],
            ['b', t`Calcular el área de la región delimitada en el primer cuadrante por la gráfica de la función $g(x) = x^3$ y la recta $y = 4x$.`, '1,25 puntos']] },
          { n: 'E5', e: t`Se lanzan dos dados (con forma cúbica) al aire. ¿Cuál es la probabilidad de que la suma de los puntos sea 8?`, pt: '1 punto' }
        ] },
        { nombre: 'Opción B', ej: [
          { n: 'E1', p: [
            ['a', t`Discutir el siguiente sistema de ecuaciones según los valores del parámetro $\lambda$:
$$\begin{cases} x + \lambda y + \lambda z = 1 \\ x + y + z = 1 \\ x + 2y + 4z = 2 \end{cases}$$`, '1,25 puntos'],
            ['b', t`Resolverlo para $\lambda = 1$.`, '1 punto']] },
          { n: 'E2', e: t`Dado el plano $\pi \equiv 3x + y + z - 2 = 0$ y los puntos $P(0,1,1)$, $Q(2,-1,-3)$ que pertenecen al plano $\pi$, determinar la recta del plano $\pi$ que pasa por el punto medio entre $P$ y $Q$ y es perpendicular a la recta que une estos puntos.`, pt: '2,25 puntos' },
          { n: 'E3', p: [
            ['a', t`Dado el polinomio $P(x) = \dfrac{x^3}{3} - \dfrac{3x^2}{2} + 2x + C$, hallar $C$ para que el valor de $P(x)$ en su mínimo relativo sea 1.`, '1,25 puntos'],
            ['b', t`Calcular $\displaystyle\lim_{x \to 0^+} x \ln x$.`, '1 punto']] },
          { n: 'E4', e: t`Sea $f(x) = \begin{cases} (x-1)^2 & \text{si } x \le 1 \\ a + \ln x & \text{si } x > 1 \end{cases}$`, p: [
            ['a', t`Encontrar $a$ para que la función sea continua.`, '1 punto'],
            ['b', t`Hallar el área de la región delimitada por la gráfica de $f(x)$ y las rectas $x = 1$, $y = 1$.`, '1,25 puntos']] },
          { n: 'E5', e: t`La probabilidad de obtener cara al lanzar una moneda es $\dfrac12$. ¿Cuál es la probabilidad de sacar 3 caras en tres lanzamientos?`, pt: '1 punto' }
        ] }
      ]
    },
    {
      id: 'pau-2017-septiembre', anio: 2017, conv: 'Septiembre', propuesta: 'Propuesta 4/2017',
      examen: 'Matem%C3%A1ticas_II_Sept_2017.pdf',
      indicaciones,
      bloques: [
        { nombre: 'Opción A', ej: [
          { n: 'E1', p: [
            ['a', t`Sea $M = \begin{pmatrix} 1 & 2 \\ 3 & a \end{pmatrix}$. Estudiar, en función del parámetro $a$, cuando $M$ posee inversa.`, '0,5 puntos'],
            ['b', t`Siendo $A = \begin{pmatrix} 1 & 2 \\ 3 & 7 \end{pmatrix}$, calcular $A^2$ y $A^{-1}$.`, '1,75 puntos']] },
          { n: 'E2', p: [
            ['a', t`Consideremos los puntos $P(-1,-4,0)$, $Q(0,1,3)$, $R(1,0,3)$. Hallar el plano $\pi$ que contiene a los puntos $P$, $Q$ y $R$.`, '1,25 puntos'],
            ['b', t`Calcular $a$ para que el punto $S(3,a,2)$, pertenezca al plano $\pi \equiv x + y - 2z + 5 = 0$.`, '1 punto']] },
          { n: 'E3', p: [
            ['a', t`Dada la función $f(x) = \begin{cases} x, & \text{si } x < 0 \\ x^2 + ax, & \text{si } x \ge 0 \end{cases}$, calcular $a$ para que $f$ sea derivable en $x = 0$.`, '1 punto'],
            ['b', t`Hallar $a$, $b$ y $c$ para que la función $f(x) = ax^2 + b\sin x + c$ verifique $f(0) = 0$, $f'(0) = 1$ y $f''(0) = 2$.`, '1,25 puntos']] },
          { n: 'E4', p: [
            ['a', t`Calcular $\displaystyle\lim_{x \to 0} \frac{e^x - e^{(x^2)}}{x}$.`, '1 punto'],
            ['b', t`Hallar el área de la región del plano comprendida entre las gráficas de las funciones $f(x) = -x^2$, $g(x) = x^2 - 2$.`, '1,25 puntos']] },
          { n: 'E5', e: t`De una bolsa con 2 bolas blancas, 2 negras y 2 amarillas se extraen dos sin devolución (es decir, una vez extraída una bola no se vuelve a poner en la bolsa). Calcular la probabilidad de que las dos sean blancas.`, pt: '1 punto' }
        ] },
        { nombre: 'Opción B', ej: [
          { n: 'E1', p: [
            ['a', t`Discutir según los valores del parámetro $m$ el sistema de ecuaciones lineales $\begin{cases} mx + y + z = 1 \\ x + y + 2z = 1 \end{cases}$.`, '1,25 puntos'],
            ['b', t`Resolverlo para $m = 1$.`, '1 punto']] },
          { n: 'E2', p: [
            ['a', t`Calcular la ecuación de la recta que pasa por el punto $P(2,3,4)$ y es perpendicular al plano $\pi \equiv x + y + 2z + 4 = 0$.`, '1,25 puntos'],
            ['b', t`Calcular $a$ para que las rectas $r \equiv x - 1 = y - 2 = \dfrac{z-2}{2}$, $s \equiv \dfrac{x-1}{a} = \dfrac{y-2}{2} = \dfrac{z-2}{3}$ sean perpendiculares.`, '1 punto']] },
          { n: 'E3', e: t`Consideremos la función $f(x) = \dfrac{x^2+1}{x^2+2}$. Calcular el dominio, asíntotas, intervalos de crecimiento y decrecimiento, extremos relativos. Esbozar su gráfica.`, pt: '2,25 puntos' },
          { n: 'E4', p: [
            ['a', t`Calcular $\displaystyle\lim_{x \to 0} \frac{xe^x - \sin x}{x^2}$.`, '1,25 puntos'],
            ['b', t`Calcular $\displaystyle\int \ln(x)\,dx$.`, '1 punto']] },
          { n: 'E5', e: t`Se tiran al aire, simultáneamente, un dado (con forma cúbica) y una moneda. Teniendo en cuenta que los sucesos son independientes. ¿Cuál es la probabilidad de que en el dado salga un 5 y de que en la moneda salga cara?`, pt: '1 punto' }
        ] }
      ]
    }
  ]);
})();

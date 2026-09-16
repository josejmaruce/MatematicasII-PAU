window.M2 = window.M2 || {};
(() => {
  const t = String.raw;
  const indicaciones = [
    t`**Optatividad: El alumno deberá escoger libremente cinco ejercicios completos de los diez propuestos. Se expresará claramente cuales son los elegidos. Si se resolvieran más, sólo se corregirán los 5 primeros que estén resueltos (según el orden de numeración de pliegos y hojas de cada pliego) y que no aparezcan totalmente tachados.**`,
    t`**Calculadora:** Se permitirá el uso de calculadoras no programables (que no admitan memoria para texto ni representaciones gráficas).`,
    t`**Criterios generales de evaluación:** Los 5 ejercicios se puntuarán sobre un máximo de 2 puntos. Se observarán fundamentalmente los siguientes aspectos: Correcta utilización de los conceptos, definiciones y propiedades relacionadas con la naturaleza de la situación que se trata de resolver. Justificaciones teóricas que se aporten para el desarrollo de las respuestas. Claridad y coherencia en la exposición. Precisión en los cálculos y en las notaciones. **Deben figurar explícitamente las operaciones no triviales**, de modo que puedan reconstruirse la argumentación lógica y los cálculos.`
  ];

  M2.examenesPAU = (M2.examenesPAU || []).concat([
    {
      id: 'pau-2021-junio', anio: 2021, conv: 'Junio', propuesta: 'Propuesta 2/2021',
      examen: 'matematicas_ii_ebau_junio_2021.pdf', criterios: 'cc_matematicas_ii_ebau_junio_2021.pdf', tablaNormal: true,
      indicaciones,
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', p: [
            ['a', t`Discutir según los valores del parámetro $\lambda$ el sistema de ecuaciones lineales siguiente:
$$\begin{cases} x - y + z = 0 \\ 2x + y - z = 0 \\ x + y + \lambda z = 0 \end{cases}$$`, '1,2 puntos'],
            ['b', t`Resolverlo para $\lambda = -1$.`, '0,8 puntos']] },
          { n: 'E2', b: 'Álgebra', e: t`Sea la matriz $A = \begin{pmatrix} n-1 & 0 \\ 1 & -1 \end{pmatrix}$`, p: [
            ['a', t`Determinar los valores de $n$ para los que la matriz $A^2$ tiene inversa.`, '1 punto'],
            ['b', t`Para $n = 2$, hallar la matriz $X$ que verifica la ecuación $AX + A = 2I$, siendo $I$ la matriz identidad de orden 2.`, '1 punto']] },
          { n: 'E3', b: 'Geometría', p: [
            ['a', t`Hallar la recta perpendicular al plano $\pi \equiv x + y + z = 1$ que pasa por el punto $A = (0, 0, 0)$.`, '0,8 puntos'],
            ['b', t`Calcular la ecuación del plano respecto del cual los puntos $P = (1, 1, 1)$ y $Q = (1, 3, -1)$ son simétricos.`, '1,2 puntos']] },
          { n: 'E4', b: 'Geometría', e: t`Dados la recta $r \equiv \dfrac{x+1}{-1} = \dfrac{y-2}{1} = \dfrac{z}{-2}$ y el punto $P = (0, 0, 0)$, hallar la ecuación del plano $\pi$ que contiene a $r$ y pasa por el punto $P$.`, pt: '2 puntos' },
          { n: 'E5', b: 'Análisis', e: t`Representar la función $f(x) = e^{(x^2)}$, determinando antes sus intervalos de crecimiento y decrecimiento, sus extremos relativos, sus intervalos de concavidad y convexidad y sus asíntotas.`, pt: '2 puntos' },
          { n: 'E6', b: 'Análisis', e: t`Calcular $\displaystyle\lim_{x \to 0} \frac{e^x - x - \cos(3x)}{\sin^2(x)}$.`, pt: '2 puntos' },
          { n: 'E7', b: 'Análisis', p: [
            ['a', t`Dadas las funciones $f(x) = x^2$, $g(x) = -x^2 + 8$, hallar los valores de $x \in \mathbb{R}$ para los que $g(x) \ge f(x)$.`, '0,5 puntos'],
            ['b', t`Calcular el área limitada por las gráficas de las funciones $f(x)$ y $g(x)$.`, '1,5 puntos']] },
          { n: 'E8', b: 'Análisis', e: t`Hallar los valores de $a$, $b$ y $c$ para los cuales el polinomio $P(x) = ax^2 + bx + c$ cumple las siguientes condiciones:
- $P(0) = 1$
- La pendiente de la recta tangente a la gráfica de $P(x)$ en $x = 0$ es $m = 1$.
- $\int_0^2 P(x)\,dx = 12$.`, pt: '2 puntos' },
          { n: 'E9', b: 'Probabilidad y estadística', e: t`En un club deportivo, el 55% de los socios son hombres y el 45 % mujeres. Entre los socios, el 60% de los hombres practica la natación, así como el 40% de las mujeres.`, p: [
            ['a', t`Describir los sucesos y sus probabilidades, y calcular la probabilidad de que un socio elegido al azar practique la natación.`, '1,25 puntos'],
            ['b', t`Sabiendo que una persona practica la natación, ¿cuál es la probabilidad de que sea una mujer?`, '0,75 puntos']] },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`El tiempo empleado, en minutos, para obtener la respuesta de un test para detectar cierta enfermedad sigue una distribución normal de media 20 y de desviación típica 4.`, p: [
            ['a', t`¿En qué porcentaje de test se obtiene el resultado entre 16 y 26 minutos?`, '1 punto'],
            ['b', t`¿Cuántos minutos son necesarios para garantizar que se ha obtenido la respuesta del 96.41% de los test?`, '1 punto']] }
        ] }
      ]
    },
    {
      id: 'pau-2021-julio', anio: 2021, conv: 'Julio', propuesta: 'Propuesta 3/2021',
      examen: 'matematicas_ebau_julio_2021.pdf', criterios: 'cc_matematicas_ebau_julio_2021.pdf', tablaNormal: true,
      indicaciones,
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', p: [
            ['a', t`Discutir según los valores del parámetro $\lambda$ el sistema de ecuaciones lineales siguiente:
$$\begin{cases} x + y + z = 0 \\ x - \lambda y = 1 \\ 2x + \lambda z = 1 \end{cases}$$`, '1,2 puntos'],
            ['b', t`Resolverlo para $\lambda = 1$.`, '0,8 puntos']] },
          { n: 'E2', b: 'Álgebra', e: t`Dadas las matrices $M = \begin{bmatrix} 0 & 1 \\ -1 & 1 \end{bmatrix}$ y $N = \begin{bmatrix} -1 & 0 \\ 0 & 2 \end{bmatrix}$, hallar la matriz $P$ que verifica que $M^{-1}PM = N$.`, pt: '2 puntos' },
          { n: 'E3', b: 'Geometría', e: t`Dadas las rectas $r \equiv x = y + 1 = \dfrac{z-2}{2}$ y $s \equiv \begin{cases} x - y + 3 = 0 \\ 2x - z + 3 = 0 \end{cases}$, se pide:`, p: [
            ['a', t`Determinar la posición relativa de $r$ y $s$.`, '1 punto'],
            ['b', t`Hallar la ecuación del plano que contiene a $r$ y $s$.`, '1 punto']] },
          { n: 'E4', b: 'Geometría', e: t`Dada la recta $r \equiv x - 1 = \dfrac{y-2}{-1} = \dfrac{z-1}{2}$`, p: [
            ['a', t`Calcular el plano $\pi_1$ que pasa por $A = (1, 2, 3)$ y es perpendicular a la recta $r$.`, '0,5 puntos'],
            ['b', t`Calcular el plano $\pi_2$ que pasa por $B = (-1, 1, -1)$ y contiene a la recta $r$.`, '1,5 puntos']] },
          { n: 'E5', b: 'Análisis', e: t`Dada la función $f(x) = x^5 - 5x - 1$, determínense sus intervalos de crecimiento y decrecimiento, sus extremos relativos, sus intervalos de concavidad y convexidad y sus puntos de inflexión.`, pt: '2 puntos' },
          { n: 'E6', b: 'Análisis', e: t`Calcular el valor de $m > 0$ para el cual se verifica que $\displaystyle\lim_{x \to 0} \frac{1 - \cos(mx)}{x^2} = 2$.`, pt: '2 puntos' },
          { n: 'E7', b: 'Análisis', p: [
            ['a', t`Estudiar la continuidad de la función definida por $f(x) = \begin{cases} \dfrac{1 - \cos x}{x}, & \text{si } x \ne 0 \\ 0, & \text{si } x = 0 \end{cases}$.`, '1 punto'],
            ['b', t`Calcular $\displaystyle\int x \ln(x^2)\,dx$.`, '1 punto']] },
          { n: 'E8', b: 'Análisis', e: t`Se considera la función $f(x) = x - \cos(x)$`, p: [
            ['a', t`Demostrar que la ecuación $f(x) = 0$ tiene al menos una solución en el intervalo $[0, \pi/2]$.`, '1 punto'],
            ['b', t`Probar que la ecuación $f(x) = 0$ solo puede tener una solución en el intervalo $[0, \pi/2]$, de modo que la solución del apartado anterior es la única.`, '1 punto']] },
          { n: 'E9', b: 'Probabilidad y estadística', e: t`Dentro de una caja hay bolas de varios colores que tienen todas el mismo tamaño y aspecto, siendo algunas de madera y las otras de metacrilato. Concretamente:
- El 48% son blancas y entre ellas dos tercios son de madera.
- El 24% son rojas, y de ellas las tres cuartas partes son de madera.
- El 28% son verdes, de las cuales la mitad son de madera.

Considerando los sucesos: $B =$ "ser blanca", $R =$ "ser roja", $V =$ "ser verde" y $M =$ "ser de madera"`, p: [
            ['a', t`Indicar cuales son los valores de $P(M/B)$, $P(M/R)$ y $P(M/V)$.`, '0,3 puntos'],
            ['b', t`Calcular la probabilidad de que al sacar al azar una de las bolas de la caja, sea de madera.`, '0,7 puntos'],
            ['c', t`Si solo sabemos que una de las bolas de la caja, elegida al azar, es de madera, ¿cual es la probabilidad de que sea blanca?`, '1 punto']] },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`Se sabe que el coeficiente intelectual de la población adulta española sigue una distribución normal de media 100 y desviación típica 20.`, p: [
            ['a', t`¿Qué porcentaje de españoles adultos se espera que tengan un coeficiente intelectual entre 95 y 105?`, '1 punto'],
            ['b', t`Si se considera que una persona es superdotada cuando su coeficiente intelectual es mayor que 160, calcular el porcentaje de españoles adultos que son superdotados.`, '1 punto']] }
        ] }
      ]
    }
  ]);
})();

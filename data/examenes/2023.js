window.M2 = window.M2 || {};
(() => {
  const t = String.raw;
  const indicaciones = [
    t`**Optatividad: El alumno deberá escoger libremente cinco ejercicios completos de los diez propuestos. Se expresará claramente cuáles son los elegidos. Si se resolvieran más, sólo se corregirán los 5 primeros que estén resueltos (según el orden de numeración de pliegos y hojas de cada pliego) y que no aparezcan totalmente tachados.**`,
    t`**Calculadora:** Podrán usarse calculadoras no programables, que no admitan memoria para texto, ni para resolución de ecuaciones, ni para resolución de integrales, ni para representaciones gráficas.`,
    t`**Criterios generales de evaluación:** Los 5 ejercicios se puntuarán sobre un máximo de 2 puntos. Se observarán fundamentalmente los siguientes aspectos: Correcta utilización de los conceptos, definiciones y propiedades relacionadas con la naturaleza de la situación que se trata de resolver. Justificaciones teóricas que se aporten para el desarrollo de las respuestas. Claridad y coherencia en la exposición. Precisión en los cálculos y en las notaciones. **Deben figurar explícitamente las operaciones no triviales**, de modo que puedan reconstruirse la argumentación lógica y los cálculos.`
  ];

  M2.examenesPAU = (M2.examenesPAU || []).concat([
    {
      id: 'pau-2023-junio', anio: 2023, conv: 'Junio', propuesta: 'Propuesta 3/2023',
      examen: 'matematicas_ii_ebau_junio_2023.pdf', criterios: 'cc_matematicas_ii_ebau_junio_2023.pdf', tablaNormal: true,
      indicaciones,
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', e: t`Calcular $\lambda$ y $\mu$ para que el sistema de ecuaciones lineales $\begin{cases} x + 2y + z = \mu \\ \lambda x + y = 1 \\ y + \lambda z = -1 \end{cases}$ tenga infinitas soluciones.`, pt: '2 puntos' },
          { n: 'E2', b: 'Álgebra', e: t`Dadas las matrices $A = \begin{pmatrix} 1 & 0 & 1 \\ -1 & 1 & 0 \end{pmatrix}$, $B = \begin{pmatrix} x & 0 \\ y & 1 \\ z & x+y \end{pmatrix}$ y $C = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$, calcular los valores de $x, y, z \in \mathbb{R}$ para que $AB$ sea igual a la inversa $C^{-1}$ de la matriz $C$.`, pt: '2 puntos' },
          { n: 'E3', b: 'Geometría', e: t`Calcular la ecuación del plano $\pi$ que es perpendicular al plano $\sigma \equiv x + 2y + 3z = 0$ y pasa por los puntos $P = (0, 0, 0)$ y $Q = (0, 1, 1)$.`, pt: '2 puntos' },
          { n: 'E4', b: 'Geometría', e: t`Dados el plano $\pi \equiv x + 2y - 2z = 0$ y la recta $r \equiv \dfrac{x}{-2} = \dfrac{y-4}{2} = \dfrac{z-1}{1}$, se pide:`, p: [
            ['a', t`Comprobar que $r$ es paralela a $\pi$.`, '1 punto'],
            ['b', t`Hallar el plano $\sigma$, distinto de $\pi$ y paralelo a $\pi$, cuya distancia a $r$ coincide con la de $\pi$.`, '1 punto']] },
          { n: 'E5', b: 'Análisis', p: [
            ['a', t`Determinar $a$ y $b$ de modo que las funciones $f(x) = x^2 - a$ y $g(x) = (x - b)e^x$ tomen el mismo valor en un punto en el que ambas tengan un extremo relativo.`, '1 punto'],
            ['b', t`Demostrar que la función $f(x) = 2x + \sin x$ solo se anula en el punto $x = 0$.`, '1 punto']] },
          { n: 'E6', b: 'Análisis', p: [
            ['a', t`Determínense el dominio de definición, intervalos de crecimiento y decrecimiento y los máximos y mínimos relativos, si existen, de la función $f(x) = x(\ln x - 1)$.`, '1 punto'],
            ['b', t`Calcúlese $\displaystyle\int x(\ln x - 1)\,dx$.`, '1 punto']] },
          { n: 'E7', b: 'Análisis', e: t`Calcular $\displaystyle\lim_{x \to 2} \frac{\sqrt{x^3 + x - 1} - \sqrt{x^3 + 1}}{x - 2}$.`, pt: '2 puntos' },
          { n: 'E8', b: 'Análisis', e: t`Calcular el área del recinto limitado por la gráfica de la función $f(x) = xe^{-x}$ y el eje de abscisas cuando $x$ varía en el intervalo $[-1, 0]$.`, pt: '2 puntos' },
          { n: 'E9', b: 'Probabilidad y estadística', e: t`Un 50% de los participantes en un torneo abierto de ajedrez celebrado en Salamanca son españoles, un 30% son europeos no españoles y los demás proceden del resto del mundo. De ellos, dos tercios de los españoles, la mitad de los europeos no españoles y un tercio de los no europeos no pasan de los 40 años.`, p: [
            ['a', t`Indicar las 6 probabilidades que aparecen en el enunciado`, '0,6 puntos'],
            ['b', t`Si se selecciona un participante al azar ¿Calcular la probabilidad de que no tenga más de 40 años?`, '0,7 puntos'],
            ['c', t`Si se elige al azar un participante del torneo y no tiene más de 40 años, ¿cuál es la probabilidad de que sea español?`, '0,7 puntos']] },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`Si lanzamos al mismo tiempo dos dados idénticos y del tipo usual (es decir, que sean cúbicos, que todas sus caras tengan la misma probabilidad de quedar hacia arriba y que en cada una de ellas aparezca un número de puntos que varíe desde el uno hasta el seis), ¿cuál es la probabilidad de que la suma de las puntuaciones obtenidas en los dos dados coincida con la suma más frecuente?`, pt: '2 puntos' }
        ] }
      ]
    },
    {
      id: 'pau-2023-julio', anio: 2023, conv: 'Julio', propuesta: 'Propuesta 1/2023',
      examen: 'matematicas_ebau_julio_2023.pdf', criterios: 'cc_matematicas_ebau_julio_2023.pdf', tablaNormal: true,
      indicaciones,
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', p: [
            ['a', t`Obtener todas las soluciones del sistema $\begin{cases} x + y + z = 1 \\ x + 2y - z = 3 \end{cases}$`, '1 punto'],
            ['b', t`Determinar todos los $a, b \in \mathbb{R}$ para que $x = 5$, $y = -2$, $z = -2$ sea solución del sistema $\begin{cases} x + y + z = 1 \\ x + 2y - z = 3 \\ ax + 2ay + bz = b \end{cases}$. ¿Para cuáles de esos valores la solución del sistema es única?`, '1 punto']] },
          { n: 'E2', b: 'Álgebra', e: t`Dadas las matrices $A = \begin{pmatrix} 1 & 1 \\ 0 & a \\ 1 & 1 \end{pmatrix}$ y $B = \begin{pmatrix} 3 & -1 \\ a & 0 \\ 3 & -1 \end{pmatrix}$ con $a \in \mathbb{R} - \{0\}$.`, p: [
            ['a', t`Calcular la matriz $C$, siendo $c_{11} = 2$, tal que $AC = B$.`, '1 punto'],
            ['b', t`Si $D = B^t A$ siendo $B^t$ la traspuesta de $B$, determinar los valores de $a$ para los que $D$ tiene matriz inversa.`, '1 punto']] },
          { n: 'E3', b: 'Geometría', e: t`Dadas las rectas $r_1 \equiv \begin{cases} x = 1 + t \\ y = 2t \\ z = -1 + t \end{cases}$, $t \in \mathbb{R}$, y $r_2 \equiv \dfrac{x-1}{3} = \dfrac{y}{2} = \dfrac{z}{2}$.`, p: [
            ['a', t`Razonar si existe un plano perpendicular a $r_2$ que contenga a $r_1$.`, '1 punto'],
            ['b', t`Calcular la recta con vector director perpendicular a los de las rectas $r_1$ y $r_2$ y que contiene al punto $(1, 0, 0)$.`, '1 punto']] },
          { n: 'E4', b: 'Geometría', e: t`Sea $r$ la recta que pasa por los puntos $(1, 0, -1)$ y $(0, 1, 1)$,`, p: [
            ['a', t`Determinar el plano que contiene a la recta $r$ y al punto $P = (0, 0, 1)$.`, '1 punto'],
            ['b', t`Calcular la distancia de la recta $r$ al punto $P = (0, 0, 1)$.`, '1 punto']] },
          { n: 'E5', b: 'Análisis', e: t`Sea
$$f(x) = \begin{cases} \dfrac{1}{2-x} & \text{si } x < 1 \\ \ln(x) & \text{si } x \ge 1 \end{cases}$$`, p: [
            ['a', t`Estudiar su continuidad y derivabilidad en $x = 1$.`, '1 punto'],
            ['b', t`Estudiar sus asíntotas verticales y horizontales.`, '1 punto']] },
          { n: 'E6', b: 'Análisis', e: t`Dada la función $f(x) = x^2(x + 3)$, determinar su dominio de definición, puntos de corte de su gráfica con los ejes, intervalos de crecimiento y decrecimiento y extremos relativos.`, pt: '2 puntos' },
          { n: 'E7', b: 'Análisis', e: t`Calcular:`, p: [
            ['a', t`$\displaystyle\lim_{x \to 0} \frac{\sin(x^2)}{x^3 + 4x^2}$`, '1 punto'],
            ['b', t`$\displaystyle\int_0^{\frac{\pi}{2}} \sin(x)\cos^3(x)\,dx$`, '1 punto']] },
          { n: 'E8', b: 'Análisis', e: t`Dadas las funciones $f(x) = -x^2$ y $g(x) = x^3$.`, p: [
            ['a', t`Comprobar que las gráficas de dichas funciones en $[-1, 0]$ sólo se cortan para $x = -1$ y $x = 0$. Demostrar que en $[-1, 0]$ $g(x) \ge f(x)$`, '1 punto'],
            ['b', t`Hallar el área del recinto limitado por las gráficas de dichas funciones.`, '1 punto']] },
          { n: 'E9', b: 'Probabilidad y estadística', e: t`Sean $A$, $B$ y $C$ sucesos de un experimento aleatorio con probabilidades $P(A) = 0{,}3$, $P(B) = 0{,}4$ y $P(C) = 0{,}5$ tales que $A$ y $B$ son independientes y $A$ y $C$ son incompatibles. Calcular las probabilidades $P(A \cap B)$, $P(A \cap C)$, $P(A \cap \bar{C})$, $P(A \cup B)$ y $P(\bar{A} \cup \bar{B})$ siendo $\bar{A}$, $\bar{B}$ y $\bar{C}$ los sucesos complementarios de $A$, $B$ y $C$ respectivamente.`, pt: '2 puntos' },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`De las camionetas que recogen los envases reciclados de una localidad el 45% son de la marca C1, el 30% de la marca C2 y el 25% de la marca C3. La probabilidad de que una camioneta se averíe es: 0,02 si es de la marca C1, 0,05 si es de la marca C2 y 0,04 si es de la marca C3.`, p: [
            ['a', t`Indicar las 6 probabilidades que aparecen en el enunciado`, '0,6 puntos'],
            ['b', t`Si se selecciona una de esas camionetas al azar ¿qué probabilidad tiene de averiarse?`, '0,7 puntos'],
            ['c', t`Suponiendo que una de esas camionetas se ha averiado, ¿cuál es la probabilidad de que haya sido una camioneta de la marca C3?`, '0,7 puntos']] }
        ] }
      ]
    }
  ]);
})();

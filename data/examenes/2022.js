window.M2 = window.M2 || {};
(() => {
  const t = String.raw;
  const indicaciones = [
    t`**Optatividad: El alumno deberá escoger libremente cinco ejercicios completos de los diez propuestos. Se expresará claramente cuáles son los elegidos. Si se resolvieran más, sólo se corregirán los 5 primeros que estén resueltos (según el orden de numeración de pliegos y hojas de cada pliego) y que no aparezcan totalmente tachados.**`,
    t`**Calculadora:** Podrán usarse calculadoras no programables, que no admitan memoria para texto, ni para resolución de ecuaciones, ni para resolución de integrales, ni para representaciones gráficas.`,
    t`**Criterios generales de evaluación:** Los 5 ejercicios se puntuarán sobre un máximo de 2 puntos. Se observarán fundamentalmente los siguientes aspectos: correcta utilización de los conceptos, definiciones y propiedades relacionadas con la naturaleza de la situación que se trata de resolver; justificaciones teóricas que se aporten para el desarrollo de las respuestas; claridad y coherencia en la exposición; precisión en los cálculos y en las notaciones. **Deben figurar explícitamente las operaciones no triviales**, de modo que puedan reconstruirse la argumentación lógica y los cálculos.`
  ];

  M2.examenesPAU = (M2.examenesPAU || []).concat([
    {
      id: 'pau-2022-junio', anio: 2022, conv: 'Junio', propuesta: 'Propuesta 3/2022',
      examen: 'matematicas_ebau_junio_2022.pdf', criterios: 'cc_matematicas_ebau_junio_2022.pdf', tablaNormal: true,
      indicaciones,
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', e: t`Dado el sistema $\begin{cases} 2x + 2my - z = 0 \\ x + 2y + mz = 0 \\ x - my + mz = 0 \end{cases}$`, p: [
            ['a', t`Discuta el sistema el sistema según los distintos valores de $m$.`, '1 punto'],
            ['b', t`Resuelva el sistema si $m = -2$.`, '1 punto']] },
          { n: 'E2', b: 'Álgebra', e: t`Dada la matriz $A = \begin{pmatrix} a & a \\ 0 & 1 \end{pmatrix}$, calcule el valor de $a$ que hace que:
$$A^2 = A^{-1} + \begin{pmatrix} 0 & 3 \\ 0 & 0 \end{pmatrix}$$`, pt: '2 puntos' },
          { n: 'E3', b: 'Geometría', p: [
            ['a', t`Dada la recta $r \equiv \dfrac{x-1}{2} = \dfrac{y+2}{1} = \dfrac{z+1}{4}$ y el plano $\pi \equiv 2x + y + mz = 0$, calcule $m$ para que la recta y el plano sean perpendiculares.`, '1 punto'],
            ['b', t`Calcule el plano perpendicular a los planos $\pi \equiv x + y + z = 1$ y $\pi_1 \equiv x - y + z = 2$, que pasa por el punto $(1, 2, 3)$.`, '1 punto']] },
          { n: 'E4', b: 'Geometría', e: t`Considere el punto $P = (2, 2, 1)$ y el plano $\pi \equiv 2x + 3y - 3z + 6 = 0$.`, p: [
            ['a', t`Halle la recta que pasa por $P$ y es perpendicular a $\pi$.`, '1 punto'],
            ['b', t`Calcule la distancia del punto $Q = (2, 2, -2)$ al plano $\pi$.`, '1 punto']] },
          { n: 'E5', b: 'Análisis', e: t`Dada la función $f(x) = xe^x$, determínense su dominio de definición, asíntotas, intervalos de crecimiento y decrecimiento, extremos relativos, intervalos de concavidad y convexidad y puntos de inflexión. Esbócese también su gráfica.`, pt: '2 puntos' },
          { n: 'E6', b: 'Análisis', e: t`Calcule:`, p: [
            ['a', t`$\displaystyle\lim_{x \to 0} \frac{e^x - x - 1}{x^2}$`, '1 punto'],
            ['b', t`$\displaystyle\int_0^1 xe^x\,dx$`, '1 punto']] },
          { n: 'E7', b: 'Análisis', e: t`Dadas las curvas de ecuaciones $y = \sqrt{3x}$, $y = \frac13 x^2$,`, p: [
            ['a', t`Dibuje las curvas y señale el recinto plano comprendido entre ambas.`, '1 punto'],
            ['b', t`Calcule el área de dicho recinto.`, '1 punto']] },
          { n: 'E8', b: 'Análisis', p: [
            ['a', t`Halle el área del recinto del plano limitado por la gráfica de $f(x) = x^3 - 4x$, el eje OX y las rectas $x = 0$ y $x = 2$.`, '1 punto'],
            ['b', t`Calcule $\displaystyle\lim_{x \to 0} \frac{x \sin x}{2 - 2\cos x}$`, '1 punto']] },
          { n: 'E9', b: 'Probabilidad y estadística', e: t`Una corporación fabrica herramientas de 3 tipos de calidades. Un 10% de calidad Alta; un 70% de calidad Estándar y un 20% de calidad Baja. Se sabe que son defectuosas el 1%; el 10% y el 30% del total de las herramientas respectivamente.`, p: [
            ['a', t`Se elige una herramienta al azar. Definiendo correctamente los sucesos que intervienen, calcúlese la probabilidad de que sea defectuosa.`, '1 punto'],
            ['b', t`Se elige una herramienta que resulta ser defectuosa. Definiendo correctamente los sucesos que intervienen, calcúlese la probabilidad de que la elegida sea de calidad estándar.`, '1 punto']] },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`El tiempo que transcurre hasta la primera avería de una unidad de cierta marca de impresoras viene dado, aproximadamente, por una distribución normal con un promedio de 1500 horas y una desviación típica de 200 horas.`, p: [
            ['a', t`¿Qué porcentaje de impresoras fallarán antes de 1000 horas de funcionamiento?`, '1 punto'],
            ['b', t`Si compramos 500 impresoras ¿Cuántas de esas impresoras tendrán la primera avería entre las 1000 y 2000 horas de uso?`, '1 punto']] }
        ] }
      ]
    },
    {
      id: 'pau-2022-julio', anio: 2022, conv: 'Julio', propuesta: 'Propuesta 2/2022',
      examen: 'matematicas_ebau_julio_2022.pdf', criterios: 'cc_matematicas_ebau_julio_2022.pdf', tablaNormal: true,
      indicaciones,
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', p: [
            ['a', t`Discuta según los valores del parámetro $m$ el sistema de ecuaciones lineales:
$$\begin{cases} x + y + mz = 4 \\ 2x - y + 2z = 3 \\ x - 2y + z = 0 \end{cases}$$`, '1,2 puntos'],
            ['b', t`Resuélvalo para $m = 2$.`, '0,8 puntos']] },
          { n: 'E2', b: 'Álgebra', p: [
            ['a', t`Dadas las matrices $A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}$, $C = \begin{pmatrix} 1 & 3 \\ 2 & 2 \end{pmatrix}$, hállese la matriz $X$ tal que $AX + B = C$.`, '1,2 puntos'],
            ['b', t`Dadas las matrices $M = \begin{pmatrix} 1 & 0 & 1 \\ -1 & 1 & 0 \end{pmatrix}$, $N = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, $P = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 0 & 0 \end{pmatrix}$, explíquese cuales de los productos $MN$, $MP$, $NP$ pueden calcularse, y calcúlense cuando se pueda.`, '0,8 puntos']] },
          { n: 'E3', b: 'Geometría', p: [
            ['a', t`Calcule el plano que pasa por el punto $(1, 0, 1)$ y es paralelo a los vectores $\vec{u} = (1, 1, 1)$ y $\vec{v} = (1, 2, 3)$.`, '1,5 puntos'],
            ['b', t`Calcule el plano paralelo a $3x + 2y + 2z + 1 = 0$ que pasa por el punto $(1, 2, 3)$`, '0,5 puntos']] },
          { n: 'E4', b: 'Geometría', p: [
            ['a', t`Encuéntrense las ecuaciones de la recta que está contenida en el plano $\alpha \equiv x - y = 0$, es paralela al plano $\beta \equiv 2x - 3y + z = 4$ y pasa por el punto $P = (1, 1, 3)$.`, '1 punto'],
            ['b', t`Hállese la ecuación del plano que es paralelo a $r \equiv x - 1 = y + 2 = \dfrac{z-1}{2}$ y pasa por los puntos $A = (0, 3, 1)$ y $B = (-2, 1, -1)$.`, '1 punto']] },
          { n: 'E5', b: 'Análisis', e: t`Dada la función $f(x) = \dfrac{x^2}{2-x}$, se pide:`, p: [
            ['a', t`Encuentre su dominio y calcule sus asíntotas, si las tiene.`, '1 punto'],
            ['b', t`Determine los intervalos de crecimiento y decrecimiento y los máximos y mínimos relativos, si los tiene.`, '1 punto']] },
          { n: 'E6', b: 'Análisis', p: [
            ['a', t`Calcule $\displaystyle\lim_{x \to 0} \frac{\ln(1+x)}{e^x - 1}$.`, '1 punto'],
            ['b', t`Estudiando previamente el signo de la función en el intervalo $[0, 3]$, hállese el área limitada por la gráfica de la función $f(x) = x^3 - 9x$ y el eje de abscisas, cuando $x$ varía en el intervalo $[0, 3]$.`, '1 punto']] },
          { n: 'E7', b: 'Análisis', p: [
            ['a', t`Enuncie el Teorema de Bolzano.`, '1 punto'],
            ['b', t`Averigüe si la función $f(x) = x + \sin x - 2$ se anula en algún punto del intervalo $\left[0, \frac{\pi}{2}\right]$.`, '1 punto']] },
          { n: 'E8', b: 'Análisis', p: [
            ['a', t`Estudie el signo de la función $f(x) = x^3 - 4x^2 + 3x$ en el intervalo $[0, 2]$.`, '0,5 puntos'],
            ['b', t`Calcule el área limitada por la gráfica de la función $f(x) = x^3 - 4x^2 + 3x$ y el eje de abscisas en el intervalo $[0, 2]$.`, '1,5 puntos']] },
          { n: 'E9', b: 'Probabilidad y estadística', e: t`Entre los participantes de un torneo internacional de ajedrez:
- El 28% de ellos son rusos, de los cuales las tres cuartas partes son grandes maestros.
- El 24% son estadounidenses y entre ellos la mitad son grandes maestros.
- El 48% son del resto del mundo, de los cuales un tercio son grandes maestros.

Considerando los sucesos: $R =$ "ser ruso", $E =$ "ser estadounidense", $M =$ "no ser ruso ni estadounidense" y $GM =$ "ser gran maestro"`, p: [
            ['a', t`Indique cuáles son los valores de $P(GM/R)$, $P(GM/E)$ y $P(GM/M)$.`, '0,3 puntos'],
            ['b', t`Calcule la probabilidad de que al elegir al azar a uno de los participantes en el torneo, sea un gran maestro.`, '0,7 puntos'],
            ['c', t`Si se elige al azar a uno de los grandes maestros del torneo, ¿cuál es la probabilidad de que sea ruso?`, '1 punto']] },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`La variable agudeza visual de una población se ajusta a una distribución normal de media 2 cpg (ciclos por segundo) y desviación típica 1 cpg. A los individuos con una agudeza visual inferior a 1.1 cpg se les considera con “problemas visuales graves”.`, p: [
            ['a', t`¿Qué porcentaje de la población tiene “problemas visuales graves”?`, '1 punto'],
            ['b', t`¿Qué porcentaje de la población tiene una agudeza visual entre 2 y 2.9 cpg?`, '1 punto']] }
        ] }
      ]
    }
  ]);
})();

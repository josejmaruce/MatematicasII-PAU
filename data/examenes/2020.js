window.M2 = window.M2 || {};
(() => {
  const t = String.raw;
  const indicaciones = [
    t`**El alumno deberá escoger libremente CINCO problemas completos de los DIEZ propuestos. Se expresará claramente los elegidos. Si se resolvieran más, sólo se corregirán los 5 primeros que estén resueltos (según el orden de numeración de pliegos y hojas de cada pliego) y que no aparezcan totalmente tachados.**`,
    t`**Calculadora:** Se permitirá el uso de calculadoras no programables (que no admitan memoria para texto ni representaciones gráficas).`,
    t`**Criterios generales de evaluación:** Los 5 ejercicios se puntuarán sobre un máximo de 2 puntos. Se observarán fundamentalmente los siguientes aspectos: Correcta utilización de los conceptos, definiciones y propiedades relacionadas con la naturaleza de la situación que se trata de resolver. Justificaciones teóricas que se aporten para el desarrollo de las respuestas. Claridad y coherencia en la exposición. Precisión en los cálculos y en las notaciones. **Deben figurar explícitamente las operaciones no triviales**, de modo que puedan reconstruirse la argumentación lógica y los cálculos.`
  ];

  M2.examenesPAU = (M2.examenesPAU || []).concat([
    {
      id: 'pau-2020-julio', anio: 2020, conv: 'Julio', propuesta: 'Propuesta 3/2020',
      examen: 'matematicas_ii_ebau_2020.pdf', criterios: 'cc_matematicas_ii_ebau_2020.pdf', tablaNormal: true,
      indicaciones,
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', e: t`Se considera el sistema de ecuaciones lineales: $\begin{cases} x - y + az = 0 \\ x - z = 0 \\ 2x + ay - 2z = 0 \end{cases}$`, p: [
            ['a', t`Estudie la existencia y número de soluciones según los valores del parámetro real $a$.`, '1,2 puntos'],
            ['b', t`Resuélvalo, si es posible, para el valor del parámetro $a = -1$.`, '0,8 puntos']] },
          { n: 'E2', b: 'Álgebra', e: t`Sea la matriz $A = \begin{pmatrix} a+1 & 1 \\ a-3 & a-3 \end{pmatrix}$.`, p: [
            ['a', t`Indique para qué valores de $a$ existe la matriz inversa $A^{-1}$.`, '0,5 puntos'],
            ['b', t`Si $a = 4$, $B = \begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}$, $C = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$, encuentre la matriz $X$ que verifica que $B + XA = C$.`, '1,5 puntos']] },
          { n: 'E3', b: 'Geometría', e: t`Sea el plano $\pi \equiv x - 2y + 2z + 1 = 0$, la recta $r \equiv \begin{cases} x - y = 0 \\ z + 1 = 0 \end{cases}$ y el punto $A = (1, 3, -1)$.

Hallar la ecuación del plano que pasa por $A$, es paralelo a $r$ y perpendicular a $\pi$.`, pt: '2 puntos' },
          { n: 'E4', b: 'Geometría', e: t`Dados el punto $A(1, 2, 4)$ y la recta $r \equiv \dfrac{x-1}{2} = \dfrac{y-1}{1} = \dfrac{z-1}{2}$,`, p: [
            ['a', t`Hallar un punto $B$ de la recta $r$ de forma que el vector $\overrightarrow{AB}$ sea paralelo al plano $\pi \equiv x + 2z = 0$.`, '1,5 puntos'],
            ['b', t`Hallar un vector $(a, b, c)$ perpendicular a $(1, 0, -1)$ y $(2, 1, 0)$.`, '0,5 puntos']] },
          { n: 'E5', b: 'Análisis', e: t`Representar gráficamente la función $f(x) = xe^x$, calculando previamente sus extremos relativos, intervalos de crecimiento y decrecimiento, concavidad y convexidad y sus asíntotas.`, pt: '2 puntos' },
          { n: 'E6', b: 'Análisis', e: t`Demuestre que la ecuación $x^3 - 12x = -2$ tiene una solución en el intervalo $[-2, 2]$ y pruebe además que esa solución es única.`, pt: '2 puntos' },
          { n: 'E7', b: 'Análisis', p: [
            ['a', t`Calcular $\displaystyle\lim_{x \to 0} \frac{e^x - \cos x - x}{e^x + \sin x - 1}$.`, '1 punto'],
            ['b', t`Calcular $\displaystyle\int_0^{\frac{\pi}{2}} (\sin x + \cos x)\,dx$`, '1 punto']] },
          { n: 'E8', b: 'Análisis', p: [
            ['a', t`Calcule los puntos de corte de las gráficas de las funciones $f(x) = \dfrac{2}{x}$ y $g(x) = 3 - x$.`, '0,5 puntos'],
            ['b', t`Sabiendo que en el intervalo $[1, 2]$ se verifica que $g(x) \ge f(x)$ calcular el área del recinto limitado por la gráfica de ambas funciones en dicho intervalo.`, '1,5 puntos']] },
          { n: 'E9', b: 'Probabilidad y estadística', e: t`El peso de los alumnos de 2º de bachillerato de un instituto de León, sigue una distribución normal, de media 75 kg y de desviación típica 5. Si se elige al azar un alumno, calcular la probabilidad de que:`, p: [
            ['a', t`Tenga un peso entre 70 y 80 kg.`, '1 punto'],
            ['b', t`Tenga un peso superior a 85 kg.`, '1 punto']] },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`La probabilidad de que a un puerto llegue un barco de tonelaje bajo, medio o alto es 0,6, 0,3 y 0,1, respectivamente. La probabilidad de que necesite mantenimiento en el puerto es 0,25 para los barcos de bajo tonelaje, 0,4 para los de tonelaje medio y 0,6 para los de tonelaje alto.`, p: [
            ['a', t`Si llega un barco a puerto, calcule la probabilidad de que necesite mantenimiento.`, '1 punto'],
            ['b', t`Si un barco ha necesitado mantenimiento, calcule la probabilidad de que sea de tonelaje medio.`, '1 punto']] }
        ] }
      ]
    },
    {
      id: 'pau-2020-septiembre', anio: 2020, conv: 'Septiembre', propuesta: 'Propuesta 1/2020',
      examen: 'matematicas_ii_sept_2020.pdf', criterios: 'cc_matematicas_ebau_sept_2020.pdf', tablaNormal: true,
      indicaciones,
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', p: [
            ['a', t`Discutir el sistema de ecuaciones lineales según los valores del parámetro $\lambda$:
$$\begin{cases} \lambda x + y = 1 \\ x + \lambda y + z = 2 \\ x + y + z = 2 \end{cases}$$`, '1,2 puntos'],
            ['b', t`Resolverlo para $\lambda = 1$.`, '0,8 puntos']] },
          { n: 'E2', b: 'Álgebra', e: t`Sea la matriz $A = \begin{pmatrix} 1 & 0 \\ m & n \end{pmatrix}$`, p: [
            ['a', t`Encontrar los valores de $m$ y $n$ para que se verifique: $A^2 = A^t$ ($A^t \equiv$ la traspuesta de $A$).`, '1,2 puntos'],
            ['b', t`¿Para qué valores de $m$ y $n$ la matriz $A$ no es invertible?`, '0,8 puntos']] },
          { n: 'E3', b: 'Geometría', e: t`Dados el punto $P(2, 1, 1)$ y la recta $r \equiv \dfrac{x-2}{1} = \dfrac{y-3}{-1} = \dfrac{z-4}{-3}$,`, p: [
            ['a', t`Hallar la recta paralela a $r$ que pase por $P$.`, '0,8 puntos'],
            ['b', t`Hallar la ecuación del plano que pasa por el punto $P$ y contiene a la recta $r$.`, '1,2 puntos']] },
          { n: 'E4', b: 'Geometría', p: [
            ['a', t`Encontrar la ecuación de la recta que pasa por el punto $(1, 2, 3)$ y es paralela a la recta $r \equiv \begin{cases} x - y - z - 1 = 0 \\ x + y + z - 3 = 0 \end{cases}$.`, '1 punto'],
            ['b', t`Calcular el punto simétrico del $(1, 2, 3)$ respecto del plano $\pi \equiv 3x + 2y + z + 4 = 0$.`, '1 punto']] },
          { n: 'E5', b: 'Análisis', e: t`Determinar la función $f(x) = x^3 + ax^2 + bx + c$, conociendo que tiene un punto de inflexión en $x = 1$ y que la recta tangente a su gráfica en el punto $(-1, 0)$ es el eje de abscisas.`, pt: '2 puntos' },
          { n: 'E6', b: 'Análisis', e: t`Demostrar que la ecuación $x^4 + 3x = 1 + \sin x$ tiene alguna solución real en el intervalo $[0, 2]$. Probar que la solución es única.`, pt: '2 puntos' },
          { n: 'E7', b: 'Análisis', p: [
            ['a', t`Calcular $\displaystyle\lim_{x \to 1} \frac{\sqrt{x^2 - x + 1} - \sqrt{2x - 1}}{1 - x}$.`, '1 punto'],
            ['b', t`Dada la función $f(x) = \dfrac{2x - e^{-x}}{x^2 + e^{-x}}$, hallar la función primitiva suya $F(x)$ que verifique $F(0) = 3$.`, '1 punto']] },
          { n: 'E8', b: 'Análisis', p: [
            ['a', t`Dada la función $f(x) = \dfrac{\ln x}{x}$. Encontrar sus extremos relativos y los intervalos de crecimiento y decrecimiento.`, '1 punto'],
            ['b', t`Dada la función $f(x) = x^2 - 2x$. Estudiar el signo de la función en el intervalo $[1, 3]$ y encontrar el área del recinto comprendido entre su gráfica, el eje OX y las rectas $x = 1$ y $x = 3$.`, '1 punto']] },
          { n: 'E9', b: 'Probabilidad y estadística', e: t`El consumo de azúcar en un determinado país, calculado en Kg (kilogramos) por persona y año, varía según una distribución normal de media 15 y desviación típica 5.`, p: [
            ['a', t`¿Qué porcentaje de personas de ese país consumen menos de 10 Kg de azúcar al año?`, '1 punto'],
            ['b', t`¿Cuál es el porcentaje de personas del país cuyo consumo anual de azúcar es superior a 25 Kg?`, '1 punto']] },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`Los estudiantes, que comienzan los estudios de Medicina, en el conjunto formado por las comunidades autónomas de Andalucía, Baleares y Castilla y León, se distribuyen de la siguiente forma: un 50% de Andalucía, un 15% de Baleares y un 35% provienen de Castilla y León. Los porcentajes de dichos estudiantes que no consiguen el título de Médico son los siguientes: 15% de Andalucía, 10% de Baleares y 5% de Castilla y León`, p: [
            ['a', t`Calcular la probabilidad de que uno de dichos estudiantes, elegido al azar, no consiga el título de Licenciado en Medicina.`, '1 punto'],
            ['b', t`Si un alumno no consigue el título de Licenciado en Medicina, ¿es más probable que provenga de Andalucía o de Castilla y León?`, '1 punto']] }
        ] }
      ]
    }
  ]);
})();

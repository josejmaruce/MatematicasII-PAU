window.M2 = window.M2 || {};
(() => {
  const t = String.raw;
  const optatividad = t`**Optatividad:** El alumno deberá escoger una de las dos opciones, pudiendo desarrollar los cinco ejercicios de la misma en el orden que desee.`;
  const calculadora = t`**Calculadora:** Se permitirá el uso de calculadoras no programables (que no admitan memoria para texto ni representaciones gráficas).`;
  const aspectos = t`Se observarán fundamentalmente los siguientes aspectos: Correcta utilización de los conceptos, definiciones y propiedades relacionadas con la naturaleza de la situación que se trata de resolver. Justificaciones teóricas que se aporten para el desarrollo de las respuestas. Claridad y coherencia en la exposición. Precisión en los cálculos y en las notaciones. **Deben figurar explícitamente las operaciones no triviales**, de modo que puedan reconstruirse la argumentación lógica y los cálculos.`;

  M2.examenesPAU = (M2.examenesPAU || []).concat([
    {
      id: 'pau-2019-junio', anio: 2019, conv: 'Junio', propuesta: 'Propuesta 4',
      examen: 'matematicas_junio_2019.pdf', criterios: 'criterios_matematicas_junio_2019.pdf', tablaNormal: true,
      indicaciones: [optatividad, calculadora,
        t`**Criterios generales de evaluación:** Cada uno de los ejercicios se puntuará sobre un máximo de 2 puntos. ${aspectos}`],
      bloques: [
        { nombre: 'Opción A', ej: [
          { n: 'E1', e: t`Dado el sistema de ecuaciones: $\begin{pmatrix} 1 & 1 & m \\ 2 & 1 & 0 \\ 2 & 2 & 2 \end{pmatrix} \begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 4 \\ 3 \\ 6 \end{pmatrix}$.`, p: [
            ['a', t`Estudie la existencia y unicidad de soluciones según los valores del parámetro $m$.`, '1 punto'],
            ['b', t`Resuelva el sistema de ecuaciones anterior para el caso $m = 2$.`, '1 punto']] },
          { n: 'E2', p: [
            ['a', t`Calcular la ecuación del plano $\pi$ que contiene a la recta $r \equiv \dfrac{x-1}{2} = \dfrac{y-1}{3} = \dfrac{z-1}{2}$ y pasa por el punto $A = (1, 2, 1)$.`, '1 punto'],
            ['b', t`Calcule la ecuación de la recta $r$ que pasa por el punto $B = (2, 1, 2)$ y es perpendicular a las rectas $s_1 \equiv \dfrac{x-1}{2} = \dfrac{y-1}{2} = \dfrac{z-1}{2}$ y $s_2 \equiv \dfrac{x-2}{-1} = \dfrac{y-1}{3} = \dfrac{z}{2}$.`, '1 punto']] },
          { n: 'E3', e: t`Dada la función $f(x) = 2x^3 + 3x^2 - 12x$, para $x \in \mathbb{R}$.`, p: [
            ['a', t`Calcule sus máximos y mínimos relativos y sus intervalos de crecimiento y decrecimiento.`, '1 punto'],
            ['b', t`Calcule el máximo y mínimo absolutos en el intervalo $[-2, 2]$.`, '1 punto']] },
          { n: 'E4', p: [
            ['a', t`Calcular $\displaystyle\lim_{x \to 0} \frac{\cos(x) - 1}{x \sin(x)}$.`, '1 punto'],
            ['b', t`Calcular el área encerrada por las gráficas de $f(x) = 4x$ y de $g(x) = x^3$ en el intervalo $[0, 2]$, probando anteriormente que en dicho intervalo $f \ge g$.`, '1 punto']] },
          { n: 'E5', e: t`Las notas de Matemáticas II de 500 alumnos presentados al examen de EBAU tienen una distribución normal con media 6,5 y desviación típica 2.`, p: [
            ['a', t`Calcule la probabilidad de que un alumno haya obtenido más de 8 puntos.`, '1 punto'],
            ['b', t`¿Cuántos alumnos obtuvieron notas menores de 5 puntos?`, '1 punto']] }
        ] },
        { nombre: 'Opción B', ej: [
          { n: 'E1', p: [
            ['a', t`Encontrar los valores de $k$ para que la matriz $A = \begin{pmatrix} k-1 & 2 & -2 \\ 0 & k-2 & 1 \\ 1 & 0 & 1 \end{pmatrix}$ sea invertible.`, '1 punto'],
            ['b', t`Encontrar la inversa de $A$ para $k = 2$.`, '1 punto']] },
          { n: 'E2', e: t`Sean la recta $r \equiv \dfrac{x-1}{m} = \dfrac{y-1}{2} = \dfrac{z-1}{4}$ y el plano $\pi \equiv x + y + kz = 0$.

Encontrar $m$ y $k$ para que:`, p: [
            ['a', t`La recta $r$ sea perpendicular al plano $\pi$.`, '1 punto'],
            ['b', t`La recta $r$ esté contenida en el plano $\pi$.`, '1 punto']] },
          { n: 'E3', e: t`Sea el polinomio $f(x) = ax^3 + bx^2 + cx + d$ del cual sabemos que $f(0) = 1$, $f(1) = 0$ y que tiene extremos relativos en $x = 0$ y $x = 1$. Calcular $a, b, c$ y $d$.`, pt: '2 puntos' },
          { n: 'E4', p: [
            ['a', t`Sea $f(x) = \dfrac{2x+3}{x^2+3x+1}$. Hallar el área del recinto limitado por la gráfica de $f(x)$, el eje $OX$ y las rectas $x = 0$ y $x = 2$.`, '1 punto'],
            ['b', t`Calcular $\displaystyle\lim_{x \to 0} \frac{x \sin(x)}{3\cos(x) - 3}$.`, '1 punto']] },
          { n: 'E5', e: t`En una competición de tiro olímpico hay 10 rifles, 4 con visor telescópico y 6 sin él. La probabilidad de que un tirador haga blanco con un rifle con visor telescópico es 0,95 y sin él es de 0,65.`, p: [
            ['a', t`Halla la probabilidad de hacer blanco escogiendo un rifle al azar.`, '1 punto'],
            ['b', t`Si el tirador hace blanco. ¿Es más probable que haya disparado con un rifle con visor telescópico o sin él?`, '1 punto']] }
        ] }
      ]
    },
    {
      id: 'pau-2019-julio', anio: 2019, conv: 'Julio', propuesta: 'Propuesta 1',
      examen: 'matematicas_ii_julio_2019.pdf', criterios: 'criterios_matematicas_ii_julio_2019.pdf', tablaNormal: true,
      indicaciones: [optatividad, calculadora,
        t`**Criterios generales de evaluación:** Los 5 ejercicios se puntuarán sobre un máximo de 2 puntos. ${aspectos}`],
      bloques: [
        { nombre: 'Opción A', ej: [
          { n: 'E1', p: [
            ['a', t`Discutir según los valores del parámetro $m$ el sistema de ecuaciones lineales
$$\begin{cases} x + y - z = 1 \\ 2x + y + mz = 4 \end{cases}$$`, '1 punto'],
            ['b', t`Resolverlo para $m = 1$.`, '1 punto']] },
          { n: 'E2', p: [
            ['a', t`Consideremos los vectores $\vec{u} = (1, 1, a)$ y $\vec{v} = (1, -1, a)$. Calcular $a$ para que sean perpendiculares.`, '0,5 puntos'],
            ['b', t`Calcular un vector unitario perpendicular a los vectores $\vec{p} = (1, 2, 3)$ y $\vec{q} = (1, -2, -3)$.`, '1,5 puntos']] },
          { n: 'E3', e: t`Dada la función $f(x) = \begin{cases} -x^2 - 2x, & \text{si } x < 0 \\ x^2 - 4x, & \text{si } x \ge 0 \end{cases}$.`, p: [
            ['a', t`Probar que posee un máximo relativo en $-1$ y un mínimo relativo en 2.`, '1,4 puntos'],
            ['b', t`Probar que no posee extremo relativo en 0.`, '0,6 puntos']] },
          { n: 'E4', p: [
            ['a', t`Calcular $\displaystyle\lim_{x \to 0} \frac{\sin x}{e^x - \cos x}$`, '1 punto'],
            ['b', t`Calcular $a$, siendo $a > 1$, para que el área de la región del plano comprendida entre las gráficas de las funciones $f(x) = x$, $g(x) = ax$ y $x = 1$ sea 1.`, '1 punto']] },
          { n: 'E5', e: t`La temperatura del cuerpo humano sigue una distribución normal de media 37 ºC y desviación típica 0,5 ºC.`, p: [
            ['a', t`Calcular la probabilidad de que la temperatura de una persona esté comprendida entre 36 ºC y 38 ºC`, '1 punto'],
            ['b', t`Calcular la probabilidad de que la temperatura de una persona sea menor que 36,5 ºC.`, '1 punto']] }
        ] },
        { nombre: 'Opción B', ej: [
          { n: 'E1', e: t`Dadas las matrices $A = \begin{pmatrix} 1 & 0 & 1 \\ -1 & 1 & 0 \end{pmatrix}$, $M = \begin{pmatrix} x & 0 \\ y & 1 \\ x-y & 1 \end{pmatrix}$ y $N = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$, calcular los valores de $x$ e $y$, para que el producto $AM$ sea igual a la inversa de la matriz $N$.`, pt: '2 puntos' },
          { n: 'E2', e: t`Hallar $a$ y $b$ para que los vectores $(a, -1, 2)$ y $(1, b, -2)$ sean perpendiculares y las dos primeras coordenadas de su producto vectorial sean iguales.`, pt: '2 puntos' },
          { n: 'E3', p: [
            ['a', t`Enunciar el teorema de Rolle.`, '1 punto'],
            ['b', t`Indicar un punto en el que la función $f(x) = 2x - \sin x$ tome el valor 0, y demostrar (o bien usando el teorema del apartado previo o bien con algún otro razonamiento) que esta función sólo se anula en ese punto.`, '1 punto']] },
          { n: 'E4', e: t`Determínense los valores de $a$ y de $b$ para los cuales la función definida por:
$$f(x) = \begin{cases} a + \cos x, & \text{si } x \le 0 \\ x^2 - 2bx + 1, & \text{si } x > 0 \end{cases},$$
es continua y verifica que $\displaystyle\int_0^1 f(x)\,dx = \frac13$.`, pt: '2 puntos' },
          { n: 'E5', e: t`En una empresa de alquiler de vehículos con conductor:
- Trabajan 50 conductores de menos de 45 años, de los cuales 15 hablan inglés.
- Trabajan 30 conductores de entre 45 y 55 años, de los cuales 6 hablan inglés.
- Trabajan 20 conductores de más de 55 años, de los cuales 3 hablan inglés.

Considerando los sucesos: $A =$ “tener menos de 45 años”, $B =$ “tener entre 45 y 55 años”, $C =$ “tener más de 55 años” e $I =$ “hablar inglés”:`, p: [
            ['a', t`Calcular $P(I/A)$, $P(I/B)$ y $P(I/C)$.`, '0,9 puntos'],
            ['b', t`Si se elige al azar un conductor, y éste habla inglés, ¿cuál es la probabilidad de que tenga menos de 45 años?`, '1,1 puntos']] }
        ] }
      ]
    }
  ]);
})();

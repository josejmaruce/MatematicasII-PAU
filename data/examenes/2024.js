window.M2 = window.M2 || {};
(() => {
  const t = String.raw;
  const optatividad = t`**Optatividad: El alumno deberá escoger libremente cinco ejercicios completos de los diez propuestos. Se expresará claramente cuáles son los elegidos. Si se resolvieran más, sólo se corregirán los 5 primeros que estén resueltos (según el orden de numeración de pliegos y hojas de cada pliego) y que no aparezcan totalmente tachados.**`;
  const calculadoraAntigua = t`**Calculadora:** Se permitirá el uso de calculadoras no programables (que no admitan memoria para texto ni representaciones gráficas).`;
  const calculadora = t`**Calculadora:** Podrán usarse calculadoras no programables, que no admitan memoria para texto, ni para resolución de ecuaciones, ni para resolución de integrales, ni para representaciones gráficas.`;
  const criterios = t`**Criterios generales de evaluación:** Los 5 ejercicios se puntuarán sobre un máximo de 2 puntos. Se observarán fundamentalmente los siguientes aspectos: Correcta utilización de los conceptos, definiciones y propiedades relacionadas con la naturaleza de la situación que se trata de resolver. Justificaciones teóricas que se aporten para el desarrollo de las respuestas. Claridad y coherencia en la exposición. Precisión en los cálculos y en las notaciones. **Deben figurar explícitamente las operaciones no triviales**, de modo que puedan reconstruirse la argumentación lógica y los cálculos.`;
  const criteriosPuntoYComa = t`**Criterios generales de evaluación:** Los 5 ejercicios se puntuarán sobre un máximo de 2 puntos. Se observarán fundamentalmente los siguientes aspectos: correcta utilización de los conceptos, definiciones y propiedades relacionadas con la naturaleza de la situación que se trata de resolver; justificaciones teóricas que se aporten para el desarrollo de las respuestas; claridad y coherencia en la exposición; precisión en los cálculos y en las notaciones. **Deben figurar explícitamente las operaciones no triviales**, de modo que puedan reconstruirse la argumentación lógica y los cálculos.`;

  M2.examenesPAU = (M2.examenesPAU || []).concat([
    {
      id: 'pau-2024-junio', anio: 2024, conv: 'Junio', propuesta: 'Propuesta 1/2024',
      examen: 'matematicas_ii_fase_general_ebau_junio_2024.pdf', criterios: 'cc_matematicas_ii_fase_obligatoria_ebau_junio_2024.pdf', tablaNormal: true,
      indicaciones: [optatividad, calculadora, criteriosPuntoYComa],
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', p: [
            ['a', t`Discutir el sistema de ecuaciones lineales según los valores del parámetro $a \in \mathbb{R}$:
$$\begin{cases} x + \dfrac{y}{2} + z = 0 \\ 2ax + y = 0 \\ 2x + y + az = 0 \end{cases}.$$`, '1,2 puntos'],
            ['b', t`Resolverlo para $a = 1$.`, '0,8 puntos']] },
          { n: 'E2', b: 'Álgebra', e: t`Sean $a \in \mathbb{R}$ y $M = \begin{pmatrix} 1 & 1 & 2 \\ a & 1 & 0 \\ 1 & 1 & a \end{pmatrix}$.`, p: [
            ['a', t`Calcular el determinante y el rango de $M$ para cada valor $a \in \mathbb{R}$.`, '1 punto'],
            ['b', t`Para $a = 0$, calcular el determinante de la matriz $P$ cuando $2PM = M^3$.`, '1 punto']] },
          { n: 'E3', b: 'Geometría', e: t`Hallar el punto simétrico del punto $P = (1, 0, -1)$ respecto de la recta $r \equiv \dfrac{x-1}{1} = \dfrac{y}{2} = \dfrac{z}{2}$.`, pt: '2 puntos' },
          { n: 'E4', b: 'Geometría', p: [
            ['a', t`Determinar los valores del parámetro $k \in \mathbb{R}$ para los que las dos rectas
$$r_1 \equiv \begin{cases} x = 1 \\ y = kt \\ z = k - 2t \end{cases},\ t \in \mathbb{R}, \qquad \text{y} \qquad r_2 \equiv \begin{cases} x + 2y + 2z = -1 \\ x + y + z = k \end{cases}$$
son paralelas.`, '1 punto'],
            ['b', t`Para $k = 2$ ¿Existe algún plano que contenga a las rectas $r_1$ y $r_2$? En caso afirmativo calcular el plano o los planos que las contengan.`, '1 punto']] },
          { n: 'E5', b: 'Análisis', e: t`Probar que la ecuación $e^{-x}(x - 1) = 1$ no tiene solución para $x \in \mathbb{R}$.`, pt: '2 puntos' },
          { n: 'E6', b: 'Análisis', e: t`Se considera la función $f(x) = x^3 + Ax^2 + Bx + C$. Determinar el valor de los parámetros $A$, $B$ y $C$ tales que $f(-1) = 0$, la función $f$ presenta un extremo relativo en $x = 0$ y la recta tangente a la gráfica de la función $f$ en $x = -1$ es paralela a la recta de ecuación $y + 3x = 0$.`, pt: '2 puntos' },
          { n: 'E7', b: 'Análisis', e: t`Dada la función $f(x) = e^x x^{-1}$, determinar su dominio de definición, asíntotas verticales y horizontales, intervalos de crecimiento y decrecimiento y extremos relativos. Esbozar su gráfica.`, pt: '2 puntos' },
          { n: 'E8', b: 'Análisis', e: t`Calcular:`, p: [
            ['a', t`$\displaystyle\lim_{x \to 0} \frac{x(e^x - 1)}{\cos(x) - 1}$.`, '1 punto'],
            ['b', t`$\displaystyle\int_0^2 e^{-x}(x - 1)\,dx$.`, '1 punto']] },
          { n: 'E9', b: 'Probabilidad y estadística', e: t`Entre los vehículos que revisa un taller mecánico:
- El 48% de ellos son coches, de los cuales las tres cuartas partes requieren reparación.
- El 28% son motocicletas y entre ellas la mitad requieren reparación.
- El 24% son furgonetas, de las cuales un tercio requieren reparación.

Se consideran los sucesos: $C =$ "coche", $M =$ "motocicleta", $F =$ "furgoneta" y $R =$ "requiere reparación".`, p: [
            ['a', t`Indicar qué probabilidades de sucesos, condicionados o no, se consideran en el enunciado y cuáles son sus valores.`, '0,2 puntos'],
            ['b', t`Calcular $P(R \cap F)$, $P(R)$ y $P(C/R)$.`, '1,3 puntos'],
            ['c', t`¿Son independientes los sucesos $C$ y $R$?`, '0,5 puntos']] },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`Se sabe que la cantidad de tiempo que los habitantes de Astorga usan el móvil cada día sigue aproximadamente una distribución normal de media 160 minutos y desviación típica 30 minutos. Calcular:`, p: [
            ['a', t`La probabilidad de que un habitante determinado de Astorga use el móvil cada día menos de dos horas.`, '1 punto'],
            ['b', t`El porcentaje de habitantes de Astorga que usan el móvil cada día más de tres horas y 50 minutos.`, '1 punto']] }
        ] }
      ]
    },
    {
      id: 'pau-2024-julio', anio: 2024, conv: 'Julio', propuesta: 'Propuesta 2/2024',
      examen: 'matematicas_ii_fase_general_ebau_julio_2024.pdf', criterios: 'cc_matematicas_ii_fase_obligatoria_ebau_julio_2024.pdf', tablaNormal: true,
      indicaciones: [optatividad, calculadoraAntigua, criterios],
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', p: [
            ['a', t`Discutir según los valores del parámetro $\lambda$ el siguiente sistema: $\begin{cases} \lambda x + y - z = 1 \\ -x + y + 2z = 0 \\ 2y + \lambda z = 1 \end{cases}$`, '1,2 puntos'],
            ['b', t`Resolverlo para $\lambda = 1$.`, '0,8 puntos']] },
          { n: 'E2', b: 'Álgebra', e: t`Dadas las matrices $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 2 \\ 1 & 0 \\ -1 & 1 \end{pmatrix}$, $C = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$ y $D = \begin{pmatrix} 0 & 3 \\ 1 & 3 \end{pmatrix}$, hallar la matriz $X$ tal que $AB + CX = D$.`, pt: '2 puntos' },
          { n: 'E3', b: 'Geometría', e: t`Dados la recta $r \equiv x = y = z$, el plano $\pi \equiv x + 2y - 3z = 0$ y el punto $P = (1, 1, 1)$, se pide:`, p: [
            ['a', t`Determinar la posición relativa de $r$ y $\pi$.`, '1 punto'],
            ['b', t`Hallar la recta perpendicular a $r$ y contenida en $\pi$ que pasa por $P$.`, '1 punto']] },
          { n: 'E4', b: 'Geometría', e: t`Determinar el plano que pasa por los puntos $P = (1, 1, 2)$ y $Q = (3, -1, 1)$ y es paralelo a la recta $r \equiv x - 1 = y = z$.`, pt: '2 puntos' },
          { n: 'E5', b: 'Análisis', e: t`Dada la función $f(x) = e^x + x^3 - 2$, demostrar que $f(x)$ se anula para algún valor de $x$ y que ese valor es único.`, pt: '2 puntos' },
          { n: 'E6', b: 'Análisis', e: t`Dada la función $f(x) = \begin{cases} \dfrac{\cos x - a}{bx^2} & \text{si } x \ne 0 \\ 1 & \text{si } x = 0 \end{cases}$, ¿qué valores tienen que tomar los parámetros $a \in \mathbb{R}$ y $b \in \mathbb{R} - \{0\}$ para que esta función sea continua en todo $\mathbb{R}$?`, pt: '2 puntos' },
          { n: 'E7', b: 'Análisis', e: t`Calcular los valores de $a$, $b$ y $c$ para los cuales la función $f(x) = x^3 + ax^2 + bx + c$, tiene extremos relativos en $x = 0$ y $x = 2$ y además la gráfica de $f(x)$ corta al eje de abscisas para $x = 1$.`, pt: '2 puntos' },
          { n: 'E8', b: 'Análisis', p: [
            ['a', t`Dada la función $f(x) = \dfrac{\ln x}{x^2 - 3x + 2}$, hallar su dominio de definición y determinar sus asíntotas horizontales y verticales.`, '1 punto'],
            ['b', t`Calcular $\displaystyle\int \frac{1}{x^2 - 3x + 2}\,dx$.`, '1 punto']] },
          { n: 'E9', b: 'Probabilidad y estadística', e: t`Entre los automóviles que se fabrican de una cierta marca, un 50% son convencionales (es decir, con motor de gasolina o de gasoil), un 30% híbridos y un 20% eléctricos. De ellos, un 70% de los convencionales, un 80% de los híbridos y un 85% de los eléctricos tienen potencia $< 140$ CV y el resto la tienen $\ge 140$ CV. Se pide:`, p: [
            ['a', t`Calcular la probabilidad de que un coche de esa marca elegido al azar sea convencional con potencia $\ge 140$ CV. Lo mismo para híbrido o eléctrico con potencia $\ge 140$ CV.`, '1 punto'],
            ['b', t`Si se sabe que el coche elegido tiene al menos 140 CV, ¿cuál es la probabilidad de que sea de tipo convencional?`, '1 punto']] },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`Suponiendo que el tiempo que dura una partida de torneo entre maestros de ajedrez sigue aproximadamente una distribución normal de media 160 minutos y desviación típica 30 minutos, calcular:`, p: [
            ['a', t`La probabilidad de que una determinada partida de ajedrez jugada en un torneo de maestros acabe en menos de dos horas.`, '1 punto'],
            ['b', t`El porcentaje de partidas de torneo entre maestros de ajedrez que duran más de tres horas y 50 minutos.`, '1 punto']] }
        ] }
      ]
    },
    {
      id: 'pau-2024-junio-mejora', anio: 2024, conv: 'Junio', fase: 'Fase de mejora de nota', propuesta: 'Propuesta 3/2024',
      examen: 'matematicas_ii_fase_mejora_nota_ebau_junio_2024.pdf', criterios: 'cc_matematicas_ii_fase_mejora_ebau_junio_2024.pdf', tablaNormal: true,
      indicaciones: [optatividad, calculadoraAntigua, criterios],
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', e: t`Dado el sistema $\begin{cases} 3x + 2y - z = 1 \\ x - y + 2z = 3 \\ mx + 5y - 4z = -1 \end{cases}$`, p: [
            ['a', t`Estudiar el sistema en función del parámetro $m \in \mathbb{R}$.`, '1,2 puntos'],
            ['b', t`Resolverlo cuando sea compatible indeterminado.`, '0,8 puntos']] },
          { n: 'E2', b: 'Álgebra', e: t`Dadas las matrices $A = \begin{pmatrix} 1 & 1 & 2 \\ 0 & 1 & a \end{pmatrix}$ y $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \\ -1 & a \end{pmatrix}$ siendo $a \in \mathbb{R}$.`, p: [
            ['a', t`Calcular $AB$.`, '0,5 puntos'],
            ['b', t`Estudiar para qué valores de $a$ la matriz $AB$ tiene inversa, calculándola cuando $a = 1$.`, '1,5 puntos']] },
          { n: 'E3', b: 'Geometría', e: t`Dados el plano $\pi \equiv 2x + y = 3$ y la recta $r \equiv \begin{cases} x = \lambda \\ y = 1 - 2\lambda \\ z = 1 \end{cases}$`, p: [
            ['a', t`Hallar la ecuación del plano perpendicular a $\pi$, que contenga a $r$.`, '1 punto'],
            ['b', t`¿Existe algún plano paralelo a $\pi$ que contenga a $r$? En caso afirmativo calcularlo.`, '1 punto']] },
          { n: 'E4', b: 'Geometría', p: [
            ['a', t`Encontrar el valor de $a \in \mathbb{R}$, para que las rectas $r \equiv \begin{cases} x + y - 5z = -3 \\ -2x + z = 1 \end{cases}$ y $s \equiv x + 1 = \dfrac{y-3}{a} = \dfrac{z}{2}$ sean paralelas.`, '1 punto'],
            ['b', t`Si $a = 9$, calcular la ecuación del plano que las contiene.`, '1 punto']] },
          { n: 'E5', b: 'Análisis', e: t`Sea $f(x) = \begin{cases} xe^x & \text{si } x < 0 \\ a \cdot \sin(x) + b & \text{si } x \ge 0 \end{cases}$

Calcular $a$ y $b$ para que $f$ sea continua y derivable en 0.`, pt: '2 puntos' },
          { n: 'E6', b: 'Análisis', e: t`Dada la función $f(x) = e^{x^2}$, determinar su dominio de definición, puntos de corte de su gráfica con los ejes, intervalos de crecimiento y decrecimiento y extremos relativos. Esbozar su gráfica.`, pt: '2 puntos' },
          { n: 'E7', b: 'Análisis', e: t`Calcular:`, p: [
            ['a', t`$\displaystyle\lim_{x \to 0} \frac{\cos(x^2) - 1}{\sin^2(x)}$.`, '1 punto'],
            ['b', t`$\displaystyle\int_0^1 xe^x\,dx$.`, '1 punto']] },
          { n: 'E8', b: 'Análisis', e: t`Dadas las funciones $f(x) = x$ y $g(x) = x^3$:`, p: [
            ['a', t`Comprobar que sólo se cortan en $x = -1$, $x = 0$ y $x = 1$`, '0,5 puntos'],
            ['b', t`Hallar el área de la parte del plano limitada por las gráficas de dichas funciones.`, '1,5 puntos']] },
          { n: 'E9', b: 'Probabilidad y estadística', p: [
            ['a', t`Un mensaje es transmitido con errores con una probabilidad de 0,2. Emitimos de forma independiente 3 mensajes. Calcular la probabilidad de que al menos 2 de los 3 mensajes hayan sido transmitidos con errores.`, '1 punto'],
            ['b', t`Se consideran los sucesos $A$ y $B$, con $P(A) = \frac13$, $P(B) = \frac15$ y $P(A \cup B) = \frac12$. Calcular $P(A \cap B)$ y $P(A/B)$.`, '1 punto']] },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`Las notas que han obtenido 1000 opositores siguen una distribución normal de media 4 y desviación típica $\frac{100}{51}$.`, p: [
            ['a', t`¿Cuántos opositores ha obtenido una calificación superior a 5?`, '1 punto'],
            ['b', t`Sabiendo que los opositores con nota superior a 2 y por debajo de 5 formarán la bolsa de empleo, determinar qué porcentaje de opositores ha quedado en esa situación.`, '1 punto']] }
        ] }
      ]
    },
    {
      id: 'pau-2024-julio-mejora', anio: 2024, conv: 'Julio', fase: 'Fase de mejora de nota', propuesta: 'Propuesta 5/2024',
      examen: 'matematicas_ii_fase_mejora_nota_ebau_julio_2024.pdf', criterios: 'cc_matematicas_ii_fase_mejora_nota_ebau_julio_2024.pdf', tablaNormal: true,
      indicaciones: [optatividad, calculadora, criterios],
      bloques: [
        { nombre: 'Problemas', eleccion: 'Elige cinco de los diez', ej: [
          { n: 'E1', b: 'Álgebra', e: t`Dado el siguiente sistema: $\begin{cases} ax + y + z = a \\ (a+1)x + y - az = 0 \\ x + (a+1)y = 0 \end{cases}$`, p: [
            ['a', t`Discutir el sistema según el valor del parámetro $a$.`, '1,2 puntos'],
            ['b', t`Resolver si $a = 0$.`, '0,8 puntos']] },
          { n: 'E2', b: 'Álgebra', e: t`Sea la matriz $A = \begin{bmatrix} a & -2 & 0 \\ 0 & -2 & 0 \\ 0 & 1 & a \end{bmatrix}$.`, p: [
            ['a', t`¿Para qué valores de $a$ la matriz $A$ tiene inversa?`, '0,4 puntos'],
            ['b', t`Estudiar el rango de la matriz según los valores de $a$.`, '0,6 puntos'],
            ['c', t`Hallar $a$ para que se cumpla $A^{-1} = \frac14 A$`, '1 punto']] },
          { n: 'E3', b: 'Geometría', e: t`Calcular las ecuaciones paramétricas, en forma continua e implícita de la recta $s$ que pasa por el punto $A(1, -2, 2)$ y es paralela a la recta $r: \begin{cases} 2x - y + z = 8 \\ x - y + 2z = 9 \end{cases}$`, pt: '2 puntos' },
          { n: 'E4', b: 'Geometría', e: t`Dado el plano $\pi \equiv 3x + 3y + mz = 3$ y la recta $r \equiv \begin{cases} 2x - y + 3z = 1 \\ x - y = 2 \end{cases}$, determinar $m$ para que sean:`, p: [
            ['a', t`perpendiculares.`, '1 punto'],
            ['b', t`paralelos.`, '1 punto']] },
          { n: 'E5', b: 'Análisis', p: [
            ['a', t`Calcular $\displaystyle\lim_{x \to 0} \frac{\tan x - \sin x}{x \sin x}$.`, '1 punto'],
            ['b', t`Demostrar que la ecuación $x \cdot \sin x = 1$ tiene alguna solución.`, '1 punto']] },
          { n: 'E6', b: 'Análisis', e: t`Dada la función $f(x) = \dfrac{2x}{(x+1)^2}$, se pide:`, p: [
            ['a', t`Determinar sus extremos relativos e intervalos de crecimiento y decrecimiento.`, '1 punto'],
            ['b', t`Calcular $\displaystyle\int \frac{2x}{(x+1)^2}\,dx$.`, '1 punto']] },
          { n: 'E7', b: 'Análisis', e: t`Dada la función $f(x) = \begin{cases} x^2 + ax + b & \text{si } x \le 0 \\ e^{2x} & \text{si } x > 0 \end{cases}$:`, p: [
            ['a', t`Hallar de forma razonada, los valores de $a$ y $b$ para los que la función $f(x)$ sea continua y derivable en $x = 0$.`, '1,5 puntos'],
            ['b', t`Hallar la recta tangente a la función en $x = 1$.`, '0,5 puntos']] },
          { n: 'E8', b: 'Análisis', p: [
            ['a', t`Calcular los valores de $a$, $b$ y $c$ necesarios para que la función $f(x) = ax^3 - bx + c$ presente en el punto $(1, 2)$ un extremo local y además se cumpla que $\int_0^1 f(x)\,dx = 1$.`, '1,6 puntos'],
            ['b', t`¿El extremo del apartado anterior es un máximo o un mínimo? ¿Por qué?`, '0,4 puntos']] },
          { n: 'E9', b: 'Probabilidad y estadística', e: t`A las semifinales de un torneo de tenis de Grand Slam llegan cuatro jugadores $A$, $B$, $C$ y $D$. La probabilidad de que gane $A$ es igual a la probabilidad de que gane $B$. La probabilidad de que gane $A$ es el triple de la probabilidad de que gane $C$. La probabilidad de que gane $C$ es la misma que la probabilidad de que gane $D$. Calcular la probabilidad de que:`, p: [
            ['a', t`gane cada uno de ellos.`, '1 punto'],
            ['b', t`ganen $C$ o $D$.`, '0,5 puntos'],
            ['c', t`no gane $A$.`, '0,5 puntos']] },
          { n: 'E10', b: 'Probabilidad y estadística', e: t`En un determinado grupo se estudia la incidencia de la miopía en relación con el sexo de los sujetos estudiados.
- Se estudian 550 mujeres de las cuales 280 son miopes.
- Se estudian 420 hombres de los que 190 son miopes.

Nombrando los sucesos: $A =$ "ser mujer", $B =$ "ser hombre", $M =$ "padecer miopía".`, p: [
            ['a', t`Calcular $P(A)$; $P(M/A)$; $P(B \cap M)$.`, '0,5 puntos'],
            ['b', t`Si se elige al azar un sujeto, calcular la probabilidad de que sea miope.`, '0,5 puntos'],
            ['c', t`Si se elige al azar un sujeto que resulta ser miope, ¿cuál es la probabilidad de que sea mujer?`, '1 punto']] }
        ] }
      ]
    }
  ]);
})();

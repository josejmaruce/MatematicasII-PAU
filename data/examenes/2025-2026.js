window.M2 = window.M2 || {};
(() => {
  const t = String.raw;
  const optatividad = t`**Optatividad:** El examen consta de cuatro apartados: un apartado con un problema obligatorio y 3 apartados con la posibilidad de elegir entre dos problemas. Se deberá responder a un máximo de **CUATRO PROBLEMAS**: el problema obligatorio (apartado 1) y solamente un problema de cada uno de los tres apartados restantes. No es necesario hacerlo en el mismo orden en que están enunciados, pero se expresará claramente cuáles son los elegidos. En caso de responder a dos problemas de un mismo apartado, sólo se corregirá el que aparezca en primer lugar según el orden de numeración de pliegos y hojas de cada pliego y que no aparezca totalmente tachado.`;
  const boligrafo = t`El examen debe realizarse usando **bolígrafo azul o negro** (sólo un color). No pueden usarse ni lápiz, ni bolígrafo borrable, ni bolígrafo de otro color.`;
  const obligatorio = 'Obligatorio';
  const elegir = 'Elegir UN problema';

  M2.examenesPAU = (M2.examenesPAU || []).concat([
    // Junio 2025 y junio 2026 ya son simulacros con resolución guiada (data/simulacros.js).
    { id: 'pau-2025-junio', anio: 2025, conv: 'Junio', simulacro: 'pau-2025-junio',
      examen: 'matematicas_ii_pau_junio_2025.pdf', criterios: 'cc_matematicas_ii_junio_2025.pdf' },
    { id: 'pau-2026-junio', anio: 2026, conv: 'Junio', simulacro: 'pau-2026-junio',
      examen: 'matematicas_pau_junio_2026_0.pdf', criterios: 'cc_matematicas_pau_junio_2026.pdf' },
    {
      id: 'pau-2025-julio', anio: 2025, conv: 'Julio', propuesta: 'Propuesta 1/2025',
      examen: 'matematicas_ii_pau_julio_2025.pdf', criterios: 'cc_matematicas_ii_julio_2025.pdf', tablaNormal: true,
      indicaciones: [
        optatividad,
        t`**Calculadora:** Podrán usarse calculadoras no programables, que no admitan memoria para texto, ni para resolución de ecuaciones ni cálculo matricial, ni para resolución de integrales, ni para representaciones gráficas.`,
        t`**Criterios generales de evaluación: Cada uno de los problemas se puntuará sobre un máximo de 2,5 puntos.** Se observarán fundamentalmente los siguientes aspectos: correcta utilización de los conceptos, definiciones y propiedades relacionadas con la naturaleza de la situación que se trata de resolver; justificaciones teóricas que se aporten para el desarrollo de las respuestas; claridad y coherencia en la exposición; precisión en los cálculos y en las notaciones. **Deben figurar explícitamente las operaciones no triviales**, de modo que puedan reconstruirse la argumentación lógica y los cálculos.`,
        t`**Deducciones por errores ortográficos y gramaticales:** Se penalizarán los errores ortográficos (grafías, tildes y puntuación) cometidos, hasta un máximo de un punto en la nota global del examen, teniéndose en cuenta que la repetición del mismo error se contabilizará como sólo uno, los dos primeros errores no se penalizarán y, a partir del tercer error ortográfico, se deducirá 0,1 puntos por error. Por errores en la redacción, en la presentación, incoherencia o incorreción léxica o gramatical se podrá deducir un máximo de medio punto de la nota global.`,
        boligrafo
      ],
      bloques: [
        { nombre: 'Apartado 1', eleccion: obligatorio, ej: [
          { n: 'Problema 1', p: [
            ['a', t`Dado $k \in \mathbb{R}$, se considera el sistema de ecuaciones
$$\begin{cases} kx - y - z = 1 \\ x + ky + 2kz = k \end{cases}.$$
Discutir el sistema según los valores del parámetro $k \in \mathbb{R}$ y resolverlo para $k = -1$.`, '1,5 puntos'],
            ['b', t`Sea $A$ una matriz cuadrada que verifica $A^2 = I + 3A$, donde $I$ denota la matriz identidad. Demostrar que el determinante de $A$ no es cero y expresar $A^{-1}$ en función de $A$ y de $I$.`, '1 punto']] }
        ] },
        { nombre: 'Apartado 2', eleccion: elegir, ej: [
          { n: 'Problema 2A', e: t`Sea la función $f(x) = 12x + 3x^2 - 2x^3$.`, p: [
            ['a', t`Calcular el área del recinto limitado por la gráfica de $f(x)$ y su recta tangente en el punto $x = 1$.`, '1,5 puntos'],
            ['b', t`Calcular $\displaystyle\lim_{x \to 0} \frac{\ln(1 + x^2)}{x f(x)}$, donde $\ln$ denota el logaritmo neperiano.`, '1 punto']] },
          { n: 'Problema 2B', e: t`Se considera la función $f(x) = x^2 e^{-x}$.`, p: [
            ['a', t`Determinar su dominio de definición, intervalos de crecimiento y decrecimiento, sus máximos y mínimos relativos y sus asíntotas.`, '1,5 puntos'],
            ['b', t`Calcular el área de la región limitada por la gráfica de la función $f$ y el eje de abscisas en el intervalo $[0, 2]$.`, '1 punto']] }
        ] },
        { nombre: 'Apartado 3', eleccion: elegir, ej: [
          { n: 'Problema 3A', nota: 'Propuesto en la Comunidad Valenciana, julio de 2023', e: t`Sean el plano $\pi \equiv 5x + my + z = 2$ y la recta $r \equiv (x, y, z) = (1, 1, 0) + t(-1, -1, 2)$, $t \in \mathbb{R}$.`, p: [
            ['a', t`Determinar la posición relativa de $r$ y $\pi$ en función de $m$.`, '1,5 puntos'],
            ['b', t`Para $m = 1$, calcular el plano $\pi'$ que contiene a $r$ y es perpendicular a $\pi$.`, '1 punto']] },
          { n: 'Problema 3B', e: t`Sean el plano $\pi \equiv x + y - z = 2$ y la recta $r \equiv \dfrac{x-1}{-3} = \dfrac{y}{2} = \dfrac{z-2}{-1}$.`, p: [
            ['a', t`Calcular la ecuación de un plano $\pi'$ paralelo al plano $\pi$ y que esté a una distancia de $2\sqrt3$ unidades de la recta $r$. ¿Es único ese plano? Justificar la respuesta.`, '1,5 puntos'],
            ['b', t`Calcular la ecuación de un plano $\pi''$ perpendicular al plano $\pi$ y que pasa por los puntos $P(1, 0, 1)$ y $Q(0, 1, 0)$.`, '1 punto']] }
        ] },
        { nombre: 'Apartado 4', eleccion: elegir, ej: [
          { n: 'Problema 4A', e: t`El tamaño de las truchas que hay en el río Tormes, entre el pantano de Santa Teresa y su paso por Fresno Alhándiga, se puede aproximar por una variable aleatoria con distribución normal de media 28 cm y desviación típica de 6 cm.`, p: [
            ['a', t`Calcular el porcentaje de truchas cuyo tamaño está entre 19 cm y 40 cm.`, '1,5 puntos'],
            ['b', t`Sabiendo que una de las truchas capturadas medía más de 38 cm, ¿cuál es la probabilidad de que midiera más de 42 cm?`, '1 punto']] },
          { n: 'Problema 4B', e: t`Un grupo de WhatsApp, formado por los alumnos de un gimnasio de judo, está compuesto por un 55% de mujeres y el resto hombres. Se sabe que el 15% del grupo es cinturón verde y que una quinta parte de las mujeres es cinturón verde.`, p: [
            ['a', t`¿Qué porcentaje de hombres son cinturón verde?`, '1 punto'],
            ['b', t`Si el grupo recibe un mensaje enviado por un cinturón verde, calcular la probabilidad de que lo haya enviado una mujer.`, '0,75 puntos'],
            ['c', t`Si el mensaje no tiene información sobre el sexo y el color del cinturón del remitente, calcular la probabilidad de que sea hombre y cinturón verde.`, '0,75 puntos']] }
        ] }
      ]
    },
    {
      id: 'pau-2026-julio', anio: 2026, conv: 'Julio', propuesta: 'Propuesta 1/2026',
      examen: 'matematicas_pau_julio_2026.pdf', criterios: 'cc_matematicas_pau_extraordinaria_2026.pdf', tablaNormal: true,
      indicaciones: [
        optatividad,
        t`**Calculadora:** Se podrá usar una calculadora científica no programables, que no admita memoria para texto, ni para resolución de ecuaciones ni cálculo matricial, ni para resolución de integrales, ni para representaciones gráficas y sin conexión a internet. Durante el desarrollo de la prueba no se permitirá el préstamo de calculadoras entre estudiantes.`,
        t`**Criterios generales de evaluación: Cada uno de los problemas se puntuará sobre un máximo de 2,5 puntos.** Se observarán fundamentalmente los siguientes aspectos: correcta utilización de los conceptos, definiciones y propiedades relacionadas con la naturaleza de la situación que se trata de resolver; justificaciones teóricas que se aporten para el desarrollo de las respuestas; claridad y coherencia en la exposición; precisión en los cálculos y en las notaciones. **Deben figurar explícitamente las operaciones no triviales**, de modo que puedan reconstruirse la argumentación lógica y los cálculos efectuados.`,
        t`**Deducciones por errores ortográficos y gramaticales:** Se penalizarán los errores ortográficos (grafías, tildes y puntuación) cometidos, teniéndose en cuenta que la repetición del mismo error se contabilizará como sólo uno, los dos primeros errores no se penalizarán y, a partir del tercer error ortográfico, se deducirá 0,1 puntos por error. Por errores en la redacción, en la presentación, incoherencia o incorreción léxica o gramatical se podrá deducir un máximo de medio punto de la nota global. La máxima deducción global es de un punto`,
        boligrafo,
        t`**Respuestas numéricas exactas o con tres dígitos decimales.**`
      ],
      bloques: [
        { nombre: 'Apartado 1', eleccion: obligatorio, ej: [
          { n: 'Problema 1', e: t`Sean las matrices $A = \begin{pmatrix} 2 & 2 & 0 \\ 0 & 2 & 0 \\ 2 & 0 & 4 \end{pmatrix}$, $B = \begin{pmatrix} -3 & 4 & -6 \\ -2 & 1 & -2 \\ -11 & 3 & -8 \end{pmatrix}$ e $I = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$.`, p: [
            ['a', t`Resolver la ecuación matricial $\frac14 A^2 - AX = B$.`, '0,5 puntos'],
            ['b', t`Discutir el sistema de ecuaciones: $(A - \alpha I)\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$, en función del parámetro $\alpha \in \mathbb{R}$.`, '1,5 puntos'],
            ['c', t`Si $\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -2$, calcular el valor de $\begin{vmatrix} g - 5a & 2d & a \\ 2h - 10b & 4e & 2b \\ i - 5c & 2f & c \end{vmatrix}$.`, '0,5 puntos']] }
        ] },
        { nombre: 'Apartado 2', eleccion: elegir, ej: [
          { n: 'Problema 2A', e: t`Sea la función $f(x) = \begin{cases} \dfrac{4(x+1)}{(4+x^2)^2}, & \text{si } x < 0, \\[2mm] \dfrac{e^x}{(1+e^x)^2} + \dfrac{x}{4}, & \text{si } x \ge 0, \end{cases}$`, p: [
            ['a', t`Estudiar las asíntotas de $f(x)$.`, '1,5 puntos'],
            ['b', t`Calcular $\displaystyle\int_0^1 f(x)\,dx$.`, '1 punto']] },
          { n: 'Problema 2B', nota: 'Propuesto en la Comunidad de Cantabria en junio de 2024', e: t`Considere la función $f(x) = x\ln(x)$, con $x > 0$`, p: [
            ['a', t`Calcular la derivada de $f(x)$.`, '0,75 puntos'],
            ['b', t`Calcular una primitiva de $f(x)$.`, '0,75 puntos'],
            ['c', t`Calcular el área del recinto limitado por $f(x)$, el eje OX (abscisas) y las dos rectas $x = 1$ y $x = 2$.`, '1 punto']] }
        ] },
        { nombre: 'Apartado 3', eleccion: elegir, ej: [
          { n: 'Problema 3A', e: t`Dado el plano $\pi \equiv x + y = 0$, el punto $A(1, -1, 0)$ y la recta $s \equiv x = y = z$. Hallar la recta $r$, en su forma paramétrica, que pasa por $A$, está contenida en $\pi$, y corta a la recta $s$.`, pt: '2,5 puntos' },
          { n: 'Problema 3B', e: t`Los puntos $A(1, 1, 1)$ y $B(0, 2, 0)$ son vértices consecutivos del paralelogramo $ABCD$. El centro del paralelogramo es $E(0, 0, 1)$.`, p: [
            ['a', t`Calcular las coordenadas de los otros vértices.`, '1 punto'],
            ['b', t`Hallar la ecuación general del plano que contiene al paralelogramo.`, '1 punto'],
            ['c', t`Hallar el volumen del tetraedro formado por los vértices $ABEO$, siendo $O(0, 0, 0)$ el origen de coordenadas.`, '0,5 puntos']] }
        ] },
        { nombre: 'Apartado 4', eleccion: elegir, ej: [
          { n: 'Problema 4A', e: t`El agua almacenada diariamente en el pantano de Riaño durante el año 2.025 (365 días), sigue una distribución normal con media 337,2 hm³ y desviación típica de 40,5 hm³.`, p: [
            ['a', t`Elegido al azar un día del año 2.025, calcular la probabilidad de que el agua almacenada haya sido superior a 299,94 hm³.`, '1 punto'],
            ['b', t`Calcular el número probable de días que en 2.025 tuvieron almacenada una cantidad de agua comprendida entre 299,94 hm³ y 350,16 hm³.`, '1 punto'],
            ['c', t`Razonar, utilizando sólo resultados de los apartados anteriores, si, en este contexto, es correcto afirmar que: “el número de días con una cantidad de agua almacenada comprendida entre 310 hm³ y 330 hm³ debería estar entre 170 y 180”.`, '0,5 puntos']] },
          { n: 'Problema 4B', e: t`Lucía, Gloria y María se reparten los ejercicios que la profesora de matemáticas asigna a su grupo. Lucía resuelve el 45%, Gloria el 30% y María el resto. Además, sabemos que Lucía resuelve correctamente el 90% de los ejercicios que realiza, Gloria el 95% y María el 80%.`, p: [
            ['a', t`Describir los sucesos y todas las probabilidades que se mencionan utilizando una notación adecuada.`, '0,5 puntos'],
            ['b', t`Calcular la probabilidad de que el ejercicio esté resuelto correctamente.`, '1 punto', t`Si la profesora escoge un ejercicio al azar:`],
            ['c', t`Sabiendo que el ejercicio es incorrecto, calcular la probabilidad de que lo haya resuelto Gloria.`, '1 punto']] }
        ] }
      ]
    }
  ]);
})();

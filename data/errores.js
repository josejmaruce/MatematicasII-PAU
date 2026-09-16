window.M2 = window.M2 || {};

// Errores frecuentes detectados por los tribunales de corrección de la EBAU/PAU de Castilla y León
// (informes de convocatorias anteriores). Redactados de forma resumida para el alumnado.
(function () {
const t = String.raw;

M2.errores = {
  general: [
    { titulo: 'Justifica, no solo calcules', texto: 'Se valora el razonamiento. Si concluyes algo (un máximo, un tipo de sistema, que dos rectas son paralelas…), explica por qué con el teorema o la propiedad que lo garantiza.' },
    { titulo: 'Escribe las operaciones no triviales', texto: 'Los criterios exigen que se puedan reconstruir los cálculos. Un resultado sacado de la calculadora sin pasos intermedios no se da por bueno.' },
    { titulo: 'Responde a lo que se pregunta', texto: 'Muchos alumnos repiten de memoria procedimientos que no se piden (puntos de inflexión, definir una normal…) y dejan sin contestar lo que sí se pide. Lee el enunciado dos veces.' },
    { titulo: 'Cita los teoremas por su nombre', texto: t`Rouché-Frobenius, Bolzano, Rolle, probabilidad total, Bayes… Nombrarlos y comprobar sus hipótesis forma parte de la justificación.` },
    { titulo: 'Cuidado con los redondeos', texto: t`$\frac13$ no es $0{,}3$ ni $0{,}33$. Arrastrar redondeos cambia el resultado final. Da resultados exactos o con tres decimales.` },
    { titulo: 'Notación y abreviaturas', texto: 'Evita abreviaturas sin definir (SCD, SCI, SI) sin decir qué significan y usa notación correcta: una probabilidad no es un porcentaje, un vector no es un punto.' },
    { titulo: 'Ortografía y presentación', texto: 'A partir de la tercera falta se descuentan 0,1 puntos por falta (hasta 1 punto en total). La redacción y la presentación también cuentan.' }
  ],
  algebra: [
    { titulo: 'El parámetro vive en los reales', texto: t`Al discutir un sistema, di explícitamente «para todo $m \in \mathbb{R}$ con $m \neq \dots$». Casi todos lo hacen bien pero olvidan escribirlo.` },
    { titulo: 'Menciona Rouché-Frobenius', texto: 'Muchos saben de memoria la relación entre rangos y tipo de sistema pero no citan el teorema: es un defecto en la justificación.' },
    { titulo: 'El orden en las ecuaciones matriciales', texto: t`De $AC = B$ se obtiene $C = A^{-1}B$, nunca $C = BA^{-1}$. Y solo si $A$ es cuadrada e invertible.` },
    { titulo: 'Igualar el determinante a cero', texto: t`Para hallar los valores críticos hay que escribir $|A| = 0$ y resolver; no basta con calcular $|A|$.` },
    { titulo: 'Comprobar las dimensiones', texto: 'Antes de operar con matrices, comprueba que el producto es posible. Se han visto alumnos inventando filas para que «cuadren» las cuentas.' },
    { titulo: 'Despistes algebraicos', texto: t`Errores al reducir a común denominador, al despejar o al sustituir fracciones como $\frac{-2+\alpha}{3}$ (sobre todo con el signo menos).` },
    { titulo: 'Resolver lo que se pide', texto: 'Si el sistema es compatible indeterminado, da la solución en función de un parámetro. Algunos dan una solución particular sin avisar.' }
  ],
  analisis: [
    { titulo: 'Justificar máximos y mínimos', texto: t`Muchos dicen cuál es el extremo y su valor, pero no justifican por qué es máximo o mínimo. Usa el cambio de signo de $f'$ o el signo de $f''$.` },
    { titulo: 'El dominio, lo primero', texto: 'Errores en el dominio arrastran errores en asíntotas, monotonía y extremos. En funciones a trozos, estudia cada trozo en su intervalo.' },
    { titulo: 'Indica la indeterminación', texto: t`Escribe qué indeterminación resuelves ($\frac00$, $\frac\infty\infty$…) antes de aplicar L'Hôpital. Y recuerda: $\frac k0$ con $k\neq0$ no es una indeterminación.` },
    { titulo: 'Derivadas: regla de la cadena', texto: t`Fallos típicos: derivar $\cos(2x)$, $\cos(x^2)$ o $\sqrt{u}$ olvidando la derivada interior. Simplifica antes de volver a derivar.` },
    { titulo: 'Monotonía: estudia el signo', texto: t`No basta con hallar los ceros de $f'$: hay que indicar el signo de $f'$ en cada intervalo. Cuidado al sacar factor común: $3x^2+6x = 3x(x+2)$.` },
    { titulo: 'Continuidad y derivabilidad', texto: 'Si una función no es continua en un punto, no puede ser derivable en él. En funciones a trozos, estudia primero la continuidad.' },
    { titulo: 'Asíntotas: escribe la ecuación', texto: t`Una asíntota es una recta: escribe $x = 2$ o $y = 0$, y distingue si la horizontal es en $+\infty$, en $-\infty$ o en ambos.` },
    { titulo: 'Áreas: signo de la función', texto: 'Antes de integrar, busca los cortes con el eje y el signo de la función. Si la integral sale negativa no puedes cambiar el signo sin justificarlo.' },
    { titulo: 'Integral indefinida antes que Barrow', texto: 'Calcula la primitiva completa con sus pasos y después aplica Barrow en el orden correcto: F(b) − F(a).' }
  ],
  geometria: [
    { titulo: 'Paralela no es lo mismo que contenida', texto: t`Si $\vec v \cdot \vec n = 0$, la recta es paralela al plano o está contenida en él. Comprueba si un punto de la recta pertenece al plano.` },
    { titulo: 'Un plano es una ecuación', texto: t`Su ecuación general es $Ax + By + Cz + D = 0$. Algunos dan una recta cuando se pide un plano y viceversa.` },
    { titulo: 'Vector entre dos puntos', texto: t`$\overrightarrow{AB} = B - A$, no $A - B$.` },
    { titulo: 'Perpendicularidad', texto: 'Razona con el producto escalar (igual a cero) o con el producto vectorial para obtener un vector perpendicular a otros dos. No los confundas.' },
    { titulo: 'Distancias', texto: 'Muchos no recuerdan la fórmula de la distancia punto-recta o punto-plano. Si no la recuerdas, usa la proyección ortogonal.' }
  ],
  probabilidad: [
    { titulo: 'Probabilidad total: sus condiciones', texto: 'El teorema se aplica sobre un sistema completo de sucesos (incompatibles dos a dos y cuya unión es el espacio muestral). Hay que decirlo.' },
    { titulo: 'Incompatibles ≠ independientes', texto: t`Incompatibles: $P(A\cap B) = 0$. Independientes: $P(A\cap B) = P(A)\,P(B)$. Si multiplicas, justifica la independencia.` },
    { titulo: 'Notación de sucesos', texto: t`Define los sucesos con letras y escribe las probabilidades con notación: $P(S\mid A) = 0{,}15$, no «el 15 % de A».` },
    { titulo: 'Probabilidades, no porcentajes', texto: 'Si se pide una probabilidad, da un número entre 0 y 1. Una probabilidad negativa o mayor que 1 indica un error.' },
    { titulo: 'Bayes: numerador explicado', texto: t`En $P(A\mid S) = \frac{P(A\cap S)}{P(S)}$ indica cómo calculas $P(A\cap S) = P(A)\,P(S\mid A)$; no pongas los números directamente.` },
    { titulo: 'Leer el enunciado', texto: 'Distingue qué te dan (condicionadas o no) y qué te piden. Confundir intersección y condicionada es el error más habitual.' },
    { titulo: 'Distribución normal', texto: t`Define la variable, tipifica con $Z = \frac{X-\mu}{\sigma}$ y usa la tabla. No hace falta definir la normal si el ejercicio no lo pide.` }
  ]
};
})();

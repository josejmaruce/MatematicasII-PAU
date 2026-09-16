window.M2 = window.M2 || {};

// Banco de problemas PAU Castilla y León.
// Estructura:
//   id, bloque, tema, fuente, enunciado (intro), partes: [{ letra, texto }],
//   pistas: [...], solucion: [{ letra, pasos: [...], resultado }], claves: [...] (lo que mira el corrector)
(function () {
const t = String.raw;

M2.problemas = [
  /* ---------------- ÁLGEBRA ---------------- */
  {
    id: 'alg-2024j-e1', bloque: 'algebra', tema: 'Sistemas', fuente: 'Junio 2024',
    enunciado: t`Se considera el sistema de ecuaciones lineales, con $a\in\mathbb R$:
$$\begin{cases}x + \frac{y}{2} + z = 0\\ 2ax + y = 0\\ 2x + y + az = 0\end{cases}$$`,
    partes: [
      { letra: 'a', texto: t`Discutir el sistema según los valores de $a$.` },
      { letra: 'b', texto: t`Resolverlo para $a = 1$.` }
    ],
    pistas: ['Es un sistema homogéneo: siempre es compatible.', 'Calcula el determinante de la matriz de coeficientes e iguálalo a cero.'],
    solucion: [
      { letra: 'a', pasos: [
        t`El sistema es homogéneo, luego $\operatorname{rg}(A) = \operatorname{rg}(A^*)$ siempre: nunca es incompatible.`,
        t`$|A| = \begin{vmatrix}1&\frac12&1\\2a&1&0\\2&1&a\end{vmatrix} = a - \frac12(2a^2) + (2a-2) = -a^2+3a-2 = -(a-1)(a-2).$`,
        t`$|A| = 0 \iff a = 1$ o $a = 2$.`,
        t`Si $a\in\mathbb R\setminus\{1,2\}$: $\operatorname{rg}(A)=\operatorname{rg}(A^*)=3$ = n.º de incógnitas. Por Rouché-Frobenius, SCD (solo la solución trivial).`,
        t`Si $a = 1$ o $a = 2$: $\operatorname{rg}(A)=\operatorname{rg}(A^*)=2<3$ (hay menores de orden 2 no nulos, p. ej. $\begin{vmatrix}1&1\\2&a\end{vmatrix}=a-2$ o $\begin{vmatrix}2a&1\\2&1\end{vmatrix}=2a-2$). SCI.`
      ], resultado: t`SCD si $a\neq1,2$; SCI si $a=1$ o $a=2$.` },
      { letra: 'b', pasos: [
        t`Con $a=1$: $x+\frac y2+z=0$, $\;2x+y=0$, $\;2x+y+z=0$.`,
        t`De la 2.ª: $y = -2x$. Sustituyendo en la 3.ª: $2x-2x+z=0\Rightarrow z=0$.`,
        t`La 1.ª queda $x - x + 0 = 0$, que se cumple siempre. Tomamos $x=\lambda$.`
      ], resultado: t`$(x,y,z) = (\lambda,\,-2\lambda,\,0),\ \lambda\in\mathbb R$.` }
    ],
    claves: ['Citar Rouché-Frobenius y comparar con el número de incógnitas.', 'Decir que el parámetro recorre los reales.', 'Dar la solución general del SCI con un parámetro.']
  },
  {
    id: 'alg-2025j-1a', bloque: 'algebra', tema: 'Sistemas', fuente: 'Junio 2025',
    enunciado: t`Considera el sistema, con $m\in\mathbb R$:
$$\begin{cases}mx + 2y + z = 1\\ 2x + my + z = m\\ 5x + 2y + z = 1\end{cases}$$`,
    partes: [
      { letra: 'a', texto: t`Discutir el sistema según los valores de $m$, indicando el número de soluciones en cada caso.` },
      { letra: 'b', texto: t`Resolver, razonadamente, el sistema para $m = 3$.` }
    ],
    pistas: ['Iguala a cero el determinante de la matriz de coeficientes.', 'Para m = 5, compara la primera y la tercera ecuación.'],
    solucion: [
      { letra: 'a', pasos: [
        t`$|A| = \begin{vmatrix}m&2&1\\2&m&1\\5&2&1\end{vmatrix} = m(m-2) - 2(2-5) + (4-5m) = m^2-7m+10 = (m-2)(m-5).$`,
        t`Si $m\in\mathbb R\setminus\{2,5\}$: $\operatorname{rg}(A)=\operatorname{rg}(A^*)=3$. SCD: solución única.`,
        t`Si $m=2$: las ecuaciones 1.ª y 2.ª son $2x+2y+z=1$ y $2x+2y+z=2$, contradictorias. $\operatorname{rg}(A)=2$ (menor $\begin{vmatrix}2&2\\5&2\end{vmatrix}=-6$) y $\operatorname{rg}(A^*)=3$. SI: sin solución.`,
        t`Si $m=5$: la 1.ª y la 3.ª ecuación coinciden, $\operatorname{rg}(A)=\operatorname{rg}(A^*)=2<3$ (menor $\begin{vmatrix}5&2\\2&5\end{vmatrix}=21$). SCI: infinitas soluciones.`
      ], resultado: t`SCD si $m\neq2,5$; SI si $m=2$; SCI si $m=5$.` },
      { letra: 'b', pasos: [
        t`Para $m=3$ es SCD. Restando la 1.ª a la 3.ª: $2x = 0\Rightarrow x = 0$.`,
        t`Quedan $2y+z=1$ y $3y+z=3$. Restando: $y=2$, y entonces $z=-3$.`,
        t`Comprobación en la 2.ª: $0+6-3 = 3$ ✓.`
      ], resultado: t`$(x,y,z) = (0,\,2,\,-3)$.` }
    ],
    claves: ['Indicar el número de soluciones en cada caso (lo pide el enunciado).', 'Justificar los rangos con menores concretos.']
  },
  {
    id: 'alg-2025j-1b', bloque: 'algebra', tema: 'Matrices', fuente: 'Junio 2025',
    enunciado: t`Se consideran las matrices $A=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$, $B=\begin{pmatrix}0\\1\end{pmatrix}$, $N=\begin{pmatrix}2&2\\2&1\end{pmatrix}$ y $C=\begin{pmatrix}2&-2\\-2&2\\4&4\end{pmatrix}$.`,
    partes: [
      { letra: 'a', texto: t`Calcular $M = A^tA - BB^t$.` },
      { letra: 'b', texto: t`Hallar la matriz $X$ que cumple $XN = C$.` }
    ],
    pistas: [t`Comprueba las dimensiones: $B$ es $2\times1$ y $B^t$ es $1\times2$.`, t`Despeja multiplicando por $N^{-1}$ por la derecha.`],
    solucion: [
      { letra: 'a', pasos: [
        t`$A^tA = \begin{pmatrix}1&-1\\1&-1\end{pmatrix}\begin{pmatrix}1&1\\-1&-1\end{pmatrix} = \begin{pmatrix}2&2\\2&2\end{pmatrix}$.`,
        t`$BB^t = \begin{pmatrix}0\\1\end{pmatrix}\begin{pmatrix}0&1\end{pmatrix} = \begin{pmatrix}0&0\\0&1\end{pmatrix}$.`
      ], resultado: t`$M = \begin{pmatrix}2&2\\2&1\end{pmatrix}$` },
      { letra: 'b', pasos: [
        t`$|N| = 2-4 = -2\neq0$, luego $N$ es invertible y $X = CN^{-1}$ (por la derecha). $X$ será $3\times2$.`,
        t`$N^{-1} = \frac{1}{-2}\begin{pmatrix}1&-2\\-2&2\end{pmatrix} = \begin{pmatrix}-\frac12&1\\1&-1\end{pmatrix}$.`,
        t`$X = \begin{pmatrix}2&-2\\-2&2\\4&4\end{pmatrix}\begin{pmatrix}-\frac12&1\\1&-1\end{pmatrix}$.`
      ], resultado: t`$X = \begin{pmatrix}-3&4\\3&-4\\2&0\end{pmatrix}$` }
    ],
    claves: ['Justificar que N es invertible.', 'Multiplicar por la inversa en el lado correcto.']
  },

  /* ---------------- GEOMETRÍA ---------------- */
  {
    id: 'geo-2024j-e3', bloque: 'geometria', tema: 'Distancias y ángulos', fuente: 'Junio 2024',
    enunciado: t`Hallar el punto simétrico del punto $P = (1,0,-1)$ respecto de la recta $r\equiv\frac{x-1}{1} = \frac y2 = \frac z2$.`,
    partes: [],
    pistas: ['Plano perpendicular a r que pasa por P.', 'El corte con r es el punto medio M entre P y su simétrico.'],
    solucion: [
      { letra: '', pasos: [
        t`Plano perpendicular a $r$ por $P$: normal $\vec v_r = (1,2,2)$, $\;x+2y+2z+D=0$ con $1-2+D=0\Rightarrow D=1$.`,
        t`Punto genérico de $r$: $(1+\lambda,\,2\lambda,\,2\lambda)$. Sustituyendo: $1+\lambda+4\lambda+4\lambda+1 = 0\Rightarrow\lambda = -\frac29$.`,
        t`Punto medio $M = \left(\frac79,-\frac49,-\frac49\right)$. El simétrico es $P' = 2M - P$.`,
        t`Comprobación: $\overrightarrow{PP'}\cdot\vec v_r = -\frac49-\frac{16}9+\frac{20}9 = 0$ ✓.`
      ], resultado: t`$P' = \left(\frac59,\,-\frac89,\,\frac19\right)$` }
    ],
    claves: ['Explicar la estrategia (plano perpendicular y punto medio).', 'Razonar la perpendicularidad con el producto escalar.']
  },
  {
    id: 'geo-2025j-3a', bloque: 'geometria', tema: 'Rectas y planos', fuente: 'Junio 2025',
    enunciado: t`Sean las rectas $r\equiv\frac x4 = \frac{y-1}{-2} = \frac z2$ y $s\equiv x-1 = \frac{y-m}{m-1} = \frac{z-3}{3}$.`,
    partes: [
      { letra: 'a', texto: t`Comprobar que $r$ y $s$ se cortan para cualquier valor de $m$.` },
      { letra: 'b', texto: t`Para $m=6$, hallar el punto de intersección.` }
    ],
    pistas: [t`Toma $P_r = (0,1,0)$, $Q_s = (1,m,3)$ y calcula $\overrightarrow{P_rQ_s}$.`],
    solucion: [
      { letra: 'a', pasos: [
        t`$r$: $P=(0,1,0)$, $\vec u = (4,-2,2)$. $\;s$: $Q=(1,m,3)$, $\vec v = (1,m-1,3)$.`,
        t`$\vec u$ y $\vec v$ no son proporcionales para ningún $m$ ($\frac14 \neq \frac32$), así que $\operatorname{rg}(\vec u,\vec v) = 2$.`,
        t`$\overrightarrow{PQ} = (1,m-1,3) = \vec v$, luego $[\vec u,\vec v,\overrightarrow{PQ}] = 0$ y $\operatorname{rg}(\vec u,\vec v,\overrightarrow{PQ}) = 2$.`,
        t`Rangos 2 y 2: las rectas son secantes para todo $m\in\mathbb R$.`
      ] },
      { letra: 'b', pasos: [
        t`Como $\overrightarrow{PQ}=\vec v$, el punto $P = Q - \vec v$ está en $s$ (parámetro $-1$) para cualquier $m$. Y $P\in r$.`,
        t`Comprobación con $m=6$: $0-1 = \frac{1-6}{5} = \frac{0-3}{3} = -1$ ✓.`
      ], resultado: t`Punto de corte $(0,1,0)$` }
    ],
    claves: ['Justificar con rangos (o con el producto mixto) y no solo «a ojo».']
  },
  {
    id: 'geo-2026jl-3b', bloque: 'geometria', tema: 'Rectas y planos', fuente: 'Julio 2026',
    enunciado: t`Los puntos $A(1,1,1)$ y $B(0,2,0)$ son vértices consecutivos del paralelogramo $ABCD$. El centro del paralelogramo es $E(0,0,1)$.`,
    partes: [
      { letra: 'a', texto: 'Calcular las coordenadas de los otros vértices.' },
      { letra: 'b', texto: 'Hallar la ecuación general del plano que contiene al paralelogramo.' },
      { letra: 'c', texto: t`Hallar el volumen del tetraedro $ABEO$, siendo $O(0,0,0)$.` }
    ],
    pistas: ['Las diagonales de un paralelogramo se cortan en su punto medio.'],
    solucion: [
      { letra: 'a', pasos: [t`$E$ es el punto medio de $AC$ y de $BD$: $C = 2E - A$, $D = 2E - B$.`], resultado: t`$C(-1,-1,1)$, $D(0,-2,2)$` },
      { letra: 'b', pasos: [
        t`$\overrightarrow{AB} = (-1,1,-1)$, $\overrightarrow{AD} = (-1,-3,1)$. $\;\overrightarrow{AB}\times\overrightarrow{AD} = (-2,2,4)\parallel(1,-1,-2)$.`,
        t`$(x-1)-(y-1)-2(z-1) = 0$. Comprobación con $B$, $C$, $D$, $E$ ✓.`
      ], resultado: t`$x - y - 2z + 2 = 0$` },
      { letra: 'c', pasos: [t`$V = \frac16\left|\begin{vmatrix}1&1&1\\0&2&0\\0&0&1\end{vmatrix}\right| = \frac26$.`], resultado: t`$V = \frac13\ u^3$` }
    ],
    claves: ['Dar la ecuación general igualada a cero.', 'El volumen del tetraedro es 1/6 del producto mixto en valor absoluto.']
  },

  /* ---------------- PROBABILIDAD ---------------- */
  {
    id: 'pro-2026jl-4b', bloque: 'probabilidad', tema: 'Probabilidad total y Bayes', fuente: 'Julio 2026',
    enunciado: 'Lucía, Gloria y María se reparten los ejercicios que la profesora asigna a su grupo. Lucía resuelve el 45 %, Gloria el 30 % y María el resto. Lucía resuelve correctamente el 90 % de los que realiza, Gloria el 95 % y María el 80 %.',
    partes: [
      { letra: 'a', texto: 'Describir los sucesos y todas las probabilidades que se mencionan utilizando una notación adecuada.' },
      { letra: 'b', texto: 'Si la profesora escoge un ejercicio al azar, calcular la probabilidad de que esté resuelto correctamente.' },
      { letra: 'c', texto: 'Sabiendo que el ejercicio es incorrecto, calcular la probabilidad de que lo haya resuelto Gloria.' }
    ],
    pistas: ['L, G, M forman un sistema completo de sucesos.', t`$P(\bar C\mid G) = 0{,}05$.`],
    solucion: [
      { letra: 'a', pasos: [
        t`$L$, $G$, $M$: «lo resuelve Lucía / Gloria / María»; $C$: «está bien resuelto».`,
        t`$P(L)=0{,}45$, $P(G)=0{,}30$, $P(M)=0{,}25$; $\;P(C\mid L)=0{,}90$, $P(C\mid G)=0{,}95$, $P(C\mid M)=0{,}80$.`
      ] },
      { letra: 'b', pasos: [
        t`$\{L,G,M\}$ es un sistema completo de sucesos. Por el teorema de la probabilidad total:`,
        t`$P(C) = P(L)P(C\mid L)+P(G)P(C\mid G)+P(M)P(C\mid M) = 0{,}405+0{,}285+0{,}200$.`
      ], resultado: t`$P(C) = 0{,}89$` },
      { letra: 'c', pasos: [
        t`$P(\bar C) = 1 - 0{,}89 = 0{,}11$ y $P(G\cap\bar C) = P(G)\,P(\bar C\mid G) = 0{,}30\cdot0{,}05 = 0{,}015$.`,
        t`Bayes: $P(G\mid\bar C) = \frac{P(G\cap\bar C)}{P(\bar C)} = \frac{0{,}015}{0{,}11}$.`
      ], resultado: t`$P(G\mid\bar C) = \frac{3}{22}\approx0{,}136$` }
    ],
    claves: ['Notación de sucesos y probabilidades condicionadas.', 'Enunciar la condición de sistema completo de sucesos.', 'Explicar cómo se calcula el numerador de Bayes.']
  },
  {
    id: 'pro-2026jl-4a', bloque: 'probabilidad', tema: 'Distribución normal', fuente: 'Julio 2026',
    enunciado: t`El agua almacenada diariamente en el pantano de Riaño durante 2025 (365 días) sigue una distribución normal de media $337{,}2\ hm^3$ y desviación típica $40{,}5\ hm^3$.`,
    partes: [
      { letra: 'a', texto: t`Elegido al azar un día, calcular la probabilidad de que el agua almacenada haya sido superior a $299{,}94\ hm^3$.` },
      { letra: 'b', texto: t`Calcular el número probable de días con una cantidad comprendida entre $299{,}94$ y $350{,}16\ hm^3$.` },
      { letra: 'c', texto: t`Razonar, usando solo resultados anteriores, si es correcto afirmar que «el número de días con agua entre $310$ y $330\ hm^3$ debería estar entre 170 y 180».` }
    ],
    pistas: [t`Tipifica: $z = \frac{299{,}94-337{,}2}{40{,}5}$.`, 'El intervalo de (c) está dentro del de (b).'],
    solucion: [
      { letra: 'a', pasos: [
        t`$X$ = agua almacenada un día, $X\sim N(337{,}2;\ 40{,}5)$. $\;z = \frac{299{,}94-337{,}2}{40{,}5} = -0{,}92$.`,
        t`$P(X>299{,}94) = P(Z>-0{,}92) = P(Z<0{,}92)$ (por simetría).`
      ], resultado: t`$0{,}8212$` },
      { letra: 'b', pasos: [
        t`$z_2 = \frac{350{,}16-337{,}2}{40{,}5} = 0{,}32$.`,
        t`$P(-0{,}92<Z<0{,}32) = 0{,}6255 - (1-0{,}8212) = 0{,}4467$.`,
        t`Número esperado de días: $365\cdot0{,}4467\approx163{,}05$.`
      ], resultado: 'Unos 163 días' },
      { letra: 'c', pasos: [
        t`$(310,330)\subset(299{,}94;\,350{,}16)$, así que los días con agua en $(310,330)$ no pueden superar los del apartado (b), unos 163.`
      ], resultado: 'No es correcto: deberían ser menos de 163 días.' }
    ],
    claves: ['Definir la variable aleatoria.', 'Indicar la tipificación y el uso de la tabla.', 'En (c), argumentar con los resultados previos, como se pide.']
  },

  /* ============ PAU JUNIO 2026 (propuesta oficial) ============ */
  {
    id: 'pau26j-1a', bloque: 'algebra', tema: 'Sistemas', fuente: 'Junio 2026',
    enunciado: t`Considerar el siguiente sistema de ecuaciones, donde $m\in\mathbb R$:
$$\begin{cases}(m-10)x - 2y - z = -1\\ 7x + (m+2)y + 2z = m+1\\ 5x + 2y + z = 1\end{cases}$$`,
    partes: [
      { letra: 'a', texto: t`Discutir el sistema de ecuaciones según los valores del parámetro $m$.`, puntos: '1,5' },
      { letra: 'b', texto: t`Resolver, razonadamente, el sistema de ecuaciones para $m = 3$.`, puntos: '1' }
    ],
    pistas: ['Desarrolla el determinante por la primera fila y factoriza.', 'Para m = 5, fíjate en la primera y la tercera ecuación.'],
    solucion: [
      { letra: 'a', pasos: [
        t`$|A| = \begin{vmatrix}m-10&-2&-1\\7&m+2&2\\5&2&1\end{vmatrix} = (m-10)(m-2) + 2(7-10) - (14-5m-10)$`,
        t`$|A| = m^2-12m+20-6-4+5m = m^2-7m+10 = (m-2)(m-5)$. Se anula para $m=2$ y $m=5$.`,
        t`Si $m\in\mathbb R\setminus\{2,5\}$: $\operatorname{rg}(A)=\operatorname{rg}(A^*)=3=$ n.º de incógnitas. Por Rouché-Frobenius, SCD.`,
        t`Si $m=2$: $\begin{vmatrix}-8&-2\\7&4\end{vmatrix} = -18\neq0$, así que $\operatorname{rg}(A)=2$. En la ampliada, $\begin{vmatrix}-8&-2&-1\\7&4&3\\5&2&1\end{vmatrix} = 6\neq0$, luego $\operatorname{rg}(A^*)=3$. SI.`,
        t`Si $m=5$: la 1.ª ecuación es $-5x-2y-z=-1$, la 3.ª cambiada de signo. $\operatorname{rg}(A)=\operatorname{rg}(A^*)=2$ (menor $\begin{vmatrix}7&7\\5&2\end{vmatrix}=-21$). SCI.`
      ], resultado: t`SCD si $m\neq2,5$; SI si $m=2$; SCI si $m=5$.` },
      { letra: 'b', pasos: [
        t`Para $m=3$ el sistema es SCD. Queda $-7x-2y-z=-1$, $\;7x+5y+2z=4$, $\;5x+2y+z=1$.`,
        t`Sumando la 1.ª y la 3.ª: $-2x = 0\Rightarrow x=0$.`,
        t`Entonces $2y+z=1$ y $5y+2z=4$. De la primera $z = 1-2y$; sustituyendo: $5y+2-4y=4\Rightarrow y=2$, $z=-3$.`,
        t`Comprobación en la 1.ª: $0-4+3=-1$ ✓.`
      ], resultado: t`$(x,y,z) = (0,\,2,\,-3)$` }
    ],
    claves: ['Igualar el determinante a cero y factorizar.', 'Decir que el parámetro varía en los reales y citar Rouché-Frobenius.', 'Justificar cada rango con un menor concreto.', 'En (b), razonar el método (no solo dar la solución).']
  },
  {
    id: 'pau26j-1b', bloque: 'algebra', tema: 'Matrices', fuente: 'Junio 2026',
    enunciado: '',
    partes: [
      { letra: 'a', texto: t`Calcular $A$ si $(AB)^t = \begin{pmatrix}1&0\\2&1\end{pmatrix}$ y $B = \begin{pmatrix}1&1\\-1&1\end{pmatrix}$.`, puntos: '1' },
      { letra: 'b', texto: t`Si $M = \begin{pmatrix}3&x\\y&z\end{pmatrix}$ es invertible, calcula $x, y, z$ sabiendo que $(3z)M^{-1} + I = \begin{pmatrix}2&0\\-1&4\end{pmatrix}$.`, puntos: '1,5' }
    ],
    pistas: [t`$(AB)^t$ traspuesta da $AB$; luego $A = (AB)B^{-1}$.`, t`Escribe $M^{-1} = \frac{1}{3z-xy}\begin{pmatrix}z&-x\\-y&3\end{pmatrix}$.`],
    solucion: [
      { letra: 'a', pasos: [
        t`$AB = \left((AB)^t\right)^t = \begin{pmatrix}1&2\\0&1\end{pmatrix}$.`,
        t`$|B| = 2\neq0$, $\;B^{-1} = \frac12\begin{pmatrix}1&-1\\1&1\end{pmatrix}$. Multiplicando por la derecha: $A = (AB)\,B^{-1}$.`,
        t`$A = \begin{pmatrix}1&2\\0&1\end{pmatrix}\cdot\frac12\begin{pmatrix}1&-1\\1&1\end{pmatrix} = \frac12\begin{pmatrix}3&1\\1&1\end{pmatrix}$.`
      ], resultado: t`$A = \begin{pmatrix}\frac32&\frac12\\[2pt]\frac12&\frac12\end{pmatrix}$` },
      { letra: 'b', pasos: [
        t`$(3z)M^{-1} = \begin{pmatrix}2&0\\-1&4\end{pmatrix} - I = \begin{pmatrix}1&0\\-1&3\end{pmatrix}$. Necesariamente $z\neq0$.`,
        t`Con $|M| = 3z-xy$ y $k = \frac{3z}{3z-xy}$: $\;k\begin{pmatrix}z&-x\\-y&3\end{pmatrix} = \begin{pmatrix}1&0\\-1&3\end{pmatrix}$.`,
        t`De la posición (2,2): $3k = 3\Rightarrow k=1$. De la (1,2): $-x = 0\Rightarrow x = 0$. De la (1,1): $z = 1$. De la (2,1): $-y = -1\Rightarrow y = 1$.`,
        t`Comprobación: $|M| = 3\neq0$ y $k = \frac{3}{3} = 1$ ✓.`
      ], resultado: t`$x = 0,\ y = 1,\ z = 1$` }
    ],
    claves: ['Multiplicar por la inversa por el lado correcto.', 'Justificar que las matrices son invertibles.', 'Comprobar la solución.']
  },
  {
    id: 'pau26j-3', bloque: 'geometria', tema: 'Rectas y planos', fuente: 'Junio 2026',
    enunciado: t`Dados el plano $\pi_1\equiv 2x-3y+z = a$ y el plano $\pi_2$ determinado por el punto $P(0,2,4)$ y los vectores directores $\vec v_1 = (0,2,6)$ y $\vec v_2 = (1,0,b)$, se pide:`,
    partes: [
      { letra: 'a', texto: t`Calcular los valores de $a$ y $b$ para que $\pi_1$ y $\pi_2$ sean paralelos y distintos.`, puntos: '0,75' },
      { letra: 'b', texto: t`Para $a=1$ y $b=0$, determinar las ecuaciones paramétricas de la recta intersección de $\pi_1$ y $\pi_2$.`, puntos: '0,75' },
      { letra: 'c', texto: t`Para $a=4$ y $b=-2$, determinar los puntos que están a igual distancia de $\pi_1$ y $\pi_2$.`, puntos: '1' }
    ],
    pistas: [t`Normal de $\pi_2$: $\vec v_1\times\vec v_2$.`, 'Paralelos: normales proporcionales. Distintos: un punto de uno no está en el otro.', 'Iguala las dos distancias con valor absoluto.'],
    solucion: [
      { letra: 'a', pasos: [
        t`$\vec n_2 = \vec v_1\times\vec v_2 = \begin{vmatrix}\vec i&\vec j&\vec k\\0&2&6\\1&0&b\end{vmatrix} = (2b,\,6,\,-2)$.`,
        t`Paralelos $\iff \vec n_2 \parallel \vec n_1 = (2,-3,1)$: $\frac{2b}{2} = \frac{6}{-3} = \frac{-2}{1} = -2\Rightarrow b = -2$.`,
        t`Con $b=-2$, $\pi_2\equiv 2x-3y+z+D=0$ pasando por $P$: $-6+4+D=0\Rightarrow\pi_2\equiv 2x-3y+z=-2$.`,
        t`Son distintos si $P\notin\pi_1$, es decir, si $a\neq-2$.`
      ], resultado: t`$b=-2$ y $a\in\mathbb R\setminus\{-2\}$` },
      { letra: 'b', pasos: [
        t`Con $b=0$: $\vec n_2 = (0,6,-2)\parallel(0,3,-1)$ y $\pi_2\equiv 3(y-2)-(z-4)=0$, es decir, $3y - z = 2$.`,
        t`Dirección de la recta: $\vec n_1\times\vec n_2 = (2,-3,1)\times(0,3,-1) = (0,2,6)\parallel(0,1,3)$.`,
        t`Un punto: con $y=0$, $z=-2$ y $2x-2=1\Rightarrow x=\frac32$. Punto $\left(\frac32,0,-2\right)$, que cumple ambas ecuaciones.`
      ], resultado: t`$r\equiv\begin{cases}x = \frac32\\ y = \lambda\\ z = -2+3\lambda\end{cases}\quad\lambda\in\mathbb R$` },
      { letra: 'c', pasos: [
        t`$\pi_1\equiv2x-3y+z-4=0$ y $\pi_2\equiv2x-3y+z+2=0$ tienen el mismo vector normal, de módulo $\sqrt{14}$.`,
        t`$d(X,\pi_1) = d(X,\pi_2)\iff |2x-3y+z-4| = |2x-3y+z+2|$.`,
        t`Caso $2x-3y+z-4 = 2x-3y+z+2$: $-4=2$, imposible.`,
        t`Caso $2x-3y+z-4 = -(2x-3y+z+2)$: $4x-6y+2z-2 = 0$.`
      ], resultado: t`Los puntos del plano $2x-3y+z-1 = 0$ (paralelo a ambos y a mitad de camino).` }
    ],
    claves: ['Obtener el vector normal con el producto vectorial.', 'Justificar «paralelos y distintos» por separado.', 'Plantear la igualdad de distancias con valor absoluto y discutir los dos casos.', 'Dar un plano (ecuación) como respuesta en (c).']
  },
  {
    id: 'pau26j-4a', bloque: 'probabilidad', tema: 'Probabilidad total y Bayes', fuente: 'Junio 2026',
    enunciado: 'Una empresa fabrica móviles de tres marcas: A, N y M. El 20 % de los móviles son de la marca A y el 40 % de la marca N. Se decide instalar un software oculto para espiar a los usuarios. Se instala en el 15 % de los móviles de la marca A, en el 10 % de la N y en el 12 % de la M.',
    partes: [
      { letra: 'a', texto: 'Describir todas las probabilidades, condicionadas y no condicionadas, que se deducen directamente del enunciado.', puntos: '0,3' },
      { letra: 'b', texto: 'Determinar la probabilidad de que un móvil tenga instalado el software espía.', puntos: '1' },
      { letra: 'c', texto: 'Si un móvil tiene instalado el software espía, calcular la probabilidad de que sea de la marca A.', puntos: '1,2' }
    ],
    pistas: ['P(M) se deduce: es el resto.', '{A, N, M} es un sistema completo de sucesos.'],
    solucion: [
      { letra: 'a', pasos: [
        t`Sucesos: $A$, $N$, $M$ (marca del móvil) y $S$ (tiene el software).`,
        t`$P(A) = 0{,}2$, $P(N) = 0{,}4$, $P(M) = 1-0{,}2-0{,}4 = 0{,}4$.`,
        t`$P(S\mid A) = 0{,}15$, $P(S\mid N) = 0{,}10$, $P(S\mid M) = 0{,}12$.`
      ] },
      { letra: 'b', pasos: [
        t`$\{A,N,M\}$ es un sistema completo de sucesos (incompatibles y su unión es el total). Por el teorema de la probabilidad total:`,
        t`$P(S) = P(A)P(S\mid A) + P(N)P(S\mid N) + P(M)P(S\mid M) = 0{,}03 + 0{,}04 + 0{,}048$.`
      ], resultado: t`$P(S) = 0{,}118$` },
      { letra: 'c', pasos: [
        t`$P(A\cap S) = P(A)\,P(S\mid A) = 0{,}2\cdot0{,}15 = 0{,}03$.`,
        t`Teorema de Bayes: $P(A\mid S) = \frac{P(A\cap S)}{P(S)} = \frac{0{,}03}{0{,}118}$.`
      ], resultado: t`$P(A\mid S) = \frac{15}{59}\approx0{,}254$` }
    ],
    claves: ['Definir los sucesos y escribir las condicionadas con notación P(S | A).', 'Citar probabilidad total con la condición de sistema completo de sucesos.', 'Explicar el cálculo del numerador en Bayes.', 'Resultados en tanto por uno, exactos o con 3 decimales.']
  },
  {
    id: 'pau26j-4b', bloque: 'probabilidad', tema: 'Probabilidad condicionada', fuente: 'Junio 2026',
    enunciado: 'De una bolsa de 20 fichas numeradas del 1 al 20 se extraen sucesivamente 2 fichas sin reemplazamiento.',
    partes: [
      { letra: 'a', texto: 'Calcular la probabilidad de que ambos números sean múltiplos de 3.', puntos: '0,5' },
      { letra: 'b', texto: 'Calcular la probabilidad de que el primer número sea múltiplo de 6 y el segundo múltiplo de 3.', puntos: '0,75' },
      { letra: 'c', texto: 'Calcular la probabilidad de que ninguno de los dos números sea múltiplo de 2.', puntos: '0,75' },
      { letra: 'd', texto: 'Calcular la probabilidad de que la segunda ficha sea un número impar, sabiendo que la primera también lo ha sido.', puntos: '0,5' }
    ],
    pistas: ['Múltiplos de 3 entre 1 y 20: 3, 6, 9, 12, 15, 18.', 'Todo múltiplo de 6 es también múltiplo de 3.'],
    solucion: [
      { letra: 'a', pasos: [
        t`Hay 6 múltiplos de 3. Sin reemplazamiento: $P(T_1\cap T_2) = P(T_1)\,P(T_2\mid T_1) = \frac{6}{20}\cdot\frac{5}{19}$.`
      ], resultado: t`$\frac{3}{38}\approx0{,}079$` },
      { letra: 'b', pasos: [
        t`Múltiplos de 6: 6, 12, 18 (3 fichas). Si la primera es múltiplo de 6, también es múltiplo de 3, así que quedan 5 múltiplos de 3 entre 19 fichas.`,
        t`$P = \frac{3}{20}\cdot\frac{5}{19}$.`
      ], resultado: t`$\frac{3}{76}\approx0{,}039$` },
      { letra: 'c', pasos: [t`Hay 10 impares. $P(I_1\cap I_2) = \frac{10}{20}\cdot\frac{9}{19}$.`], resultado: t`$\frac{9}{38}\approx0{,}237$` },
      { letra: 'd', pasos: [t`Tras sacar un impar quedan 9 impares entre 19 fichas: $P(I_2\mid I_1) = \frac{9}{19}$.`], resultado: t`$\frac{9}{19}\approx0{,}474$` }
    ],
    claves: ['Definir los sucesos (T₁, T₂, I₁, I₂…).', 'Usar la probabilidad condicionada al no haber reemplazamiento (no multiplicar como si fueran independientes).', 'En (b), razonar por qué quedan 5 múltiplos de 3.']
  },

  /* ============ PAU JUNIO 2025 (resto de la propuesta) ============ */
  {
    id: 'pau25j-3b', bloque: 'geometria', tema: 'Vectores', fuente: 'Junio 2025',
    enunciado: t`Se considera el vector $\vec u = (3,-1,5)$.`,
    partes: [
      { letra: 'a', texto: t`Determinar $a$ para que el vector $\vec t = (1,a,0)$ sea perpendicular a $\vec u$.`, puntos: '0,75' },
      { letra: 'b', texto: t`Determinar un vector $\vec w$ perpendicular a $\vec u = (3,-1,5)$ y $\vec v = (2,6,0)$.`, puntos: '0,75' },
      { letra: 'c', texto: t`Dados $\vec u = (3,-1,5)$, $\vec v = (2,6,0)$ y $\vec w = (-3,1,2)$, determinar el volumen del paralelepípedo definido por $\vec u$, $\vec v$ y $\vec w$.`, puntos: '1' }
    ],
    pistas: ['Perpendiculares: producto escalar nulo.', 'Perpendicular a dos vectores: producto vectorial.', 'Volumen: valor absoluto del producto mixto.'],
    solucion: [
      { letra: 'a', pasos: [t`$\vec t\perp\vec u\iff\vec t\cdot\vec u = 0$: $\;3 - a + 0 = 0$.`], resultado: t`$a = 3$` },
      { letra: 'b', pasos: [t`$\vec u\times\vec v = \begin{vmatrix}\vec i&\vec j&\vec k\\3&-1&5\\2&6&0\end{vmatrix} = (-30,\,10,\,20)$, que es perpendicular a ambos.`], resultado: t`$\vec w = (-30,10,20)$, o cualquier múltiplo como $(-3,1,2)$` },
      { letra: 'c', pasos: [t`$[\vec u,\vec v,\vec w] = \begin{vmatrix}3&-1&5\\2&6&0\\-3&1&2\end{vmatrix} = 3\cdot12 + 1\cdot4 + 5\cdot20 = 140$.`], resultado: t`$V = |140| = 140\ u^3$` }
    ],
    claves: ['Razonar con el producto escalar (a) y el vectorial (b).', 'Tomar valor absoluto del producto mixto.']
  },
  {
    id: 'pau25j-4a', bloque: 'probabilidad', tema: 'Probabilidad total y Bayes', fuente: 'Junio 2025',
    enunciado: 'La probabilidad de que un autobús de línea regular entre Madrid y Burgos sufra un accidente en día nublado es 0,09 y en día seco 0,005. Durante un periodo de 10 días ha habido 7 días secos y 3 nublados. Sabiendo que se ha producido un accidente en esos días:',
    partes: [
      { letra: 'a', texto: 'Hallar la probabilidad de que fuera en día nublado.', puntos: '1,25' },
      { letra: 'b', texto: 'Hallar la probabilidad de que fuera en día seco.', puntos: '1,25' }
    ],
    pistas: ['P(N) = 0,3 y P(S) = 0,7.', 'Primero P(Ac) por probabilidad total; después Bayes.'],
    solucion: [
      { letra: 'a', pasos: [
        t`Sucesos: $N$ (nublado), $S$ (seco), $Ac$ (accidente). $P(N)=0{,}3$, $P(S)=0{,}7$, $P(Ac\mid N)=0{,}09$, $P(Ac\mid S)=0{,}005$.`,
        t`$\{N,S\}$ es un sistema completo. Probabilidad total: $P(Ac) = 0{,}3\cdot0{,}09 + 0{,}7\cdot0{,}005 = 0{,}027 + 0{,}0035 = 0{,}0305$.`,
        t`Bayes: $P(N\mid Ac) = \frac{P(N)P(Ac\mid N)}{P(Ac)} = \frac{0{,}027}{0{,}0305}$.`
      ], resultado: t`$\frac{54}{61}\approx0{,}885$` },
      { letra: 'b', pasos: [
        t`$P(S\mid Ac) = \frac{0{,}0035}{0{,}0305}$, o bien $1 - P(N\mid Ac)$, ya que $N$ y $S$ son complementarios.`
      ], resultado: t`$\frac{7}{61}\approx0{,}115$` }
    ],
    claves: ['Definir sucesos y probabilidades con notación.', 'Mencionar el sistema completo de sucesos.', 'Explicar el numerador de Bayes.']
  },
  {
    id: 'pau25j-4b', bloque: 'probabilidad', tema: 'Probabilidad condicionada', fuente: 'Junio 2025',
    enunciado: 'De una urna que contiene cuatro bolas rojas y dos azules, extraemos una bola y, sin devolverla a la urna, extraemos otra a continuación.',
    partes: [
      { letra: 'a', texto: 'Hallar la probabilidad de que sean de distinto color.', puntos: '0,75' },
      { letra: 'b', texto: 'Hallar la probabilidad de que la segunda bola sea azul.', puntos: '0,75' },
      { letra: 'c', texto: 'Si la segunda bola es azul, hallar la probabilidad de que la primera sea roja.', puntos: '1' }
    ],
    pistas: ['Dibuja un diagrama de árbol con dos niveles.'],
    solucion: [
      { letra: 'a', pasos: [t`$P(R_1\cap A_2) + P(A_1\cap R_2) = \frac46\cdot\frac25 + \frac26\cdot\frac45 = \frac{8}{30}+\frac{8}{30}$.`], resultado: t`$\frac{8}{15}\approx0{,}533$` },
      { letra: 'b', pasos: [t`Probabilidad total con $\{R_1,A_1\}$: $P(A_2) = \frac46\cdot\frac25 + \frac26\cdot\frac15 = \frac{8}{30}+\frac{2}{30}$.`], resultado: t`$\frac13\approx0{,}333$` },
      { letra: 'c', pasos: [t`Bayes: $P(R_1\mid A_2) = \frac{P(R_1)\,P(A_2\mid R_1)}{P(A_2)} = \frac{8/30}{10/30}$.`], resultado: t`$\frac45 = 0{,}8$` }
    ],
    claves: ['Notación de sucesos por extracción (R₁, A₂…).', 'Citar probabilidad total y Bayes.']
  }
];
})();

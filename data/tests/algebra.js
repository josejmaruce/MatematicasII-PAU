window.M2 = window.M2 || {};
M2.tests = M2.tests || [];

// Formato de pregunta:
//   { enunciado, opciones: [...], correcta: índice, explicacion, fuente? }
//   { tipo: 'numerica', enunciado, respuesta, tolerancia?, explicacion, fuente? }
(function () {
const t = String.raw;

M2.tests.push(
  /* ------------------------------ TEORÍA ------------------------------ */
  {
    id: 'alg-teoria-facil', bloque: 'algebra', tipo: 'teoria', nivel: 'facil', tema: 'Conceptos básicos',
    preguntas: [
      { enunciado: 'Una matriz con 2 filas y 3 columnas tiene dimensión…', opciones: [t`$2\times3$`, t`$3\times2$`, '6', '5'], correcta: 0,
        explicacion: 'Se escribe primero el número de filas y después el de columnas.' },
      { enunciado: t`Si $A$ es $2\times3$ y $B$ es $3\times4$, el producto $AB$…`, opciones: [t`es $2\times4$`, t`es $3\times3$`, 'no se puede calcular', t`es $4\times2$`], correcta: 0,
        explicacion: 'Se puede multiplicar porque coinciden las columnas de A con las filas de B (3). El resultado tiene las filas de A y las columnas de B.' },
      { enunciado: t`La traspuesta $A^t$ de una matriz se obtiene…`, opciones: ['cambiando el signo de todos sus elementos', 'intercambiando filas por columnas', 'invirtiendo la matriz', 'ordenando las filas al revés'], correcta: 1,
        explicacion: t`La fila $i$ de $A$ pasa a ser la columna $i$ de $A^t$.` },
      { enunciado: 'La matriz identidad es la matriz cuadrada que…', opciones: ['tiene todos sus elementos iguales a 1', 'tiene unos en la diagonal principal y ceros fuera', 'tiene determinante 0', 'es igual a su opuesta'], correcta: 1,
        explicacion: t`Cumple $AI = IA = A$ para cualquier matriz cuadrada $A$ del mismo orden.` },
      { enunciado: 'Una matriz cuadrada es simétrica cuando…', opciones: [t`$A^t = A$`, t`$A^t = -A$`, t`$A^{-1} = A$`, t`$|A| = 1$`], correcta: 0,
        explicacion: t`Sus elementos cumplen $a_{ij} = a_{ji}$. Si $A^t=-A$ es antisimétrica.` },
      { enunciado: 'Un sistema compatible determinado tiene…', opciones: ['ninguna solución', 'una única solución', 'infinitas soluciones', 'exactamente dos soluciones'], correcta: 1,
        explicacion: 'Compatible: tiene solución. Determinado: es única.' },
      { enunciado: 'Un sistema incompatible…', opciones: ['no tiene solución', 'tiene una solución', 'tiene infinitas soluciones', 'siempre es homogéneo'], correcta: 0,
        explicacion: t`Por Rouché-Frobenius ocurre cuando $\operatorname{rg}(A) \neq \operatorname{rg}(A^*)$.` },
      { enunciado: 'Si intercambiamos dos filas de una matriz cuadrada, su determinante…', opciones: ['no cambia', 'cambia de signo', 'se anula', 'se multiplica por 2'], correcta: 1,
        explicacion: 'Es una propiedad de los determinantes que conviene citar cuando se usa.' },
      { enunciado: t`Para cualquier matriz cuadrada, $|A^t|$ es igual a…`, opciones: [t`$|A|$`, t`$-|A|$`, t`$\frac{1}{|A|}$`, '0'], correcta: 0,
        explicacion: 'Una matriz y su traspuesta tienen el mismo determinante.' },
      { enunciado: t`Un sistema homogéneo ($A\vec x = \vec 0$)…`, opciones: ['puede ser incompatible', 'siempre es compatible', 'siempre es compatible determinado', 'nunca tiene solución'], correcta: 1,
        explicacion: t`Siempre admite la solución trivial $(0,0,0)$.` }
    ]
  },
  {
    id: 'alg-teoria-medio', bloque: 'algebra', tipo: 'teoria', nivel: 'medio', tema: 'Propiedades y teoremas',
    preguntas: [
      { enunciado: t`Según Rouché-Frobenius, un sistema de $n$ incógnitas es compatible indeterminado cuando…`,
        opciones: [t`$\operatorname{rg}(A) = \operatorname{rg}(A^*) = n$`, t`$\operatorname{rg}(A) = \operatorname{rg}(A^*) < n$`, t`$\operatorname{rg}(A) < \operatorname{rg}(A^*)$`, t`$|A| = 0$`], correcta: 1,
        explicacion: t`Los rangos coinciden (compatible) y son menores que el número de incógnitas (indeterminado). $|A|=0$ por sí solo no distingue entre SCI y SI.` },
      { enunciado: t`Si $A$ es $3\times3$ con $|A| = 3$, ¿cuánto vale $|2A|$?`, opciones: ['6', '12', '24', '9'], correcta: 2,
        explicacion: t`Cada una de las 3 filas se multiplica por 2: $|2A| = 2^3|A| = 24$.` },
      { enunciado: t`Si $A$ es invertible y $XA = B$, entonces:`, opciones: [t`$X = A^{-1}B$`, t`$X = BA^{-1}$`, t`$X = B/A$`, t`$X = B - A$`], correcta: 1,
        explicacion: t`Multiplicamos por $A^{-1}$ por la derecha. El producto de matrices no es conmutativo.` },
      { enunciado: t`$(AB)^{-1}$ es igual a:`, opciones: [t`$A^{-1}B^{-1}$`, t`$B^{-1}A^{-1}$`, t`$(BA)^{-1}$`, t`$A^{-1}+B^{-1}$`], correcta: 1,
        explicacion: t`$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = I$.` },
      { enunciado: 'Una matriz cuadrada tiene inversa si y solo si…', opciones: [t`$|A|\neq0$`, t`$|A|=1$`, 'todos sus elementos son distintos de cero', 'es simétrica'], correcta: 0,
        explicacion: t`$A^{-1} = \frac{1}{|A|}\operatorname{Adj}(A)^t$ solo tiene sentido si $|A|\neq0$.` },
      { enunciado: t`Si $A$ y $B$ son cuadradas del mismo orden, $|AB| =$`, opciones: [t`$|A|+|B|$`, t`$|A|\,|B|$`, t`$|BA|^{-1}$`, t`$|A|^{|B|}$`], correcta: 1,
        explicacion: 'El determinante de un producto es el producto de los determinantes.' },
      { enunciado: t`Si $A$ es invertible, $|A^{-1}| =$`, opciones: [t`$-|A|$`, t`$\frac{1}{|A|}$`, t`$|A|$`, '1'], correcta: 1,
        explicacion: t`$|A|\,|A^{-1}| = |AA^{-1}| = |I| = 1$.` },
      { enunciado: 'Si una fila de una matriz cuadrada es combinación lineal de las demás, su determinante…', opciones: ['es 1', 'es 0', 'cambia de signo', 'no se puede calcular'], correcta: 1,
        explicacion: 'Restando esa combinación lineal se obtiene una fila de ceros, y el determinante no cambia.' },
      { enunciado: 'El rango de una matriz es…', opciones: ['su número de filas', 'el número máximo de filas (o columnas) linealmente independientes', 'el valor de su determinante', 'el número de elementos no nulos'], correcta: 1,
        explicacion: 'También es el orden del mayor menor no nulo.' },
      { enunciado: t`$(AB)^t$ es igual a:`, opciones: [t`$A^tB^t$`, t`$B^tA^t$`, t`$AB$`, t`$(BA)^{-1}$`], correcta: 1,
        explicacion: 'Como con la inversa, al trasponer un producto se invierte el orden.' }
    ]
  },
  {
    id: 'alg-teoria-dificil', bloque: 'algebra', tipo: 'teoria', nivel: 'dificil', tema: 'Razonamiento y justificación',
    preguntas: [
      { enunciado: t`En una discusión obtienes $|A| = (m-2)(m-5)$. ¿Qué debes escribir para $m\neq2$ y $m\neq5$?`,
        opciones: ['«SCD»', t`«Para todo $m\in\mathbb R\setminus\{2,5\}$, $\operatorname{rg}(A)=\operatorname{rg}(A^*)=3$, igual al n.º de incógnitas: SCD por Rouché-Frobenius»`, '«El sistema tiene solución»', t`«$m$ puede valer cualquier cosa»`], correcta: 1,
        explicacion: 'Los correctores señalan que se olvida decir que el parámetro varía en los reales y que no se cita el teorema.' },
      { enunciado: t`Si $A$ es $3\times3$ y $|A| = 0$, entonces…`, opciones: [t`$\operatorname{rg}(A) = 0$`, t`$\operatorname{rg}(A)\le 2$`, t`$\operatorname{rg}(A) = 3$`, t`$A$ es la matriz nula`], correcta: 1,
        explicacion: 'El único menor de orden 3 es nulo, así que el rango es como mucho 2. Puede ser 0, 1 o 2.' },
      { enunciado: t`Un sistema de 3 ecuaciones con 2 incógnitas tiene $\operatorname{rg}(A^*) = 3$. Entonces es…`, opciones: ['SCD', 'SCI', 'SI', 'no se puede saber'], correcta: 2,
        explicacion: t`$A$ es $3\times2$, así que $\operatorname{rg}(A)\le2 < 3 = \operatorname{rg}(A^*)$: incompatible.` },
      { enunciado: t`Si $A$ es invertible y $A^2 = A$, entonces…`, opciones: [t`$A = I$`, t`$A = 0$`, t`$A = -I$`, t`$|A| = 0$`], correcta: 0,
        explicacion: t`Multiplicando $A^2 = A$ por $A^{-1}$: $A = I$.` },
      { enunciado: t`Un sistema homogéneo de 3 ecuaciones y 3 incógnitas con $|A| = 0$…`, opciones: ['solo tiene la solución trivial', 'tiene infinitas soluciones', 'es incompatible', 'tiene exactamente dos soluciones'], correcta: 1,
        explicacion: t`Es compatible (homogéneo) y $\operatorname{rg}(A)<3$: SCI.` },
      { enunciado: t`Si $A$ es $3\times3$ y antisimétrica ($A^t=-A$), entonces $|A|$…`, opciones: ['vale 1', 'vale 0', 'es negativo', 'depende de A'], correcta: 1,
        explicacion: t`$|A| = |A^t| = |-A| = (-1)^3|A| = -|A|$, luego $|A| = 0$.` },
      { enunciado: t`Si $A^tA = I$ (matriz ortogonal), entonces $|A|$ vale…`, opciones: ['0', t`$\pm1$`, '2', 'cualquier número'], correcta: 1,
        explicacion: t`$|A^t|\,|A| = |A|^2 = 1$.` },
      { enunciado: t`Añadir a un sistema una ecuación que es combinación lineal de las demás…`, opciones: ['lo hace incompatible', 'no cambia sus soluciones', 'reduce el número de soluciones', 'lo convierte en homogéneo'], correcta: 1,
        explicacion: 'Se obtiene un sistema equivalente: no aporta información nueva.' },
      { enunciado: t`Si $A$ es cuadrada e invertible, el sistema $AX = B$…`, opciones: [t`tiene la solución única $X = A^{-1}B$`, t`tiene la solución $X = BA^{-1}$`, 'es compatible indeterminado', 'puede ser incompatible'], correcta: 0,
        explicacion: t`Es SCD. También puede resolverse por Cramer.` },
      { enunciado: t`Si $A$ es $3\times3$ con $|A|=4$, ¿cuánto vale $|2A^{-1}|$?`, opciones: ['2', t`$\frac12$`, '8', '32'], correcta: 0,
        explicacion: t`$|2A^{-1}| = 2^3\cdot\frac{1}{|A|} = \frac84 = 2$.` }
    ]
  },

  /* ------------------------------ PRÁCTICA ------------------------------ */
  {
    id: 'alg-matrices-facil', bloque: 'algebra', tipo: 'practica', nivel: 'facil', tema: 'Matrices',
    preguntas: [
      { enunciado: t`$\begin{pmatrix}1&2\\3&4\end{pmatrix} + \begin{pmatrix}0&1\\1&0\end{pmatrix} =$`, opciones: [t`$\begin{pmatrix}1&3\\4&4\end{pmatrix}$`, t`$\begin{pmatrix}1&2\\3&4\end{pmatrix}$`, t`$\begin{pmatrix}0&2\\3&0\end{pmatrix}$`, t`$\begin{pmatrix}2&1\\4&3\end{pmatrix}$`], correcta: 0,
        explicacion: 'Se suman elemento a elemento.' },
      { enunciado: t`$3\begin{pmatrix}1&-2\\0&4\end{pmatrix} =$`, opciones: [t`$\begin{pmatrix}3&-6\\0&12\end{pmatrix}$`, t`$\begin{pmatrix}3&-2\\0&4\end{pmatrix}$`, t`$\begin{pmatrix}4&1\\3&7\end{pmatrix}$`, t`$\begin{pmatrix}3&6\\0&12\end{pmatrix}$`], correcta: 0,
        explicacion: 'Cada elemento se multiplica por 3.' },
      { enunciado: t`$\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix} =$`, opciones: [t`$\begin{pmatrix}0&2\\3&0\end{pmatrix}$`, t`$\begin{pmatrix}2&1\\4&3\end{pmatrix}$`, t`$\begin{pmatrix}3&4\\1&2\end{pmatrix}$`, t`$\begin{pmatrix}1&3\\4&4\end{pmatrix}$`], correcta: 1,
        explicacion: t`Fila por columna: primera fila $(1\cdot0+2\cdot1,\ 1\cdot1+2\cdot0) = (2,1)$; segunda $(4,3)$. No se multiplica elemento a elemento.` },
      { enunciado: t`La traspuesta de $\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$ es:`, opciones: [t`$\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$`, t`$\begin{pmatrix}6&5&4\\3&2&1\end{pmatrix}$`, t`$\begin{pmatrix}3&6\\2&5\\1&4\end{pmatrix}$`, t`$\begin{pmatrix}-1&-2&-3\\-4&-5&-6\end{pmatrix}$`], correcta: 0,
        explicacion: 'Las filas pasan a ser columnas: la matriz 2×3 se convierte en 3×2.' },
      { enunciado: t`$\begin{pmatrix}2&0\\0&3\end{pmatrix}^2 =$`, opciones: [t`$\begin{pmatrix}4&0\\0&9\end{pmatrix}$`, t`$\begin{pmatrix}4&0\\0&6\end{pmatrix}$`, t`$\begin{pmatrix}2&0\\0&3\end{pmatrix}$`, t`$\begin{pmatrix}4&6\\0&9\end{pmatrix}$`], correcta: 0,
        explicacion: 'En una matriz diagonal, la potencia se calcula elevando cada elemento de la diagonal.' },
      { enunciado: t`Con $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ y $B=\begin{pmatrix}2&0\\1&1\end{pmatrix}$, ¿cuál es el elemento de la fila 2 y columna 1 de $AB$?`, tipo: 'numerica', respuesta: 10,
        explicacion: t`Fila 2 de $A$ por columna 1 de $B$: $3\cdot2 + 4\cdot1 = 10$.` },
      { enunciado: t`¿Se pueden multiplicar dos matrices de dimensión $2\times3$?`, opciones: ['Sí, y el resultado es 2×3', 'Sí, y el resultado es 3×3', 'No, porque 3 ≠ 2', 'Solo si son iguales'], correcta: 2,
        explicacion: 'Para multiplicar, las columnas de la primera deben coincidir con las filas de la segunda.' },
      { enunciado: t`$\begin{pmatrix}5&1\\2&3\end{pmatrix} - \begin{pmatrix}2&1\\-1&4\end{pmatrix} =$`, opciones: [t`$\begin{pmatrix}3&0\\3&-1\end{pmatrix}$`, t`$\begin{pmatrix}3&0\\1&-1\end{pmatrix}$`, t`$\begin{pmatrix}7&2\\1&7\end{pmatrix}$`, t`$\begin{pmatrix}3&2\\3&-1\end{pmatrix}$`], correcta: 0,
        explicacion: t`Cuidado con el signo: $2-(-1) = 3$.` },
      { enunciado: t`La inversa de $\begin{pmatrix}2&1\\1&1\end{pmatrix}$ es:`, opciones: [t`$\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$`, t`$\begin{pmatrix}1&1\\1&2\end{pmatrix}$`, t`$\begin{pmatrix}\frac12&1\\1&1\end{pmatrix}$`, t`$\begin{pmatrix}-1&1\\1&-2\end{pmatrix}$`], correcta: 0,
        explicacion: t`Determinante 1. En $2\times2$: se intercambia la diagonal principal, se cambia el signo de la secundaria y se divide entre el determinante.` },
      { enunciado: t`Si $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}$, entonces $A^2 =$`, opciones: [t`$\begin{pmatrix}1&2\\0&1\end{pmatrix}$`, t`$\begin{pmatrix}1&1\\0&1\end{pmatrix}$`, t`$\begin{pmatrix}2&2\\0&2\end{pmatrix}$`, t`$\begin{pmatrix}1&1\\0&0\end{pmatrix}$`], correcta: 0,
        explicacion: t`$A\cdot A$: primera fila $(1\cdot1+1\cdot0,\ 1\cdot1+1\cdot1) = (1,2)$.` }
    ]
  },
  {
    id: 'alg-matrices-medio', bloque: 'algebra', tipo: 'practica', nivel: 'medio', tema: 'Matrices',
    preguntas: [
      { enunciado: t`Con $A = \begin{pmatrix}1&1\\-1&-1\end{pmatrix}$ y $B = \begin{pmatrix}0\\1\end{pmatrix}$, $A^tA - BB^t$ es:`, opciones: [t`$\begin{pmatrix}2&2\\2&1\end{pmatrix}$`, t`$\begin{pmatrix}2&2\\2&3\end{pmatrix}$`, t`$\begin{pmatrix}0&0\\0&-1\end{pmatrix}$`, 'No se puede calcular'], correcta: 0, fuente: 'Junio 2025',
        explicacion: t`$A^tA = \begin{pmatrix}2&2\\2&2\end{pmatrix}$ y $BB^t = \begin{pmatrix}0&0\\0&1\end{pmatrix}$ ($2\times1$ por $1\times2$).` },
      { enunciado: t`Si $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}$, entonces $A^n =$`, opciones: [t`$\begin{pmatrix}1&n\\0&1\end{pmatrix}$`, t`$\begin{pmatrix}n&n\\0&n\end{pmatrix}$`, t`$\begin{pmatrix}1&1\\0&1\end{pmatrix}$`, t`$\begin{pmatrix}1&2^n\\0&1\end{pmatrix}$`], correcta: 0,
        explicacion: t`$A^2 = \begin{pmatrix}1&2\\0&1\end{pmatrix}$, $A^3 = \begin{pmatrix}1&3\\0&1\end{pmatrix}$… Se puede demostrar por inducción.` },
      { enunciado: t`Resuelve $AX = B$ con $A = \begin{pmatrix}1&2\\0&1\end{pmatrix}$ y $B = \begin{pmatrix}3\\1\end{pmatrix}$.`, opciones: [t`$X = \begin{pmatrix}1\\1\end{pmatrix}$`, t`$X = \begin{pmatrix}3\\1\end{pmatrix}$`, t`$X = \begin{pmatrix}5\\1\end{pmatrix}$`, t`$X = \begin{pmatrix}1\\3\end{pmatrix}$`], correcta: 0,
        explicacion: t`$|A|=1$, $A^{-1} = \begin{pmatrix}1&-2\\0&1\end{pmatrix}$ y $X = A^{-1}B = \begin{pmatrix}3-2\\1\end{pmatrix}$.` },
      { enunciado: t`Si $2X - A = B$ con $A = \begin{pmatrix}1&0\\2&3\end{pmatrix}$ y $B = \begin{pmatrix}3&2\\0&1\end{pmatrix}$, entonces $X =$`, opciones: [t`$\begin{pmatrix}2&1\\1&2\end{pmatrix}$`, t`$\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$`, t`$\begin{pmatrix}4&2\\2&4\end{pmatrix}$`, t`$\begin{pmatrix}2&1\\2&2\end{pmatrix}$`], correcta: 0,
        explicacion: t`$X = \frac12(A+B) = \frac12\begin{pmatrix}4&2\\2&4\end{pmatrix}$.` },
      { enunciado: t`La inversa de $\begin{pmatrix}1&0&0\\0&2&0\\0&0&4\end{pmatrix}$ es:`, opciones: [t`$\begin{pmatrix}1&0&0\\0&\frac12&0\\0&0&\frac14\end{pmatrix}$`, t`$\begin{pmatrix}-1&0&0\\0&-2&0\\0&0&-4\end{pmatrix}$`, t`$\begin{pmatrix}1&0&0\\0&2&0\\0&0&4\end{pmatrix}$`, 'No tiene inversa'], correcta: 0,
        explicacion: 'La inversa de una matriz diagonal (sin ceros en la diagonal) invierte cada elemento de la diagonal.' },
      { enunciado: t`Con $A = \begin{pmatrix}1&2\end{pmatrix}$ y $B = \begin{pmatrix}3\\4\end{pmatrix}$, el producto $AB$ (una matriz $1\times1$) vale…`, tipo: 'numerica', respuesta: 11,
        explicacion: t`$1\cdot3 + 2\cdot4 = 11$. En cambio, $BA$ sería una matriz $2\times2$.` },
      { enunciado: t`¿Para qué valor de $k$ no tiene inversa $\begin{pmatrix}k&2\\2&1\end{pmatrix}$?`, tipo: 'numerica', respuesta: 4,
        explicacion: t`$|A| = k - 4 = 0 \Rightarrow k = 4$.` },
      { enunciado: t`Si $A = \begin{pmatrix}0&1\\1&0\end{pmatrix}$, entonces $A^{2027} =$`, opciones: [t`$A$`, t`$I$`, t`$-A$`, t`$2027A$`], correcta: 0,
        explicacion: t`$A^2 = I$, así que las potencias pares valen $I$ y las impares $A$.` },
      { enunciado: t`El rango de $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ es:`, opciones: ['0', '1', '2', '4'], correcta: 1,
        explicacion: 'La segunda fila es el doble de la primera y la matriz no es nula.' },
      { enunciado: t`Si $XA = B$ con $A = \begin{pmatrix}2&1\\1&1\end{pmatrix}$ y $B = \begin{pmatrix}1&0\end{pmatrix}$, entonces $X =$`, opciones: [t`$\begin{pmatrix}1&-1\end{pmatrix}$`, t`$\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$`, t`$\begin{pmatrix}2&1\end{pmatrix}$`, t`$\begin{pmatrix}-1&2\end{pmatrix}$`], correcta: 0,
        explicacion: t`$X = BA^{-1} = \begin{pmatrix}1&0\end{pmatrix}\begin{pmatrix}1&-1\\-1&2\end{pmatrix} = \begin{pmatrix}1&-1\end{pmatrix}$.` }
    ]
  },
  {
    id: 'alg-determinantes-facil', bloque: 'algebra', tipo: 'practica', nivel: 'facil', tema: 'Determinantes',
    preguntas: [
      { enunciado: t`Calcula $\begin{vmatrix}3&1\\2&4\end{vmatrix}$`, tipo: 'numerica', respuesta: 10, explicacion: t`$3\cdot4 - 1\cdot2 = 10$.` },
      { enunciado: t`Calcula $\begin{vmatrix}1&2&3\\0&4&5\\0&0&6\end{vmatrix}$`, tipo: 'numerica', respuesta: 24, explicacion: 'Es triangular: el determinante es el producto de la diagonal, 1·4·6.' },
      { enunciado: 'Si una matriz cuadrada tiene una fila de ceros, su determinante es…', opciones: ['1', '0', 'el número de filas', 'no se puede saber'], correcta: 1, explicacion: 'Desarrollando por esa fila todos los términos son cero.' },
      { enunciado: t`Calcula $\begin{vmatrix}5&2\\3&1\end{vmatrix}$`, tipo: 'numerica', respuesta: -1, explicacion: t`$5\cdot1 - 2\cdot3 = -1$.` },
      { enunciado: t`Calcula $\begin{vmatrix}1&0&2\\2&1&0\\0&3&1\end{vmatrix}$`, tipo: 'numerica', respuesta: 13, explicacion: t`Por la primera fila: $1(1-0) - 0 + 2(6-0) = 13$.` },
      { enunciado: 'Si una matriz tiene dos filas iguales, su determinante…', opciones: ['es 0', 'es 1', 'cambia de signo', 'se duplica'], correcta: 0, explicacion: 'Al intercambiar esas filas iguales el determinante cambia de signo pero la matriz no cambia, así que vale 0.' },
      { enunciado: 'Si multiplicamos una fila por 3, el determinante…', opciones: ['no cambia', 'se multiplica por 3', 'se multiplica por 9', 'se divide entre 3'], correcta: 1, explicacion: 'Solo una fila: factor 3. Si fuera toda la matriz 3×3, sería 27.' },
      { enunciado: t`Si $A$ es $2\times2$ con $|A|=5$, ¿cuánto vale $|3A|$?`, tipo: 'numerica', respuesta: 45, explicacion: t`$|3A| = 3^2|A| = 45$.` },
      { enunciado: t`Si $|A| = -2$, ¿cuánto vale $|A^t|$?`, tipo: 'numerica', respuesta: -2, explicacion: 'Una matriz y su traspuesta tienen el mismo determinante.' },
      { enunciado: t`¿Para qué valores de $x$ es $\begin{vmatrix}x&1\\4&x\end{vmatrix} = 0$?`, opciones: [t`$x = \pm2$`, t`$x = 4$`, t`$x = 0$`, t`$x = \pm4$`], correcta: 0, explicacion: t`$x^2 - 4 = 0$.` }
    ]
  },
  {
    id: 'alg-determinantes-medio', bloque: 'algebra', tipo: 'practica', nivel: 'medio', tema: 'Determinantes',
    preguntas: [
      { enunciado: t`Sea $M = \begin{pmatrix}1&1&2\\a&1&0\\1&1&a\end{pmatrix}$. ¿Para qué valores de $a$ es $\operatorname{rg}(M)<3$?`, opciones: [t`$a=0$`, t`$a=1$ y $a=2$`, t`$a=-1$ y $a=-2$`, 'Para ninguno'], correcta: 1, fuente: 'Junio 2024',
        explicacion: t`$|M| = -a^2+3a-2 = -(a-1)(a-2)$.` },
      { enunciado: t`Si $\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix} = -2$, calcula $\begin{vmatrix}g-5a&2d&a\\2h-10b&4e&2b\\i-5c&2f&c\end{vmatrix}$.`, tipo: 'numerica', respuesta: 8, fuente: 'Julio 2026',
        explicacion: t`Sumamos a la columna 1 la 3.ª por 5; sacamos factor 2 de la fila 2 y de la columna 2; queda la traspuesta con las filas 1 y 3 intercambiadas: $2\cdot2\cdot(-1)\cdot(-2) = 8$.` },
      { enunciado: t`Si $A$ es $3\times3$ y $|A| = -2$, ¿cuánto vale $|2A|$?`, tipo: 'numerica', respuesta: -16, explicacion: t`$2^3\cdot(-2) = -16$.` },
      { enunciado: t`$A$ y $B$ son $3\times3$ con $|A|=3$ y $|B|=-2$. ¿Cuánto vale $|AB^{-1}|$?`, tipo: 'numerica', respuesta: -1.5, explicacion: t`$|A|\cdot\frac1{|B|} = -\frac32$.` },
      { enunciado: t`$\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix} =$`, opciones: [t`$(b-a)(c-a)(c-b)$`, t`$abc$`, t`$a+b+c$`, '0'], correcta: 0, explicacion: 'Es un determinante de Vandermonde. Se obtiene haciendo ceros en la primera columna y sacando factores comunes.' },
      { enunciado: t`Si $A$ es $3\times3$ con $|A|=4$, ¿cuánto vale $|A^{-1}|$?`, tipo: 'numerica', respuesta: 0.25, explicacion: t`$\frac1{|A|} = \frac14$.` },
      { enunciado: t`Calcula $\begin{vmatrix}2&1&0\\1&2&1\\0&1&2\end{vmatrix}$`, tipo: 'numerica', respuesta: 4, explicacion: t`$2(4-1) - 1(2-0) + 0 = 4$.` },
      { enunciado: t`El rango de $\begin{pmatrix}1&2&3\\2&4&6\\1&0&1\end{pmatrix}$ es:`, opciones: ['1', '2', '3', '0'], correcta: 1, explicacion: t`La fila 2 es el doble de la 1, así que $|A|=0$; y $\begin{vmatrix}1&2\\1&0\end{vmatrix} = -2\neq0$.` },
      { enunciado: t`¿Para qué valores de $m$ es invertible $\begin{pmatrix}m&1\\1&m\end{pmatrix}$?`, opciones: [t`$m\neq\pm1$`, t`$m\neq0$`, t`$m = \pm1$`, 'Para todos'], correcta: 0, explicacion: t`$|A| = m^2 - 1 \neq 0$.` },
      { enunciado: t`Si $A$ es $2\times2$ con $|A| = 2$, ¿cuánto vale $|-A|$?`, tipo: 'numerica', respuesta: 2, explicacion: t`$|-A| = (-1)^2|A| = 2$. En una $3\times3$ cambiaría de signo.` }
    ]
  },
  {
    id: 'alg-determinantes-dificil', bloque: 'algebra', tipo: 'practica', nivel: 'dificil', tema: 'Determinantes',
    preguntas: [
      { enunciado: t`Si $\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix} = 5$, ¿cuánto vale $\begin{vmatrix}d&e&f\\a&b&c\\g&h&i\end{vmatrix}$?`, tipo: 'numerica', respuesta: -5, explicacion: 'Se han intercambiado las dos primeras filas.' },
      { enunciado: t`Con el mismo determinante igual a 5, ¿cuánto vale $\begin{vmatrix}2a&2b&2c\\d&e&f\\g+a&h+b&i+c\end{vmatrix}$?`, tipo: 'numerica', respuesta: 10, explicacion: t`Sacamos el 2 de la fila 1; restar la fila 1 a la 3 no cambia el determinante: $2\cdot5$.` },
      { enunciado: t`Si $A$ es $3\times3$ y $|A|=2$, ¿cuánto vale $|2A^{-1}|$?`, tipo: 'numerica', respuesta: 4, explicacion: t`$2^3\cdot\frac12 = 4$.` },
      { enunciado: t`Si $|A| = -3$, ¿cuánto vale $|A^tA|$?`, tipo: 'numerica', respuesta: 9, explicacion: t`$|A^t|\,|A| = (-3)(-3)$.` },
      { enunciado: t`$\begin{vmatrix}1&a&a\\a&1&a\\a&a&1\end{vmatrix} =$`, opciones: [t`$(1-a)^2(1+2a)$`, t`$1-a^3$`, t`$(1-a)(1+a)^2$`, t`$1-3a^2$`], correcta: 0, explicacion: t`Sumando las columnas a la primera sale el factor $1+2a$; restando filas, $(1-a)^2$. Comprueba: $a=1$ da 0.` },
      { enunciado: t`El rango de $\begin{pmatrix}1&1&1\\1&a&1\\1&1&a\end{pmatrix}$ para $a=1$ es:`, opciones: ['1', '2', '3', '0'], correcta: 0, explicacion: 'Las tres filas son iguales y no nulas.' },
      { enunciado: t`Calcula $\begin{vmatrix}0&1&-2\\-1&0&3\\2&-3&0\end{vmatrix}$`, tipo: 'numerica', respuesta: 0, explicacion: 'Es antisimétrica de orden impar, luego su determinante es 0.' },
      { enunciado: t`$A$ es $3\times3$ invertible y $A^2 = 2A$. ¿Cuánto vale $|A|$?`, tipo: 'numerica', respuesta: 8, explicacion: t`Multiplicando por $A^{-1}$: $A = 2I$, y $|2I| = 2^3 = 8$.` },
      { enunciado: t`Calcula $\begin{vmatrix}x&x+1&x+2\\x+3&x+4&x+5\\x+6&x+7&x+8\end{vmatrix}$`, tipo: 'numerica', respuesta: 0, explicacion: 'Restando la columna 1 a las otras dos quedan columnas (1,1,1) y (2,2,2), proporcionales.' },
      { enunciado: t`¿Para qué valores de $k$ es $\begin{vmatrix}k&1&1\\1&k&1\\1&1&k\end{vmatrix} = 0$?`, opciones: [t`$k=1$ y $k=-2$`, t`$k=-1$ y $k=2$`, t`$k=0$`, t`$k=1$`], correcta: 0, explicacion: t`El determinante es $(k-1)^2(k+2)$.` }
    ]
  },
  {
    id: 'alg-sistemas-medio', bloque: 'algebra', tipo: 'practica', nivel: 'medio', tema: 'Sistemas',
    preguntas: [
      { enunciado: t`Para $\begin{cases}(m-10)x-2y-z=-1\\7x+(m+2)y+2z=m+1\\5x+2y+z=1\end{cases}$ se obtiene $|A|=(m-2)(m-5)$. Si $m=5$, el sistema es…`, opciones: ['SCD', 'SCI', 'SI', 'no se puede saber'], correcta: 1, fuente: 'Junio 2026',
        explicacion: t`La 1.ª ecuación es la 3.ª cambiada de signo: $\operatorname{rg}(A)=\operatorname{rg}(A^*)=2<3$.` },
      { enunciado: t`Solución de $\begin{cases}x+y=2\\x-y=0\end{cases}$`, opciones: [t`$(1,1)$`, t`$(2,0)$`, t`$(0,2)$`, 'No tiene'], correcta: 0, explicacion: 'Sumando: 2x = 2.' },
      { enunciado: t`Para $m=3$ el sistema de junio 2026 queda $\begin{cases}-7x-2y-z=-1\\7x+5y+2z=4\\5x+2y+z=1\end{cases}$. Su solución es:`, opciones: [t`$(0,2,-3)$`, t`$(1,0,-4)$`, t`$(0,-2,3)$`, 'Infinitas soluciones'], correcta: 0, fuente: 'Junio 2026',
        explicacion: t`Sumando la 1.ª y la 3.ª: $x=0$. Luego $2y+z=1$ y $5y+2z=4$ dan $y=2$, $z=-3$.` },
      { enunciado: t`Un sistema homogéneo con $|A|\neq0$…`, opciones: ['solo tiene la solución trivial', 'tiene infinitas soluciones', 'es incompatible', 'no se puede discutir'], correcta: 0, explicacion: 'Es compatible determinado y la única solución es la trivial.' },
      { enunciado: t`En $\begin{cases}x+y+z=6\\y+z=5\\z=3\end{cases}$, ¿cuánto vale $x$?`, tipo: 'numerica', respuesta: 1, explicacion: t`$z=3$, $y=2$ y $x = 6-5 = 1$.` },
      { enunciado: t`$\begin{cases}x+2y=3\\2x+4y=6\end{cases}$ es…`, opciones: ['SCD', 'SCI', 'SI', 'homogéneo'], correcta: 1, explicacion: 'La segunda ecuación es el doble de la primera: rangos 1 y 1, menores que 2.' },
      { enunciado: t`$\begin{cases}x+2y=3\\2x+4y=5\end{cases}$ es…`, opciones: ['SCD', 'SCI', 'SI', 'homogéneo'], correcta: 2, explicacion: t`Los coeficientes son proporcionales pero los términos independientes no: $\operatorname{rg}(A)=1$, $\operatorname{rg}(A^*)=2$.` },
      { enunciado: t`Para $\begin{cases}mx+2y+z=1\\2x+my+z=m\\5x+2y+z=1\end{cases}$ con $|A|=(m-2)(m-5)$, si $m=2$ el sistema es…`, opciones: ['SCD', 'SCI', 'SI', 'homogéneo'], correcta: 2, fuente: 'Junio 2025',
        explicacion: t`Las dos primeras ecuaciones quedan $2x+2y+z=1$ y $2x+2y+z=2$: contradictorias.` },
      { enunciado: t`Si $\operatorname{rg}(A)=\operatorname{rg}(A^*)=2$ en un sistema de 3 incógnitas, la solución…`, opciones: ['es única', 'depende de un parámetro', 'depende de dos parámetros', 'no existe'], correcta: 1, explicacion: 'Número de parámetros = incógnitas − rango = 3 − 2 = 1.' },
      { enunciado: t`El sistema $\begin{cases}x+y+z=1\\x-y=0\\2x+z=1\end{cases}$ es…`, opciones: ['SCD', 'SCI', 'SI', 'no se puede discutir'], correcta: 1, explicacion: t`La 1.ª ecuación es la suma de la 2.ª y la 3.ª: $\operatorname{rg}(A)=\operatorname{rg}(A^*)=2$.` }
    ]
  },
  {
    id: 'alg-sistemas-dificil', bloque: 'algebra', tipo: 'practica', nivel: 'dificil', tema: 'Sistemas',
    preguntas: [
      { enunciado: t`Resuelve $\begin{cases}x+\frac y2+z=0\\2x+y=0\\2x+y+z=0\end{cases}$`, opciones: [t`$(\lambda,-2\lambda,0)$`, t`$(0,0,0)$ únicamente`, t`$(\lambda,2\lambda,-\lambda)$`, 'No tiene solución'], correcta: 0, fuente: 'Junio 2024',
        explicacion: t`De la 2.ª, $y=-2x$; en la 3.ª, $z=0$; la 1.ª se cumple siempre. Es SCI.` },
      { enunciado: t`En $\begin{cases}x+y+az=1\\x+ay+z=1\\ax+y+z=1\end{cases}$, $|A|=-(a-1)^2(a+2)$. ¿Para qué valor de $a$ es incompatible?`, tipo: 'numerica', respuesta: -2,
        explicacion: t`Para $a=-2$, sumando las tres ecuaciones se obtiene $0 = 3$. Para $a=1$ las tres ecuaciones coinciden (SCI).` },
      { enunciado: t`En el mismo sistema, para $a=1$…`, opciones: ['es SCI con dos parámetros', 'es SCI con un parámetro', 'es SCD', 'es SI'], correcta: 0,
        explicacion: t`Las tres ecuaciones son $x+y+z=1$: $\operatorname{rg}=1$ y quedan $3-1=2$ parámetros.` },
      { enunciado: t`En el mismo sistema con $a = 0$, ¿cuánto vale $x$?`, tipo: 'numerica', respuesta: 0.5,
        explicacion: t`Es SCD y, por simetría, $x=y=z$; sustituyendo, $x = \frac{1}{a+2} = \frac12$.` },
      { enunciado: t`¿Para qué valores de $k$ tiene soluciones distintas de la trivial $\begin{cases}x+y+z=0\\x+2y+kz=0\\x+4y+k^2z=0\end{cases}$?`, opciones: [t`$k=1$ y $k=2$`, t`$k=0$`, t`$k=4$`, 'Para ninguno'], correcta: 0,
        explicacion: t`Es Vandermonde: $|A| = (2-1)(k-1)(k-2)$. Debe ser 0.` },
      { enunciado: t`Un sistema de 4 ecuaciones y 3 incógnitas con $\operatorname{rg}(A^*)=4$ es…`, opciones: ['SCD', 'SCI', 'SI', 'depende'], correcta: 2, explicacion: t`$\operatorname{rg}(A)\le3<4$.` },
      { enunciado: t`Solución de $\begin{cases}x+y+z=2\\x-y+z=0\end{cases}$`, opciones: [t`$(1-\lambda,\,1,\,\lambda)$`, t`$(1,1,0)$ únicamente`, t`$(\lambda,\,1,\,\lambda)$`, 'No tiene'], correcta: 0,
        explicacion: t`Restando: $2y = 2$, $y=1$. Queda $x+z=1$; con $z=\lambda$, $x = 1-\lambda$.` },
      { enunciado: t`Por Cramer, en $\begin{cases}2x+y=5\\x-3y=-1\end{cases}$ ¿cuánto vale $x$?`, tipo: 'numerica', respuesta: 2,
        explicacion: t`$x = \frac{\begin{vmatrix}5&1\\-1&-3\end{vmatrix}}{\begin{vmatrix}2&1\\1&-3\end{vmatrix}} = \frac{-14}{-7} = 2$.` },
      { enunciado: t`Con $A=\begin{pmatrix}2&2&0\\0&2&0\\2&0&4\end{pmatrix}$, el sistema $(A-\alpha I)X = \begin{pmatrix}0\\0\\1\end{pmatrix}$ es compatible determinado si…`, opciones: [t`$\alpha\neq2$ y $\alpha\neq4$`, t`$\alpha\neq0$`, t`$\alpha = 2$ o $\alpha=4$`, 'Para todo α'], correcta: 0, fuente: 'Julio 2026',
        explicacion: t`$|A-\alpha I| = (4-\alpha)(2-\alpha)^2$, desarrollando por la tercera columna.` },
      { enunciado: t`En el sistema anterior, para $\alpha = 4$…`, opciones: ['es SI', 'es SCI', 'es SCD', 'es homogéneo'], correcta: 0, fuente: 'Julio 2026',
        explicacion: t`Queda $-2x+2y=0$, $-2y=0$, $2x=1$: de las dos primeras $x=0$, que contradice $x=\frac12$.` }
    ]
  }
);
})();

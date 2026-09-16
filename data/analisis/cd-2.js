(function () {
const t = String.raw;

M2.listar('cd', [
  { n: 61, f: 'Septiembre 2008', t: 'optimizacion',
    e: t`Hallar, de entre los puntos de la parábola de ecuación $y = x^2-1$, los que se encuentran a distancia mínima del punto $A\left(-2,-\frac12\right)$.`,
    i: 'Minimizar el cuadrado de la distancia (mismo mínimo y cuentas más sencillas).',
    s: [['', [
      t`$D(x) = (x+2)^2 + \left(x^2-\frac12\right)^2$.`,
      t`$D'(x) = 2(x+2) + 4x\left(x^2-\frac12\right) = 4x^3+4 = 0\Rightarrow x=-1$.`,
      t`$D''(x) = 12x^2>0$: mínimo.`
    ], t`$(-1,\,0)$`]],
    d: ['Derivar la raíz de la distancia en lugar de su cuadrado y equivocarse.', 'No justificar que es mínimo.'] },

  { n: 62, f: 'Septiembre 2008', t: 'continuidad',
    e: t`Estudiar la continuidad en $\mathbb R$ de la función $f(x) = \begin{cases}\dfrac{1-\cos x}{x} & x\neq0\\ 0 & x=0\end{cases}$`,
    i: 'Fuera de 0 es cociente de continuas; en 0, comparar el límite con f(0).',
    s: [['', [t`$\lim_{x\to0}\frac{1-\cos x}{x} = \lim\frac{\sin x}{1} = 0 = f(0)$ (L'Hôpital).`], 'Continua en ℝ']],
    d: ['No indicar la indeterminación 0/0.'] },

  { n: 63, f: 'Septiembre 2008', t: 'estudio',
    e: t`Sea $f(x) = 2 - x + \ln x$ con $x\in(0,+\infty)$.`,
    p: [['a', 'Determinar los intervalos de crecimiento y decrecimiento, los extremos relativos, los intervalos de concavidad y convexidad y las asíntotas de f. Esbozar la gráfica de f.'], ['b', t`Probar que existe un punto $c\in\left[\frac1{e^2},1\right]$ tal que $f(c) = 0$.`]],
    i: 'f′ = (1 − x)/x. En b), Bolzano.',
    s: [
      ['a', [t`Crece en $(0,1)$, decrece en $(1,\infty)$; máximo $(1,1)$.`, t`$f''(x) = -\frac1{x^2}<0$: $\cap$ en todo el dominio.`, t`Asíntota vertical $x=0$ ($f\to-\infty$). Sin horizontales ni oblicuas.`]],
      ['b', [t`$f\left(\frac1{e^2}\right) = 2-\frac1{e^2}-2 = -\frac1{e^2}<0$ y $f(1) = 1>0$; $f$ continua: Bolzano.`]]
    ],
    d: [t`Calcular mal $\ln\frac1{e^2} = -2$.`] },

  { n: 64, f: 'Septiembre 2008', t: 'limites',
    e: t`Calcular los valores del número real $a$ sabiendo que $\displaystyle\lim_{x\to0}\frac{e^{ax}-1-ax}{x^2} = 8$.`,
    i: t`$\frac00$: L'Hôpital dos veces.`,
    s: [['', [t`$\dfrac{ae^{ax}-a}{2x}$ ($\frac00$) $\to\dfrac{a^2e^{ax}}{2}\to\dfrac{a^2}{2}$.`, t`$\frac{a^2}{2} = 8$.`], t`$a = \pm4$`]],
    d: ['Olvidar la solución negativa.'] },

  { n: 65, f: 'Junio 2009', t: 'estudio',
    e: t`Sea la función $f(x) = |x^2-x-2|$.`,
    p: [['a', 'Hallar los intervalos de crecimiento y decrecimiento, los de concavidad y convexidad y esbozar su gráfica.'], ['b', t`Demostrar que no es derivable en $x=2$.`]],
    i: 'Escribir f a trozos según el signo de (x − 2)(x + 1).',
    s: [
      ['a', [t`$f = x^2-x-2$ si $x\le-1$ o $x\ge2$; $f = -x^2+x+2$ en $(-1,2)$.`, t`Decrece en $(-\infty,-1)\cup(\frac12,2)$; crece en $(-1,\frac12)\cup(2,\infty)$. Mínimos $(-1,0)$, $(2,0)$; máximo $\left(\frac12,\frac94\right)$.`, t`$\cup$ en $(-\infty,-1)\cup(2,\infty)$; $\cap$ en $(-1,2)$.`]],
      ['b', [t`$f'(2^-) = -2\cdot2+1 = -3$ y $f'(2^+) = 2\cdot2-1 = 3$: distintas.`]]
    ],
    d: ['No escribir la función a trozos.', 'Olvidar el cambio de signo en el trozo central.'] },

  { n: 66, f: 'Junio 2009', t: 'optimizacion',
    e: 'Un campo de atletismo de 400 metros de perímetro consiste en un rectángulo y dos semicírculos en dos lados opuestos. Hallar las dimensiones del campo para que el área de la parte rectangular sea lo mayor posible.',
    i: t`Largo $x$ y radio $r$: el perímetro es $2x + 2\pi r = 400$; el área rectangular es $2rx$.`,
    s: [['', [t`$x = 200-\pi r$; $A(r) = 2r(200-\pi r) = 400r - 2\pi r^2$.`, t`$A'(r) = 400 - 4\pi r = 0\Rightarrow r = \frac{100}{\pi}$; $A''<0$.`, t`$x = 100$ m, ancho $2r = \frac{200}{\pi}\approx63{,}66$ m.`], t`Rectángulo de $100$ m por $\frac{200}{\pi}$ m`]],
    d: ['Incluir los lados del rectángulo que tocan los semicírculos en el perímetro.'] },

  { n: 67, f: 'Junio 2009', t: 'estudio',
    e: t`Estudiar los intervalos de crecimiento y decrecimiento de la función $f(x) = \dfrac{\ln x}{x}$ en su dominio de definición.`,
    i: t`$f'(x) = \frac{1-\ln x}{x^2}$.`,
    s: [['', [t`Dominio $(0,\infty)$. $f'>0$ si $x<e$ y $f'<0$ si $x>e$.`], t`Crece en $(0,e)$, decrece en $(e,\infty)$`]],
    d: ['No indicar el dominio antes de estudiar el signo.'] },

  { n: 68, f: 'Septiembre 2009', t: 'estudio',
    e: t`Sea la función $f(x) = \dfrac{x^3}{x^2+1}$.`,
    p: [['a', 'Hallar su dominio, intervalos de crecimiento y decrecimiento, extremos relativos, intervalos de concavidad y convexidad, puntos de inflexión y asíntotas. Esbozar su gráfica.']],
    i: t`$f'(x) = \frac{x^2(x^2+3)}{(x^2+1)^2}\ge0$; oblicua dividiendo.`,
    s: [['a', [
      t`Dominio $\mathbb R$. $f'\ge0$ y solo se anula en 0 sin cambiar de signo: creciente, sin extremos.`,
      t`$f''(x) = \frac{-2x(x^2-3)}{(x^2+1)^3}$: $\cup$ en $(-\infty,-\sqrt3)\cup(0,\sqrt3)$; $\cap$ en $(-\sqrt3,0)\cup(\sqrt3,\infty)$.`,
      t`Inflexión en $(0,0)$ y $\left(\pm\sqrt3,\pm\frac{3\sqrt3}{4}\right)$. Oblicua $y=x$ (pues $f = x - \frac{x}{x^2+1}$).`
    ]]],
    d: ['Decir que x = 0 es extremo porque f′(0) = 0.', 'Errores de álgebra en f″.'] },

  { n: 69, f: 'Septiembre 2009', t: 'limites',
    e: t`Calcular el límite $\displaystyle\lim_{x\to0}\frac{\ln\left(2^{\sin x}\right)}{e^x-1}$.`,
    i: t`Propiedad de logaritmos: $\ln 2^{\sin x} = \sin x\ln 2$.`,
    s: [['', [t`$\dfrac{\ln2\cdot\sin x}{e^x-1}\sim\dfrac{\ln2\cdot x}{x}$.`], t`$\ln 2$`]],
    d: ['No usar la propiedad del logaritmo de una potencia.'] },

  { n: 70, f: 'Septiembre 2009', t: 'tangente',
    e: t`Hallar los puntos en los que la recta tangente a la gráfica de la función $f(x) = x^3$ es paralela a la recta de ecuación $y = 3x+2$.`,
    i: 'f′(x) = 3.',
    s: [['', [t`$3x^2 = 3\Rightarrow x = \pm1$.`], t`$(1,1)$ y $(-1,-1)$`]],
    d: ['Quedarse solo con x = 1.'] },

  { n: 71, f: 'Septiembre 2009', t: 'estudio',
    e: t`Sea la función $f(x) = \sin x + \cos x$, definida en el intervalo $[0,2\pi]$.`,
    p: [['a', 'Hallar los intervalos de crecimiento y decrecimiento, y los extremos relativos. Esbozar su gráfica.']],
    i: t`$f'(x) = \cos x - \sin x = 0$ en $\frac\pi4$ y $\frac{5\pi}4$.`,
    s: [['a', [t`Crece en $[0,\frac\pi4)\cup(\frac{5\pi}4,2\pi]$; decrece en $(\frac\pi4,\frac{5\pi}4)$.`, t`Máximo $\left(\frac\pi4,\sqrt2\right)$; mínimo $\left(\frac{5\pi}4,-\sqrt2\right)$.`]]],
    d: [t`Olvidar la solución $\frac{5\pi}4$ de $\tan x = 1$.`] },

  { n: 72, f: 'Septiembre 2009', t: 'teoremas',
    e: t`Probar que la ecuación $x^{2009} - e^x + 2 = 0$ tiene alguna solución.`,
    i: 'Bolzano: buscar un punto donde el polinomio domine con signo negativo.',
    s: [['', [t`$f$ continua. $f(0) = 1>0$ y $f(-2) = -2^{2009} - e^{-2} + 2<0$.`, t`Por Bolzano hay una solución en $(-2,0)$.`], 'Tiene solución en (−2, 0)']],
    d: ['Probar en valores positivos, donde f siempre es positiva, y no encontrar cambio de signo.'] },

  { n: 73, f: 'Junio 2010 (General)', t: 'continuidad',
    p: [['b', 'Dar un ejemplo de función continua en un punto y que no sea derivable en él.']],
    i: 'Un punto anguloso.',
    s: [['b', [t`$f(x) = |x|$ es continua en 0, pero sus derivadas laterales son $-1$ y $1$.`], t`$f(x) = |x|$ en $x=0$`]],
    d: ['Dar un ejemplo de función que ni siquiera es continua.'] },

  { n: 74, f: 'Junio 2010 (General)', t: 'teoremas',
    p: [['a', t`Si el término independiente de un polinomio $p(x)$ es $-5$ y el valor que toma $p(x)$ para $x=3$ es 7, ¿se puede asegurar que $p(x)$ toma el valor 2 en algún punto del intervalo $[0,3]$? Razonar la respuesta y enunciar los resultados teóricos que se utilicen.`]],
    i: 'Término independiente = p(0). Bolzano a p − 2.',
    s: [['a', [t`$p(0) = -5$ y $p(3) = 7$. $q(x) = p(x)-2$ es continua, $q(0) = -7<0$, $q(3) = 5>0$.`, t`Por Bolzano existe $c\in(0,3)$ con $p(c) = 2$.`], 'Sí (teorema de Bolzano o de los valores intermedios)']],
    d: ['No identificar p(0) con el término independiente.', 'No enunciar el teorema.'] },

  { n: 75, f: 'Junio 2010 (General)', t: 'optimizacion',
    e: t`Se desea construir una caja cerrada de base cuadrada con una capacidad de $270\ cm^3$. Para la tapa y la superficie lateral se usa un material que cuesta $5$ €/cm² y para la base un material un 50 % más caro. Hallar las dimensiones de la caja para que el coste sea mínimo.`,
    i: t`Lado de la base $x$, altura $h = \frac{270}{x^2}$; la base cuesta 7,5 €/cm².`,
    s: [['', [t`$C(x) = 7{,}5x^2 + 5x^2 + 5\cdot4x\cdot\frac{270}{x^2} = 12{,}5x^2 + \frac{5400}{x}$.`, t`$C'(x) = 25x - \frac{5400}{x^2} = 0\Rightarrow x^3 = 216\Rightarrow x = 6$; $C''>0$.`, t`$h = \frac{270}{36} = 7{,}5$.`], 'Base 6 × 6 cm y altura 7,5 cm']],
    d: ['Aplicar el sobrecoste a toda la caja.', 'Olvidar la tapa.'] },

  { n: 76, f: 'Junio 2010 (General)', t: 'limites',
    e: t`Hallar el valor de $a$ para que se verifique que $\displaystyle\lim_{x\to+\infty}\left(\frac{2x+a}{2x-1}\right)^{x+5} = \lim_{x\to0}\frac{x^2-x^3}{\sin^2(x)}$.`,
    i: t`El primero es $1^\infty$; el segundo, $\frac00$ con infinitésimos.`,
    s: [['', [t`Derecha: $\frac{x^2(1-x)}{\sin^2x}\to1$.`, t`Izquierda: $e^{\lim(x+5)\left(\frac{2x+a}{2x-1}-1\right)} = e^{\lim\frac{(x+5)(a+1)}{2x-1}} = e^{\frac{a+1}{2}}$.`, t`$e^{\frac{a+1}2} = 1\Rightarrow a = -1$.`], t`$a = -1$`]],
    d: [t`Pensar que $1^\infty = 1$.`] },

  { n: 77, f: 'Junio 2010 (Específico)', t: 'optimizacion',
    e: t`Dada la parábola $y = \frac13x^2$ y la recta $y = 9$, hallar las dimensiones y el área del rectángulo de área máxima que tiene un lado en la recta y los otros dos vértices en la gráfica de la parábola.`,
    i: t`Vértices $(\pm x,\frac{x^2}{3})$ y $(\pm x,9)$.`,
    s: [['', [t`$A(x) = 2x\left(9-\frac{x^2}{3}\right) = 18x - \frac23x^3$, $0<x<3\sqrt3$.`, t`$A'(x) = 18-2x^2 = 0\Rightarrow x = 3$; $A''<0$.`], 'Base 6, altura 6; área 36']],
    d: ['Tomar la base como x en lugar de 2x.'] },

  { n: 78, f: 'Junio 2010 (Específico)', t: 'estudio',
    e: t`Dada la función $f(x) = \dfrac{x+1}{x-1}$, se pide:`,
    p: [['a', 'Hallar los intervalos de crecimiento y decrecimiento, los de concavidad y convexidad, y las asíntotas.']],
    i: 'Similar a (x − 1)/(x + 1): derivadas de signo constante a cada lado.',
    s: [['a', [t`$f'(x) = \frac{-2}{(x-1)^2}<0$: decreciente en cada intervalo.`, t`$f''(x) = \frac{4}{(x-1)^3}$: $\cap$ en $(-\infty,1)$, $\cup$ en $(1,\infty)$.`, t`Asíntotas $x = 1$ e $y = 1$.`]]],
    d: ['Poner inflexión en x = 1.'] },

  { n: 79, f: 'Junio 2010 (Específico)', t: 'parametros',
    e: t`Calcular $b$ y $c$ sabiendo que la función $f(x) = \begin{cases}x^2+bx+c & x\le0\\ \dfrac{\ln(x+1)}{x} & x>0\end{cases}$ es derivable en el punto $x=0$.`,
    i: 'Continuidad da c; la derivada por la derecha se calcula con la definición.',
    s: [['', [
      t`$\lim_{x\to0^+}\frac{\ln(1+x)}{x} = 1$, luego $c = 1$.`,
      t`$f'(0^+) = \lim_{h\to0^+}\dfrac{\frac{\ln(1+h)}{h}-1}{h} = \lim\dfrac{\ln(1+h)-h}{h^2} = \lim\dfrac{\frac1{1+h}-1}{2h} = -\frac12$.`,
      t`$f'(0^-) = b$. Igualando: $b = -\frac12$.`
    ], t`$b = -\frac12,\ c = 1$`]],
    d: ['Derivar el trozo derecho y sustituir x = 0 (no está definido).'] },

  { n: 80, f: 'Septiembre 2010 (General)', t: 'optimizacion',
    e: t`Se divide un alambre de 100 m de longitud en dos segmentos de longitud $x$ y $100-x$. Con el de longitud $x$ se forma un triángulo equilátero, y con el otro un cuadrado. Sea $f(x)$ la suma de las áreas. ¿Para qué valor de $x$ dicha suma es mínima?`,
    i: t`Triángulo de lado $\frac x3$ (área $\frac{\sqrt3}{36}x^2$) y cuadrado de lado $\frac{100-x}{4}$.`,
    s: [['', [t`$f(x) = \frac{\sqrt3}{36}x^2 + \frac{(100-x)^2}{16}$, $0\le x\le100$.`, t`$f'(x) = \frac{\sqrt3}{18}x - \frac{100-x}{8} = 0\Rightarrow x = \frac{900}{9+4\sqrt3}$; $f''>0$.`], t`$x = \frac{900}{9+4\sqrt3}\approx56{,}50$ m`]],
    d: ['Calcular mal el área del triángulo equilátero.'] },

  { n: 81, f: 'Septiembre 2010 (General)', t: 'estudio',
    e: t`Sea la función $f(x) = x\sqrt{4-x^2}$.`,
    p: [['a', 'Determinar el dominio, intervalos de crecimiento y decrecimiento y los extremos relativos.'], ['b', 'Esbozar su gráfica.']],
    i: t`Dominio $[-2,2]$ y $f'(x) = \frac{4-2x^2}{\sqrt{4-x^2}}$.`,
    s: [
      ['a', [t`Crece en $(-\sqrt2,\sqrt2)$; decrece en $(-2,-\sqrt2)\cup(\sqrt2,2)$.`, t`Mínimo $(-\sqrt2,-2)$, máximo $(\sqrt2,2)$.`]],
      ['b', ['Función impar que vale 0 en −2, 0 y 2.']]
    ],
    d: ['No tener en cuenta el dominio de la raíz.'] },

  { n: 82, f: 'Septiembre 2010 (Específico)', t: 'estudio',
    e: t`Dada la función $f(x) = \dfrac{(x+3)^2}{e^x}$, se pide determinar:`,
    p: [['a', 'El dominio, los puntos de corte con los ejes y las asíntotas.'], ['b', 'Los intervalos de crecimiento y decrecimiento y los extremos relativos.'], ['c', 'La gráfica de f.']],
    i: t`$f(x) = (x+3)^2e^{-x}$ y $f'(x) = -(x+3)(x+1)e^{-x}$.`,
    s: [
      ['a', [t`Dominio $\mathbb R$; cortes $(-3,0)$ y $(0,9)$. Asíntota $y=0$ en $+\infty$.`]],
      ['b', [t`Decrece en $(-\infty,-3)\cup(-1,\infty)$; crece en $(-3,-1)$. Mínimo $(-3,0)$, máximo $(-1,4e)$.`]],
      ['c', ['Siempre no negativa; toca el eje en −3 y tiende a 0 en +∞.']]
    ],
    d: ['Errores de signo al derivar e⁻ˣ.'] },

  { n: 83, f: 'Septiembre 2010 (Específico)', t: 'continuidad',
    p: [['a', t`Sean $f(x) = \dfrac{x-|x|}{2}$ y $g(x) = \begin{cases}3x & x\le0\\ x^2 & x>0\end{cases}$. Hallar $g(f(x))$.`]],
    i: 'Escribir f a trozos: vale 0 si x ≥ 0 y x si x < 0. Siempre f(x) ≤ 0.',
    s: [['a', [t`$f(x) = 0$ si $x\ge0$ y $f(x) = x$ si $x<0$. Como $f(x)\le0$, se usa $g(u) = 3u$.`], t`$g(f(x)) = \begin{cases}3x & x<0\\ 0 & x\ge0\end{cases}$`]],
    d: ['Aplicar el trozo equivocado de g.'] },

  { n: 84, f: 'Junio 2011', t: 'teoremas',
    p: [['a', t`Estudiar si la función $f:[0,2]\to\mathbb R$ dada por $f(x) = \begin{cases}\sqrt x & 0\le x\le1\\ -\frac32x^2+\frac72x-1 & 1<x\le2\end{cases}$ verifica las hipótesis del teorema de Rolle. Enunciar dicho teorema.`], ['b', t`Calcular $\displaystyle\lim_{x\to0}\frac{\cos(2x)-e^{-x}-x}{x\sin x}$.`]],
    i: 'Comprobar continuidad y derivabilidad en x = 1 y que f(0) = f(2).',
    s: [
      ['a', [t`Rolle: si $f$ es continua en $[a,b]$, derivable en $(a,b)$ y $f(a)=f(b)$, existe $c\in(a,b)$ con $f'(c) = 0$.`, t`En $x=1$: ambos trozos valen 1 (continua); derivadas laterales $\frac1{2\sqrt1} = \frac12$ y $-3+\frac72 = \frac12$ (derivable).`, t`$f(0) = 0 = f(2)$. Se cumplen las hipótesis ($c = \frac76$).`], 'Sí verifica las hipótesis'],
      ['b', [t`Numerador $\sim(1-2x^2) - (1-x+\frac{x^2}{2}) - x = -\frac52x^2$; denominador $\sim x^2$.`], t`$-\frac52$`]
    ],
    d: ['Olvidar comprobar la derivabilidad en el punto de unión.'] },

  { n: 85, f: 'Junio 2011', t: 'estudio',
    e: t`Sea $f(x) = \dfrac{x^2-3x+3}{x-1}$.`,
    p: [['a', 'Determinar los intervalos de crecimiento y decrecimiento, extremos relativos, intervalos de concavidad y convexidad y sus asíntotas.'], ['b', 'Esbozar su gráfica.']],
    i: t`Dividiendo: $f(x) = x-2 + \frac{1}{x-1}$.`,
    s: [
      ['a', [t`$f'(x) = \frac{x(x-2)}{(x-1)^2}$: crece en $(-\infty,0)\cup(2,\infty)$, decrece en $(0,1)\cup(1,2)$.`, t`Máximo $(0,-3)$, mínimo $(2,1)$.`, t`$f''(x) = \frac{2}{(x-1)^3}$: $\cap$ si $x<1$, $\cup$ si $x>1$. Asíntotas $x=1$ y $y = x-2$.`]],
      ['b', ['Dos ramas separadas por la asíntota vertical, pegadas a la oblicua.']]
    ],
    d: ['No encontrar la asíntota oblicua.'] },

  { n: 86, f: 'Junio 2011', t: 'continuidad',
    p: [['a', t`Hallar el valor de los parámetros reales $a$ y $b$ para los que la función $f(x) = \begin{cases}\dfrac{\sin x - ax}{x^2} & x>0\\ x^2+b & x\le0\end{cases}$ es continua en $\mathbb R$.`]],
    i: 'Para que el límite por la derecha sea finito, el numerador debe anularse al orden 2.',
    s: [['a', [t`$\lim_{x\to0^+}\frac{\sin x-ax}{x^2}$: L'Hôpital da $\frac{\cos x - a}{2x}$, finito solo si $a=1$.`, t`Con $a=1$: $\frac{-\sin x}{2}\to0$. Por la izquierda, $b$.`], t`$a = 1,\ b = 0$`]],
    d: ['Seguir aplicando L\'Hôpital sin imponer que el límite sea finito.'] },

  { n: 87, f: 'Septiembre 2011', t: 'optimizacion',
    e: 'Hallar la ecuación de la recta que pasa por el punto (1, 2) y determina en el primer cuadrante con los ejes coordenados un triángulo de área mínima. Calcular dicha área.',
    i: t`Recta de pendiente $-k<0$: cortes $\left(1+\frac2k,0\right)$ y $(0,2+k)$.`,
    s: [['', [t`$A(k) = \frac12\left(1+\frac2k\right)(2+k) = \frac12\left(4+k+\frac4k\right)$.`, t`$A'(k) = \frac12\left(1-\frac4{k^2}\right) = 0\Rightarrow k = 2$; $A''>0$.`], t`$y = -2x+4$, área $4\ u^2$`]],
    d: ['No imponer pendiente negativa (primer cuadrante).'] },

  { n: 88, f: 'Septiembre 2011', t: 'continuidad',
    p: [['a', t`Estudiar la continuidad y derivabilidad de la función $f(x) = |x-1|$ en el intervalo $[-2,2]$. Calcular la función derivada de $f(x)$ en ese intervalo.`]],
    i: 'Valor absoluto: función a trozos con punto anguloso en x = 1.',
    s: [['a', [t`$f(x) = 1-x$ si $x<1$ y $x-1$ si $x\ge1$: continua en $[-2,2]$.`, t`$f'(1^-) = -1\neq1 = f'(1^+)$: no derivable en 1.`], t`$f'(x) = -1$ en $(-2,1)$ y $1$ en $(1,2)$`]],
    d: ['Dar f′ también en x = 1.'] },

  { n: 89, f: 'Septiembre 2011', t: 'estudio',
    e: t`Dada la función $y = \dfrac{\ln x}{x}$, determinar su dominio de definición, sus asíntotas, extremos relativos y puntos de inflexión. Hacer un esbozo de su representación gráfica.`,
    i: t`$f' = \frac{1-\ln x}{x^2}$ y $f'' = \frac{2\ln x - 3}{x^3}$.`,
    s: [['', [t`Dominio $(0,\infty)$; asíntotas $x=0$ e $y=0$ (en $+\infty$).`, t`Máximo $\left(e,\frac1e\right)$.`, t`Inflexión en $x = e^{3/2}$: $\left(e^{3/2},\frac32e^{-3/2}\right)$.`]]],
    d: ['Errores al derivar f′ para obtener f″.'] },

  { n: 90, f: 'Junio 2012', t: 'estudio',
    e: t`Dada la función $f(x) = \dfrac{ae^{2x}}{1+x}$, se pide:`,
    p: [['a', t`Hallar $a$ para que la pendiente de la recta tangente a la función en $x=0$ valga 2.`], ['b', t`Para $a=1$, estudiar el crecimiento, decrecimiento y extremos relativos.`], ['c', t`Para $a=1$, hallar sus asíntotas.`]],
    i: t`$f'(x) = \frac{ae^{2x}(2x+1)}{(1+x)^2}$.`,
    s: [
      ['a', [t`$f'(0) = a = 2$.`], t`$a = 2$`],
      ['b', [t`Decrece en $(-\infty,-1)\cup(-1,-\frac12)$; crece en $(-\frac12,\infty)$. Mínimo $\left(-\frac12,\frac2e\right)$.`]],
      ['c', [t`Vertical $x=-1$; horizontal $y=0$ en $-\infty$. En $+\infty$ no hay asíntota.`]]
    ],
    d: ['Olvidar x = −1 al hacer la tabla de signos.'] },

  { n: 91, f: 'Junio 2012', t: 'parametros',
    p: [['b', t`Calcular los valores del parámetro $a$ para que las tangentes a la gráfica de la función $f(x) = ax^3+2x^2+3$ en los puntos de abscisas $x=1$ y $x=-1$ sean perpendiculares.`]],
    i: 'Producto de pendientes igual a −1.',
    s: [['b', [t`$f'(x) = 3ax^2+4x$: $f'(1) = 3a+4$, $f'(-1) = 3a-4$.`, t`$(3a+4)(3a-4) = -1\Rightarrow 9a^2 = 15$.`], t`$a = \pm\frac{\sqrt{15}}{3}$`]],
    d: ['Igualar las pendientes (paralelas) en lugar de su producto a −1.'] },

  { n: 92, f: 'Junio 2012', t: 'estudio',
    e: t`Se considera la función $f(x) = e^x + \ln x$, $x\in(0,\infty)$.`,
    p: [['a', 'Estudiar la monotonía y las asíntotas de f(x).'], ['b', t`Demostrar que la ecuación $x^2e^x - 1 = 0$ tiene una única solución $c$ en el intervalo $[0,1]$.`], ['c', 'Deducir que f presenta un punto de inflexión en c. Esbozar la gráfica de f.']],
    i: t`$f''(x) = e^x - \frac1{x^2} = \frac{x^2e^x-1}{x^2}$: su signo es el de $x^2e^x-1$.`,
    s: [
      ['a', [t`$f' = e^x+\frac1x>0$: creciente. Asíntota vertical $x=0$.`]],
      ['b', [t`$g(x) = x^2e^x-1$: $g(0) = -1$, $g(1) = e-1>0$ (Bolzano). $g'(x) = (x^2+2x)e^x>0$ en $(0,1]$: única.`]],
      ['c', [t`$f''$ tiene el signo de $g$, que pasa de negativo a positivo en $c$: inflexión en $c$.`]]
    ],
    d: ['No relacionar la ecuación de b) con f″.'] },

  { n: 93, f: 'Septiembre 2012', t: 'estudio',
    e: t`Sea la función $f(x) = (2x^2+3)e^x$.`,
    p: [['a', 'Estudiar asíntotas, crecimiento, decrecimiento, extremos relativos, concavidad, convexidad y puntos de inflexión.'], ['b', 'Esbozar su gráfica.']],
    i: t`$f' = (2x^2+4x+3)e^x>0$ (discriminante negativo).`,
    s: [
      ['a', [t`Asíntota $y=0$ en $-\infty$. Creciente en $\mathbb R$, sin extremos.`, t`$f'' = (2x^2+8x+7)e^x$, raíces $x = -2\pm\frac{\sqrt2}{2}$: $\cup$ fuera de ellas, $\cap$ entre ellas. Son puntos de inflexión.`]],
      ['b', ['Siempre positiva y creciente, con un tramo cóncavo hacia abajo.']]
    ],
    d: ['No reconocer que un polinomio de discriminante negativo no cambia de signo.'] },

  { n: 94, f: 'Septiembre 2012', t: 'continuidad',
    p: [['a', t`Determinar los extremos absolutos de la función $f(x) = x^2-4x+4$ en el intervalo $[1,4]$.`], ['b', t`Aplicando la definición, estudiar la continuidad y derivabilidad de la función $f(x) = \begin{cases}x - x^2 & 0\le x\le1\\ \dfrac{\ln^2(x)}{x-1} & 1<x\le2\end{cases}$ en el punto $x=1$.`]],
    i: 'a) Comparar punto crítico y extremos. b) Límites y cocientes incrementales laterales.',
    s: [
      ['a', [t`$f = (x-2)^2$: $f(1) = 1$, $f(2) = 0$, $f(4) = 4$.`], 'Mínimo absoluto (2, 0); máximo absoluto (4, 4)'],
      ['b', [t`$f(1) = 0$; $\lim_{x\to1^+}\frac{\ln^2x}{x-1} = \lim\frac{2\ln x/x}{1} = 0$: continua.`, t`$f'(1^-) = \lim\frac{(1+h)-(1+h)^2}{h} = -1$; $f'(1^+) = \lim\left(\frac{\ln(1+h)}{h}\right)^2 = 1$.`], 'Continua pero no derivable en x = 1']
    ],
    d: ['En a), olvidar los extremos del intervalo.'] },

  { n: 95, f: 'Septiembre 2012', t: 'limites',
    p: [['b', t`Calcular $\displaystyle\lim_{x\to0}\frac{\ln(1+x)+\ln(1-x)}{x\sin(x)}$.`]],
    i: t`Juntar logaritmos: $\ln(1-x^2)$.`,
    s: [['b', [t`$\dfrac{\ln(1-x^2)}{x\sin x}\sim\dfrac{-x^2}{x^2}$.`], '−1']],
    d: ['No agrupar los logaritmos y complicar L\'Hôpital.'] },

  { n: 96, f: 'Septiembre 2012', t: 'tangente',
    p: [['a', t`Determinar en qué puntos de la gráfica de la función $y = x^3-6x^2+4x+8$ la recta tangente a la misma es paralela a la recta $y = 4x+7$.`]],
    i: 'y′ = 4.',
    s: [['a', [t`$3x^2-12x+4 = 4\Rightarrow x = 0,\ 4$.`], t`$(0,8)$ y $(4,-8)$`]],
    d: ['Errores al evaluar la función en x = 4.'] },

  { n: 97, f: 'Junio 2013', t: 'teoremas',
    p: [['a', t`Estudiar el crecimiento de la función $f(x) = x^3+3x^2-3$.`], ['b', t`Probar que la ecuación $x^3+3x^2-3 = 0$ tiene exactamente tres soluciones reales.`]],
    i: 'Bolzano en cada tramo de monotonía.',
    s: [
      ['a', [t`$f'(x) = 3x(x+2)$: crece en $(-\infty,-2)\cup(0,\infty)$, decrece en $(-2,0)$.`]],
      ['b', [t`$f(-3) = -3$, $f(-2) = 1$, $f(0) = -3$, $f(1) = 1$.`, t`Bolzano da una raíz en $(-3,-2)$, otra en $(-2,0)$ y otra en $(0,1)$; en cada tramo $f$ es estrictamente monótona, así que hay una por tramo. Un polinomio de grado 3 no tiene más.`]]
    ],
    d: ['Probar la existencia de tres raíces sin justificar que no hay más.'] },

  { n: 98, f: 'Junio 2013', t: 'estudio',
    e: t`Sea la función $f(x) = \dfrac{x-2}{x+2}$.`,
    p: [['a', 'Calcular sus asíntotas y estudiar su crecimiento y decrecimiento.']],
    i: t`$f'(x) = \frac{4}{(x+2)^2}>0$.`,
    s: [['a', [t`Asíntotas $x=-2$ e $y=1$.`, 'Creciente en (−∞, −2) y en (−2, ∞).']]],
    d: ['Decir «creciente en ℝ».'] },

  { n: 99, f: 'Junio 2013', t: 'optimizacion',
    e: 'Determinar, de entre los triángulos isósceles de perímetro 6 metros, el que tiene área máxima.',
    i: t`Lados iguales $a$, base $6-2a$, altura $\sqrt{6a-9}$. Maximizar $A^2$.`,
    s: [['', [t`$A(a) = (3-a)\sqrt{6a-9}$, $\frac32<a<3$.`, t`$(A^2)' = (3-a)(36-18a) = 0\Rightarrow a = 2$.`], 'Equilátero de lado 2 m; área √3 m²']],
    d: ['No acotar el dominio (desigualdad triangular).'] },

  { n: 100, f: 'Septiembre 2013', t: 'limites',
    p: [['a', t`Hallar $\displaystyle\lim_{x\to+\infty}\frac{x\ln(x+1)}{x^2+1}$.`]],
    i: 'El logaritmo crece más despacio que cualquier potencia.',
    s: [['a', [t`L'Hôpital: $\dfrac{\ln(x+1)+\frac{x}{x+1}}{2x}\to0$ (otra vez L'Hôpital sobre $\frac{\ln(x+1)}{2x}$).`], '0']],
    d: ['Dejar el límite como ∞/∞ sin resolver.'] },

  { n: 101, f: 'Septiembre 2013', t: 'estudio',
    e: t`Sea $f(x) = (x+1)e^{-x}$. Determinar los intervalos de crecimiento y decrecimiento, extremos relativos, intervalos de concavidad y convexidad, puntos de inflexión y asíntotas. Esbozar su gráfica.`,
    i: t`$f' = -xe^{-x}$, $f'' = (x-1)e^{-x}$.`,
    s: [['', [t`Crece en $(-\infty,0)$, decrece en $(0,\infty)$; máximo $(0,1)$.`, t`$\cap$ en $(-\infty,1)$, $\cup$ en $(1,\infty)$; inflexión $\left(1,\frac2e\right)$.`, t`Asíntota $y=0$ en $+\infty$.`]]],
    d: [t`Errores de signo con la derivada de $e^{-x}$.`] },

  { n: 102, f: 'Septiembre 2013', t: 'continuidad',
    p: [['a', 'Enunciar el teorema del valor medio de Lagrange. Dar su interpretación geométrica.'], ['b', t`Estudiar la continuidad de $f(x) = \begin{cases}e^{1/x} & x<0\\ k & x=0\\ \dfrac{1-\cos x}{\sin x} & x>0\end{cases}$ en el intervalo $\left(-\frac\pi2,\frac\pi2\right)$, según los valores de $k$.`]],
    i: t`$e^{1/x}\to0$ cuando $x\to0^-$.`,
    s: [
      ['a', [t`Si $f$ es continua en $[a,b]$ y derivable en $(a,b)$, existe $c$ con $f'(c) = \frac{f(b)-f(a)}{b-a}$: hay una tangente paralela a la cuerda.`]],
      ['b', [t`$\lim_{x\to0^-}e^{1/x} = 0$; $\lim_{x\to0^+}\frac{1-\cos x}{\sin x} = \lim\frac{\sin x}{\cos x} = 0$.`, t`Continua en 0 si y solo si $k=0$; si no, discontinuidad evitable.`], t`Continua en todo el intervalo si $k = 0$`]
    ],
    d: [t`Pensar que $e^{1/x}\to\infty$ también por la izquierda.`] },

  { n: 103, f: 'Septiembre 2013', t: 'estudio',
    p: [['a', t`Determinar las asíntotas horizontales y verticales de la función $f(x) = \dfrac{1}{x^2-x-2}$.`]],
    i: 'Raíces del denominador y límite en el infinito.',
    s: [['a', [t`$x^2-x-2 = (x-2)(x+1)$: verticales $x=2$ y $x=-1$.`, t`Horizontal $y=0$.`]]],
    d: ['Factorizar mal el denominador.'] },

  { n: 104, f: 'Junio 2014', t: 'estudio',
    e: t`Sea la función $f(x) = e^{-x^2}$. Calcular sus intervalos de crecimiento y decrecimiento, extremos relativos, puntos de inflexión y asíntotas. Esbozar su gráfica.`,
    i: 'Campana de Gauss.',
    s: [['', [t`$f' = -2xe^{-x^2}$: máximo $(0,1)$.`, t`$f'' = (4x^2-2)e^{-x^2}$: inflexión en $\left(\pm\frac{\sqrt2}2,e^{-1/2}\right)$.`, t`Asíntota $y=0$.`]]],
    d: ['Olvidar la regla de la cadena al derivar.'] },

  { n: 105, f: 'Junio 2014', t: 'optimizacion',
    e: t`Sea la función $f(x) = 2\sqrt x$.`,
    p: [['a', 'Hallar su dominio y sus intervalos de crecimiento y decrecimiento.'], ['b', t`Calcular el punto de la gráfica de $f(x)$ más cercano al punto $(4,0)$.`]],
    i: t`Minimizar $d^2 = (x-4)^2 + 4x$.`,
    s: [
      ['a', [t`Dominio $[0,\infty)$; $f' = \frac1{\sqrt x}>0$: creciente.`]],
      ['b', [t`$D(x) = x^2-4x+16$, $D' = 2x-4 = 0\Rightarrow x = 2$ (mínimo).`], t`$(2,\,2\sqrt2)$`]
    ],
    d: [t`Escribir $(2\sqrt x)^2$ como $2x$.`] },

  { n: 106, f: 'Junio 2014', t: 'tangente',
    e: t`Sea la función $f(x) = \dfrac{e^x}{(1+e^x)^2}$.`,
    p: [['a', 'Calcular un punto de su gráfica tal que la recta tangente en dicho punto sea paralela al eje OX. Escribe la ecuación de la recta tangente.']],
    i: 'Tangente horizontal: f′ = 0.',
    s: [['a', [t`$f'(x) = \frac{e^x(1-e^x)}{(1+e^x)^3} = 0\Rightarrow x = 0$.`, t`$f(0) = \frac14$.`], t`Punto $(0,\frac14)$, tangente $y = \frac14$`]],
    d: ['No simplificar el factor (1 + eˣ) al derivar el cociente.'] },

  { n: 107, f: 'Septiembre 2014', t: 'estudio',
    e: t`Sea la función $f(x) = x^2e^{-x}$. Determinar sus intervalos de crecimiento y decrecimiento, extremos relativos, intervalos de concavidad y convexidad, puntos de inflexión y asíntotas. Esbozar su gráfica.`,
    i: t`$f' = x(2-x)e^{-x}$ y $f'' = (x^2-4x+2)e^{-x}$.`,
    s: [['', [t`Decrece en $(-\infty,0)\cup(2,\infty)$, crece en $(0,2)$. Mínimo $(0,0)$, máximo $\left(2,\frac4{e^2}\right)$.`, t`Inflexión en $x = 2\pm\sqrt2$. $\cup$ fuera, $\cap$ entre ellas.`, t`Asíntota $y=0$ en $+\infty$.`]]],
    d: ['Errores al simplificar f″.'] },

  { n: 108, f: 'Septiembre 2014', t: 'tangente',
    p: [['a', t`Hallar el punto en el que la recta tangente a la gráfica de la función $f(x) = x^2-x+4$ es paralela a la recta de ecuación $y = 5x-7$.`]],
    i: 'f′(x) = 5.',
    s: [['a', [t`$2x-1 = 5\Rightarrow x = 3$; $f(3) = 10$.`], t`$(3,10)$; tangente $y = 5x-5$`]],
    d: ['Dar solo la abscisa.'] },

  { n: 109, f: 'Septiembre 2014', t: 'optimizacion',
    e: 'Se desea construir un depósito de chapa (en forma de prisma recto, abierto y de base cuadrada) con una capacidad de 32.000 litros. ¿Cuáles han de ser las dimensiones del depósito para que se precise la menor cantidad de chapa posible en su construcción?',
    i: t`32.000 L = 32 m³. Superficie sin tapa: $x^2 + 4xh$.`,
    s: [['', [t`$h = \frac{32}{x^2}$; $S(x) = x^2 + \frac{128}{x}$.`, t`$S'(x) = 2x - \frac{128}{x^2} = 0\Rightarrow x = 4$; $S''>0$.`], 'Base 4 × 4 m y altura 2 m']],
    d: ['No pasar litros a metros cúbicos.', 'Contar la tapa en un depósito abierto.'] },

  { n: 110, f: 'Septiembre 2014 y 2015', t: 'teoremas',
    p: [['a', 'Enunciar e interpretar geométricamente el teorema de Rolle.']],
    i: 'Hipótesis, tesis y dibujo.',
    s: [['a', [t`Si $f$ es continua en $[a,b]$, derivable en $(a,b)$ y $f(a) = f(b)$, existe $c\in(a,b)$ con $f'(c) = 0$.`, 'Geométricamente: hay al menos un punto con tangente horizontal.']]],
    d: ['Omitir alguna hipótesis (sobre todo la continuidad en el intervalo cerrado).'] },

  { n: 111, f: 'Junio 2015', t: 'optimizacion',
    e: t`Determinar los vértices del rectángulo de área máxima que tiene lados paralelos a los ejes de coordenadas y vértices en el borde del recinto delimitado por las gráficas de las funciones $f(x) = x^2$ y $g(x) = 2-x^2$.`,
    i: 'Rectángulo simétrico con vértices (±x, x²) y (±x, 2 − x²).',
    s: [['', [t`$A(x) = 2x(2-2x^2) = 4x-4x^3$, $0<x<1$.`, t`$A'(x) = 4-12x^2 = 0\Rightarrow x = \frac{1}{\sqrt3}$ (máximo).`], t`$\left(\pm\frac{\sqrt3}{3},\frac13\right)$ y $\left(\pm\frac{\sqrt3}{3},\frac53\right)$`]],
    d: ['Tomar la altura como 2 − x² en lugar de la diferencia entre ambas curvas.'] },

  { n: 112, f: 'Junio 2015', t: 'teoremas',
    p: [['a', t`Sea $g(x)$ una función continua y derivable en toda la recta real tal que $g(0) = 0$ y $g(2) = 2$. Probar que existe algún punto $c$ del intervalo $(0,2)$ tal que $g'(c) = 1$.`]],
    i: 'Teorema del valor medio.',
    s: [['a', [t`$g$ es continua en $[0,2]$ y derivable en $(0,2)$: existe $c$ con $g'(c) = \frac{2-0}{2-0} = 1$.`]]],
    d: ['Usar Bolzano en lugar de Lagrange.'] },

  { n: 113, f: 'Junio 2015', t: 'estudio',
    e: t`Dada la función $f(x) = \dfrac{x}{\ln x}$, determinar su dominio, asíntotas, intervalos de crecimiento y decrecimiento y extremos relativos. Esbozar su gráfica.`,
    i: t`Dominio $(0,1)\cup(1,\infty)$; $f' = \frac{\ln x-1}{\ln^2x}$.`,
    s: [['', [t`Asíntota vertical $x=1$. En $0^+$, $f\to0$. En $+\infty$, $f\to\infty$ sin oblicua.`, t`Decrece en $(0,1)\cup(1,e)$, crece en $(e,\infty)$; mínimo $(e,e)$.`]]],
    d: ['Poner asíntota vertical en x = 0.'] },

  { n: 114, f: 'Junio 2015', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0}\left(\frac1x - \frac1{\ln(1+x)}\right)$.`]],
    i: t`$\infty-\infty$: fracción única y L'Hôpital dos veces.`,
    s: [['a', [t`$\dfrac{\ln(1+x)-x}{x\ln(1+x)}$ ($\frac00$); L'Hôpital dos veces lleva a $\dfrac{-1}{2}$ (es el opuesto del ejercicio 46).`], t`$-\frac12$`]],
    d: ['Aplicar L\'Hôpital a la resta directamente.'] },

  { n: 115, f: 'Septiembre 2015', t: 'estudio',
    e: t`Consideremos la función $f(x) = \dfrac{x^2-1}{x^2+1}$. Calcular dominio, asíntotas, intervalos de crecimiento y decrecimiento, extremos relativos y puntos de inflexión.`,
    i: t`$f' = \frac{4x}{(x^2+1)^2}$, $f'' = \frac{4-12x^2}{(x^2+1)^3}$.`,
    s: [['', [t`Dominio $\mathbb R$; asíntota $y=1$.`, t`Decrece en $(-\infty,0)$, crece en $(0,\infty)$; mínimo $(0,-1)$.`, t`Inflexión en $\left(\pm\frac{\sqrt3}{3},-\frac12\right)$.`]]],
    d: ['Errores al derivar el cociente la segunda vez.'] },

  { n: 116, f: 'Septiembre 2015', t: 'parametros',
    e: t`Consideremos la función $f(x) = \begin{cases}ax^2+bx+c & x\le2\\ \ln(x-1) & x>2\end{cases}$. Hallar los valores de $a$, $b$ y $c$ para que $f(x)$ sea continua en toda la recta real y tenga un extremo relativo en el punto $(1,-1)$.`,
    i: 'Tres condiciones: continuidad en 2, f′(1) = 0 y f(1) = −1.',
    s: [['', [t`Continuidad: $4a+2b+c = \ln1 = 0$.`, t`$f'(1) = 2a+b = 0$; $f(1) = a+b+c = -1$.`, t`Resolviendo: $b = -2a$, $c = 0$, $a = 1$.`], t`$a = 1,\ b = -2,\ c = 0$`]],
    d: ['Usar el trozo logarítmico para el extremo en x = 1.'] },

  { n: 117, f: 'Septiembre 2015', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0}(\cos x)^{1/x^2}$.`]],
    i: t`$1^\infty$: $e^{\lim\frac{\cos x-1}{x^2}}$.`,
    s: [['a', [t`$\lim\frac{\cos x-1}{x^2} = -\frac12$.`], t`$e^{-1/2} = \frac{1}{\sqrt e}$`]],
    d: [t`Pensar que $1^\infty = 1$.`] },

  { n: 118, f: 'Junio 2016', t: 'parametros',
    p: [['a', t`Calcular $a$, $b$ y $c$ para que la función $f(x) = x^3+ax^2+bx+c$ tenga pendiente nula en el punto $(1,1)$ de su gráfica y, sin embargo, no tenga un extremo relativo en dicho punto.`]],
    i: 'Pendiente nula sin extremo: punto de inflexión con tangente horizontal (f″(1) = 0).',
    s: [['a', [t`$f(1) = 1+a+b+c = 1$; $f'(1) = 3+2a+b = 0$; $f''(1) = 6+2a = 0$.`, t`$a = -3$, $b = 3$, $c = 0$.`], t`$f(x) = x^3-3x^2+3x = (x-1)^3+1$`]],
    d: ['No saber traducir «sin extremo» a f″(1) = 0.'] },

  { n: 119, f: 'Junio 2016', t: 'teoremas',
    p: [['b', t`Probar que la ecuación $x^5+x-1 = 0$ tiene una única solución real positiva.`]],
    i: 'Bolzano en [0, 1] y monotonía.',
    s: [['b', [t`$f(0) = -1$, $f(1) = 1$: raíz en $(0,1)$.`, t`$f'(x) = 5x^4+1>0$: estrictamente creciente, así que la raíz es única.`]]],
    d: ['No probar la unicidad.'] },

  { n: 120, f: 'Junio 2016', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0^+}\left(\frac1x - \frac1{e^x-1}\right)$.`]],
    i: t`$\infty-\infty$: fracción única.`,
    s: [['a', [t`$\dfrac{e^x-1-x}{x(e^x-1)}$ ($\frac00$). L'Hôpital: $\dfrac{e^x-1}{e^x-1+xe^x}$; otra vez: $\dfrac{e^x}{2e^x+xe^x}\to\frac12$.`], t`$\frac12$`]],
    d: ['Errores al derivar x(eˣ − 1).'] },

  { n: 121, f: 'Junio 2016', t: 'optimizacion',
    e: t`Tenemos un cartón cuadrado de 6 cm de lado y queremos construir con él una caja sin tapa. Para ello recortamos un cuadrado de $x$ cm de lado en cada vértice del cartón. Calcular $x$ para que el volumen de la caja sea máximo.`,
    i: t`$V(x) = x(6-2x)^2$, $0<x<3$.`,
    s: [['', [t`$V'(x) = (6-2x)(6-6x) = 0\Rightarrow x = 1$ ($x=3$ no vale).`, t`$V'$ pasa de positiva a negativa en 1: máximo, $V(1) = 16\ cm^3$.`], t`$x = 1$ cm`]],
    d: ['Aceptar x = 3 como solución.'] },

  { n: 122, f: 'Junio 2016', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0^+}\left(1+x^2\right)^{1/x}$.`]],
    i: t`$1^\infty$.`,
    s: [['a', [t`$e^{\lim\frac{x^2}{x}} = e^0$.`], '1']],
    d: ['Dejarlo como 1^∞.'] },

  { n: 123, f: 'Septiembre 2016', t: 'estudio',
    e: t`Dada la función $f(x) = 2e^{-2|x|}$, estudiar derivabilidad, crecimiento y decrecimiento, extremos relativos y asíntotas.`,
    i: 'Como el ejercicio 24, añadiendo el estudio de la derivabilidad en 0.',
    s: [['', [t`Derivadas laterales en 0: $4$ y $-4$: no derivable.`, t`Crece en $(-\infty,0)$, decrece en $(0,\infty)$; máximo $(0,2)$. Asíntota $y=0$.`]]],
    d: ['Afirmar que no hay extremo porque no es derivable en 0.'] },

  { n: 124, f: 'Septiembre 2016', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0^+}x\left(e^{1/x}-1\right)$.`]],
    i: t`Cambio $t = \frac1x\to+\infty$.`,
    s: [['a', [t`$\dfrac{e^t-1}{t}$ con $t\to+\infty$; L'Hôpital: $e^t\to+\infty$.`], t`$+\infty$`]],
    d: ['Tratarlo como si x → ∞.'] },

  { n: 125, f: 'Septiembre 2016', t: 'optimizacion',
    e: 'Hallar la ecuación de la recta que pasa por el punto (1, 1) y forma con los ejes coordenados un triángulo de área mínima en el primer cuadrante.',
    i: 'Igual que el ejercicio 87 con el punto (1, 1).',
    s: [['', [t`$A(k) = \frac12\left(1+\frac1k\right)(1+k) = \frac12\left(2+k+\frac1k\right)$.`, t`$A'(k) = 0\Rightarrow k = 1$.`], t`$y = -x+2$ (área 2)`]],
    d: ['No comprobar que es mínimo.'] }
]);
})();

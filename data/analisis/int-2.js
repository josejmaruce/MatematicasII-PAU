(function () {
const t = String.raw;
const sinNumero = 'Sin número en el dosier: se ha numerado a continuación del 99.';

M2.listar('int', [
  { n: 51, f: 'Septiembre 2010 (Específico)', t: 'primitivas',
    p: [['b', t`Calcular $\displaystyle\int(x+3)e^{x+2}\,dx$.`]],
    i: t`Por partes con $u = x+3$, $dv = e^{x+2}dx$.`,
    s: [['b', [t`$(x+3)e^{x+2}-\int e^{x+2}dx$.`], t`$(x+2)e^{x+2}+C$`]],
    d: ['Elegir u = e^(x+2) y complicar la integral.'] },

  { n: 52, f: 'Junio 2011', t: 'areas',
    e: t`Calcular el área de la región finita y limitada por la gráfica de la función $f(x) = x^3-x+1$ y la recta tangente a la gráfica de $f$ en el punto de abscisa $x=1$.`,
    i: t`Tangente $y = 2x-1$; la diferencia es $(x-1)^2(x+2)$.`,
    s: [['', [t`$f(1) = 1$, $f'(1) = 2$. Cortes: $x^3-3x+2 = 0\Rightarrow x = 1$ (doble), $x=-2$.`, t`$\int_{-2}^1(x^3-3x+2)dx = \frac34+6$.`], t`$\frac{27}{4}\ u^2$`]],
    d: ['No factorizar la cúbica usando que x = 1 es raíz doble.'] },

  { n: 53, f: 'Junio 2011', t: 'primitivas',
    p: [['b', t`Calcular $\displaystyle\int\frac{\ln(x)}{x^2}\,dx$.`]],
    i: t`Partes: $u = \ln x$, $dv = x^{-2}dx$.`,
    s: [['b', [t`$-\frac{\ln x}x+\int\frac{dx}{x^2}$.`], t`$-\dfrac{1+\ln x}{x}+C$`]],
    d: [t`Integrar $x^{-2}$ como $\frac{x^{-1}}{1}$ sin el signo.`] },

  { n: 54, f: 'Septiembre 2011', t: 'areas',
    p: [['b', t`Calcular el área del recinto delimitado en el primer cuadrante por la gráfica de la función $y = \ln x$ y las rectas $y=0$, $y=1$ y $x=0$.`]],
    i: t`Integrar respecto de $y$: $x = e^y$.`,
    s: [['b', [t`$\int_0^1e^y\,dy$.`], t`$e-1\approx1{,}718\ u^2$`]],
    d: ['Integrar ln x entre 0 y e sin tener en cuenta el recinto.'] },

  { n: 55, f: 'Septiembre 2011', t: 'parametros',
    e: t`Hallar el valor de $m$ para que el área delimitada, en el primer cuadrante, por la función $y = 4x^3$ y la recta $y = mx$ sea de 9 unidades cuadradas.`,
    i: t`Cortes en $0$ y $\frac{\sqrt m}{2}$.`,
    s: [['', [t`$\int_0^{\sqrt m/2}(mx-4x^3)dx = \frac{m^2}{8}-\frac{m^2}{16} = \frac{m^2}{16}$.`, t`$\frac{m^2}{16} = 9$, con $m>0$.`], t`$m = 12$`]],
    d: ['Errores con las potencias al evaluar en √m/2.'] },

  { n: 56, f: 'Junio 2012', t: 'primitivas',
    e: t`Sea $f(t) = \dfrac{1}{1+e^t}$.`,
    p: [['a', t`Calcular $\int f(t)\,dt$.`], ['b', t`Sea $g(x) = \int_0^xf(t)\,dt$. Calcular $\displaystyle\lim_{x\to0}\frac{g(x)}{x}$.`]],
    i: t`$\frac1{1+e^t} = 1-\frac{e^t}{1+e^t}$. En b), L'Hôpital y teorema fundamental.`,
    s: [
      ['a', [t`$\int\left(1-\frac{e^t}{1+e^t}\right)dt$.`], t`$t-\ln(1+e^t)+C$`],
      ['b', [t`$g(0) = 0$: es $\frac00$. L'Hôpital: $\frac{g'(x)}{1} = f(x)\to f(0)$.`], t`$\frac12$`]
    ],
    d: ['No reconocer que g′ = f por el teorema fundamental.'] },

  { n: 57, f: 'Junio 2012', t: 'primitivas',
    p: [['a', t`Calcular $\displaystyle\int\frac{1}{x^2+2x+3}\,dx$.`]],
    i: t`$(x+1)^2+2$: arcotangente.`,
    s: [['a', [t`$\frac12\int\frac{dx}{\left(\frac{x+1}{\sqrt2}\right)^2+1}$.`], t`$\frac{1}{\sqrt2}\arctan\dfrac{x+1}{\sqrt2}+C$`]],
    d: ['Ajustar mal el factor √2.'] },

  { n: 58, f: 'Septiembre 2012', t: 'primitivas',
    p: [['a', t`Calcular $\displaystyle\int\frac{\sin(2x)}{3+\sin^2(x)}\,dx$.`]],
    i: t`$(\sin^2x)' = \sin2x$: tipo logaritmo.`,
    s: [['a', [t`$\int\frac{u'}{u}dx$ con $u = 3+\sin^2x$.`], t`$\ln(3+\sin^2x)+C$`]],
    d: ['No reconocer que sin 2x es la derivada del denominador.'] },

  { n: 59, f: 'Septiembre 2012', t: 'areas',
    p: [['b', t`Hallar el área de la región comprendida entre las rectas $x=1$, $x=4$ y que está limitada por dichas rectas, la gráfica de la función $f(x) = |x^2-4|$ y el eje OX.`]],
    i: 'Cambia de expresión en x = 2.',
    s: [['b', [t`$\int_1^2(4-x^2)dx = \frac53$ y $\int_2^4(x^2-4)dx = \frac{32}3$.`], t`$\frac{37}{3}\ u^2$`]],
    d: ['Integrar x² − 4 en todo el intervalo.'] },

  { n: 60, f: 'Junio 2013', t: 'parametros',
    e: t`Sea la función $f(x) = \begin{cases}a\sqrt x+bx & 0\le x\le1\\ c\ln x & 1<x\end{cases}$. Hallar $a$, $b$ y $c$ sabiendo que $f(x)$ es continua en $(0,\infty)$, la recta tangente a $f(x)$ en el punto de abscisa $x = \frac1{16}$ es paralela a la recta $y = -4x+3$, y se cumple que $\int_1^ef(x)\,dx = 2$.`,
    i: 'Tres condiciones: continuidad en 1, pendiente −4 en x = 1/16 e integral.',
    s: [['', [
      t`Continuidad en 1: $a+b = 0$.`,
      t`$f'(x) = \frac{a}{2\sqrt x}+b$; $f'\left(\frac1{16}\right) = 2a+b = -4$. Con $b = -a$: $a = -4$, $b = 4$.`,
      t`$\int_1^ec\ln x\,dx = c[x\ln x-x]_1^e = c = 2$.`
    ], t`$a = -4,\ b = 4,\ c = 2$`]],
    d: [t`Evaluar mal $\sqrt{1/16} = \frac14$.`] },

  { n: 61, f: 'Junio 2013', t: 'areas',
    e: t`Sea la función $f(x) = \dfrac{x-2}{x+2}$.`,
    p: [['a', 'Calcular sus asíntotas y estudiar su crecimiento y decrecimiento.'], ['b', 'Dibujar el recinto comprendido entre la recta y = 1, la gráfica de la función f(x), el eje OY y la recta x = 2; calcular el área de dicho recinto.']],
    i: t`$f(x) = 1-\frac4{x+2}<1$.`,
    s: [
      ['a', [t`Asíntotas $x=-2$, $y=1$; creciente en cada intervalo.`]],
      ['b', [t`$\int_0^2\left(1-f(x)\right)dx = \int_0^2\frac4{x+2}dx = 4\ln\frac42$.`], t`$4\ln2\approx2{,}773\ u^2$`]
    ],
    d: ['Restar en orden contrario.'] },

  { n: 62, f: 'Septiembre 2013', t: 'primitivas',
    p: [['b', t`Calcular $\displaystyle\int\frac{\sqrt{x+1}+1}{x+1}\,dx$.`]],
    i: 'Separar en dos fracciones.',
    s: [['b', [t`$\int\left((x+1)^{-1/2}+\frac1{x+1}\right)dx$.`], t`$2\sqrt{x+1}+\ln|x+1|+C$`]],
    d: ['Intentar un cambio de variable innecesario.'] },

  { n: 63, f: 'Septiembre 2013', t: 'primitivas',
    p: [['b', t`Calcular $\displaystyle\int\frac{1}{x^2-x-2}\,dx$.`]],
    i: 'Fracciones simples con raíces 2 y −1.',
    s: [['b', [t`$\frac{1}{(x-2)(x+1)} = \frac13\left(\frac1{x-2}-\frac1{x+1}\right)$.`], t`$\frac13\ln\left|\dfrac{x-2}{x+1}\right|+C$`]],
    d: ['Calcular mal los coeficientes A y B.'] },

  { n: 64, f: 'Junio 2014', t: 'parametros',
    e: t`Hallar la función polinómica de grado 3 sabiendo que su gráfica pasa por el punto $P(1,0)$, que tiene por tangente en el punto de abscisa $x=0$ la recta de ecuación $y = 2x+1$, y que su integral entre 0 y 1 vale 3.`,
    i: t`$f = ax^3+bx^2+cx+d$ con cuatro condiciones.`,
    s: [['', [t`$f(0) = d = 1$; $f'(0) = c = 2$; $f(1) = a+b+3 = 0$.`, t`$\int_0^1f = \frac a4+\frac b3+2 = 3$.`, t`$a+b = -3$ y $3a+4b = 12$: $a = -24$, $b = 21$.`], t`$f(x) = -24x^3+21x^2+2x+1$`]],
    d: ['Olvidar que la tangente da dos condiciones (punto y pendiente).'] },

  { n: 65, f: 'Junio 2014', t: 'areas',
    e: t`Sea la función $f(x) = \dfrac{e^x}{(1+e^x)^2}$.`,
    p: [['b', t`Calcular el área limitada por la gráfica de la función, el eje OX y las rectas $x=0$ y $x=\ln5$.`]],
    i: t`Tipo $u^{-2}u'$ con $u = 1+e^x$.`,
    s: [['b', [t`$\left[-\frac1{1+e^x}\right]_0^{\ln5} = -\frac16+\frac12$.`], t`$\frac13\ u^2$`]],
    d: [t`Evaluar mal $e^{\ln5} = 5$.`] },

  { n: 66, f: 'Septiembre 2014', t: 'areas',
    p: [['b', t`Calcular el área delimitada por la parábola de ecuación $y = 2x^2$ y la recta $y = 2x+4$.`]],
    i: 'Cortes en −1 y 2.',
    s: [['b', [t`$\int_{-1}^2(2x+4-2x^2)dx$.`], t`$9\ u^2$`]],
    d: ['Errores de cálculo con el factor 2.'] },

  { n: 67, f: 'Septiembre 2014', t: 'primitivas',
    p: [['b', t`Hallar la primitiva de $f(x) = x^2\ln x$ cuya gráfica pasa por el punto $(1,2)$.`]],
    i: t`Partes con $u = \ln x$.`,
    s: [['b', [t`$\frac{x^3}3\ln x-\frac{x^3}9+C$; en $x=1$: $-\frac19+C = 2$.`], t`$F(x) = \frac{x^3}3\ln x-\frac{x^3}9+\frac{19}9$`]],
    d: ['Olvidar imponer el punto.'] },

  { n: 68, f: 'Junio 2015', t: 'primitivas',
    p: [['b', t`Hallar la función $f(x)$ que cumple $f'(x) = x\ln(x^2+1)$ y $f(0) = 1$.`]],
    i: t`Cambio $u = x^2+1$ y $\int\ln u$.`,
    s: [['b', [t`$f(x) = \frac12\left[(x^2+1)\ln(x^2+1)-(x^2+1)\right]+C$; $f(0) = -\frac12+C = 1$.`], t`$f(x) = \frac12(x^2+1)\ln(x^2+1)-\frac{x^2}{2}+1$`]],
    d: ['Olvidar el término −(x² + 1)/2 al imponer f(0).'] },

  { n: 69, f: 'Junio 2015', t: 'areas',
    p: [['b', t`Calcular el área del recinto delimitado por las gráficas de las funciones $f(x) = \frac1x$, $g(x) = \frac1{x^2}$ y la recta $x = e$.`]],
    i: t`Se cortan en $x=1$; para $x>1$, $\frac1x>\frac1{x^2}$.`,
    s: [['b', [t`$\int_1^e\left(\frac1x-\frac1{x^2}\right)dx = \left[\ln x+\frac1x\right]_1^e$.`], t`$\frac1e\approx0{,}368\ u^2$`]],
    d: ['No hallar el punto de corte x = 1.'] },

  { n: 70, f: 'Septiembre 2015', t: 'areas',
    p: [['b', t`Calcular el área de la región comprendida entre las gráficas de las funciones $\cos x$ y $\sin x$ y las rectas $x=0$ y $x=\frac\pi2$.`]],
    i: 'Se cortan en π/4; por simetría, el doble de un tramo.',
    s: [['b', [t`$\int_0^{\pi/4}(\cos x-\sin x)dx + \int_{\pi/4}^{\pi/2}(\sin x-\cos x)dx = 2(\sqrt2-1)$.`], t`$2\sqrt2-2\approx0{,}828\ u^2$`]],
    d: ['Integrar cos x − sin x en todo el intervalo y obtener 0.'] },

  { n: 71, f: 'Junio 2016', t: 'areas',
    p: [['b', t`Calcular el área de la región delimitada por la gráfica de la función $f(x) = 1-x^2$ y las rectas tangentes a dicha gráfica en los puntos de abscisa $x=1$ y $x=-1$.`]],
    i: t`Tangentes $y = -2x+2$ e $y = 2x+2$, que se cortan en $(0,2)$.`,
    s: [['b', [t`$2\int_0^1\left(-2x+2-1+x^2\right)dx = 2\int_0^1(x-1)^2dx$.`], t`$\frac23\ u^2$`]],
    d: ['Tomar como techo una sola tangente en todo el intervalo.'] },

  { n: 72, f: 'Junio 2016', t: 'areas',
    p: [['b', t`Calcular el área de la región delimitada por la gráfica de la función $f(x) = \ln x$, el eje OX y la recta $x=3$.`]],
    i: 'El recinto empieza en x = 1, donde ln x se anula.',
    s: [['b', [t`$\int_1^3\ln x\,dx = [x\ln x-x]_1^3$.`], t`$3\ln3-2\approx1{,}296\ u^2$`]],
    d: ['Integrar desde 0.'] },

  { n: 73, f: 'Septiembre 2016', t: 'parametros',
    p: [['b', t`Consideremos la función $f(x) = x^3+mx^2+1$ con $m\ge0$. Calcular el valor de $m$ para que el área del recinto limitado por la gráfica de la función $f(x)$, el eje OX y las rectas $x=0$ y $x=2$ sea 10.`]],
    i: t`Con $m\ge0$, $f>0$ en $[0,2]$.`,
    s: [['b', [t`$\int_0^2(x^3+mx^2+1)dx = 4+\frac{8m}3+2 = 10$.`], t`$m = \frac32$`]],
    d: ['No justificar que f es positiva.'] },

  { n: 74, f: 'Septiembre 2016', t: 'areas',
    e: t`Se considera la parábola $y = -x^2+2x$.`,
    p: [['a', 'Calcular las rectas tangentes a dicha parábola en sus puntos de intersección con el eje OX.'], ['b', 'Calcular el área delimitada por la gráfica de dicha parábola y las rectas tangentes obtenidas en el apartado a).']],
    i: 'Las tangentes se cortan en (1, 2).',
    s: [
      ['a', [t`Cortes en $x=0$ y $x=2$. Tangentes $y = 2x$ e $y = -2x+4$.`]],
      ['b', [t`$\int_0^1x^2dx+\int_1^2(x-2)^2dx = \frac13+\frac13$.`], t`$\frac23\ u^2$`]
    ],
    d: ['No dividir el recinto en x = 1.'] },

  { n: 75, f: 'Modelo cero 2016-17', t: 'parametros',
    e: t`Sea la función $f:\mathbb R\to\mathbb R$ definida por $f(x) = x^3+ax^2+bx+c$. Sabiendo que tiene un extremo relativo en $x=0$, un punto de inflexión en $x=-1$ y que $\int_0^1f(x)\,dx = 6$, determínense los valores de $a$, $b$ y $c$.`,
    i: "f′(0) = 0, f″(−1) = 0 e integral.",
    s: [['', [t`$f'(0) = b = 0$; $f''(-1) = -6+2a = 0\Rightarrow a = 3$.`, t`$\int_0^1(x^3+3x^2+c)dx = \frac14+1+c = 6$.`], t`$a = 3,\ b = 0,\ c = \frac{19}{4}$`]],
    d: ['Confundir extremo (f′ = 0) con inflexión (f″ = 0).'] },

  { n: 76, f: 'Modelo cero 2016-17', t: 'areas',
    p: [['b', t`Calcular $\displaystyle\int_1^4\frac{x+\sqrt x}{x^2}\,dx$.`]],
    i: 'Separar en potencias de x.',
    s: [['b', [t`$\int_1^4\left(\frac1x+x^{-3/2}\right)dx = \left[\ln x-\frac2{\sqrt x}\right]_1^4$.`], t`$\ln4+1\approx2{,}386$`]],
    d: ['Errores con x^(−3/2).'] },

  { n: 77, f: 'Junio 2017', t: 'areas',
    e: t`Sea $f(x) = \begin{cases}(x-1)^2 & x\le1\\ a+\ln x & x>1\end{cases}$`,
    p: [['a', 'Encontrar a para que la función sea continua.'], ['b', 'Hallar el área de la región delimitada por la gráfica de f(x) y las rectas x = 1, y = 1.']],
    i: 'Con a = 0, hay dos recintos que tocan x = 1 y la recta y = 1.',
    s: [
      ['a', [t`$f(1) = 0 = a$.`], t`$a = 0$`],
      ['b', [t`A la izquierda: $\int_0^1\left(1-(x-1)^2\right)dx = \frac23$.`, t`A la derecha: $\int_1^e(1-\ln x)dx = e-2$.`, 'Si se consideran ambos recintos, se suman.'], t`$\frac23 + (e-2) = e-\frac43\approx1{,}385\ u^2$`]
    ],
    d: ['Considerar solo uno de los dos recintos sin justificarlo.', 'No calcular el corte de ln x con y = 1 (x = e).'] },

  { n: 78, f: 'Septiembre 2017', t: 'areas',
    p: [['b', t`Hallar el área de la región del plano comprendida entre las gráficas de las funciones $f(x) = -x^2$, $g(x) = x^2-2$.`]],
    i: 'Cortes en ±1.',
    s: [['b', [t`$\int_{-1}^1(2-2x^2)dx$.`], t`$\frac83\ u^2$`]],
    d: ['Restar las funciones al revés.'] },

  { n: 79, f: 'Septiembre 2017', t: 'primitivas',
    p: [['b', t`Calcular $\int\ln(x)\,dx$.`]],
    i: t`Partes con $u = \ln x$, $dv = dx$.`,
    s: [['b', [t`$x\ln x-\int x\cdot\frac1x dx$.`], t`$x\ln x-x+C$`]],
    d: ['No ver que dv = dx.'] },

  { n: 80, f: 'Septiembre 2018', t: 'areas',
    e: t`Sea la función $f(x) = \sin x$.`,
    p: [['a', t`Encontrar las rectas tangentes a la gráfica de la función $f(x)$ en los puntos $x=0$ y $x=\pi$. Encontrar el punto en que se cortan ambas rectas tangentes.`], ['b', t`Hallar el área comprendida entre la gráfica de $f(x)$ y las rectas de ecuaciones $y = x$ e $y = -x+\pi$.`]],
    i: 'El área bajo las tangentes es un triángulo; se le resta la integral del seno.',
    s: [
      ['a', [t`$y = x$ e $y = -x+\pi$; se cortan en $\left(\frac\pi2,\frac\pi2\right)$.`]],
      ['b', [t`Triángulo de base $\pi$ y altura $\frac\pi2$: $\frac{\pi^2}{4}$. $\int_0^\pi\sin x\,dx = 2$.`], t`$\frac{\pi^2}4-2\approx0{,}467\ u^2$`]
    ],
    d: ['Integrar las rectas sin separar en π/2.'] },

  { n: 81, f: 'Septiembre 2018', t: 'areas',
    p: [['b', t`Encontrar el área del recinto limitado por las funciones $f(x) = |x|-1$ y $g(x) = 1-x^2$.`]],
    i: 'Simetría respecto a OY; cortes en ±1.',
    s: [['b', [t`$2\int_0^1\left(1-x^2-(x-1)\right)dx = 2\int_0^1(2-x-x^2)dx = 2\cdot\frac76$.`], t`$\frac73\ u^2$`]],
    d: ['No usar la simetría y equivocarse con |x|.'] },

  { n: 82, f: 'Junio 2019', t: 'areas',
    p: [['b', t`Calcular el área encerrada por las gráficas de $f(x) = 4x$ y de $g(x) = x^3$ en el intervalo $[0,2]$, probando anteriormente que en dicho intervalo $f\ge g$.`]],
    i: t`$4x-x^3 = x(2-x)(2+x)\ge0$ en $[0,2]$.`,
    s: [['b', [t`Cada factor es no negativo en $[0,2]$, luego $f\ge g$.`, t`$\int_0^2(4x-x^3)dx = 8-4$.`], t`$4\ u^2$`]],
    d: ['No probar la desigualdad, que se pide explícitamente.'] },

  { n: 83, f: 'Junio 2019', t: 'areas',
    p: [['a', t`Sea $f(x) = \dfrac{2x+3}{x^2+3x+1}$. Hallar el área del recinto limitado por la gráfica de $f(x)$, el eje OX y las rectas $x=0$ y $x=2$.`]],
    i: t`El numerador es la derivada del denominador; ambos positivos en $[0,2]$.`,
    s: [['a', [t`$\left[\ln(x^2+3x+1)\right]_0^2 = \ln11-\ln1$.`], t`$\ln 11\approx2{,}398\ u^2$`]],
    d: ['No comprobar el signo del denominador.'] },

  { n: 84, f: 'Julio 2019', t: 'parametros',
    p: [['b', t`Calcular $a$, siendo $a>1$, para que el área de la región del plano comprendida entre las gráficas de las funciones $f(x) = x$, $g(x) = ax$ y $x=1$ sea 1.`]],
    i: 'Triángulo entre dos rectas que pasan por el origen.',
    s: [['b', [t`$\int_0^1(a-1)x\,dx = \frac{a-1}2 = 1$.`], t`$a = 3$`]],
    d: ['Olvidar que el recinto empieza en x = 0.'] },

  { n: 85, f: 'Julio 2019', t: 'parametros',
    e: t`Determínense los valores de $a$ y de $b$ para los cuales la función definida por $f(x) = \begin{cases}a+\cos x & x\le0\\ x^2-2bx+1 & x>0\end{cases}$ es continua y verifica que $\int_0^1f(x)\,dx = \frac13$.`,
    i: 'Continuidad en 0 y valor de la integral.',
    s: [['', [t`$a+1 = 1\Rightarrow a = 0$.`, t`$\int_0^1(x^2-2bx+1)dx = \frac43-b = \frac13$.`], t`$a = 0,\ b = 1$`]],
    d: ['Integrar el trozo del coseno en [0, 1].'] },

  { n: 86, f: 'Junio 2018 y modelo cero 2019-20', t: 'areas',
    e: t`Dada la función $f(x) = x\cos x$.`,
    p: [['a', t`Demuestre que $f(x)$ es no negativa en el intervalo $\left[0,\frac\pi2\right]$.`], ['b', t`Calcular el área del recinto limitado por la gráfica de $f(x)$ y el eje de las $x$, cuando $x$ pertenece al intervalo $\left[0,\frac\pi2\right]$.`]],
    i: 'Producto de factores no negativos; integral por partes.',
    s: [
      ['a', [t`$x\ge0$ y $\cos x\ge0$ en $[0,\frac\pi2]$.`]],
      ['b', [t`$\int x\cos x\,dx = x\sin x+\cos x$. $\left[x\sin x+\cos x\right]_0^{\pi/2} = \frac\pi2-1$.`], t`$\frac\pi2-1\approx0{,}571\ u^2$`]
    ],
    d: ['Signo al integrar sin x en la integración por partes.'] },

  { n: 87, f: 'Junio 2018 y modelo cero 2019-20', t: 'primitivas',
    p: [['b', t`Calcular $\displaystyle\int\frac{(\ln x)^2}{x}\,dx$.`]],
    i: t`Tipo $u^2u'$ con $u = \ln x$.`,
    s: [['b', [t`$\int u^2du = \frac{u^3}3$.`], t`$\dfrac{(\ln x)^3}{3}+C$`]],
    d: ['Intentar integrar por partes.'] },

  { n: 88, f: 'Julio 2020 (ordinaria)', t: 'areas',
    p: [['b', t`Calcular $\displaystyle\int_0^{\pi/2}(\sin x+\cos x)\,dx$.`]],
    i: 'Primitiva inmediata.',
    s: [['b', [t`$[-\cos x+\sin x]_0^{\pi/2} = 1-(-1)$.`], '2']],
    d: [t`Signo de la primitiva de $\sin x$.`] },

  { n: 89, f: 'Julio 2020 (ordinaria)', t: 'areas',
    p: [['a', t`Calcule los puntos de corte de las gráficas de las funciones $f(x) = \frac2x$ y $g(x) = 3-x$.`], ['b', t`Sabiendo que en el intervalo $[1,2]$ se verifica que $g(x)\ge f(x)$, calcular el área del recinto limitado por la gráfica de ambas funciones en dicho intervalo.`]],
    i: t`$\frac2x = 3-x\Rightarrow x^2-3x+2 = 0$.`,
    s: [
      ['a', [t`$x = 1$ y $x = 2$.`], '(1, 2) y (2, 1)'],
      ['b', [t`$\int_1^2\left(3-x-\frac2x\right)dx = \left[3x-\frac{x^2}2-2\ln x\right]_1^2$.`], t`$\frac32-2\ln2\approx0{,}114\ u^2$`]
    ],
    d: ['Dar solo las abscisas de los puntos de corte.'] },

  { n: 90, f: 'Septiembre 2020', t: 'areas',
    p: [['b', t`Dada la función $f(x) = x^2-2x$, estudiar el signo de la función en el intervalo $[1,3]$ y encontrar el área del recinto comprendido entre su gráfica, el eje OX y las rectas $x=1$ y $x=3$.`]],
    i: 'Negativa en (1, 2) y positiva en (2, 3).',
    s: [['b', [t`$F(x) = \frac{x^3}3-x^2$: $F(1) = -\frac23$, $F(2) = -\frac43$, $F(3) = 0$.`, t`Área $= |F(2)-F(1)|+|F(3)-F(2)| = \frac23+\frac43$.`], t`$2\ u^2$`]],
    d: ['Integrar de 1 a 3 sin separar (se obtendría 2/3).'] },

  { n: 91, f: 'Septiembre 2020', t: 'primitivas',
    p: [['b', t`Dada la función $f(x) = \dfrac{2x-e^{-x}}{x^2+e^{-x}}$, hallar la función primitiva suya $F(x)$ que verifique $F(0) = 3$.`]],
    i: 'El numerador es la derivada del denominador.',
    s: [['b', [t`$F(x) = \ln(x^2+e^{-x})+C$ (el argumento es positivo); $F(0) = \ln1+C = 3$.`], t`$F(x) = \ln(x^2+e^{-x})+3$`]],
    d: [t`Derivar mal $e^{-x}$ y no reconocer el tipo logarítmico.`] },

  { n: 92, f: 'Junio 2021', t: 'areas',
    p: [['a', t`Dadas las funciones $f(x) = x^2$, $g(x) = -x^2+8$, hallar los valores de $x\in\mathbb R$ para los que $g(x)\ge f(x)$.`], ['b', 'Calcular el área limitada por las gráficas de las funciones f(x) y g(x).']],
    i: t`$8-2x^2\ge0$ en $[-2,2]$.`,
    s: [
      ['a', [t`$2x^2\le8$.`], t`$x\in[-2,2]$`],
      ['b', [t`$\int_{-2}^2(8-2x^2)dx$.`], t`$\frac{64}{3}\ u^2$`]
    ],
    d: ['Resolver la inecuación como ecuación y no dar el intervalo.'] },

  { n: 93, f: 'Junio 2021', t: 'parametros',
    e: t`Hallar los valores de $a$, $b$ y $c$ para los cuales el polinomio $P(x) = ax^2+bx+c$ cumple las siguientes condiciones: $P(0) = 1$; la pendiente de la recta tangente a la gráfica de $P(x)$ en $x=0$ es $m = 1$; $\int_0^2P(x)\,dx = 12$.`,
    i: 'Una ecuación por condición.',
    s: [['', [t`$c = 1$; $P'(0) = b = 1$.`, t`$\int_0^2(ax^2+x+1)dx = \frac{8a}3+4 = 12$.`], t`$a = 3,\ b = 1,\ c = 1$`]],
    d: ['Errores al integrar entre 0 y 2.'] },

  { n: 94, f: 'Julio 2021', t: 'primitivas',
    p: [['b', t`Calcular $\int x\ln(x^2)\,dx$.`]],
    i: t`Partes con $u = \ln(x^2)$, $dv = x\,dx$.`,
    s: [['b', [t`$\frac{x^2}2\ln(x^2)-\int\frac{x^2}2\cdot\frac2x\,dx$.`], t`$\frac{x^2}{2}\ln(x^2)-\frac{x^2}{2}+C$`]],
    d: [t`Derivar $\ln(x^2)$ como $\frac1{x^2}$.`] },

  { n: 95, f: 'Junio 2022', t: 'areas',
    p: [['b', t`$\displaystyle\int_0^1xe^x\,dx$`]],
    i: 'Partes.',
    s: [['b', [t`$[(x-1)e^x]_0^1 = 0-(-1)$.`], '1']],
    d: ['Signo al evaluar en 0.'] },

  { n: 96, f: 'Junio 2022', t: 'areas',
    e: t`Dadas las curvas de ecuaciones $y = \sqrt{3x}$, $y = \frac13x^2$:`,
    p: [['a', 'Dibuje las curvas y señale el recinto plano comprendido entre ambas.'], ['b', 'Calcule el área de dicho recinto.']],
    i: 'Cortes en x = 0 y x = 3.',
    s: [
      ['a', [t`$\sqrt{3x} = \frac{x^2}3\Rightarrow x^4 = 27x\Rightarrow x = 0,\ 3$. Entre ellos, la raíz queda arriba.`]],
      ['b', [t`$\int_0^3\left(\sqrt3x^{1/2}-\frac{x^2}3\right)dx = \left[\frac{2\sqrt3}{3}x^{3/2}-\frac{x^3}9\right]_0^3 = 6-3$.`], t`$3\ u^2$`]
    ],
    d: ['Errores al simplificar √3·3√3.'] },

  { n: 97, f: 'Junio 2022', t: 'areas',
    p: [['a', t`Halle el área del recinto del plano limitado por la gráfica de $f(x) = x^3-4x$, el eje OX y las rectas $x=0$ y $x=2$.`]],
    i: 'Negativa en (0, 2).',
    s: [['a', [t`$-\int_0^2(x^3-4x)dx = -\left[\frac{x^4}4-2x^2\right]_0^2$.`], t`$4\ u^2$`]],
    d: ['Dar el área negativa.'] },

  { n: 98, f: 'Julio 2022', t: 'areas',
    p: [['b', t`Estudiando previamente el signo de la función en el intervalo $[0,3]$, hállese el área limitada por la gráfica de la función $f(x) = x^3-9x$ y el eje de abscisas, cuando $x$ varía en el intervalo $[0,3]$.`]],
    i: t`$x(x^2-9)\le0$ en $[0,3]$.`,
    s: [['b', [t`$-\left[\frac{x^4}4-\frac{9x^2}2\right]_0^3 = -\left(\frac{81}4-\frac{81}2\right)$.`], t`$\frac{81}{4}\ u^2$`]],
    d: ['No estudiar el signo, que se pide.'] },

  { n: 99, f: 'Julio 2022', t: 'areas',
    p: [['a', t`Estudie el signo de la función $f(x) = x^3-4x^2+3x$ en el intervalo $[0,2]$.`], ['b', t`Calcule el área limitada por la gráfica de la función $f(x) = x^3-4x^2+3x$ y el eje de abscisas en el intervalo $[0,2]$.`]],
    i: t`$f = x(x-1)(x-3)$: positiva en (0, 1) y negativa en (1, 2).`,
    s: [
      ['a', ['Positiva en (0, 1), negativa en (1, 2).']],
      ['b', [t`$F = \frac{x^4}4-\frac{4x^3}3+\frac{3x^2}2$: $F(1) = \frac5{12}$, $F(2) = -\frac23$.`, t`Área $= \frac5{12}+\left|-\frac23-\frac5{12}\right| = \frac5{12}+\frac{13}{12}$.`], t`$\frac32\ u^2$`]
    ],
    d: ['Integrar en [0, 2] sin separar.'] },

  { n: 100, f: 'Junio 2023', t: 'primitivas', nota: sinNumero,
    p: [['b', t`Calcúlese $\int x(\ln x-1)\,dx$.`]],
    i: t`$\int x\ln x\,dx$ por partes menos $\int x\,dx$.`,
    s: [['b', [t`$\int x\ln x\,dx = \frac{x^2}2\ln x-\frac{x^2}4$.`, t`Restando $\frac{x^2}2$.`], t`$\frac{x^2}{2}\ln x-\frac{3x^2}{4}+C$`]],
    d: ['Olvidar el término −x.'] },

  { n: 101, f: 'Junio 2023', t: 'areas', nota: sinNumero,
    e: t`Calcular el área del recinto limitado por la gráfica de la función $f(x) = xe^{-x}$ y el eje de abscisas cuando $x$ varía en el intervalo $[-1,0]$.`,
    i: t`Negativa en $[-1,0)$. $\int xe^{-x}dx = -(x+1)e^{-x}$.`,
    s: [['', [t`$\left[-(x+1)e^{-x}\right]_{-1}^0 = -1-0 = -1$.`], t`$1\ u^2$`]],
    d: ['Dar −1 como área.'] },

  { n: 102, f: 'Julio 2023', t: 'areas', nota: sinNumero,
    p: [['b', t`$\displaystyle\int_0^{\pi/2}\sin(x)\cos^3(x)\,dx$`]],
    i: t`Tipo $-u^3u'$ con $u = \cos x$.`,
    s: [['b', [t`$\left[-\frac{\cos^4x}4\right]_0^{\pi/2} = 0+\frac14$.`], t`$\frac14$`]],
    d: ['Olvidar el signo menos.'] },

  { n: 103, f: 'Julio 2023', t: 'areas', nota: sinNumero,
    e: t`Dadas las funciones $f(x) = -x^2$ y $g(x) = x^3$:`,
    p: [['a', t`Comprobar que las gráficas de dichas funciones en $[-1,0]$ sólo se cortan para $x=-1$ y $x=0$. Demostrar que en $[-1,0]$, $g(x)\ge f(x)$.`], ['b', 'Hallar el área del recinto limitado por las gráficas de dichas funciones.']],
    i: t`$g-f = x^2(x+1)$.`,
    s: [
      ['a', [t`$x^3+x^2 = x^2(x+1) = 0\Rightarrow x = 0,\ -1$. En $[-1,0]$, $x^2\ge0$ y $x+1\ge0$.`]],
      ['b', [t`$\int_{-1}^0(x^3+x^2)dx = -\left(\frac14-\frac13\right)$.`], t`$\frac{1}{12}\ u^2$`]
    ],
    d: ['Errores de signo al evaluar en −1.'] }
]);
})();

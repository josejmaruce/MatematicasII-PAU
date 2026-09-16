(function () {
const t = String.raw;

M2.listar('int', [
  { n: 1, f: 'Junio 2000', t: 'areas',
    p: [['a', 'Enunciar el teorema fundamental del cálculo integral.'], ['b', t`Calcular una primitiva de la función $x\ln(1+x^2)$.`], ['c', 'Determinar el área encerrada por la gráfica de la función anterior, el eje OX y la recta x = 1.']],
    i: t`Cambio $u = 1+x^2$ y partes para $\int\ln u$. La función se anula en $x=0$.`,
    s: [
      ['a', [t`Si $f$ es continua en $[a,b]$, $F(x) = \int_a^xf(t)\,dt$ es derivable y $F'(x) = f(x)$.`]],
      ['b', [t`$\frac12\int\ln u\,du = \frac12(u\ln u - u)$ con $u = 1+x^2$.`], t`$F(x) = \frac12\left[(1+x^2)\ln(1+x^2)-(1+x^2)\right]$`],
      ['c', [t`$f\ge0$ en $[0,1]$. Área $= F(1)-F(0) = (\ln2-1)-\left(-\frac12\right)$.`], t`$\ln2-\frac12\approx0{,}193\ u^2$`]
    ],
    d: ['No localizar el corte con OX (x = 0) que delimita el recinto.', 'Olvidar el factor 1/2 del cambio de variable.'] },

  { n: 2, f: 'Junio 2001', t: 'areas',
    e: t`Dos hermanos heredan una parcela que han de repartirse. La parcela es la región plana limitada por la curva $y = \sqrt{x-1}$ y la recta $y = \frac12(x-1)$.`,
    p: [['a', 'Calcular el área de la parcela.'], ['b', t`Deciden dividir la parcela, en partes iguales, mediante una recta de la forma $y = a$ ($a>0$). Hallar el valor de $a$.`]],
    i: 'Cortes en x = 1 y x = 5. En b) conviene integrar respecto de y.',
    s: [
      ['a', [t`$\int_1^5\left(\sqrt{x-1}-\frac{x-1}{2}\right)dx = \left[\frac23(x-1)^{3/2}-\frac{(x-1)^2}{4}\right]_1^5 = \frac{16}3-4$.`], t`$\frac43\ u^2$`],
      ['b', [t`En $y\in[0,2]$, $x$ va de $1+y^2$ a $1+2y$. $\int_0^a(2y-y^2)dy = a^2-\frac{a^3}3 = \frac23$.`, t`$a^3-3a^2+2 = (a-1)(a^2-2a-2) = 0$; la única solución en $(0,2)$ es $a=1$.`], t`$a = 1$`]
    ],
    d: ['Integrar sin hallar los puntos de corte.', 'No descartar las soluciones fuera del recinto.'] },

  { n: 3, f: 'Septiembre 2001', t: 'areas',
    e: t`Dada la curva $y = x^2+a$:`,
    p: [['b', 'Para a = 1, hallar el área del recinto limitado por la curva y las tangentes a la curva en los puntos (1, 2) y (−1, 2).']],
    i: t`Las tangentes son $y = 2x$ e $y = -2x$ y se cortan en el origen.`,
    s: [['b', [t`Por simetría: $2\int_0^1\left(x^2+1-2x\right)dx = 2\int_0^1(x-1)^2dx = 2\cdot\frac13$.`], t`$\frac23\ u^2$`]],
    d: ['No dividir el recinto donde cambia la tangente que lo limita.'] },

  { n: 4, f: 'Junio 2002', t: 'primitivas',
    e: t`Dada la función $F(x) = \int_0^x(t^2-1)e^{-t^2}dt$, definida para todo $x\in\mathbb R$:`,
    p: [['a', "Calcular F′(x), estudiar el crecimiento de F(x) y hallar las abscisas de sus máximos y mínimos relativos."], ['b', "Calcular F″(x), estudiar la concavidad y convexidad de F(x) y hallar las abscisas de sus puntos de inflexión."]],
    i: 'Teorema fundamental del cálculo: no hay que calcular la integral.',
    s: [
      ['a', [t`$F'(x) = (x^2-1)e^{-x^2}$: crece en $(-\infty,-1)\cup(1,\infty)$, decrece en $(-1,1)$.`], 'Máximo en x = −1; mínimo en x = 1'],
      ['b', [t`$F''(x) = 2x(2-x^2)e^{-x^2}$: $\cup$ en $(-\infty,-\sqrt2)\cup(0,\sqrt2)$, $\cap$ en $(-\sqrt2,0)\cup(\sqrt2,\infty)$.`], t`Inflexión en $x = -\sqrt2,\ 0,\ \sqrt2$`]
    ],
    d: ['Intentar calcular la integral en lugar de usar el teorema fundamental.'] },

  { n: 5, f: 'Junio 2002', t: 'primitivas',
    e: t`Calcular $\displaystyle\int\frac{\cos x}{\sin^3x}\,dx$.`,
    i: t`Tipo potencia: $\int u^{-3}u'\,dx$.`,
    s: [['', [t`$u = \sin x$: $\int u^{-3}du = \frac{u^{-2}}{-2}$.`], t`$-\dfrac{1}{2\sin^2x}+C$`]],
    d: ['Olvidar la constante de integración.'] },

  { n: 6, f: 'Junio 2002', t: 'areas',
    p: [['a', 'Enunciar la regla de Barrow.'], ['b', t`Hallar el área del recinto limitado por las parábolas $y = x^2$, $y = \frac{x^2}{2}$ y la recta $y = 2x$.`]],
    i: 'El techo del recinto cambia en x = 2.',
    s: [
      ['a', [t`Si $f$ es continua en $[a,b]$ y $F$ es primitiva de $f$: $\int_a^bf = F(b)-F(a)$.`]],
      ['b', [t`$\int_0^2\frac{x^2}{2}dx + \int_2^4\left(2x-\frac{x^2}2\right)dx = \frac43+\frac83$.`], t`$4\ u^2$`]
    ],
    d: ['Integrar entre 0 y 4 sin cambiar la función de arriba.'] },

  { n: 7, f: 'Septiembre 2002', t: 'primitivas',
    e: t`Calcular $\displaystyle\int\frac{x}{\sqrt{1+2x^2}}\,dx$.`,
    i: t`Ajustar la derivada de $1+2x^2$ (que es $4x$).`,
    s: [['', [t`$\frac14\int4x(1+2x^2)^{-1/2}dx = \frac14\cdot2(1+2x^2)^{1/2}$.`], t`$\frac12\sqrt{1+2x^2}+C$`]],
    d: ['Ajustar mal la constante multiplicativa.'] },

  { n: 8, f: 'Septiembre 2002', t: 'areas',
    e: t`La gráfica de la función $y = \cos x$ en el intervalo $[0,\pi/2]$ determina con los ejes un recinto que queda dividido en dos partes por la gráfica de la función $y = \sin x$. Determinar el área de cada una de esas partes.`,
    i: 'Área total 1; las curvas se cortan en π/4.',
    s: [['', [t`Parte entre $\cos x$ y $\sin x$: $\int_0^{\pi/4}(\cos x-\sin x)dx = \sqrt2-1$.`, t`La otra: $1-(\sqrt2-1) = 2-\sqrt2$.`], t`$\sqrt2-1$ y $2-\sqrt2$`]],
    d: ['No identificar bien las dos partes.'] },

  { n: 9, f: 'Junio 2003', t: 'areas',
    e: t`Hallar el área de la región limitada por la curva $y = x^2$ y la recta $y = 2x+3$.`,
    i: 'Cortes en −1 y 3; la recta queda arriba.',
    s: [['', [t`$\int_{-1}^3(2x+3-x^2)dx = \left[x^2+3x-\frac{x^3}3\right]_{-1}^3 = 9+\frac53$.`], t`$\frac{32}{3}\ u^2$`]],
    d: ['Restar las funciones en orden contrario.'] },

  { n: 10, f: 'Junio 2003', t: 'areas',
    e: t`Dada la función $f(x) = \dfrac{x}{x^2+1}$, hallar:`,
    p: [['b', 'El área de la región limitada por la gráfica de f, el eje OX y las rectas x = −1, x = 1.']],
    i: 'Función impar que cambia de signo en 0.',
    s: [['b', [t`$2\int_0^1\frac{x}{x^2+1}dx = \ln(x^2+1)\Big|_0^1$.`], t`$\ln2\ u^2$`]],
    d: ['Integrar de −1 a 1 y obtener 0.'] },

  { n: 11, f: 'Septiembre 2003', t: 'areas',
    e: t`Calcular el área de la región limitada por la gráfica de la función $f(x) = (x-2)^2(x+2)$, el eje OX y las rectas $x=-3$, $x=2$.`,
    i: 'Negativa en (−3, −2) y positiva en (−2, 2).',
    s: [['', [t`$F(x) = \frac{x^4}4-\frac{2x^3}3-2x^2+8x$.`, t`$\left|\int_{-3}^{-2}f\right| = \frac{131}{12}$; $\int_{-2}^2f = \frac{64}{3}$.`], t`$\frac{129}{4}\ u^2$`]],
    d: ['No separar el tramo negativo.'] },

  { n: 12, f: 'Septiembre 2003', t: 'areas',
    p: [['b', t`Calcular el área comprendida por la curva $y = 2\cos x$ y la recta $y = 1$ en el intervalo $\left[-\frac\pi2,\frac\pi2\right]$.`]],
    i: t`Se cortan en $x = \pm\frac\pi3$; la posición relativa cambia.`,
    s: [['b', [
      t`Por simetría: $2\left[\int_0^{\pi/3}(2\cos x-1)dx + \int_{\pi/3}^{\pi/2}(1-2\cos x)dx\right]$.`,
      t`$= 2\left[\left(\sqrt3-\frac\pi3\right)+\left(\frac\pi6-2+\sqrt3\right)\right]$.`,
      t`(Si solo se considera el recinto cerrado donde $2\cos x\ge1$, el área es $2\sqrt3-\frac{2\pi}3\approx1{,}370$.)`
    ], t`$4\sqrt3-\frac\pi3-4\approx1{,}881\ u^2$`]],
    d: ['No dividir el intervalo en los puntos de corte.'] },

  { n: 13, f: 'Junio 2004', t: 'areas',
    e: t`Sea la función $y = 2e^{-2|x|}$.`,
    p: [['b', 'Calcúlese el área de la región plana comprendida entre la gráfica de la función y las rectas x = 1 y x = −1.']],
    i: 'Función par y positiva: el doble de la integral en [0, 1].',
    s: [['b', [t`$2\int_0^12e^{-2x}dx = 2\left[-e^{-2x}\right]_0^1$.`], t`$2(1-e^{-2})\approx1{,}729\ u^2$`]],
    d: ['Integrar e^(−2|x|) sin separar en trozos.'] },

  { n: 14, f: 'Junio 2004', t: 'primitivas',
    e: t`De todas las primitivas de la función $f(x) = 2\tan(x)\sec^2(x)$, hállese la que pasa por el punto $P\left(\frac\pi4,1\right)$.`,
    i: t`$\sec^2x$ es la derivada de $\tan x$: tipo $u\,u'$.`,
    s: [['', [t`$\int2\tan x\sec^2x\,dx = \tan^2x+C$.`, t`$\tan^2\frac\pi4+C = 1\Rightarrow C = 0$.`], t`$F(x) = \tan^2x$`]],
    d: ['No reconocer sec²x como derivada de tan x.'] },

  { n: 15, f: 'Junio 2004', t: 'parametros',
    e: t`Sea $f(x) = x^3+ax^2+bx+c$. Determínense $a$, $b$ y $c$ de modo que $f(x)$ tenga un extremo relativo en $x=0$, la recta tangente a la gráfica de $f(x)$ en $x=1$ sea paralela a la recta $y-4x = 0$, y el área comprendida por la gráfica de $f(x)$, el eje OX y las rectas $x=0$, $x=1$, sea igual a 1.`,
    i: 'f′(0) = 0, f′(1) = 4 y la integral en [0, 1] igual a 1 (comprobando el signo).',
    s: [['', [t`$f'(0) = b = 0$; $f'(1) = 3+2a = 4\Rightarrow a = \frac12$.`, t`$\int_0^1\left(x^3+\frac{x^2}2+c\right)dx = \frac14+\frac16+c = 1\Rightarrow c = \frac7{12}$.`, t`Con $c>0$, $f>0$ en $[0,1]$, así que la integral es el área.`], t`$a = \frac12,\ b = 0,\ c = \frac7{12}$`]],
    d: ['Igualar integral y área sin comprobar el signo de f.'] },

  { n: 16, f: 'Junio 2004', t: 'primitivas',
    e: t`Calcúlese $\displaystyle\int\frac{(x-1)^2}{\sqrt x}\,dx$.`,
    i: t`Desarrollar el cuadrado y dividir entre $x^{1/2}$.`,
    s: [['', [t`$\int\left(x^{3/2}-2x^{1/2}+x^{-1/2}\right)dx$.`], t`$\frac25x^{5/2}-\frac43x^{3/2}+2\sqrt x+C$`]],
    d: ['Errores con los exponentes fraccionarios.'] },

  { n: 17, f: 'Septiembre 2004', t: 'areas',
    e: t`Hállese el área del recinto limitado por las parábolas de ecuaciones respectivas $y = 6x-x^2$ e $y = x^2-2x$.`,
    i: 'Cortes en x = 0 y x = 4.',
    s: [['', [t`$\int_0^4\left(6x-x^2-x^2+2x\right)dx = \left[4x^2-\frac{2x^3}3\right]_0^4 = 64-\frac{128}{3}$.`], t`$\frac{64}{3}\ u^2$`]],
    d: ['No comprobar qué parábola está arriba.'] },

  { n: 18, f: 'Septiembre 2004', t: 'primitivas',
    p: [['a', t`Dada la función $f:[1,e]\to\mathbb R$ definida por $f(x) = \frac1x+\ln x$, determínese de entre todas las rectas tangentes a la gráfica de $f$ la que tiene máxima pendiente. Escríbase la ecuación de dicha recta.`], ['b', 'Calcúlese una función primitiva de f(x) que pase por el punto P(e, 2).']],
    i: 'a) Maximizar f′ (como el ejercicio 25 del otro dosier). b) Primitiva e imponer el punto.',
    s: [
      ['a', [t`Máximo de $f'(x) = \frac{x-1}{x^2}$ en $x=2$, pendiente $\frac14$.`], t`$y = \frac x4+\ln2$`],
      ['b', [t`$F(x) = \ln x + x\ln x - x + C$; $F(e) = 1+C = 2$.`], t`$F(x) = \ln x + x\ln x - x + 1$`]
    ],
    d: ['Olvidar integrar ln x por partes.'] },

  { n: 19, f: 'Septiembre 2004', t: 'areas',
    e: t`Hállese el área limitada por las gráficas de las funciones $y = 3x-x^2$, $y = 2x-2$.`,
    i: 'Cortes en −1 y 2.',
    s: [['', [t`$\int_{-1}^2(-x^2+x+2)dx = \left[-\frac{x^3}3+\frac{x^2}2+2x\right]_{-1}^2 = \frac{10}3+\frac76$.`], t`$\frac92\ u^2$`]],
    d: ['Errores de signo al evaluar en −1.'] },

  { n: 20, f: 'Junio 2005', t: 'areas',
    p: [['a', t`Calcúlense los intervalos de crecimiento y decrecimiento de la función $f(x) = e^{1-x^2}$, sus extremos relativos, puntos de inflexión y asíntotas.`], ['b', t`Esbócese la gráfica de $f$ y calcúlese $\int_1^3xf(x)\,dx$.`]],
    i: t`$xe^{1-x^2}$ es casi la derivada de $e^{1-x^2}$.`,
    s: [
      ['a', [t`Máximo $(0,e)$; inflexión en $\left(\pm\frac{\sqrt2}2,\sqrt e\right)$; asíntota $y=0$.`]],
      ['b', [t`$\left[-\frac12e^{1-x^2}\right]_1^3 = \frac12-\frac12e^{-8}$.`], t`$\frac12(1-e^{-8})$`]
    ],
    d: ['Olvidar el signo menos al ajustar la derivada del exponente.'] },

  { n: 21, f: 'Junio 2005', t: 'areas',
    e: t`Hállese el área del recinto limitado por las gráficas de las funciones $y = x^2$, $y = \frac{x^2}{2}$, $y = 2x$.`,
    i: 'Igual que el ejercicio 6.',
    s: [['', [t`$\int_0^2\frac{x^2}2dx+\int_2^4\left(2x-\frac{x^2}2\right)dx$.`], t`$4\ u^2$`]],
    d: ['No dibujar el recinto antes de integrar.'] },

  { n: 22, f: 'Septiembre 2005', t: 'areas',
    p: [['a', t`Estúdiese la derivabilidad de $f(x) = \begin{cases}\ln(1+x^2) & x>0\\ x^2 & x\le0\end{cases}$, sus intervalos de crecimiento y decrecimiento y sus puntos de inflexión. Esbócese su gráfica.`], ['b', 'Calcúlese el área delimitada por la gráfica de f(x) y las rectas x = −1, x = 1, y = 0.']],
    i: t`$\int\ln(1+x^2)dx$ por partes.`,
    s: [
      ['a', [t`Derivable en $\mathbb R$; mínimo $(0,0)$; inflexión $(1,\ln2)$.`]],
      ['b', [t`$\int_{-1}^0x^2dx = \frac13$.`, t`$\int_0^1\ln(1+x^2)dx = \left[x\ln(1+x^2)-2x+2\arctan x\right]_0^1 = \ln2-2+\frac\pi2$.`], t`$\frac13+\ln2-2+\frac\pi2\approx0{,}597\ u^2$`]
    ],
    d: [t`En la integración por partes, no hacer la división $\frac{2x^2}{1+x^2} = 2-\frac{2}{1+x^2}$.`] },

  { n: 23, f: 'Septiembre 2005', t: 'optimizacion',
    e: t`Sea $P(a,\sin a)$ un punto de la gráfica de la función $f(x) = \sin x$ en el intervalo $[0,\pi]$. Sea $r_P$ la recta tangente a dicha gráfica en el punto $P$ y $A_P$ el área de la región determinada por las rectas $r_P$, $x=0$, $x=\pi$, $y=0$. Calcúlese el punto $P$ para el cual el área $A_P$ es mínima. (Nota: puede asumirse, sin demostrar, que la recta $r_P$ se mantiene por encima del eje OX entre 0 y π.)`,
    i: 'El área bajo una recta en [0, π] es π por su valor en el punto medio.',
    s: [['', [
      t`$r_P: y = \sin a + \cos a\,(x-a)$. $A(a) = \pi\left[\sin a + \cos a\left(\frac\pi2-a\right)\right]$.`,
      t`$A'(a) = -\pi\sin a\left(\frac\pi2-a\right)$: negativa en $(0,\frac\pi2)$, positiva en $(\frac\pi2,\pi)$.`
    ], t`$P\left(\frac\pi2,1\right)$, con $A_P = \pi$`]],
    d: ['Plantear el área con una integral y no simplificar.'] },

  { n: 24, f: 'Septiembre 2005', t: 'primitivas',
    e: t`Calcúlese $\displaystyle\int\frac{1}{x^2+4x+13}\,dx$.`,
    i: t`Completar cuadrados: $(x+2)^2+9$.`,
    s: [['', [t`$\int\frac{dx}{(x+2)^2+9} = \frac13\int\frac{dx/3}{\left(\frac{x+2}{3}\right)^2+1}$.`], t`$\frac13\arctan\frac{x+2}{3}+C$`]],
    d: ['Intentar descomponer en fracciones simples (no hay raíces reales).'] },

  { n: 25, f: 'Junio 2006', t: 'areas',
    e: t`Hállese el área del recinto limitado por la parábola $y = -x^2$ y la recta $y = 2x-3$.`,
    i: 'Cortes en −3 y 1.',
    s: [['', [t`$\int_{-3}^1(-x^2-2x+3)dx = \left[-\frac{x^3}3-x^2+3x\right]_{-3}^1 = \frac53+9$.`], t`$\frac{32}{3}\ u^2$`]],
    d: ['Errores al evaluar en −3.'] },

  { n: 26, f: 'Junio 2006', t: 'areas',
    e: t`Dada la función $f(x) = \dfrac{x-1}{x+1}$, se pide:`,
    p: [['a', 'Determínense los intervalos de crecimiento y decrecimiento, los de concavidad y convexidad, los puntos de inflexión y las asíntotas de f. Esbócese su gráfica.'], ['b', 'Calcúlese el área de la región limitada por dicha gráfica y las rectas x = 0, y = 0.']],
    i: t`$f = 1-\frac{2}{x+1}$; negativa entre 0 y 1.`,
    s: [
      ['a', [t`Creciente en cada intervalo; $\cup$ en $(-\infty,-1)$, $\cap$ en $(-1,\infty)$; asíntotas $x=-1$, $y=1$.`]],
      ['b', [t`$-\int_0^1\left(1-\frac2{x+1}\right)dx = -\left[x-2\ln(x+1)\right]_0^1$.`], t`$2\ln2-1\approx0{,}386\ u^2$`]
    ],
    d: ['No darse cuenta de que la función es negativa en [0, 1].'] },

  { n: 27, f: 'Septiembre 2006', t: 'areas',
    e: t`Calcúlese el área del recinto limitado por la curva de ecuación $y = x^3-3x^2+2x$ y por la recta tangente a dicha curva en el punto $x=0$.`,
    i: t`Tangente $y = 2x$; la diferencia es $x^2(x-3)$.`,
    s: [['', [t`Cortes en $0$ y $3$; la recta queda arriba.`, t`$\int_0^3(3x^2-x^3)dx = 27-\frac{81}4$.`], t`$\frac{27}{4}\ u^2$`]],
    d: ['Olvidar hallar el segundo punto de corte.'] },

  { n: 28, f: 'Septiembre 2006', t: 'areas',
    e: t`Sea $f(x) = \dfrac{4-2x^2}{x}$.`,
    p: [['a', 'Determínese el dominio de f, sus asíntotas, simetrías y máximos y mínimos relativos. Esbócese su gráfica.'], ['b', t`Calcúlese $\int_1^{\sqrt2}f(x)\ln(x)\,dx$.`]],
    i: t`$f(x)\ln x = \frac{4\ln x}{x}-2x\ln x$.`,
    s: [
      ['a', [t`Impar; asíntotas $x=0$ e $y=-2x$; decreciente, sin extremos.`]],
      ['b', [t`Primitiva: $2\ln^2x - x^2\ln x + \frac{x^2}2$.`, t`Barrow: $\left(\frac{\ln^22}{2}-\ln2+1\right)-\frac12$.`], t`$\frac12(\ln2-1)^2\approx0{,}047$`]
    ],
    d: [t`Evaluar mal $\ln\sqrt2 = \frac{\ln2}2$.`] },

  { n: 29, f: 'Junio 2007', t: 'areas',
    e: t`Sea la función $f(x) = \dfrac{x}{x^2-1}$.`,
    p: [['a', 'Hallar los intervalos de crecimiento y decrecimiento, los de concavidad y convexidad, los puntos de inflexión y las asíntotas. Esbozar su gráfica.'], ['b', 'Calcular el área de la región limitada por dicha gráfica y las rectas x = 4, x = 2.']],
    i: t`En $[2,4]$, $f>0$; primitiva $\frac12\ln|x^2-1|$.`,
    s: [
      ['a', [t`Decreciente; inflexión $(0,0)$; asíntotas $x=\pm1$, $y=0$.`]],
      ['b', [t`$\frac12\left[\ln(x^2-1)\right]_2^4 = \frac12(\ln15-\ln3)$.`], t`$\frac12\ln5\approx0{,}805\ u^2$`]
    ],
    d: ['Olvidar el factor 1/2.'] },

  { n: 30, f: 'Junio 2007', t: 'areas',
    e: t`Hallar el área del recinto limitado por las curvas de ecuaciones $y = x^2-4$, $y = 3x-6$.`,
    i: 'Cortes en 1 y 2.',
    s: [['', [t`$\int_1^2(-x^2+3x-2)dx$.`], t`$\frac16\ u^2$`]],
    d: ['Errores con fracciones al aplicar Barrow.'] },

  { n: 31, f: 'Septiembre 2007', t: 'areas',
    e: t`Calcular el área del recinto limitado por la curva de ecuación $y = \ln x$, el eje OX y las rectas $x=1$ y $x=2$.`,
    i: t`$\int\ln x\,dx = x\ln x - x$ (por partes).`,
    s: [['', [t`$[x\ln x-x]_1^2 = (2\ln2-2)-(-1)$.`], t`$2\ln2-1\approx0{,}386\ u^2$`]],
    d: ['No saber integrar ln x.'] },

  { n: 32, f: 'Septiembre 2007', t: 'areas',
    e: t`Sea la función $f(x) = \dfrac{x}{x^2+4}$. Se pide hallar:`,
    p: [['a', 'Los intervalos de crecimiento y decrecimiento de f, los máximos y mínimos relativos y las asíntotas. Esbozar su gráfica.'], ['b', 'El área de la región limitada por la gráfica de f, el eje OX y las rectas x = −2, x = 2.']],
    i: 'Impar: el doble de la integral en [0, 2].',
    s: [
      ['a', [t`Máximo $(2,\frac14)$, mínimo $(-2,-\frac14)$; asíntota $y=0$.`]],
      ['b', [t`$2\cdot\frac12\ln(x^2+4)\Big|_0^2 = \ln8-\ln4$.`], t`$\ln2\ u^2$`]
    ],
    d: ['Integrar entre −2 y 2 directamente.'] },

  { n: 33, f: 'Junio 2008', t: 'primitivas',
    e: t`Sea $f(x) = \dfrac{\ln x}{x^2}$ con $x\in(0,+\infty)$. Se pide:`,
    p: [['a', 'Calcular los intervalos de crecimiento y decrecimiento, los extremos relativos y las asíntotas. Esbozar su gráfica.'], ['b', t`Calcular $\int f(x)\,dx$.`]],
    i: t`Partes con $u = \ln x$, $dv = x^{-2}dx$.`,
    s: [
      ['a', [t`Máximo $\left(\sqrt e,\frac1{2e}\right)$; asíntotas $x=0$, $y=0$.`]],
      ['b', [t`$-\frac{\ln x}{x}+\int\frac1{x^2}dx$.`], t`$-\dfrac{\ln x+1}{x}+C$`]
    ],
    d: ['Elegir mal u y dv en la integración por partes.'] },

  { n: 34, f: 'Junio 2008', t: 'areas',
    e: t`Dada $f(x) = \begin{cases}\dfrac{\sin(x^2)}{x} & x>0\\ x^2-2x & x\le0\end{cases}$, se pide:`,
    p: [['a', 'Estudiar la continuidad y derivabilidad de la función f(x).'], ['b', t`Calcular $\int_{\sqrt\pi}^{\sqrt{2\pi}}x^2f(x)\,dx$.`]],
    i: t`En ese intervalo $x^2f(x) = x\sin(x^2)$.`,
    s: [
      ['a', ['Continua en ℝ; no derivable en 0 (derivadas laterales −2 y 1).']],
      ['b', [t`$\int x\sin(x^2)dx = -\frac12\cos(x^2)$. Barrow: $-\frac12(\cos2\pi-\cos\pi)$.`], '−1']
    ],
    d: ['Usar el trozo equivocado (el intervalo está en x > 0).'] },

  { n: 35, f: 'Septiembre 2008', t: 'primitivas',
    e: t`Calcular $\displaystyle\int\frac{dx}{x(x+1)}$.`,
    i: 'Fracciones simples.',
    s: [['', [t`$\frac{1}{x(x+1)} = \frac1x-\frac1{x+1}$.`], t`$\ln\left|\dfrac{x}{x+1}\right|+C$`]],
    d: ['Olvidar los valores absolutos.'] },

  { n: 36, f: 'Septiembre 2008', t: 'primitivas',
    e: t`Calcular $\displaystyle\int\frac{dx}{\sqrt{9-(x-1)^2}}$.`,
    i: 'Tipo arcoseno.',
    s: [['', [t`$\int\frac{dx/3}{\sqrt{1-\left(\frac{x-1}3\right)^2}}$.`], t`$\arcsin\dfrac{x-1}{3}+C$`]],
    d: ['No sacar el 3 de la raíz correctamente.'] },

  { n: 37, f: 'Junio 2009', t: 'areas',
    e: t`Sea la función $f(x) = |x^2-x-2|$.`,
    p: [['a', 'Hallar los intervalos de crecimiento y decrecimiento, los de concavidad y convexidad y esbozar su gráfica.'], ['c', 'Calcular el área de la región limitada por dicha gráfica, el eje OX y las rectas x = −2, x = 0.']],
    i: 'Separar en x = −1, donde cambia la expresión.',
    s: [
      ['a', [t`Decrece en $(-\infty,-1)\cup(\frac12,2)$, crece en $(-1,\frac12)\cup(2,\infty)$.`]],
      ['c', [t`$\int_{-2}^{-1}(x^2-x-2)dx = \frac{11}6$ y $\int_{-1}^0(-x^2+x+2)dx = \frac76$.`], t`$3\ u^2$`]
    ],
    d: ['Integrar x² − x − 2 en todo el intervalo sin el valor absoluto.'] },

  { n: 38, f: 'Junio 2009', t: 'primitivas',
    e: t`Calcular $\displaystyle\int\frac{1}{1-x^2}\,dx$.`,
    i: 'Fracciones simples.',
    s: [['', [t`$\frac1{1-x^2} = \frac12\left(\frac1{1-x}+\frac1{1+x}\right)$.`], t`$\frac12\ln\left|\dfrac{1+x}{1-x}\right|+C$`]],
    d: [t`Signo en $\int\frac{dx}{1-x} = -\ln|1-x|$.`] },

  { n: 39, f: 'Junio 2009', t: 'parametros',
    e: t`Calcular los valores de $a$ para los cuales el área comprendida entre la gráfica de la función $y = -x^2+a^4$ y el eje OX es de $\frac{256}{3}$ unidades de superficie.`,
    i: t`Cortes en $\pm a^2$.`,
    s: [['', [t`$\int_{-a^2}^{a^2}(a^4-x^2)dx = \frac43a^6$.`, t`$\frac43a^6 = \frac{256}3\Rightarrow a^6 = 64$.`], t`$a = \pm2$`]],
    d: ['Olvidar la solución negativa.'] },

  { n: 40, f: 'Septiembre 2009', t: 'areas',
    e: t`Sea la función $f(x) = \dfrac{x^3}{x^2+1}$.`,
    p: [['a', 'Hallar su dominio, intervalos de crecimiento y decrecimiento, extremos relativos, intervalos de concavidad y convexidad, puntos de inflexión y asíntotas. Esbozar su gráfica.'], ['b', t`Calcular el valor de $\int_0^1f(x)\,dx$.`]],
    i: t`$f = x-\frac{x}{x^2+1}$.`,
    s: [
      ['a', [t`Creciente; inflexión en $0$ y $\pm\sqrt3$; oblicua $y=x$.`]],
      ['b', [t`$\left[\frac{x^2}2-\frac12\ln(x^2+1)\right]_0^1$.`], t`$\frac12-\frac12\ln2\approx0{,}153$`]
    ],
    d: ['No hacer la división polinómica.'] },

  { n: 41, f: 'Septiembre 2009', t: 'areas',
    e: t`Sea la función $f(x) = \sin(x)+\cos(x)$, definida en el intervalo $[0,2\pi]$.`,
    p: [['a', 'Hallar los intervalos de crecimiento y decrecimiento, y los extremos relativos. Esbozar su gráfica.'], ['b', t`Calcular el área del recinto limitado por la gráfica de $f$ y las rectas de ecuaciones $x=0$, $x=\frac\pi4$ e $y=2$.`]],
    i: t`En $[0,\frac\pi4]$, $f\le\sqrt2<2$: la recta queda arriba.`,
    s: [
      ['a', [t`Máximo $(\frac\pi4,\sqrt2)$, mínimo $(\frac{5\pi}4,-\sqrt2)$.`]],
      ['b', [t`$\int_0^{\pi/4}(2-\sin x-\cos x)dx = \left[2x+\cos x-\sin x\right]_0^{\pi/4}$.`], t`$\frac\pi2-1\approx0{,}571\ u^2$`]
    ],
    d: ['Integrar f en lugar de la diferencia con y = 2.'] },

  { n: 42, f: 'Septiembre 2009', t: 'primitivas',
    e: t`Calcular $\displaystyle\int\frac{dx}{(1+x)\sqrt x}$.`,
    i: t`Cambio $t = \sqrt x$.`,
    s: [['', [t`$x = t^2$, $dx = 2t\,dt$: $\int\frac{2t}{(1+t^2)t}dt = 2\arctan t$.`], t`$2\arctan\sqrt x+C$`]],
    d: ['Olvidar deshacer el cambio.'] },

  { n: 43, f: 'Junio 2010 (General)', t: 'areas',
    p: [['a', t`Dadas las funciones $f(x) = \ln(x)$ y $g(x) = 1-2x$, hallar el área del recinto plano limitado por las rectas $x=1$, $x=2$ y las gráficas de $f(x)$ y $g(x)$.`]],
    i: 'En [1, 2], ln x ≥ 0 > 1 − 2x.',
    s: [['a', [t`$\int_1^2(\ln x-1+2x)dx = \left[x\ln x-2x+x^2\right]_1^2$.`], t`$2\ln2+1\approx2{,}386\ u^2$`]],
    d: ['No comprobar qué función está por encima.'] },

  { n: 44, f: 'Junio 2010 (General)', t: 'primitivas',
    p: [['b', t`Calcular $\displaystyle\int\frac{\cos(x)}{1+\sin^2(x)}\,dx$.`]],
    i: t`Tipo arcotangente con $u = \sin x$.`,
    s: [['b', [t`$\int\frac{u'}{1+u^2}dx$.`], t`$\arctan(\sin x)+C$`]],
    d: ['Confundirla con un logaritmo.'] },

  { n: 45, f: 'Junio 2010 (Específico)', t: 'areas',
    e: t`Dada la función $f(x) = \dfrac{x+1}{x-1}$, se pide:`,
    p: [['b', t`Calcular el área de la región limitada por la gráfica de la función $g(x) = \frac{f(x)}{x}$, el eje OX y las rectas $x=2$, $x=4$.`]],
    i: t`$g(x) = \frac{x+1}{x(x-1)} = -\frac1x+\frac2{x-1}$, positiva en $[2,4]$.`,
    s: [['b', [t`$\left[-\ln x+2\ln(x-1)\right]_2^4 = (-\ln4+2\ln3)+\ln2$.`], t`$\ln\frac92\approx1{,}504\ u^2$`]],
    d: ['Errores en la descomposición en fracciones simples.'] },

  { n: 46, f: 'Junio 2010 (Específico)', t: 'areas',
    e: t`Calcular la siguiente integral: $\displaystyle\int_{-1}^2\left|x^2-3x+2\right|dx$.`,
    i: 'Raíces 1 y 2: positiva en [−1, 1], negativa en [1, 2].',
    s: [['', [t`$\int_{-1}^1(x^2-3x+2)dx = \frac{14}3$ y $\int_1^2-(x^2-3x+2)dx = \frac16$.`], t`$\frac{29}{6}$`]],
    d: ['Quitar el valor absoluto sin estudiar el signo.'] },

  { n: 47, f: 'Septiembre 2010 (General)', t: 'primitivas',
    e: t`Determinar la función $f$ tal que $f'(x) = \dfrac{x^4+x+1}{x^2+x}$ y con $f(1) = 2$.`,
    i: 'División polinómica y fracciones simples.',
    s: [['', [
      t`$\frac{x^4+x+1}{x^2+x} = x^2-x+1+\frac{1}{x(x+1)} = x^2-x+1+\frac1x-\frac1{x+1}$.`,
      t`$f(x) = \frac{x^3}3-\frac{x^2}2+x+\ln|x|-\ln|x+1|+C$.`,
      t`$f(1) = \frac56-\ln2+C = 2\Rightarrow C = \frac76+\ln2$.`
    ], t`$f(x) = \frac{x^3}3-\frac{x^2}2+x+\ln\left|\frac{x}{x+1}\right|+\frac76+\ln2$`]],
    d: ['Errores en la división de polinomios.'] },

  { n: 48, f: 'Septiembre 2010 (General)', t: 'areas',
    e: t`Determinar el área limitada por la parábola de ecuación $y^2 = x$ y la recta de ecuación $y = x-2$.`,
    i: 'Integrar respecto de y: x = y² y x = y + 2.',
    s: [['', [t`Cortes: $y^2 = y+2\Rightarrow y = -1,\ 2$.`, t`$\int_{-1}^2(y+2-y^2)dy$.`], t`$\frac92\ u^2$`]],
    d: [t`Integrar en $x$ usando solo $y = \sqrt x$ y olvidar la rama negativa.`] },

  { n: 49, f: 'Septiembre 2010 (Específico)', t: 'areas',
    e: t`Calcular $\displaystyle\int_1^e\frac{1+\ln(x^3)+(\ln x)^2}{x(1+\ln x)}\,dx$.`,
    i: t`$\ln x^3 = 3\ln x$ y cambio $t = \ln x$.`,
    s: [['', [t`$\int_0^1\frac{t^2+3t+1}{t+1}dt = \int_0^1\left(t+2-\frac1{t+1}\right)dt$.`, t`$\left[\frac{t^2}2+2t-\ln(t+1)\right]_0^1$.`], t`$\frac52-\ln2\approx1{,}807$`]],
    d: ['Olvidar cambiar los límites de integración.'] },

  { n: 50, f: 'Septiembre 2010 (Específico)', t: 'primitivas',
    e: t`De $f:\mathbb R\to\mathbb R$ se sabe que $f''(x) = x^2+2x+2$ y que su gráfica tiene tangente horizontal en el punto $P(1,2)$. Hallar la expresión de $f$.`,
    i: 'Integrar dos veces; f′(1) = 0 y f(1) = 2.',
    s: [['', [
      t`$f'(x) = \frac{x^3}3+x^2+2x+C_1$; $f'(1) = 0\Rightarrow C_1 = -\frac{10}3$.`,
      t`$f(x) = \frac{x^4}{12}+\frac{x^3}3+x^2-\frac{10}3x+C_2$; $f(1) = 2\Rightarrow C_2 = \frac{47}{12}$.`
    ], t`$f(x) = \frac{x^4}{12}+\frac{x^3}{3}+x^2-\frac{10x}{3}+\frac{47}{12}$`]],
    d: ['Usar una sola constante de integración.'] }
]);
})();

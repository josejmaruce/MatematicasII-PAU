(function () {
const t = String.raw;

M2.listar('cd', [
  { n: 1, f: 'Junio 2000', t: 'tangente',
    e: t`Calcular, simplificando el resultado todo lo posible, la derivada de la función $f(x) = \ln\dfrac{1-\cos x}{1+\cos x}$.`,
    i: 'Separar el logaritmo del cociente en una resta antes de derivar; así cada término es sencillo.',
    s: [['', [
      t`$f(x) = \ln(1-\cos x) - \ln(1+\cos x)$.`,
      t`$f'(x) = \dfrac{\sin x}{1-\cos x} + \dfrac{\sin x}{1+\cos x} = \dfrac{\sin x\,(1+\cos x) + \sin x\,(1-\cos x)}{1-\cos^2x}$.`,
      t`$= \dfrac{2\sin x}{\sin^2 x}$.`
    ], t`$f'(x) = \dfrac{2}{\sin x}$`]],
    d: ['Derivar el cociente sin separar el logaritmo y perderse en las cuentas.', t`Signos: $(\ln(1+\cos x))' = \dfrac{-\sin x}{1+\cos x}$.`, t`No usar $1-\cos^2x = \sin^2x$ para simplificar.`] },

  { n: 2, f: 'Junio 2001', t: 'limites',
    e: t`Calcular $\displaystyle\lim_{x\to0}\frac{e^{x^2}-1}{\cos x-1}$.`,
    i: t`Indeterminación $\frac00$: L'Hôpital (dos veces) o infinitésimos equivalentes.`,
    s: [['', [
      t`Es $\frac00$. Con infinitésimos: $e^{x^2}-1\sim x^2$ y $\cos x - 1\sim -\frac{x^2}{2}$.`,
      t`$\displaystyle\lim_{x\to0}\frac{x^2}{-x^2/2} = -2$. (Con L'Hôpital: $\frac{2xe^{x^2}}{-\sin x}$ y otra vez $\frac{2e^{x^2}+4x^2e^{x^2}}{-\cos x}\to-2$.)`
    ], t`$-2$`]],
    d: ['No indicar el tipo de indeterminación.', t`Derivar mal $e^{x^2}$ (olvidar el factor $2x$).`] },

  { n: 3, f: 'Septiembre 2001', t: 'tangente',
    e: t`Dada la curva $y = x^2 + a$:`,
    p: [['a', 'Calcular algún valor de a para que las tangentes a la curva en los puntos de abscisa de valor absoluto uno pasen por el origen de coordenadas.']],
    i: t`Escribir las tangentes en $x=1$ y $x=-1$ e imponer que el punto $(0,0)$ las cumpla.`,
    s: [['a', [
      t`En $x=1$: punto $(1,1+a)$, pendiente $y'(1)=2$. Tangente: $y = (1+a) + 2(x-1)$.`,
      t`Pasa por el origen: $0 = 1+a-2\Rightarrow a = 1$.`,
      t`En $x=-1$: $y = (1+a) - 2(x+1)$; con $(0,0)$: $0 = 1+a-2$, de nuevo $a=1$.`
    ], t`$a = 1$ (las tangentes son $y=2x$ e $y=-2x$)`]],
    d: ['Confundir la ordenada del punto de tangencia (que depende de a) con la de la recta.', 'Comprobar solo una de las dos tangentes.'] },

  { n: 4, f: 'Septiembre 2001', t: 'optimizacion',
    e: t`Determinar un punto $P$ sobre la curva $y = 12 - x^2$ situado en el primer cuadrante, de forma que el área del rectángulo determinado por los dos ejes y las rectas paralelas a los ejes que pasan por $P$ sea máxima.`,
    i: t`El rectángulo tiene base $x$ y altura $12-x^2$; se maximiza $S(x)$ en $(0,\sqrt{12})$.`,
    s: [['', [
      t`$S(x) = x(12-x^2) = 12x - x^3$, con $0<x<\sqrt{12}$.`,
      t`$S'(x) = 12 - 3x^2 = 0\Rightarrow x = 2$.`,
      t`$S''(2) = -12<0$: máximo (único punto crítico del intervalo).`
    ], t`$P(2,\,8)$, área máxima $16\ u^2$`]],
    d: ['No escribir el dominio de la función a optimizar.', 'No justificar que el punto crítico es un máximo.'] },

  { n: 5, f: 'Septiembre 2001', t: 'limites',
    e: t`Calcular $\displaystyle\lim_{x\to0}\frac{(x-1)e^x+1}{\sin^2 x}$.`,
    i: t`$\frac00$: L'Hôpital dos veces, simplificando entre medias.`,
    s: [['', [
      t`L'Hôpital: $\dfrac{e^x + (x-1)e^x}{2\sin x\cos x} = \dfrac{xe^x}{\sin 2x}$, otra vez $\frac00$.`,
      t`L'Hôpital: $\dfrac{e^x + xe^x}{2\cos 2x}\to\dfrac{1}{2}$.`
    ], t`$\frac12$`]],
    d: ['Derivar mal el producto (x − 1)eˣ.', t`Derivar $\sin^2x$ sin la regla de la cadena.`] },

  { n: 6, f: 'Junio 2002', t: 'tangente',
    e: t`Dadas las funciones $f(x) = \sqrt[3]{x^2+x+1}$ y $g(x) = \ln(x+8)$, escribir la función $g\circ f$ y calcular su derivada.`,
    i: t`$(g\circ f)(x) = g(f(x))$: se sustituye $f$ dentro de $g$ y se deriva con la regla de la cadena.`,
    s: [['', [
      t`$(g\circ f)(x) = \ln\left(\sqrt[3]{x^2+x+1} + 8\right)$ (definida en $\mathbb R$, pues $x^2+x+1>0$).`,
      t`$\left(\sqrt[3]{u}\right)' = \dfrac{u'}{3\sqrt[3]{u^2}}$ con $u = x^2+x+1$.`,
      t`$(g\circ f)'(x) = \dfrac{1}{\sqrt[3]{x^2+x+1}+8}\cdot\dfrac{2x+1}{3\sqrt[3]{(x^2+x+1)^2}}$.`
    ], t`$(g\circ f)'(x) = \dfrac{2x+1}{3\sqrt[3]{(x^2+x+1)^2}\left(\sqrt[3]{x^2+x+1}+8\right)}$`]],
    d: [t`Confundir $g\circ f$ con $f\circ g$.`, 'Olvidar la derivada interior de la raíz cúbica.'] },

  { n: 7, f: 'Junio 2002', t: 'limites',
    e: t`Calcular $\displaystyle\lim_{x\to+\infty}\frac{\sqrt{x+1}}{e^x}$.`,
    i: t`$\frac\infty\infty$: la exponencial crece más rápido que cualquier potencia (o L'Hôpital).`,
    s: [['', [t`L'Hôpital: $\dfrac{\frac{1}{2\sqrt{x+1}}}{e^x} = \dfrac{1}{2\sqrt{x+1}\,e^x}\to 0$.`], '0']],
    d: ['Afirmar el resultado sin justificar la comparación de órdenes de infinito.'] },

  { n: 8, f: 'Septiembre 2002', t: 'teoremas',
    e: t`Una función $f(x)$, derivable en toda la recta, verifica $f(0) = -2$ y $f(2) = 6$.`,
    p: [['a', 'Enunciar el teorema de los incrementos finitos.'],
        ['b1', t`Aplicando el teorema anterior, probar que existe un punto $c$ en $(0,2)$ tal que $f'(c) = 4$.`],
        ['b2', t`Si además $f$ tiene derivada continua y $f'(0) = 0$, probar que hay un punto en $(0,2)$ en el que la derivada de $f$ toma el valor 3.`]],
    i: 'Lagrange da f′(c) = 4; después Bolzano (o valores intermedios) aplicado a f′ − 3 entre 0 y c.',
    s: [
      ['a', [t`Si $f$ es continua en $[a,b]$ y derivable en $(a,b)$, existe $c\in(a,b)$ con $f'(c) = \dfrac{f(b)-f(a)}{b-a}$.`]],
      ['b1', [t`$f$ es derivable en $\mathbb R$, luego continua en $[0,2]$ y derivable en $(0,2)$.`, t`Existe $c\in(0,2)$ con $f'(c) = \dfrac{6-(-2)}{2-0} = 4$.`]],
      ['b2', [t`$h(x) = f'(x) - 3$ es continua en $[0,c]$, $h(0) = -3<0$ y $h(c) = 1>0$.`, t`Por Bolzano existe $d\in(0,c)\subset(0,2)$ con $f'(d) = 3$.`]]
    ],
    d: ['Enunciar el teorema sin sus hipótesis.', 'En b2, aplicar Bolzano a f en lugar de a f′.', 'No explicar por qué f′ es continua (lo da el enunciado).'] },

  { n: 9, f: 'Septiembre 2002', t: 'limites',
    e: t`Calcular $\displaystyle\lim_{x\to0}\frac{\sqrt{1+x}-\sqrt{1-x}}{\sin x}$.`,
    i: 'Multiplicar y dividir por el conjugado para eliminar la resta de raíces.',
    s: [['', [
      t`$\dfrac{(1+x)-(1-x)}{\sin x\,(\sqrt{1+x}+\sqrt{1-x})} = \dfrac{2x}{\sin x\,(\sqrt{1+x}+\sqrt{1-x})}$.`,
      t`Como $\frac{x}{\sin x}\to1$: el límite es $\frac{2}{1+1} = 1$.`
    ], '1']],
    d: ['Errores de signo al desarrollar el conjugado.'] },

  { n: 10, f: 'Septiembre 2002', t: 'tangente',
    e: t`Dada la función $f(x) = \dfrac{\sin x + \sin(x+1)}{\cos x - \cos(x+1)}$ en el intervalo $[0,\pi/2]$, demostrar, calculando su derivada, que $f(x)$ es constante.`,
    i: 'Si la derivada es 0 en todo el intervalo, la función es constante (consecuencia del valor medio).',
    s: [['', [
      t`Denominador: $\cos x-\cos(x+1) = 2\sin\left(x+\frac12\right)\sin\frac12>0$ en $[0,\frac\pi2]$, así que $f$ está bien definida.`,
      t`Con $N = \sin x+\sin(x+1)$ y $D = \cos x-\cos(x+1)$: $N' = \cos x+\cos(x+1)$, $D' = -\sin x+\sin(x+1)$.`,
      t`$N'D - ND' = \cos^2x - \cos^2(x+1) - \left(\sin^2(x+1) - \sin^2x\right) = 1 - 1 = 0$.`,
      t`$f'(x) = 0$ en todo el intervalo, luego $f$ es constante: $f(x) = f(0) = \dfrac{\sin 1}{1-\cos1} = \cot\frac12$.`
    ], t`$f$ es constante, $f(x) = \cot\frac12\approx1{,}830$`]],
    d: ['Agrupar mal los términos del numerador de la derivada.', 'No citar que f′ = 0 implica función constante.'] },

  { n: 11, f: 'Septiembre 2002', t: 'parametros',
    e: t`Hallar $a$, $b$ y $c$ para que la función $f(x) = x^3 + ax^2 + bx + c$ tome el valor 0 para $x=1$, presente un máximo relativo en $x=-1$ y un mínimo relativo en $x=0$.`,
    i: 'Traducir cada condición a una ecuación: f(1) = 0, f′(−1) = 0 y f′(0) = 0.',
    s: [['', [
      t`$f'(x) = 3x^2 + 2ax + b$. $f'(0) = 0\Rightarrow b = 0$.`,
      t`$f'(-1) = 3 - 2a = 0\Rightarrow a = \frac32$.`,
      t`$f(1) = 1 + \frac32 + c = 0\Rightarrow c = -\frac52$.`,
      t`Comprobación: $f''(x) = 6x+3$; $f''(-1) = -3<0$ (máximo) y $f''(0) = 3>0$ (mínimo).`
    ], t`$a = \frac32,\ b = 0,\ c = -\frac52$`]],
    d: ['No comprobar que realmente son máximo y mínimo.'] },

  { n: 12, f: 'Junio 2003', t: 'estudio',
    e: t`Dada la función $f(x) = \dfrac{x}{x^2+1}$, hallar:`,
    p: [['a', 'Los intervalos de crecimiento y decrecimiento y sus máximos y mínimos relativos.']],
    i: 'El signo de f′ lo decide el numerador, porque el denominador es siempre positivo.',
    s: [['a', [
      t`$f'(x) = \dfrac{(x^2+1) - 2x^2}{(x^2+1)^2} = \dfrac{1-x^2}{(x^2+1)^2}$.`,
      t`$f'>0$ en $(-1,1)$ y $f'<0$ en $(-\infty,-1)\cup(1,\infty)$.`,
      t`Mínimo relativo en $\left(-1,-\frac12\right)$ y máximo relativo en $\left(1,\frac12\right)$.`
    ], t`Crece en $(-1,1)$; decrece fuera. Máx. $(1,\frac12)$, mín. $(-1,-\frac12)$`]],
    d: ['Dar los extremos sin justificar el cambio de signo de f′.', 'Errores al derivar el cociente.'] },

  { n: 13, f: 'Junio 2003', t: 'limites',
    e: t`Calcular $\displaystyle\lim_{x\to0}\frac{e^x - x - \cos x}{\sin^2 x}$.`,
    i: t`$\frac00$: L'Hôpital dos veces.`,
    s: [['', [
      t`L'Hôpital: $\dfrac{e^x - 1 + \sin x}{\sin 2x}$, sigue $\frac00$.`,
      t`L'Hôpital: $\dfrac{e^x + \cos x}{2\cos 2x}\to\dfrac{2}{2}$.`
    ], '1']],
    d: [t`Derivar $-\cos x$ como $-\sin x$.`] },

  { n: 14, f: 'Junio 2003', t: 'teoremas',
    e: t`Demostrar que la ecuación $x^5 + 4x^3 + 3 = 0$ tiene exactamente una raíz en el intervalo $[-1,1]$. ¿En qué resultados te basas?`,
    i: 'Bolzano para la existencia; monotonía estricta (o Rolle) para la unicidad.',
    s: [['', [
      t`$f(x) = x^5+4x^3+3$ es continua; $f(-1) = -2<0$ y $f(1) = 8>0$. Por Bolzano hay al menos una raíz en $(-1,1)$.`,
      t`$f'(x) = 5x^4 + 12x^2\ge0$ y solo se anula en $x=0$: $f$ es estrictamente creciente.`,
      t`Una función estrictamente creciente no puede anularse dos veces.`
    ], 'Exactamente una raíz (teoremas de Bolzano y de Rolle o monotonía)']],
    d: ['Probar la existencia pero no la unicidad.', 'No citar los teoremas que se usan, como pide el enunciado.'] },

  { n: 15, f: 'Junio 2003', t: 'continuidad',
    e: t`Sea $f(x) = \begin{cases}\ln(e+\sin x) & \text{si } x<0\\ x^3+ax+b & \text{si } x\ge0\end{cases}$`,
    p: [['a', t`Hallar $a$ y $b$ para que $f$ sea continua en $x=0$.`], ['b', t`Hallar $a$ y $b$ para que $f$ sea derivable en $x=0$.`], ['c', t`Calcular $f\left(-\frac\pi2\right)$.`]],
    i: 'Continuidad: límites laterales iguales a f(0). Derivabilidad: además, derivadas laterales iguales.',
    s: [
      ['a', [t`$\lim_{x\to0^-}\ln(e+\sin x) = 1$ y $\lim_{x\to0^+}(x^3+ax+b) = b = f(0)$.`], t`$b = 1$, cualquier $a$`],
      ['b', [t`Hace falta $b=1$. $f'(0^-) = \dfrac{\cos 0}{e+\sin0} = \dfrac1e$; $f'(0^+) = a$.`], t`$a = \frac1e,\ b = 1$`],
      ['c', [t`$f\left(-\frac\pi2\right) = \ln\left(e + \sin\left(-\frac\pi2\right)\right)$.`], t`$\ln(e-1)$`]
    ],
    d: ['Estudiar la derivabilidad sin haber impuesto antes la continuidad.', 'Olvidar la regla de la cadena en el trozo logarítmico.'] },

  { n: 16, f: 'Septiembre 2003', t: 'limites',
    e: t`Calcular $\displaystyle\lim_{x\to\infty}x\big(\ln(x+1)-\ln x\big)$.`,
    i: t`$\infty\cdot0$: juntar los logaritmos y pasar a $\frac00$.`,
    s: [['', [t`$x\ln\frac{x+1}{x} = \dfrac{\ln(1+1/x)}{1/x}$.`, t`Con $t = \frac1x\to0^+$: $\dfrac{\ln(1+t)}{t}\to1$ (L'Hôpital o infinitésimos).`], '1']],
    d: ['Aplicar L\'Hôpital a un producto sin transformarlo en cociente.'] },

  { n: 17, f: 'Septiembre 2003', t: 'tangente',
    e: t`Hallar los puntos de la gráfica de $f(x) = x^3 - 3x^2 + x$ en los que la tangente a la curva es paralela a la recta $y = x$.`,
    i: 'Rectas paralelas tienen la misma pendiente: f′(x) = 1.',
    s: [['', [t`$f'(x) = 3x^2 - 6x + 1 = 1\Rightarrow 3x(x-2) = 0$.`, t`$x = 0$: $f(0) = 0$. $x=2$: $f(2) = 8-12+2 = -2$.`], t`$(0,0)$ y $(2,-2)$`]],
    d: ['Dar solo las abscisas y no los puntos.'] },

  { n: 18, f: 'Septiembre 2003', t: 'optimizacion',
    p: [['a', t`Hallar las coordenadas del punto $P$ de la gráfica de la función $y = 2\cos x$, siendo $0\le x\le\frac\pi2$, con la propiedad de que la suma de la ordenada y la abscisa es máxima.`]],
    i: t`Maximizar $S(x) = x + 2\cos x$ en un intervalo cerrado: comparar puntos críticos y extremos.`,
    s: [['a', [
      t`$S'(x) = 1 - 2\sin x = 0\Rightarrow x = \frac\pi6$; $S''(x) = -2\cos x<0$.`,
      t`$S(0) = 2$, $S\left(\frac\pi6\right) = \frac\pi6+\sqrt3\approx2{,}256$, $S\left(\frac\pi2\right) = \frac\pi2\approx1{,}571$.`
    ], t`$P\left(\frac\pi6,\,\sqrt3\right)$`]],
    d: ['No comparar con los extremos del intervalo.'] },

  { n: 19, f: 'Septiembre 2003', t: 'continuidad',
    e: t`Utilizando la definición de derivada, estudiar la derivabilidad de la función $f(x) = x|x-1|$ en $x=1$.`,
    i: 'Cociente incremental con límites laterales por el valor absoluto.',
    s: [['', [t`$f(1) = 0$, $f(1+h) = (1+h)|h|$.`, t`$\lim_{h\to0^+}\frac{(1+h)h}{h} = 1$; $\lim_{h\to0^-}\frac{(1+h)(-h)}{h} = -1$.`], 'No es derivable en x = 1']],
    d: ['Derivar con las reglas en lugar de usar la definición, como se pide.', 'No separar los límites laterales.'] },

  { n: 20, f: 'Junio 2004', t: 'teoremas',
    e: t`Demuéstrese que las gráficas de las funciones $f(x) = e^x$ y $g(x) = \frac1x$ se cortan en un punto $x>0$.`,
    i: 'Aplicar Bolzano a la diferencia h = f − g en un intervalo positivo adecuado.',
    s: [['', [
      t`$h(x) = e^x - \frac1x$ es continua en $\left[\frac12,1\right]$.`,
      t`$h\left(\frac12\right) = \sqrt e - 2<0$ y $h(1) = e-1>0$: por Bolzano existe $c\in\left(\frac12,1\right)$ con $e^c = \frac1c$.`,
      t`Además $h'(x) = e^x + \frac1{x^2}>0$, así que el punto de corte es único en $x>0$.`
    ], 'Se cortan en un punto de (1/2, 1)']],
    d: ['Elegir un intervalo que contiene x = 0, donde h no es continua.'] },

  { n: 21, f: 'Junio 2004', t: 'limites',
    e: t`Calcúlese $\displaystyle\lim_{x\to0}\left(\frac1x - \frac1{\sin x}\right)$.`,
    i: t`$\infty-\infty$: restar las fracciones y aplicar L'Hôpital.`,
    s: [['', [t`$\dfrac{\sin x - x}{x\sin x}$ es $\frac00$.`, t`L'Hôpital: $\dfrac{\cos x-1}{\sin x + x\cos x}$ ($\frac00$); otra vez: $\dfrac{-\sin x}{2\cos x - x\sin x}\to\frac02$.`], '0']],
    d: ['Aplicar L\'Hôpital a una resta.'] },

  { n: 22, f: 'Septiembre 2004', t: 'estudio',
    e: t`Sea $f$ la función dada por $f(x) = x^2 - 3|x| + 2$, $x\in\mathbb R$.`,
    p: [['a', t`Estúdiese la derivabilidad de $f$ en $x=0$ mediante la definición de derivada.`], ['b', 'Determínense los intervalos de monotonía de f y sus extremos relativos.'], ['c', 'Esbócese la gráfica de f.']],
    i: 'Escribir f a trozos. Es par: basta estudiar x ≥ 0 y usar la simetría.',
    s: [
      ['a', [t`$\dfrac{f(h)-f(0)}{h} = \dfrac{h^2-3|h|}{h}\to -3$ si $h\to0^+$ y $\to3$ si $h\to0^-$.`], 'No es derivable en 0'],
      ['b', [t`$x>0$: $f' = 2x-3$; $x<0$: $f' = 2x+3$.`, t`Decrece en $(-\infty,-\frac32)\cup(0,\frac32)$ y crece en $(-\frac32,0)\cup(\frac32,\infty)$.`, t`Mínimos $\left(\pm\frac32,-\frac14\right)$; máximo $(0,2)$ (punto anguloso).`]],
      ['c', [t`Forma de «W», simétrica respecto a OY, cortes con OX en $\pm1$ y $\pm2$.`]]
    ],
    d: ['No reconocer que puede haber un extremo en un punto no derivable.', 'Tratar |x| como x en todo el dominio.'] },

  { n: 23, f: 'Septiembre 2004', t: 'limites',
    e: t`Calcúlese $\displaystyle\lim_{x\to\pi/2}\frac{\tan(2x)}{\tan(6x)}$.`,
    i: t`En $\frac\pi2$: $\tan\pi = \tan3\pi = 0$, es $\frac00$.`,
    s: [['', [t`L'Hôpital: $\dfrac{2/\cos^2(2x)}{6/\cos^2(6x)} = \dfrac13\cdot\dfrac{\cos^2(6x)}{\cos^2(2x)}$.`, t`En $\frac\pi2$: $\cos^2 3\pi = \cos^2\pi = 1$.`], t`$\frac13$`]],
    d: [t`Pensar que $\tan(2x)$ tiende a infinito en $\frac\pi2$.`] },

  { n: 24, f: 'Junio 2004', t: 'estudio',
    e: t`Sea la función $y = 2e^{-2|x|}$.`,
    p: [['a', 'Estúdiese su monotonía, extremos relativos y asíntotas.']],
    i: 'Función par definida a trozos; en x = 0 hay un pico no derivable.',
    s: [['a', [
      t`$x>0$: $y = 2e^{-2x}$, $y' = -4e^{-2x}<0$ (decrece). $x<0$: $y = 2e^{2x}$, $y'>0$ (crece).`,
      t`En $x=0$ es continua, crece a la izquierda y decrece a la derecha: máximo $(0,2)$, aunque no es derivable.`,
      t`$\lim_{x\to\pm\infty}y = 0$: asíntota horizontal $y=0$. No hay verticales.`
    ], 'Máximo absoluto (0, 2); asíntota y = 0']],
    d: ['Buscar el máximo solo con y′ = 0 y no encontrarlo.'] },

  { n: 25, f: 'Septiembre 2004', t: 'optimizacion',
    p: [['a', t`Dada la función $f:[1,e]\to\mathbb R$ definida por $f(x) = \frac1x + \ln x$, determínese de entre todas las rectas tangentes a la gráfica de $f$ la que tiene máxima pendiente. Escríbase la ecuación de dicha recta.`]],
    i: t`La pendiente es $m(x) = f'(x)$; se maximiza $m$ en $[1,e]$.`,
    s: [['a', [
      t`$m(x) = -\frac1{x^2}+\frac1x$; $m'(x) = \frac2{x^3}-\frac1{x^2} = \frac{2-x}{x^3}$, que se anula en $x=2$.`,
      t`$m(1) = 0$, $m(2) = \frac14$, $m(e) = \frac1e-\frac1{e^2}\approx0{,}233$: máximo en $x=2$.`,
      t`$f(2) = \frac12+\ln2$. Tangente: $y - \frac12-\ln2 = \frac14(x-2)$.`
    ], t`$y = \frac x4 + \ln 2$`]],
    d: ['Maximizar f en lugar de f′.', 'No comparar con los extremos del intervalo.'] },

  { n: 26, f: 'Septiembre 2004', t: 'limites',
    e: t`Determínese el valor del parámetro $a$ para que se verifique $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+ax+1}-x\right) = 2$.`,
    i: t`$\infty-\infty$ con raíz: multiplicar por el conjugado.`,
    s: [['', [t`$\dfrac{ax+1}{\sqrt{x^2+ax+1}+x}$; dividiendo entre $x$: $\to\dfrac a2$.`, t`$\frac a2 = 2$.`], t`$a = 4$`]],
    d: ['Dividir mal entre x dentro de la raíz.'] },

  { n: 27, f: 'Junio 2005', t: 'estudio',
    e: t`Sea $f(x) = e^{1-x^2}$.`,
    p: [['a', 'Calcúlense los intervalos de crecimiento y decrecimiento de la función, sus extremos relativos, puntos de inflexión y asíntotas.'], ['b', t`Esbócese la gráfica de $f$ y calcúlese $\int_1^3 x f(x)\,dx$.`]],
    i: 'La exponencial es positiva: el signo de las derivadas lo dan los polinomios que la multiplican.',
    s: [
      ['a', [t`$f'(x) = -2xe^{1-x^2}$: crece en $(-\infty,0)$, decrece en $(0,\infty)$; máximo $(0,e)$.`, t`$f''(x) = (4x^2-2)e^{1-x^2}$: inflexión en $x=\pm\frac{1}{\sqrt2}$, puntos $\left(\pm\frac{\sqrt2}{2},\sqrt e\right)$.`, t`Asíntota horizontal $y=0$.`]],
      ['b', [t`Campana simétrica. $\int_1^3 xe^{1-x^2}dx = \left[-\frac12e^{1-x^2}\right]_1^3 = \frac12 - \frac12e^{-8}$.`], t`$\frac12(1-e^{-8})\approx0{,}500$`]
    ],
    d: ['Derivar mal el exponente 1 − x².', 'Olvidar el factor 1/2 en la primitiva.'] },

  { n: 28, f: 'Junio 2005', t: 'limites',
    e: t`Calcúlese $\displaystyle\lim_{x\to+\infty}\frac{x\ln x}{e^x}$.`,
    i: t`$\frac\infty\infty$: L'Hôpital dos veces.`,
    s: [['', [t`$\dfrac{\ln x+1}{e^x}$, sigue $\frac\infty\infty$; $\dfrac{1/x}{e^x}\to0$.`], '0']],
    d: ['Derivar x ln x sin la regla del producto.'] },

  { n: 29, f: 'Junio 2005', t: 'teoremas',
    e: t`Aplicando el teorema de Lagrange de los incrementos finitos, demuéstrese que para $x>0$ se verifica: $\arctan(2x) - \arctan(x) < \dfrac{x}{1+x^2}$.`,
    i: t`Aplicar Lagrange a $\arctan$ en $[x,2x]$ y acotar $\frac{1}{1+c^2}$.`,
    s: [['', [
      t`$\arctan$ es derivable en $\mathbb R$. Existe $c\in(x,2x)$ con $\arctan 2x - \arctan x = \dfrac{x}{1+c^2}$.`,
      t`Como $c>x>0$: $1+c^2>1+x^2$, luego $\dfrac{x}{1+c^2}<\dfrac{x}{1+x^2}$.`
    ], 'Queda demostrada la desigualdad']],
    d: ['No verificar las hipótesis del teorema.', 'Invertir el sentido de la desigualdad al pasar a los inversos.'] },

  { n: 30, f: 'Junio 2005', t: 'estudio',
    e: t`Sea $f(x) = e^x + \ln x$, $x\in(0,\infty)$.`,
    p: [['a', 'Estúdiense los intervalos de crecimiento y decrecimiento de f y sus asíntotas.'], ['b', t`Pruébese que $f$ tiene un punto de inflexión en el intervalo $\left[\frac12,1\right]$ y esbócese la gráfica de $f$.`]],
    i: 'Monotonía inmediata (suma de crecientes). Para la inflexión, Bolzano sobre f″.',
    s: [
      ['a', [t`$f'(x) = e^x + \frac1x>0$: creciente en $(0,\infty)$.`, t`$\lim_{x\to0^+}f = -\infty$: asíntota vertical $x=0$. No hay horizontal ni oblicua ($f/x\to\infty$).`]],
      ['b', [t`$f''(x) = e^x - \frac1{x^2}$ es continua en $[\frac12,1]$; $f''(\frac12) = \sqrt e-4<0$, $f''(1) = e-1>0$.`, t`Bolzano: existe $c$ con $f''(c)=0$, y como $f'''(x) = e^x+\frac2{x^3}>0$, $f''$ cambia de signo: inflexión en $c$.`]]
    ],
    d: ['Afirmar que hay inflexión solo porque f″(c) = 0, sin el cambio de signo.'] },

  { n: 31, f: 'Junio 2005', t: 'continuidad',
    e: t`Estúdiese, según los valores de los números reales $\alpha$ y $\beta$, la continuidad de la función $f(x) = \begin{cases}\dfrac{x+\alpha}{1+e^{1/x}} & x\neq0\\ \beta & x=0\end{cases}$`,
    i: t`El comportamiento de $e^{1/x}$ es distinto por cada lado de 0.`,
    s: [['', [
      t`Para $x\neq0$ es continua ($1+e^{1/x}>0$).`,
      t`$x\to0^+$: $e^{1/x}\to\infty$, límite $0$. $x\to0^-$: $e^{1/x}\to0$, límite $\alpha$.`,
      t`Es continua en 0 si y solo si $\alpha = 0$ y $\beta = 0$. Si $\alpha\neq0$ hay salto finito; si $\alpha=0$ y $\beta\neq0$, discontinuidad evitable.`
    ], t`Continua en $\mathbb R$ solo si $\alpha=\beta=0$`]],
    d: [t`No distinguir los límites laterales de $e^{1/x}$.`] },

  { n: 32, f: 'Septiembre 2005', t: 'estudio',
    p: [['a', t`Estúdiese la derivabilidad de $f(x) = \begin{cases}\ln(1+x^2) & x>0\\ x^2 & x\le0\end{cases}$, sus intervalos de crecimiento y decrecimiento y sus puntos de inflexión. Esbócese su gráfica.`]],
    i: 'Continuidad y derivadas laterales en 0; después, signo de f′ y f″ en cada trozo.',
    s: [['a', [
      t`Continua en 0 (ambos lados tienden a 0). $f'(0^-) = 0$ y $f'(0^+) = \lim\frac{2x}{1+x^2} = 0$: derivable, $f'(0) = 0$.`,
      t`Decrece en $(-\infty,0)$ y crece en $(0,\infty)$: mínimo $(0,0)$.`,
      t`$f''$: $2$ si $x<0$; $\frac{2-2x^2}{(1+x^2)^2}$ si $x>0$. Cambia de signo en $x=1$: inflexión $(1,\ln2)$.`
    ], 'Derivable en ℝ; mínimo (0, 0); inflexión (1, ln 2)']],
    d: ['Olvidar comprobar la continuidad antes de las derivadas laterales.'] },

  { n: 33, f: 'Septiembre 2005', t: 'limites',
    e: t`Calcúlense los valores de $\lambda\neq0$ para los cuales $\displaystyle\lim_{x\to0}\frac{\sin(x^2)}{\cos^2(\lambda x)-1} = -1$.`,
    i: t`$\cos^2(\lambda x)-1 = -\sin^2(\lambda x)$ y usar infinitésimos equivalentes.`,
    s: [['', [t`$\dfrac{\sin(x^2)}{-\sin^2(\lambda x)}\sim\dfrac{x^2}{-\lambda^2x^2} = -\dfrac1{\lambda^2}$.`, t`$-\frac1{\lambda^2} = -1$.`], t`$\lambda = \pm1$`]],
    d: ['Quedarse solo con la solución positiva.'] },

  { n: 34, f: 'Septiembre 2005', t: 'limites',
    e: t`Calcúlese $\displaystyle\lim_{x\to0^+}\ln(x)\sin(x)$.`,
    i: t`$0\cdot\infty$: escribir $\frac{\sin x}{x}\cdot x\ln x$.`,
    s: [['', [t`$\frac{\sin x}{x}\to1$ y $x\ln x = \dfrac{\ln x}{1/x}\to\dfrac{1/x}{-1/x^2} = -x\to0$.`], '0']],
    d: ['Considerar x → 0 por la izquierda, donde ln x no existe.'] },

  { n: 35, f: 'Junio 2006', t: 'optimizacion',
    e: t`Considérense las funciones $f(x) = e^x$, $g(x) = -e^{-x}$. Para cada recta $r$ perpendicular al eje OX, sean $A$ y $B$ los puntos de corte de dicha recta con las gráficas de $f$ y $g$, respectivamente. Determínese la recta $r$ para la cual el segmento $AB$ es de longitud mínima.`,
    i: t`Recta $x = t$: longitud $L(t) = e^t + e^{-t}$.`,
    s: [['', [t`$A(t,e^t)$, $B(t,-e^{-t})$: $L(t) = e^t + e^{-t}$.`, t`$L'(t) = e^t - e^{-t} = 0\Rightarrow t = 0$; $L''(0) = 2>0$.`], t`$r\equiv x = 0$, con $AB = 2$`]],
    d: ['Restar las ordenadas con el signo equivocado.'] },

  { n: 36, f: 'Junio 2006', t: 'limites',
    e: t`Calcúlese $\displaystyle\lim_{x\to0}\frac{\ln(\cos 2x)}{x^2}$.`,
    i: t`$\frac00$: L'Hôpital.`,
    s: [['', [t`$\dfrac{-2\sin 2x/\cos 2x}{2x} = -\dfrac{\tan 2x}{x}\to-2$.`], '−2']],
    d: ['Olvidar el factor 2 de la regla de la cadena.'] },

  { n: 37, f: 'Junio 2006', t: 'estudio',
    e: t`Dada la función $f(x) = \dfrac{x-1}{x+1}$, se pide:`,
    p: [['a', 'Determínense los intervalos de crecimiento y decrecimiento, los de concavidad y convexidad, los puntos de inflexión y las asíntotas de f. Esbócese su gráfica.']],
    i: 'Cociente sencillo: f′ y f″ tienen signo fácil de estudiar.',
    s: [['a', [
      t`$\operatorname{Dom} = \mathbb R\setminus\{-1\}$. $f'(x) = \frac{2}{(x+1)^2}>0$: creciente en cada intervalo, sin extremos.`,
      t`$f''(x) = \frac{-4}{(x+1)^3}$: $\cup$ en $(-\infty,-1)$, $\cap$ en $(-1,\infty)$. Sin inflexión ($-1\notin\operatorname{Dom}$).`,
      t`Asíntota vertical $x=-1$; horizontal $y=1$.`
    ]]],
    d: ['Decir que hay punto de inflexión en x = −1.', 'Decir «creciente en ℝ» cuando el dominio no es ℝ.'] },

  { n: 38, f: 'Junio 2006', t: 'parametros',
    e: t`Sea $f(x) = ax^3 + bx^2 + cx + d$. Determínense $a$, $b$, $c$ y $d$ para que la recta $y+1 = 0$ sea tangente a la gráfica de $f$ en el punto $(0,-1)$, y la recta $x - y - 2 = 0$ sea tangente a la gráfica de $f$ en el punto $(1,-1)$.`,
    i: 'Cada tangencia da dos ecuaciones: el punto y la pendiente.',
    s: [['', [t`$f(0) = d = -1$; $f'(0) = c = 0$.`, t`$f(1) = a+b-1 = -1\Rightarrow a+b = 0$; $f'(1) = 3a+2b = 1$ (pendiente de $y = x-2$).`, t`$a = 1$, $b = -1$.`], t`$f(x) = x^3 - x^2 - 1$`]],
    d: ['Tomar mal la pendiente de x − y − 2 = 0.'] },

  { n: 39, f: 'Junio 2006', t: 'limites',
    e: t`Determínense los valores de $a$ y $b$ para los cuales $\displaystyle\lim_{x\to0}\frac{ax^2+bx+1-\cos x}{\sin(x^2)} = 1$.`,
    i: 'Para que el límite sea finito, el numerador no puede tener término de primer grado.',
    s: [['', [
      t`L'Hôpital: $\dfrac{2ax+b+\sin x}{2x\cos(x^2)}$; en 0 queda $\frac b0$, así que necesitamos $b = 0$.`,
      t`Con $b=0$, L'Hôpital otra vez: $\dfrac{2a+\cos x}{2\cos(x^2)-4x^2\sin(x^2)}\to\dfrac{2a+1}{2} = 1$.`
    ], t`$a = \frac12,\ b = 0$`]],
    d: [t`Seguir aplicando L'Hôpital cuando el límite es $\frac k0$.`] },

  { n: 40, f: 'Septiembre 2006', t: 'estudio',
    p: [['a', t`Estúdiense los intervalos de crecimiento y decrecimiento de $f(x) = xe^{-x}$, sus máximos y mínimos relativos, asíntotas y puntos de inflexión. Demuéstrese que para todo $x$ se tiene que $f(x)\le\frac1e$.`], ['b', t`Pruébese que la ecuación $3x = e^x$ tiene alguna solución en $(-\infty,1]$.`]],
    i: 'El máximo relativo es absoluto por la monotonía. En b), Bolzano a eˣ − 3x.',
    s: [
      ['a', [t`$f'(x) = (1-x)e^{-x}$: crece en $(-\infty,1)$, decrece en $(1,\infty)$; máximo $\left(1,\frac1e\right)$.`, t`$f''(x) = (x-2)e^{-x}$: inflexión $\left(2,\frac2{e^2}\right)$. Asíntota $y=0$ en $+\infty$.`, t`Como crece hasta 1 y decrece después, $f(1)=\frac1e$ es el máximo absoluto.`]],
      ['b', [t`$g(x) = e^x-3x$: $g(0)=1>0$, $g(1) = e-3<0$. Bolzano en $[0,1]$.`]]
    ],
    d: ['No justificar por qué el máximo relativo es absoluto.'] },

  { n: 41, f: 'Septiembre 2006', t: 'limites',
    e: t`Calcúlese $\displaystyle\lim_{x\to0}\frac{\ln(\cos x) - 1 + \cos x}{x^2}$.`,
    i: t`$\frac00$: L'Hôpital dos veces.`,
    s: [['', [t`$\dfrac{-\tan x - \sin x}{2x}$ ($\frac00$); después $\dfrac{-\frac1{\cos^2x}-\cos x}{2}\to\dfrac{-1-1}{2}$.`], '−1']],
    d: [t`Derivar $\ln(\cos x)$ como $\frac1{\cos x}$.`] },

  { n: 42, f: 'Septiembre 2006', t: 'estudio',
    e: t`Sea $f(x) = \dfrac{4-2x^2}{x}$.`,
    p: [['a', 'Determínese el dominio de f, sus asíntotas, simetrías y máximos y mínimos relativos. Esbócese su gráfica.']],
    i: t`Escribir $f(x) = \frac4x - 2x$: se ven la asíntota oblicua y la simetría.`,
    s: [['a', [
      t`$\operatorname{Dom} = \mathbb R\setminus\{0\}$. $f(-x) = -f(x)$: impar.`,
      t`Asíntota vertical $x=0$; oblicua $y = -2x$.`,
      t`$f'(x) = -\frac4{x^2}-2<0$: decreciente en cada intervalo, sin extremos.`
    ]]],
    d: ['Buscar extremos resolviendo f′ = 0 sin ver que no tiene solución.'] },

  { n: 43, f: 'Septiembre 2006', t: 'teoremas',
    e: t`¿Existen máximo y mínimo absolutos de la función $f(x) = \cos(x)+1$ en el intervalo $[0,\pi]$? Justifíquese su existencia y calcúlense.`,
    i: 'Teorema de Weierstrass: continua en un intervalo cerrado y acotado.',
    s: [['', [t`$f$ es continua en $[0,\pi]$: por Weierstrass alcanza máximo y mínimo absolutos.`, t`$f'(x) = -\sin x\le0$: decreciente. Máximo $f(0) = 2$, mínimo $f(\pi) = 0$.`], 'Máximo (0, 2); mínimo (π, 0)']],
    d: ['Calcular sin justificar la existencia (teorema de Weierstrass).'] },

  { n: 44, f: 'Septiembre 2006', t: 'tangente',
    e: t`Calcúlense las ecuaciones de las rectas tangente y normal a la gráfica de la función $f(x) = \dfrac{x^2}{x^2+1}$ en el punto $x=0$.`,
    i: 'Tangente: pendiente f′(0). Normal: perpendicular a la tangente.',
    s: [['', [t`$f(0) = 0$, $f'(x) = \frac{2x}{(x^2+1)^2}$, $f'(0) = 0$.`, 'Tangente horizontal; la normal es vertical.'], t`Tangente $y=0$; normal $x=0$`]],
    d: [t`Escribir la normal con pendiente $-\frac1{0}$ sin interpretar que es vertical.`] },

  { n: 45, f: 'Junio 2007', t: 'estudio',
    e: t`Sea la función $f(x) = \dfrac{x}{x^2-1}$.`,
    p: [['a', 'Hallar los intervalos de crecimiento y decrecimiento, los de concavidad y convexidad, los puntos de inflexión y las asíntotas. Esbozar su gráfica.']],
    i: 'Función impar con dos asíntotas verticales; f″ se factoriza.',
    s: [['a', [
      t`$\operatorname{Dom} = \mathbb R\setminus\{\pm1\}$. $f'(x) = -\frac{x^2+1}{(x^2-1)^2}<0$: decreciente en cada intervalo.`,
      t`$f''(x) = \frac{2x(x^2+3)}{(x^2-1)^3}$: $\cap$ en $(-\infty,-1)\cup(0,1)$, $\cup$ en $(-1,0)\cup(1,\infty)$. Inflexión $(0,0)$.`,
      t`Asíntotas verticales $x=\pm1$; horizontal $y=0$.`
    ]]],
    d: ['Errores al simplificar f″.', 'Olvidar los intervalos a ambos lados de las asíntotas al estudiar el signo.'] },

  { n: 46, f: 'Junio 2007', t: 'limites',
    e: t`Calcular $\displaystyle\lim_{x\to0}\left(\frac1{\ln(1+x)} - \frac1x\right)$.`,
    i: t`$\infty-\infty$: fracción única y L'Hôpital dos veces.`,
    s: [['', [
      t`$\dfrac{x-\ln(1+x)}{x\ln(1+x)}$ ($\frac00$). L'Hôpital: $\dfrac{1-\frac1{1+x}}{\ln(1+x)+\frac{x}{1+x}} = \dfrac{x}{(1+x)\ln(1+x)+x}$.`,
      t`Otra vez: $\dfrac{1}{\ln(1+x)+1+1}\to\dfrac12$.`
    ], t`$\frac12$`]],
    d: ['Simplificar mal la fracción compleja tras derivar.'] },

  { n: 47, f: 'Junio 2007', t: 'teoremas',
    e: t`Demostrar que las curvas $f(x) = \sin x$ y $g(x) = \frac1x$ se cortan en algún punto del intervalo $\left(2\pi,\frac{5\pi}{2}\right)$.`,
    i: 'Bolzano aplicado a la diferencia.',
    s: [['', [t`$h(x) = \sin x - \frac1x$ continua en $[2\pi,\frac{5\pi}2]$.`, t`$h(2\pi) = -\frac1{2\pi}<0$, $h\left(\frac{5\pi}2\right) = 1-\frac2{5\pi}>0$.`], 'Se cortan en ese intervalo (Bolzano)']],
    d: [t`Evaluar mal $\sin 2\pi$ o $\sin\frac{5\pi}2$.`] },

  { n: 48, f: 'Junio 2007', t: 'estudio',
    e: t`Sea la función $f(x) = x + e^{-x}$.`,
    p: [['a', 'Hallar los intervalos de crecimiento y decrecimiento, los extremos relativos, los intervalos de concavidad y convexidad y las asíntotas. Esbozar su gráfica.'], ['b', t`Demostrar que existe algún número real $c$ tal que $c + e^{-c} = 4$.`]],
    i: 'Asíntota oblicua y = x en +∞. En b), valores intermedios.',
    s: [
      ['a', [t`$f'(x) = 1-e^{-x}$: decrece en $(-\infty,0)$, crece en $(0,\infty)$; mínimo $(0,1)$.`, t`$f''(x) = e^{-x}>0$: $\cup$ en $\mathbb R$.`, t`Oblicua $y=x$ en $+\infty$ ($f-x = e^{-x}\to0$). En $-\infty$ no hay asíntota.`]],
      ['b', [t`$f$ continua, $f(0) = 1<4$ y $f(4) = 4+e^{-4}>4$: por Bolzano aplicado a $f-4$ existe $c\in(0,4)$.`]]
    ],
    d: ['Buscar asíntota horizontal en lugar de oblicua.'] },

  { n: 49, f: 'Junio 2007', t: 'continuidad',
    e: t`Hallar $a$ y $b$ para que la función $f(x) = \begin{cases}a + x\ln x & x>0\\ b & x=0\\ \dfrac{\sin(\pi x)}{x} & x<0\end{cases}$ sea continua en todo $\mathbb R$.`,
    i: 'Igualar los dos límites laterales en 0 y el valor f(0).',
    s: [['', [t`$\lim_{x\to0^-}\frac{\sin\pi x}{x} = \pi$.`, t`$\lim_{x\to0^+}(a+x\ln x) = a$ (pues $x\ln x\to0$).`, t`Continuidad: $a = b = \pi$.`], t`$a = b = \pi$`]],
    d: [t`Pensar que $\frac{\sin\pi x}{x}\to1$.`, t`No justificar $x\ln x\to0$.`] },

  { n: 50, f: 'Septiembre 2007', t: 'estudio',
    e: t`Sea $f$ la función dada por $f(x) = e^{2x-x^2}$.`,
    p: [['a', 'Calcular los intervalos de crecimiento y decrecimiento, los extremos relativos y las asíntotas de f.'], ['b', t`Determinar el número de soluciones de la ecuación $f(x) = 2$ en el intervalo $[0,1]$.`]],
    i: 'Monotonía por el exponente; en b), Bolzano y monotonía.',
    s: [
      ['a', [t`$f'(x) = (2-2x)e^{2x-x^2}$: crece en $(-\infty,1)$, decrece en $(1,\infty)$; máximo $(1,e)$.`, t`Asíntota horizontal $y=0$ en ambos lados.`]],
      ['b', [t`$f(0) = 1<2<e = f(1)$ y $f$ continua: al menos una solución.`, t`En $[0,1]$, $f$ es estrictamente creciente: exactamente una.`], 'Una solución']
    ],
    d: ['Probar existencia sin estudiar si hay más de una.'] },

  { n: 51, f: 'Septiembre 2007', t: 'tangente',
    e: t`Determinar en qué puntos de la gráfica de la función $y = x^3 - 3x^2 + x + 1$ la recta tangente a la misma es paralela a la recta $y = x + 7$.`,
    i: 'Pendiente 1: y′ = 1.',
    s: [['', [t`$3x^2-6x+1 = 1\Rightarrow x=0,\ x=2$.`, t`$y(0) = 1$, $y(2) = -1$.`], t`$(0,1)$ y $(2,-1)$`]],
    d: ['Igualar la función a la recta en lugar de las pendientes.'] },

  { n: 52, f: 'Septiembre 2007', t: 'estudio',
    e: t`Sea la función $f(x) = \dfrac{x}{x^2+4}$. Se pide hallar:`,
    p: [['a', 'Los intervalos de crecimiento y decrecimiento de f, los máximos y mínimos relativos y las asíntotas. Esbozar su gráfica.']],
    i: 'Signo de f′ por el numerador 4 − x².',
    s: [['a', [t`$f'(x) = \frac{4-x^2}{(x^2+4)^2}$: crece en $(-2,2)$, decrece fuera.`, t`Mínimo $\left(-2,-\frac14\right)$, máximo $\left(2,\frac14\right)$.`, t`Asíntota horizontal $y=0$; sin verticales.`]]],
    d: ['Poner asíntotas verticales en x = ±2.'] },

  { n: 53, f: 'Septiembre 2007', t: 'teoremas',
    e: t`Discutir si la ecuación $x + \sin x = 2$ tiene alguna solución real.`,
    i: 'Bolzano con h(x) = x + sin x − 2.',
    s: [['', [t`$h$ continua; $h(0) = -2<0$ y $h(2) = \sin 2>0$.`, t`Existe solución en $(0,2)$; además $h'(x) = 1+\cos x\ge0$ (solo se anula en puntos aislados), así que es única.`], 'Sí, y es única']],
    d: [t`Evaluar $\sin 2$ en grados.`] },

  { n: 54, f: 'Septiembre 2007', t: 'limites',
    e: t`Calcular, si existe, el valor de $\displaystyle\lim_{x\to0}\frac{(e^x-e^{-x})^2}{x^2}$.`,
    i: t`Es el cuadrado de $\frac{e^x-e^{-x}}{x}$.`,
    s: [['', [t`$\lim\frac{e^x-e^{-x}}{x} = \lim\frac{e^x+e^{-x}}{1} = 2$ (L'Hôpital).`, t`El límite pedido es $2^2$.`], '4']],
    d: [t`Derivar $e^{-x}$ sin el signo menos.`] },

  { n: 55, f: 'Junio 2008', t: 'estudio',
    e: t`Sea $f(x) = \dfrac{\ln x}{x^2}$ con $x\in(0,+\infty)$. Se pide:`,
    p: [['a', 'Calcular los intervalos de crecimiento y decrecimiento, los extremos relativos y las asíntotas. Esbozar su gráfica.']],
    i: t`$f'(x) = \frac{1-2\ln x}{x^3}$: el signo lo da $1-2\ln x$.`,
    s: [['a', [t`Crece en $(0,\sqrt e)$ y decrece en $(\sqrt e,\infty)$; máximo $\left(\sqrt e,\frac1{2e}\right)$.`, t`$\lim_{x\to0^+}f = -\infty$: asíntota vertical $x=0$. $\lim_{x\to\infty}f = 0$: horizontal $y=0$.`]]],
    d: ['Resolver mal ln x = 1/2.'] },

  { n: 56, f: 'Junio 2008', t: 'limites',
    e: t`Calcular $\displaystyle\lim_{x\to0}\frac{\sin^2(2x)}{x^3+x^2}$.`,
    i: t`Infinitésimos: $\sin^2 2x\sim4x^2$; sacar $x^2$ factor común abajo.`,
    s: [['', [t`$\dfrac{\sin^2 2x}{x^2(x+1)}\sim\dfrac{4x^2}{x^2(x+1)}\to4$.`], '4']],
    d: [t`Usar $\sin 2x\sim x$.`] },

  { n: 57, f: 'Junio 2008', t: 'parametros',
    e: t`Determinar el valor de $a$ para que la recta tangente a la función $f(x) = x^3 + ax$ en el punto $x=0$ sea perpendicular a la recta $y + x = -3$.`,
    i: 'Perpendiculares: producto de pendientes −1.',
    s: [['', [t`La recta tiene pendiente $-1$; la tangente debe tener pendiente $1$.`, t`$f'(0) = a = 1$.`], t`$a = 1$`]],
    d: ['Confundir paralela con perpendicular.'] },

  { n: 58, f: 'Junio 2008', t: 'continuidad',
    e: t`Dada $f(x) = \begin{cases}\dfrac{\sin(x^2)}{x} & x>0\\ x^2-2x & x\le0\end{cases}$, se pide:`,
    p: [['a', 'Estudiar la continuidad y derivabilidad de la función f(x).']],
    i: 'Solo hay que estudiar x = 0; fuera, cada trozo es continuo y derivable.',
    s: [['a', [
      t`$f(0) = 0$; $\lim_{x\to0^+}\frac{\sin x^2}{x} = \lim x\cdot\frac{\sin x^2}{x^2} = 0$: continua.`,
      t`$f'(0^+) = \lim\frac{\sin h^2}{h^2} = 1$; $f'(0^-) = \lim\frac{h^2-2h}{h} = -2$.`
    ], 'Continua en ℝ; derivable en ℝ ∖ {0}']],
    d: ['Derivar los trozos y evaluar sin comprobar la continuidad.'] },

  { n: 59, f: 'Junio 2008', t: 'estudio',
    e: t`Calcular las asíntotas de la función $f(x) = \dfrac{(2x-1)^2}{4x^2+1}$.`,
    i: 'Denominador sin raíces reales: solo horizontal.',
    s: [['', [t`$4x^2+1>0$: no hay asíntotas verticales.`, t`$\lim_{x\to\pm\infty}\frac{4x^2-4x+1}{4x^2+1} = 1$: horizontal $y=1$ (y por tanto no hay oblicuas).`], t`$y = 1$`]],
    d: ['Buscar oblicuas cuando ya hay horizontal.'] },

  { n: 60, f: 'Junio 2008', t: 'teoremas',
    e: t`Demostrar que la ecuación $x^3 + x - 5 = 0$ tiene al menos una solución en el intervalo $(1,2)$.`,
    i: 'Bolzano.',
    s: [['', [t`$f(x) = x^3+x-5$ es continua en $[1,2]$; $f(1) = -3<0$, $f(2) = 5>0$.`], 'Existe solución en (1, 2)']],
    d: ['No mencionar la continuidad.'] }
]);
})();

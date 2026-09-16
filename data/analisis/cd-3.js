(function () {
const t = String.raw;

M2.listar('cd', [
  { n: 127, f: 'Modelo cero 2016-17', t: 'teoremas',
    p: [['a', 'Enunciar el teorema de Bolzano.'], ['b', t`Demostrar que la ecuación $x^3+2x = 1+\sin x$ tiene exactamente una única solución real.`]],
    i: t`$g(x) = x^3+2x-1-\sin x$: Bolzano y $g'>0$.`,
    s: [
      ['a', [t`Si $f$ es continua en $[a,b]$ y $f(a)f(b)<0$, existe $c\in(a,b)$ con $f(c) = 0$.`]],
      ['b', [t`$g(0) = -1<0$, $g(1) = 2-\sin1>0$: existe solución.`, t`$g'(x) = 3x^2+2-\cos x\ge1>0$: estrictamente creciente, solución única.`]]
    ],
    d: [t`Acotar mal $-\cos x\ge-1$.`] },

  { n: 128, f: 'Modelo cero 2016-17', t: 'optimizacion',
    e: 'Se desea vallar un terreno rectangular usando 80 metros de una tela metálica pero dejando una abertura de 20 metros sin vallar en uno de los lados para colocar después una puerta. Calcular las dimensiones de la parcela rectangular de área máxima que puede vallarse de esa manera y el valor de dicha área.',
    i: 'El perímetro total es 80 + 20 = 100 m.',
    s: [['', [t`$2x+2y = 100\Rightarrow y = 50-x$; $A(x) = x(50-x)$.`, t`$A'(x) = 50-2x = 0\Rightarrow x = 25$ (máximo). El lado con puerta mide 25 ≥ 20.`], 'Cuadrado de 25 m de lado; área 625 m²']],
    d: ['Usar 80 como perímetro total.'] },

  { n: 129, f: 'Modelo cero 2016-17', t: 'continuidad',
    p: [['a', t`Estudiar según los valores de $a$ la continuidad de la función $f(x) = \begin{cases}\frac1x - \frac1{\sin x} & x\neq0\\ a & x=0\end{cases}$ en el intervalo $\left(-\frac\pi2,\frac\pi2\right)$.`]],
    i: t`El límite en 0 es $0$ (ejercicio 21).`,
    s: [['a', [t`Fuera de 0 es continua ($\sin x\neq0$ en el intervalo).`, t`$\lim_{x\to0}\left(\frac1x-\frac1{\sin x}\right) = 0$.`], t`Continua si $a = 0$; si $a\neq0$, discontinuidad evitable en 0`]],
    d: ['No calcular el límite y dar la respuesta a ojo.'] },

  { n: 130, f: 'Junio 2017', t: 'teoremas',
    p: [['a', 'Enunciar el teorema de Bolzano e interpretarlo geométricamente.'], ['b', t`Encontrar un intervalo en el que $P(x) = x^6+x^4-1$ tenga al menos una raíz.`]],
    i: 'Buscar un cambio de signo.',
    s: [
      ['a', ['Si f es continua en [a, b] y toma valores de signo contrario en los extremos, su gráfica corta al eje OX en algún punto intermedio.']],
      ['b', [t`$P(0) = -1<0$ y $P(1) = 1>0$.`], '(0, 1)']
    ],
    d: ['No mencionar la continuidad del polinomio.'] },

  { n: 131, f: 'Junio 2017', t: 'tangente',
    p: [['a', t`Calcular la recta tangente a la curva $f(x) = 4e^{x-1}$ en el punto $(1,f(1))$.`]],
    i: 'Punto y pendiente en x = 1.',
    s: [['a', [t`$f(1) = 4$, $f'(1) = 4$.`], t`$y = 4x$`]],
    d: [t`Calcular $e^0$ como 0.`] },

  { n: 132, f: 'Junio 2017', t: 'parametros',
    p: [['a', t`Dado el polinomio $P(x) = \frac{x^3}{3} - \frac{3x^2}{2} + 2x + C$, hallar $C$ para que el valor de $P(x)$ en su mínimo relativo sea 1.`], ['b', t`Calcular $\displaystyle\lim_{x\to0^+}x\ln x$.`]],
    i: 'Localizar el mínimo con P′ y P″ y después imponer el valor.',
    s: [
      ['a', [t`$P'(x) = (x-1)(x-2)$; $P''(2) = 1>0$: mínimo en $x=2$.`, t`$P(2) = \frac83-6+4+C = \frac23+C = 1$.`], t`$C = \frac13$`],
      ['b', [t`$\frac{\ln x}{1/x}$ y L'Hôpital: $-x\to0$.`], '0']
    ],
    d: ['Imponer el valor en el máximo (x = 1).'] },

  { n: 133, f: 'Junio 2017', t: 'continuidad',
    e: t`Sea $f(x) = \begin{cases}(x-1)^2 & x\le1\\ a+\ln x & x>1\end{cases}$`,
    p: [['a', t`Encontrar $a$ para que la función sea continua.`]],
    i: 'Igualar límites laterales en x = 1.',
    s: [['a', [t`$f(1) = 0$; $\lim_{x\to1^+}(a+\ln x) = a$.`], t`$a = 0$`]],
    d: ['No comprobar la continuidad del resto del dominio.'] },

  { n: 134, f: 'Septiembre 2017', t: 'parametros',
    p: [['a', t`Dada la función $f(x) = \begin{cases}x & x<0\\ x^2+ax & x\ge0\end{cases}$, calcular $a$ para que $f$ sea derivable en $x=0$.`], ['b', t`Hallar $a$, $b$ y $c$ para que la función $f(x) = ax^2 + b\sin x + c$ verifique $f(0) = 0$, $f'(0) = 1$ y $f''(0) = 2$.`]],
    i: 'a) Derivadas laterales. b) Derivar dos veces y sustituir.',
    s: [
      ['a', [t`Es continua en 0. $f'(0^-) = 1$, $f'(0^+) = a$.`], t`$a = 1$`],
      ['b', [t`$f(0) = c = 0$; $f'(x) = 2ax+b\cos x$, $f'(0) = b = 1$; $f''(x) = 2a - b\sin x$, $f''(0) = 2a = 2$.`], t`$a = 1,\ b = 1,\ c = 0$`]
    ],
    d: ['Olvidar comprobar la continuidad.'] },

  { n: 135, f: 'Septiembre 2017', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0}\frac{e^x-e^{x^2}}{x}$.`]],
    i: t`$\frac00$: L'Hôpital.`,
    s: [['a', [t`$\dfrac{e^x-2xe^{x^2}}{1}\to1$.`], '1']],
    d: [t`Derivar $e^{x^2}$ como $e^{x^2}$.`] },

  { n: 136, f: 'Septiembre 2017', t: 'estudio',
    e: t`Consideremos la función $f(x) = \dfrac{x^2+1}{x^2+2}$. Calcular el dominio, asíntotas, intervalos de crecimiento y decrecimiento, extremos relativos. Esbozar su gráfica.`,
    i: t`$f'(x) = \frac{2x}{(x^2+2)^2}$.`,
    s: [['', [t`Dominio $\mathbb R$; asíntota $y=1$.`, t`Decrece en $(-\infty,0)$, crece en $(0,\infty)$; mínimo $\left(0,\frac12\right)$.`]]],
    d: ['Errores al derivar el cociente.'] },

  { n: 137, f: 'Septiembre 2017', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0}\frac{xe^x-\sin x}{x^2}$.`]],
    i: t`$\frac00$: L'Hôpital dos veces.`,
    s: [['a', [t`$\dfrac{e^x+xe^x-\cos x}{2x}$ ($\frac00$) $\to\dfrac{2e^x+xe^x+\sin x}{2}\to1$.`], '1']],
    d: ['Derivar mal xeˣ.'] },

  { n: 138, f: 'Junio 2018 y modelo cero COVID', t: 'estudio',
    e: t`Dada la función $f(x) = 3x^4+x^3-1$, determínense sus intervalos de crecimiento y decrecimiento, sus extremos relativos y el número total de puntos en los que $f(x)$ se anula.`,
    i: t`$f'(x) = 3x^2(4x+1)$; el factor $3x^2$ no cambia de signo.`,
    s: [['', [
      t`Decrece en $(-\infty,-\frac14)$ y crece en $(-\frac14,\infty)$; mínimo $\left(-\frac14,-\frac{257}{256}\right)$. En $x=0$ no hay extremo.`,
      t`$f\to+\infty$ en ambos lados y el mínimo es negativo: por Bolzano y monotonía hay un cero en cada tramo.`
    ], 'Se anula exactamente en 2 puntos']],
    d: ['Considerar x = 0 un extremo.', 'Contar raíces sin justificar con monotonía.'] },

  { n: 139, f: 'Junio 2018, septiembre 2016 y modelo COVID', t: 'estudio',
    e: t`Dada la función $f(x) = xe^{-x}$, determínense su dominio de definición, asíntotas, intervalos de crecimiento y decrecimiento, extremos relativos, intervalos de concavidad y convexidad y puntos de inflexión. Esbócese también su gráfica.`,
    i: t`$f' = (1-x)e^{-x}$, $f'' = (x-2)e^{-x}$.`,
    s: [['', [t`Dominio $\mathbb R$; asíntota $y=0$ en $+\infty$.`, t`Crece en $(-\infty,1)$, decrece en $(1,\infty)$; máximo $\left(1,\frac1e\right)$.`, t`$\cap$ en $(-\infty,2)$, $\cup$ en $(2,\infty)$; inflexión $\left(2,\frac{2}{e^2}\right)$.`]]],
    d: ['Poner asíntota horizontal también en −∞.'] },

  { n: 140, f: 'Junio 2018 y modelo cero COVID', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0}\frac{e^x-\cos x}{\ln(1+x)}$.`]],
    i: t`$\frac00$: L'Hôpital.`,
    s: [['a', [t`$\dfrac{e^x+\sin x}{\frac1{1+x}}\to\frac11$.`], '1']],
    d: [t`Derivar $-\cos x$ con el signo cambiado.`] },

  { n: 141, f: 'Septiembre 2018', t: 'tangente',
    e: t`Sea la función $f(x) = \sin x$.`,
    p: [['a', t`Encontrar las rectas tangentes a la gráfica de la función $f(x)$ en los puntos $x=0$ y $x=\pi$. Encontrar el punto en que se cortan ambas rectas tangentes.`]],
    i: 'Dos tangentes y resolver el sistema.',
    s: [['a', [t`En 0: $y = x$. En $\pi$: $f(\pi) = 0$, $f'(\pi) = -1$: $y = -x+\pi$.`, t`$x = -x+\pi\Rightarrow x = \frac\pi2$.`], t`$y=x$, $y = -x+\pi$; se cortan en $\left(\frac\pi2,\frac\pi2\right)$`]],
    d: [t`Evaluar $\cos\pi = 1$.`] },

  { n: 142, f: 'Septiembre 2018', t: 'parametros',
    e: t`Sea la función $f(x) = \frac1x + ax + b$.`,
    p: [['a', t`Encontrar $a$ y $b$ para que la función tenga un mínimo relativo en el punto $\left(\frac12,6\right)$.`], ['b', t`Suponiendo que $a=4$ y $b=2$, estudia su continuidad y, en el caso de tenerlas, sus asíntotas.`]],
    i: t`$f'\left(\frac12\right) = 0$ y $f\left(\frac12\right) = 6$.`,
    s: [
      ['a', [t`$f'(x) = -\frac1{x^2}+a$: $-4+a = 0\Rightarrow a = 4$.`, t`$f\left(\frac12\right) = 2+2+b = 6\Rightarrow b = 2$. $f''\left(\frac12\right) = 16>0$: mínimo.`], t`$a = 4,\ b = 2$`],
      ['b', [t`Continua en $\mathbb R\setminus\{0\}$. Asíntota vertical $x=0$; oblicua $y = 4x+2$.`]]
    ],
    d: ['No comprobar que es mínimo.', 'Buscar horizontal en vez de oblicua.'] },

  { n: 143, f: 'Septiembre 2018', t: 'optimizacion',
    e: 'De todos los rectángulos cuyo perímetro es 40 cm, encontrar el que tiene la diagonal de menor longitud.',
    i: 'Minimizar el cuadrado de la diagonal.',
    s: [['', [t`$x+y = 20$; $D(x) = x^2+(20-x)^2$.`, t`$D'(x) = 4x-40 = 0\Rightarrow x = 10$; $D''>0$.`], 'Cuadrado de lado 10 cm (diagonal 10√2 cm)']],
    d: ['Usar x + y = 40.'] },

  { n: 144, f: 'Septiembre 2018', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to+\infty}\frac{3e^x-\sin x}{e^x+x}$.`]],
    i: t`Dividir entre $e^x$; L'Hôpital no conviene por el seno.`,
    s: [['a', [t`$\dfrac{3-\frac{\sin x}{e^x}}{1+\frac{x}{e^x}}\to\dfrac{3-0}{1+0}$ ($\sin x$ está acotado).`], '3']],
    d: ['Aplicar L\'Hôpital y obtener expresiones con senos oscilantes sin límite.'] },

  { n: 145, f: 'Junio 2019', t: 'estudio',
    e: t`Dada la función $f(x) = 2x^3+3x^2-12x$, para $x\in\mathbb R$:`,
    p: [['a', 'Calcule sus máximos y mínimos relativos y sus intervalos de crecimiento y decrecimiento.'], ['b', 'Calcule el máximo y mínimo absolutos en el intervalo [−2, 2].']],
    i: t`$f'(x) = 6(x+2)(x-1)$.`,
    s: [
      ['a', [t`Crece en $(-\infty,-2)\cup(1,\infty)$, decrece en $(-2,1)$. Máximo $(-2,20)$, mínimo $(1,-7)$.`]],
      ['b', [t`$f(-2) = 20$, $f(1) = -7$, $f(2) = 4$.`], 'Máximo absoluto 20 (x = −2); mínimo absoluto −7 (x = 1)']
    ],
    d: ['En b), no evaluar los extremos del intervalo.'] },

  { n: 146, f: 'Junio 2019', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0}\frac{\cos(x)-1}{x\sin(x)}$.`]],
    i: 'Infinitésimos equivalentes.',
    s: [['a', [t`$\dfrac{-x^2/2}{x\cdot x}$.`], t`$-\frac12$`]],
    d: ['Signo de cos x − 1.'] },

  { n: 147, f: 'Junio 2019', t: 'parametros',
    e: t`Sea el polinomio $f(x) = ax^3+bx^2+cx+d$ del cual sabemos que $f(0) = 1$, $f(1) = 0$ y que tiene extremos relativos en $x=0$ y $x=1$. Calcular $a$, $b$, $c$ y $d$.`,
    i: 'Cuatro condiciones, cuatro ecuaciones.',
    s: [['', [t`$d = 1$; $f'(0) = c = 0$.`, t`$f'(1) = 3a+2b = 0$ y $f(1) = a+b+1 = 0$.`, t`$a = 2$, $b = -3$. Comprobación: $f''(0) = -6$, $f''(1) = 6$.`], t`$f(x) = 2x^3-3x^2+1$`]],
    d: ['Plantear f(1) = 0 con el término independiente olvidado.'] },

  { n: 148, f: 'Junio 2019', t: 'limites',
    p: [['b', t`Calcular $\displaystyle\lim_{x\to0}\frac{x\sin(x)}{3\cos(x)-3}$.`]],
    i: 'Infinitésimos equivalentes.',
    s: [['b', [t`$\dfrac{x^2}{3\cdot(-x^2/2)}$.`], t`$-\frac23$`]],
    d: ['Sacar mal el factor 3.'] },

  { n: 149, f: 'Julio 2019 (extraordinaria)', t: 'estudio',
    e: t`Dada la función $f(x) = \begin{cases}-x^2-2x & x<0\\ x^2-4x & x\ge0\end{cases}$:`,
    p: [['a', 'Probar que posee un máximo relativo en −1 y un mínimo relativo en 2.'], ['b', 'Probar que no posee extremo relativo en 0.']],
    i: 'Cada extremo está dentro de un trozo; en 0, estudiar el crecimiento a ambos lados.',
    s: [
      ['a', [t`Para $x<0$: $f' = -2x-2 = 0$ en $-1$ y $f'' = -2<0$: máximo $(-1,1)$.`, t`Para $x>0$: $f' = 2x-4 = 0$ en $2$ y $f'' = 2>0$: mínimo $(2,-4)$.`]],
      ['b', [t`$f$ es continua en 0 y $f'(0^-) = -2<0$, $f'(0^+) = -4<0$: decrece en un entorno de 0, así que no hay extremo.`]]
    ],
    d: ['Concluir que hay extremo en 0 porque no es derivable.'] },

  { n: 150, f: 'Julio 2019 (extraordinaria)', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0}\frac{\sin x}{e^x-\cos x}$.`]],
    i: t`$\frac00$: L'Hôpital.`,
    s: [['a', [t`$\dfrac{\cos x}{e^x+\sin x}\to1$.`], '1']],
    d: [t`Derivar $-\cos x$ como $-\sin x$.`] },

  { n: 151, f: 'Julio 2019 (extraordinaria)', t: 'teoremas',
    p: [['a', 'Enunciar el teorema de Rolle.'], ['b', t`Indicar un punto en el que la función $f(x) = 2x-\sin x$ tome el valor 0, y demostrar (o bien usando el teorema del apartado previo o bien con algún otro razonamiento) que esta función sólo se anula en ese punto.`]],
    i: 'Si hubiera dos ceros, por Rolle f′ se anularía entre ellos.',
    s: [
      ['a', [t`Si $f$ es continua en $[a,b]$, derivable en $(a,b)$ y $f(a) = f(b)$, existe $c\in(a,b)$ con $f'(c)=0$.`]],
      ['b', [t`$f(0) = 0$.`, t`Si existiera otro cero $x_1$, por Rolle habría $c$ con $f'(c) = 2-\cos c = 0$, imposible porque $2-\cos c\ge1$.`], 'Solo se anula en x = 0']
    ],
    d: ['Dar el punto sin demostrar la unicidad.'] },

  { n: 152, f: 'Julio 2020 (ordinaria COVID)', t: 'estudio',
    e: t`Representar gráficamente la función $f(x) = xe^x$, calculando previamente sus extremos relativos, intervalos de crecimiento y decrecimiento, concavidad y convexidad y sus asíntotas.`,
    i: t`$f' = (1+x)e^x$, $f'' = (2+x)e^x$.`,
    s: [['', [t`Decrece en $(-\infty,-1)$, crece en $(-1,\infty)$; mínimo $\left(-1,-\frac1e\right)$.`, t`$\cap$ en $(-\infty,-2)$, $\cup$ en $(-2,\infty)$; inflexión $\left(-2,-\frac2{e^2}\right)$.`, t`Asíntota $y=0$ en $-\infty$.`]]],
    d: [t`Calcular mal $\lim_{x\to-\infty}xe^x$.`] },

  { n: 153, f: 'Julio 2020 (ordinaria COVID)', t: 'teoremas',
    e: t`Demuestre que la ecuación $x^3-12x = -2$ tiene una solución en el intervalo $[-2,2]$ y pruebe además que esa solución es única.`,
    i: t`$g(x) = x^3-12x+2$ decreciente en $(-2,2)$.`,
    s: [['', [t`$g(-2) = 18>0$ y $g(2) = -14<0$: Bolzano.`, t`$g'(x) = 3(x^2-4)<0$ en $(-2,2)$: estrictamente decreciente, única solución.`]]],
    d: ['Olvidar pasar −2 al primer miembro.'] },

  { n: 154, f: 'Julio 2020 (ordinaria COVID)', t: 'limites',
    e: t`Calcular $\displaystyle\lim_{x\to0}\frac{e^x-\cos x-x}{e^x+\sin x-1}$.`,
    i: t`$\frac00$: L'Hôpital una vez.`,
    s: [['', [t`$\dfrac{e^x+\sin x-1}{e^x+\cos x}\to\dfrac{0}{2}$.`], '0']],
    d: ['Seguir aplicando L\'Hôpital cuando ya no hay indeterminación.'] },

  { n: 155, f: 'Septiembre 2020 (COVID)', t: 'parametros',
    e: t`Determinar la función $f(x) = x^3+ax^2+bx+c$, conociendo que tiene un punto de inflexión en $x=1$ y que la recta tangente a su gráfica en el punto $(-1,0)$ es el eje de abscisas.`,
    i: t`$f''(1) = 0$, $f(-1) = 0$ y $f'(-1) = 0$ (tangente horizontal $y=0$).`,
    s: [['', [t`$f''(1) = 6+2a = 0\Rightarrow a = -3$.`, t`$f'(-1) = 3-2a+b = 0\Rightarrow b = -9$.`, t`$f(-1) = -1+a-b+c = 0\Rightarrow c = -5$.`], t`$f(x) = x^3-3x^2-9x-5$`]],
    d: ['No traducir «la tangente es el eje de abscisas» en dos condiciones.'] },

  { n: 156, f: 'Septiembre 2020 (COVID)', t: 'teoremas',
    e: t`Demostrar que la ecuación $x^4+3x = 1+\sin x$ tiene alguna solución real en el intervalo $[0,2]$. Probar que la solución es única.`,
    i: t`$g(x) = x^4+3x-1-\sin x$.`,
    s: [['', [t`$g(0) = -1<0$, $g(2) = 21-\sin2>0$: Bolzano.`, t`$g'(x) = 4x^3+3-\cos x\ge2>0$ en $[0,2]$: única.`]]],
    d: ['No acotar el coseno para asegurar el signo de g′.'] },

  { n: 157, f: 'Septiembre 2020 (COVID)', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to1}\frac{\sqrt{x^2-x+1}-\sqrt{2x-1}}{1-x}$.`]],
    i: 'Conjugado.',
    s: [['a', [t`Numerador por el conjugado: $\dfrac{x^2-3x+2}{(1-x)(\sqrt{x^2-x+1}+\sqrt{2x-1})} = \dfrac{-(x-2)}{\sqrt{x^2-x+1}+\sqrt{2x-1}}$.`, t`En $x=1$: $\frac{1}{2}$.`], t`$\frac12$`]],
    d: ['Factorizar mal x² − 3x + 2.', 'Signo al simplificar (x − 1)/(1 − x).'] },

  { n: 158, f: 'Septiembre 2020 y septiembre 2011', t: 'estudio',
    p: [['a', t`Dada la función $f(x) = \dfrac{\ln x}{x}$, encontrar sus extremos relativos y los intervalos de crecimiento y decrecimiento.`]],
    i: t`$f' = \frac{1-\ln x}{x^2}$.`,
    s: [['a', [t`Crece en $(0,e)$, decrece en $(e,\infty)$.`], t`Máximo $\left(e,\frac1e\right)$`]],
    d: ['Olvidar el dominio (0, ∞).'] },

  { n: 159, f: 'Junio 2021', t: 'estudio',
    e: t`Representar la función $f(x) = e^{x^2}$, determinando antes sus intervalos de crecimiento y decrecimiento, sus extremos relativos, sus intervalos de concavidad y convexidad y sus asíntotas.`,
    i: t`$f' = 2xe^{x^2}$, $f'' = (2+4x^2)e^{x^2}>0$.`,
    s: [['', [t`Decrece en $(-\infty,0)$, crece en $(0,\infty)$; mínimo $(0,1)$.`, t`$\cup$ en $\mathbb R$, sin inflexión.`, 'Sin asíntotas.']]],
    d: ['Confundirla con la campana e^(−x²).'] },

  { n: 160, f: 'Junio 2021', t: 'limites',
    e: t`Calcular $\displaystyle\lim_{x\to0}\frac{e^x-x-\cos(3x)}{\sin^2(x)}$.`,
    i: t`$\frac00$: L'Hôpital dos veces.`,
    s: [['', [t`$\dfrac{e^x-1+3\sin3x}{\sin2x}$ ($\frac00$) $\to\dfrac{e^x+9\cos3x}{2\cos2x}\to\dfrac{10}{2}$.`], '5']],
    d: ['Olvidar los factores 3 y 9 de la regla de la cadena.'] },

  { n: 161, f: 'Julio 2021', t: 'estudio',
    e: t`Dada la función $f(x) = x^5-5x-1$, determínense sus intervalos de crecimiento y decrecimiento, sus extremos relativos, sus intervalos de concavidad y convexidad y sus puntos de inflexión.`,
    i: t`$f' = 5(x^2-1)(x^2+1)$, $f'' = 20x^3$.`,
    s: [['', [t`Crece en $(-\infty,-1)\cup(1,\infty)$, decrece en $(-1,1)$. Máximo $(-1,3)$, mínimo $(1,-5)$.`, t`$\cap$ en $(-\infty,0)$, $\cup$ en $(0,\infty)$; inflexión $(0,-1)$.`]]],
    d: ['Factorizar mal x⁴ − 1.'] },

  { n: 162, f: 'Julio 2021', t: 'limites',
    e: t`Calcular el valor de $m>0$ para el cual se verifica que $\displaystyle\lim_{x\to0}\frac{1-\cos(mx)}{x^2} = 2$.`,
    i: t`$1-\cos(mx)\sim\frac{m^2x^2}{2}$.`,
    s: [['', [t`El límite vale $\frac{m^2}{2} = 2$.`], t`$m = 2$`]],
    d: ['Dar también m = −2 (el enunciado pide m > 0).'] },

  { n: 163, f: 'Julio 2021', t: 'continuidad',
    p: [['a', t`Estudiar la continuidad de la función definida por $f(x) = \begin{cases}\dfrac{1-\cos x}{x} & x\neq0\\ 0 & x=0\end{cases}$`]],
    i: 'Igual que el ejercicio 62.',
    s: [['a', [t`$\lim_{x\to0}\frac{1-\cos x}{x} = 0 = f(0)$.`], 'Continua en ℝ']],
    d: ['No justificar el límite.'] },

  { n: 164, f: 'Julio 2021', t: 'teoremas',
    e: t`Se considera la función $f(x) = x - \cos(x)$.`,
    p: [['a', t`Demostrar que la ecuación $f(x) = 0$ tiene al menos una solución en el intervalo $[0,\pi/2]$.`], ['b', t`Probar que la ecuación $f(x) = 0$ solo puede tener una solución en el intervalo $[0,\pi/2]$, de modo que la solución del apartado anterior es la única.`]],
    i: 'Bolzano y monotonía.',
    s: [
      ['a', [t`$f(0) = -1<0$, $f\left(\frac\pi2\right) = \frac\pi2>0$, $f$ continua.`]],
      ['b', [t`$f'(x) = 1+\sin x\ge1>0$ en $[0,\frac\pi2]$: estrictamente creciente.`]]
    ],
    d: ['Usar Rolle sin plantear el razonamiento por reducción al absurdo.'] },

  { n: 165, f: 'Junio 2022', t: 'estudio',
    e: t`Dada la función $f(x) = xe^x$, determínense su dominio de definición, asíntotas, intervalos de crecimiento y decrecimiento, extremos relativos, intervalos de concavidad y convexidad y puntos de inflexión. Esbócese también su gráfica.`,
    i: 'Como el ejercicio 152.',
    s: [['', [t`Dominio $\mathbb R$; asíntota $y=0$ en $-\infty$.`, t`Mínimo $\left(-1,-\frac1e\right)$; inflexión $\left(-2,-\frac2{e^2}\right)$.`]]],
    d: ['Poner asíntota horizontal en +∞.'] },

  { n: 166, f: 'Julio 2022', t: 'limites',
    p: [['a', t`Calcule $\displaystyle\lim_{x\to0}\frac{e^x-x-1}{x^2}$.`]],
    i: t`$\frac00$: L'Hôpital dos veces.`,
    s: [['a', [t`$\dfrac{e^x-1}{2x}\to\dfrac{e^x}{2}\to\frac12$.`], t`$\frac12$`]],
    d: ['Parar tras la primera derivada.'] },

  { n: 167, f: 'Junio 2022', t: 'limites',
    p: [['b', t`Calcule $\displaystyle\lim_{x\to0}\frac{x\sin x}{2-2\cos x}$.`]],
    i: 'Infinitésimos equivalentes.',
    s: [['b', [t`$\dfrac{x^2}{2\cdot\frac{x^2}{2}}$.`], '1']],
    d: ['Equivalencia mal usada para 1 − cos x.'] },

  { n: 168, f: 'Julio 2022', t: 'estudio',
    e: t`Dada la función $f(x) = \dfrac{x^2}{2-x}$, se pide:`,
    p: [['a', 'Encuentre su dominio y calcule sus asíntotas, si las tiene.'], ['b', 'Determine los intervalos de crecimiento y decrecimiento y los máximos y mínimos relativos, si los tiene.']],
    i: t`$f(x) = -x-2+\frac{4}{2-x}$.`,
    s: [
      ['a', [t`Dominio $\mathbb R\setminus\{2\}$. Vertical $x=2$; oblicua $y = -x-2$.`]],
      ['b', [t`$f'(x) = \frac{x(4-x)}{(2-x)^2}$: decrece en $(-\infty,0)\cup(4,\infty)$, crece en $(0,2)\cup(2,4)$.`, t`Mínimo $(0,0)$, máximo $(4,-8)$.`]]
    ],
    d: ['Extrañarse de que el máximo quede por debajo del mínimo (ramas distintas).'] },

  { n: 169, f: 'Julio 2022', t: 'limites',
    p: [['a', t`Calcule $\displaystyle\lim_{x\to0}\frac{\ln(1+x)}{e^x-1}$.`]],
    i: t`$\frac00$.`,
    s: [['a', [t`L'Hôpital: $\dfrac{1/(1+x)}{e^x}\to1$.`], '1']],
    d: ['No indicar la indeterminación.'] },

  { n: 170, f: 'Julio 2022', t: 'teoremas',
    p: [['a', 'Enuncie el teorema de Bolzano.'], ['b', t`Averigüe si la función $f(x) = x+\sin x-2$ se anula en algún punto del intervalo $\left[0,\frac\pi2\right]$.`]],
    i: 'Comprobar el cambio de signo.',
    s: [
      ['a', [t`Si $f$ es continua en $[a,b]$ y $f(a)f(b)<0$, existe $c\in(a,b)$ con $f(c)=0$.`]],
      ['b', [t`$f(0) = -2<0$, $f\left(\frac\pi2\right) = \frac\pi2-1>0$.`], 'Sí se anula']
    ],
    d: ['Aplicar Bolzano sin comprobar la continuidad.'] },

  { n: 171, f: 'Junio 2023', t: 'parametros',
    p: [['a', t`Determinar $a$ y $b$ de modo que las funciones $f(x) = x^2-a$ y $g(x) = (x-b)e^x$ tomen el mismo valor en un punto en el que ambas tengan un extremo relativo.`], ['b', t`Demostrar que la función $f(x) = 2x+\sin x$ solo se anula en el punto $x=0$.`]],
    i: 'El extremo de f está en x = 0; el de g, en x = b − 1.',
    s: [
      ['a', [t`$f'(x) = 2x = 0\Rightarrow x = 0$. $g'(x) = (x-b+1)e^x = 0\Rightarrow x = b-1$.`, t`Mismo punto: $b = 1$. Mismo valor: $-a = g(0) = -1$.`], t`$a = 1,\ b = 1$`],
      ['b', [t`$f(0) = 0$ y $f'(x) = 2+\cos x>0$: estrictamente creciente.`]]
    ],
    d: ['Derivar mal el producto (x − b)eˣ.'] },

  { n: 172, f: 'Junio 2023', t: 'estudio',
    p: [['a', t`Determínense el dominio de definición, intervalos de crecimiento y decrecimiento y los máximos y mínimos relativos, si existen, de la función $f(x) = x(\ln x-1)$.`]],
    i: t`$f'(x) = \ln x$.`,
    s: [['a', [t`Dominio $(0,\infty)$. Decrece en $(0,1)$, crece en $(1,\infty)$.`], t`Mínimo $(1,-1)$`]],
    d: ['Derivar el producto olvidando un término.'] },

  { n: 173, f: 'Junio 2023', t: 'limites',
    e: t`Calcular $\displaystyle\lim_{x\to2}\frac{\sqrt{x^3+x-1}-\sqrt{x^3+1}}{x-2}$.`,
    i: 'Conjugado: los términos x³ se cancelan.',
    s: [['', [t`$\dfrac{(x^3+x-1)-(x^3+1)}{(x-2)(\sqrt{x^3+x-1}+\sqrt{x^3+1})} = \dfrac{1}{\sqrt{x^3+x-1}+\sqrt{x^3+1}}$.`, t`En $x=2$: $\frac{1}{3+3}$.`], t`$\frac16$`]],
    d: ['No simplificar el factor (x − 2).'] },

  { n: 174, f: 'Julio 2023', t: 'continuidad',
    e: t`Sea $f(x) = \begin{cases}\dfrac1{2-x} & x<1\\ \ln(x) & x\ge1\end{cases}$`,
    p: [['a', t`Estudiar su continuidad y derivabilidad en $x=1$.`], ['b', 'Estudiar sus asíntotas verticales y horizontales.']],
    i: 'Los límites laterales en 1 no coinciden.',
    s: [
      ['a', [t`$\lim_{x\to1^-}\frac1{2-x} = 1$ y $f(1) = \ln1 = 0$: salto finito.`], 'No es continua ni, por tanto, derivable en x = 1'],
      ['b', [t`Sin asíntotas verticales ($x=2$ no pertenece al trozo $x<1$).`, t`Horizontal $y=0$ en $-\infty$; en $+\infty$, $\ln x\to\infty$.`]]
    ],
    d: ['Poner asíntota vertical en x = 2.'] },

  { n: 175, f: 'Julio 2023', t: 'estudio',
    e: t`Dada la función $f(x) = x^2(x+3)$, determinar su dominio de definición, puntos de corte de su gráfica con los ejes, intervalos de crecimiento y decrecimiento y extremos relativos.`,
    i: t`$f'(x) = 3x(x+2)$.`,
    s: [['', [t`Dominio $\mathbb R$; cortes $(0,0)$ y $(-3,0)$.`, t`Crece en $(-\infty,-2)\cup(0,\infty)$, decrece en $(-2,0)$. Máximo $(-2,4)$, mínimo $(0,0)$.`]]],
    d: ['Olvidar el corte doble en x = 0.'] },

  { n: 176, f: 'Julio 2023', t: 'limites',
    p: [['a', t`Calcular $\displaystyle\lim_{x\to0}\frac{\sin(x^2)}{x^3+4x^2}$.`]],
    i: t`$\sin(x^2)\sim x^2$.`,
    s: [['a', [t`$\dfrac{x^2}{x^2(x+4)}\to\frac14$.`], t`$\frac14$`]],
    d: ['No sacar factor común x².'] }
]);
})();

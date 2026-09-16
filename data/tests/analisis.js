window.M2 = window.M2 || {};
M2.tests = M2.tests || [];

(function () {
const t = String.raw;

M2.tests.push(
  /* ------------------------------ TEORÍA ------------------------------ */
  {
    id: 'ana-teoria-facil', bloque: 'analisis', tipo: 'teoria', nivel: 'facil', tema: 'Conceptos básicos',
    preguntas: [
      { enunciado: t`Dominio de $f(x) = \dfrac{1}{x-2}$`, opciones: [t`$\mathbb R$`, t`$\mathbb R\setminus\{2\}$`, t`$(2,\infty)$`, t`$\mathbb R\setminus\{0\}$`], correcta: 1, explicacion: 'El denominador no puede anularse.' },
      { enunciado: t`Dominio de $f(x) = \sqrt{x-3}$`, opciones: [t`$[3,\infty)$`, t`$(3,\infty)$`, t`$\mathbb R$`, t`$(-\infty,3]$`], correcta: 0, explicacion: t`El radicando debe ser mayor o igual que 0: $x\ge3$.` },
      { enunciado: t`Dominio de $f(x) = \ln x$`, opciones: [t`$\mathbb R$`, t`$[0,\infty)$`, t`$(0,\infty)$`, t`$\mathbb R\setminus\{0\}$`], correcta: 2, explicacion: 'El logaritmo solo está definido para valores positivos.' },
      { enunciado: t`La derivada de $x^n$ es…`, opciones: [t`$x^{n-1}$`, t`$nx^{n-1}$`, t`$nx^n$`, t`$\frac{x^{n+1}}{n+1}$`], correcta: 1, explicacion: t`$\frac{x^{n+1}}{n+1}$ es una primitiva, no la derivada.` },
      { enunciado: t`La derivada de $e^x$ es…`, opciones: [t`$xe^{x-1}$`, t`$e^x$`, t`$\ln x$`, t`$\frac{e^x}{x}$`], correcta: 1, explicacion: 'La exponencial de base e es su propia derivada.' },
      { enunciado: t`Si $f'(x) > 0$ en un intervalo, entonces $f$ en ese intervalo es…`, opciones: ['creciente', 'decreciente', 'constante', 'cóncava'], correcta: 0, explicacion: 'El signo de la primera derivada da la monotonía.' },
      { enunciado: t`La recta $x = a$ es asíntota vertical de $f$ si…`, opciones: [t`$f(a) = 0$`, t`$\lim_{x\to a} f(x) = \pm\infty$ (al menos un lateral)`, t`$\lim_{x\to\infty} f(x) = a$`, t`$f'(a) = 0$`], correcta: 1, explicacion: 'Basta con que uno de los límites laterales sea infinito.' },
      { enunciado: t`La recta $y = L$ es asíntota horizontal de $f$ si…`, opciones: [t`$\lim_{x\to\pm\infty} f(x) = L$`, t`$f(L) = 0$`, t`$\lim_{x\to L} f(x) = \infty$`, t`$f'(L) = 0$`], correcta: 0, explicacion: 'Se estudia por separado en +∞ y en −∞.' },
      { enunciado: t`$\displaystyle\int\frac1x\,dx =$`, opciones: [t`$\ln|x| + C$`, t`$-\frac{1}{x^2}+C$`, t`$\frac{x^0}{0}+C$`, t`$e^x+C$`], correcta: 0, explicacion: 'Es el único caso en que no sirve la regla de la potencia.' },
      { enunciado: 'Si una función es derivable en un punto, entonces…', opciones: ['es continua en ese punto', 'tiene un extremo', 'su derivada es continua', 'no se puede afirmar nada'], correcta: 0,
        explicacion: t`Derivable ⇒ continua. El recíproco es falso: $|x|$ es continua en 0 pero no derivable.` }
    ]
  },
  {
    id: 'ana-teoria-medio', bloque: 'analisis', tipo: 'teoria', nivel: 'medio', tema: 'Teoremas',
    preguntas: [
      { enunciado: 'Hipótesis del teorema de Bolzano:', opciones: [t`$f$ derivable en $(a,b)$ y $f(a)=f(b)$`, t`$f$ continua en $[a,b]$ y $f(a)\cdot f(b)<0$`, t`$f$ continua en $(a,b)$ y $f(a)\neq f(b)$`, t`$f$ derivable en $[a,b]$`], correcta: 1,
        explicacion: t`Entonces existe $c\in(a,b)$ con $f(c)=0$. Hay que comprobar las dos hipótesis por escrito.` },
      { enunciado: t`Teorema de Rolle: si $f$ es continua en $[a,b]$, derivable en $(a,b)$ y $f(a)=f(b)$, existe $c\in(a,b)$ tal que…`, opciones: [t`$f(c)=0$`, t`$f'(c)=0$`, t`$f''(c)=0$`, t`$f(c)=f(a)$`], correcta: 1, explicacion: 'Combinado con Bolzano sirve para probar que una ecuación tiene una única raíz.' },
      { enunciado: t`Si $f'(a) = 0$, ¿tiene $f$ un extremo relativo en $x=a$?`, opciones: ['Sí, siempre', t`No necesariamente: $f(x)=x^3$ en $x=0$`, 'Sí, si f es continua', 'Solo si a = 0'], correcta: 1, explicacion: 'Es condición necesaria, no suficiente.' },
      { enunciado: t`$\displaystyle\lim_{x\to0}\frac{x+1}{x}$ es de la forma $\frac10$. ¿Qué haces?`, opciones: [t`Aplico L'Hôpital: vale 1`, 'Simplifico la indeterminación', 'No es indeterminación: estudio los límites laterales', 'El límite vale 0'], correcta: 2,
        explicacion: t`$\frac k0$ con $k\neq0$ no es indeterminación. Los laterales son $-\infty$ y $+\infty$.` },
      { enunciado: t`Regla de Barrow: si $F$ es una primitiva de $f$ continua en $[a,b]$, $\int_a^b f =$`, opciones: [t`$F(a)-F(b)$`, t`$F(b)-F(a)$`, t`$F(b)+F(a)$`, t`$f(b)-f(a)$`], correcta: 1, explicacion: 'Aplicar los extremos al revés cambia el signo.' },
      { enunciado: t`Para el área entre $f$ y el eje OX en $[a,b]$, si $f$ cambia de signo en $c$:`, opciones: [t`Calculo $\int_a^b f$ y tomo valor absoluto`, t`Sumo $\left|\int_a^c f\right| + \left|\int_c^b f\right|$`, 'El área es la integral sin más', 'Multiplico por −1'], correcta: 1, explicacion: 'Sin separar, las partes positiva y negativa se compensan.' },
      { enunciado: t`Si $f$ es continua y $F(x) = \int_0^x f(t)\,dt$, entonces $F'(x) =$`, opciones: [t`$f(x)$`, t`$f'(x)$`, t`$F(x)$`, t`$f(x)-f(0)$`], correcta: 0, explicacion: 'Teorema fundamental del cálculo integral.' },
      { enunciado: 'Un punto de inflexión es un punto donde…', opciones: [t`$f'$ cambia de signo`, t`$f''$ cambia de signo`, t`$f = 0$`, t`$f'$ no existe`], correcta: 1, explicacion: 'Cambia la curvatura. Si cambia el signo de f′ es un extremo.' },
      { enunciado: t`La regla de L'Hôpital se aplica directamente a límites de la forma…`, opciones: [t`$\frac00$ o $\frac\infty\infty$`, t`$\frac k0$`, t`$0\cdot\infty$`, 'cualquiera'], correcta: 0, explicacion: t`Las demás indeterminaciones ($0\cdot\infty$, $\infty-\infty$…) hay que transformarlas antes.` },
      { enunciado: 'Teorema del valor medio (Lagrange): si f es continua en [a,b] y derivable en (a,b), existe c en (a,b) con…', opciones: [t`$f'(c) = \dfrac{f(b)-f(a)}{b-a}$`, t`$f(c) = \dfrac{f(a)+f(b)}{2}$`, t`$f'(c) = 0$`, t`$f(c) = 0$`], correcta: 0, explicacion: 'La tangente en c es paralela a la cuerda que une los extremos.' }
    ]
  },
  {
    id: 'ana-teoria-dificil', bloque: 'analisis', tipo: 'teoria', nivel: 'dificil', tema: 'Razonamiento y justificación',
    preguntas: [
      { enunciado: t`Hallas $f'(1) = 0$ y $f''(1) = -4$. Lo correcto es escribir:`, opciones: ['«En x = 1 hay un máximo»', t`«Como $f'(1)=0$ y $f''(1)<0$, en $x=1$ hay un máximo relativo»`, '«Hay un mínimo porque f″ vale −4»', '«x = 1 es un punto de inflexión»'], correcta: 1,
        explicacion: 'Los tribunales detectan que se dice cuál es el extremo pero no se justifica.' },
      { enunciado: t`Si $f$ es continua en $[a,b]$, entonces…`, opciones: ['es derivable en (a,b)', 'alcanza un máximo y un mínimo absolutos en [a,b]', 'tiene una raíz', 'es monótona'], correcta: 1, explicacion: 'Es el teorema de Weierstrass.' },
      { enunciado: '¿Cuál de estas expresiones NO es una indeterminación?', opciones: [t`$0\cdot\infty$`, t`$1^\infty$`, t`$0^{+\infty}$`, t`$\infty-\infty$`], correcta: 2, explicacion: t`Un número cada vez más cercano a 0 elevado a exponentes cada vez mayores tiende a 0.` },
      { enunciado: t`Si $f$ es continua en $a$ y $f(a) > 0$, entonces…`, opciones: [t`$f'(a)>0$`, t`existe un entorno de $a$ donde $f>0$`, t`$f$ es creciente en $a$`, t`$f(x)>0$ para todo $x$`], correcta: 1, explicacion: 'Es la propiedad de conservación del signo.' },
      { enunciado: t`Si $f'(x) = 0$ para todo $x\in(a,b)$, entonces en ese intervalo $f$…`, opciones: ['es constante', 'vale 0', 'no es continua', 'tiene un máximo'], correcta: 0, explicacion: 'Consecuencia del teorema del valor medio.' },
      { enunciado: t`Si $f''(a) = 0$, ¿hay un punto de inflexión en $x=a$?`, opciones: ['Sí, siempre', t`No necesariamente: $f(x)=x^4$ en $x=0$`, 'Solo si f′(a) = 0', 'Nunca'], correcta: 1, explicacion: t`$x^4$ tiene $f''(0)=0$ pero es un mínimo: $f''$ no cambia de signo.` },
      { enunciado: 'Para probar que una ecuación tiene exactamente una solución en un intervalo, lo habitual es…', opciones: ['usar solo Bolzano', 'Bolzano para la existencia y la monotonía (o Rolle) para la unicidad', 'usar solo Rolle', 'dibujar la gráfica'], correcta: 1, explicacion: 'Bolzano no garantiza que la raíz sea única.' },
      { enunciado: t`$f$ es derivable en $a$ cuando…`, opciones: ['es continua en a', 'los límites laterales del cociente incremental existen, son finitos y coinciden', t`$f(a)$ existe`, 'f tiene tangente horizontal'], correcta: 1, explicacion: t`$f'(a) = \lim_{h\to0}\frac{f(a+h)-f(a)}{h}$.` },
      { enunciado: 'Una integral definida…', opciones: ['siempre es un área y es positiva', 'puede ser negativa; un área nunca lo es', 'nunca vale 0', 'siempre es mayor que la función'], correcta: 1, explicacion: 'Si la función es negativa en el intervalo, la integral lo es.' },
      { enunciado: '¿Cuál de estas igualdades es FALSA?', opciones: [t`$\int_a^a f = 0$`, t`$\int_a^b f = -\int_b^a f$`, t`$\int_a^b (f+g) = \int_a^b f + \int_a^b g$`, t`$\int_a^b fg = \int_a^b f\cdot\int_a^b g$`], correcta: 3, explicacion: 'La integral de un producto no es el producto de las integrales.' }
    ]
  },

  /* ------------------------------ PRÁCTICA ------------------------------ */
  {
    id: 'ana-limites-facil', bloque: 'analisis', tipo: 'practica', nivel: 'facil', tema: 'Límites y continuidad',
    preguntas: [
      { enunciado: t`$\displaystyle\lim_{x\to2}\frac{x^2-4}{x-2}$`, tipo: 'numerica', respuesta: 4, explicacion: t`$\frac00$: factorizando, $\frac{(x-2)(x+2)}{x-2} = x+2\to4$.` },
      { enunciado: t`$\displaystyle\lim_{x\to\infty}\frac{3x^2+1}{x^2-5}$`, tipo: 'numerica', respuesta: 3, explicacion: 'Mismo grado: cociente de coeficientes principales.' },
      { enunciado: t`$\displaystyle\lim_{x\to\infty}\frac{2x+1}{x^2+3}$`, opciones: ['0', '2', t`$+\infty$`, t`$\frac13$`], correcta: 0, explicacion: 'El denominador tiene mayor grado.' },
      { enunciado: t`$\displaystyle\lim_{x\to+\infty}\frac{x^3}{x^2+1}$`, opciones: ['0', '1', t`$+\infty$`, 'No existe'], correcta: 2, explicacion: 'El numerador tiene mayor grado y los coeficientes principales son positivos.' },
      { enunciado: t`$\displaystyle\lim_{x\to0}\frac{\sin x}{x}$`, tipo: 'numerica', respuesta: 1, explicacion: t`Límite notable (o L'Hôpital: $\frac{\cos x}{1}\to1$).` },
      { enunciado: t`$\displaystyle\lim_{x\to3}\frac{x^2-9}{x-3}$`, tipo: 'numerica', respuesta: 6, explicacion: t`$x+3\to6$.` },
      { enunciado: t`$\displaystyle\lim_{x\to1}\frac{x^2-1}{x^2+x-2}$ (fracción o 3 decimales)`, tipo: 'numerica', respuesta: 2/3, tolerancia: 0.001, explicacion: t`$\frac{(x-1)(x+1)}{(x-1)(x+2)} = \frac{x+1}{x+2}\to\frac23$.` },
      { enunciado: t`¿Qué ocurre con $\displaystyle\lim_{x\to0}\frac1x$?`, opciones: ['Vale 0', t`Vale $+\infty$`, t`No existe: por la izquierda $-\infty$ y por la derecha $+\infty$`, 'Vale 1'], correcta: 2, explicacion: 'Los límites laterales son distintos.' },
      { enunciado: t`$\displaystyle\lim_{x\to\infty}\left(1+\frac1x\right)^x$`, opciones: ['1', t`$e$`, t`$\infty$`, '0'], correcta: 1, explicacion: 'Es la definición del número e.' },
      { enunciado: t`$\displaystyle\lim_{x\to+\infty}e^{-x}$`, tipo: 'numerica', respuesta: 0, explicacion: t`$e^{-x} = \frac1{e^x}\to0$.` }
    ]
  },
  {
    id: 'ana-limites-medio', bloque: 'analisis', tipo: 'practica', nivel: 'medio', tema: 'Límites y continuidad',
    preguntas: [
      { enunciado: t`$\displaystyle\lim_{x\to0}\frac{e^{x^2}-1}{\cos x-1}$`, opciones: ['0', '−2', '2', 'No existe'], correcta: 1, fuente: 'Junio 2001',
        explicacion: t`$\frac00$. L'Hôpital dos veces: $\frac{2e^{x^2}+4x^2e^{x^2}}{-\cos x}\to-2$.` },
      { enunciado: t`$\displaystyle\lim_{x\to0}\frac{(x-1)e^x+1}{\sin^2x}$`, opciones: ['0', t`$\frac12$`, '1', t`$+\infty$`], correcta: 1, fuente: 'Septiembre 2001',
        explicacion: t`L'Hôpital: $\frac{xe^x}{\sin2x}$, otra vez $\frac00$; después $\frac{e^x+xe^x}{2\cos2x}\to\frac12$.` },
      { enunciado: t`$\displaystyle\lim_{x\to+\infty}\frac{\sqrt{x+1}}{e^x}$`, opciones: ['0', '1', t`$+\infty$`, 'No existe'], correcta: 0, fuente: 'Junio 2002', explicacion: 'La exponencial crece más rápido que cualquier raíz.' },
      { enunciado: t`$\displaystyle\lim_{x\to0}\frac{\sqrt{1+x}-\sqrt{1-x}}{\sin x}$`, tipo: 'numerica', respuesta: 1, fuente: 'Septiembre 2002',
        explicacion: t`Con el conjugado: $\frac{2x}{\sin x(\sqrt{1+x}+\sqrt{1-x})}\to\frac22$.` },
      { enunciado: t`$\displaystyle\lim_{x\to0}\frac{e^x-x-\cos x}{\sin^2x}$`, opciones: ['0', t`$\frac12$`, '1', '2'], correcta: 2, fuente: 'Junio 2003',
        explicacion: t`L'Hôpital dos veces: $\frac{e^x+\cos x}{2\cos2x}\to1$.` },
      { enunciado: t`$\displaystyle\lim_{x\to+\infty}x\big(\ln(x+1)-\ln x\big)$`, opciones: ['0', '1', t`$e$`, t`$+\infty$`], correcta: 1, fuente: 'Septiembre 2003',
        explicacion: t`$\frac{\ln(1+1/x)}{1/x}$ con $t=\frac1x\to0$: $\frac{\ln(1+t)}{t}\to1$.` },
      { enunciado: t`$\displaystyle\lim_{x\to0}\left(\frac1x-\frac1{\sin x}\right)$`, opciones: ['0', '1', t`$-\frac12$`, t`$\infty$`], correcta: 0, fuente: 'Junio 2004',
        explicacion: t`$\frac{\sin x-x}{x\sin x}$ y L'Hôpital dos veces: $\frac{-\sin x}{2\cos x-x\sin x}\to0$.` },
      { enunciado: t`$\displaystyle\lim_{x\to\pi/2}\frac{\tan 2x}{\tan 6x}$ (fracción o 3 decimales)`, tipo: 'numerica', respuesta: 1/3, tolerancia: 0.001, fuente: 'Septiembre 2004',
        explicacion: t`$\frac00$. L'Hôpital: $\frac13\cdot\frac{\cos^26x}{\cos^22x}\to\frac13$.` },
      { enunciado: t`$\displaystyle\lim_{x\to0}\frac{\ln(\cos2x)}{x^2}$`, opciones: ['−2', t`$-\frac12$`, '0', '2'], correcta: 0, fuente: 'Junio 2006',
        explicacion: t`L'Hôpital: $-\frac{\tan2x}{x}\to-2$.` },
      { enunciado: t`$\displaystyle\lim_{x\to\infty}\left(1+\frac2x\right)^x$`, opciones: [t`$e$`, t`$e^2$`, '1', t`$\infty$`], correcta: 1,
        explicacion: t`Indeterminación $1^\infty$: $e^{\lim x\cdot\frac2x} = e^2$.` }
    ]
  },
  {
    id: 'ana-derivadas-facil', bloque: 'analisis', tipo: 'practica', nivel: 'facil', tema: 'Derivadas',
    preguntas: [
      { enunciado: t`Derivada de $3x^2-5x+2$`, opciones: [t`$6x-5$`, t`$3x-5$`, t`$6x+2$`, t`$x^3-5$`], correcta: 0, explicacion: 'Derivada término a término.' },
      { enunciado: t`Derivada de $x\,e^x$`, opciones: [t`$e^x$`, t`$(x+1)e^x$`, t`$xe^{x-1}$`, t`$x e^x$`], correcta: 1, explicacion: t`Producto: $1\cdot e^x + x\cdot e^x$.` },
      { enunciado: t`Derivada de $\ln(x^2+1)$`, opciones: [t`$\frac{1}{x^2+1}$`, t`$\frac{2x}{x^2+1}$`, t`$2x\ln(x^2+1)$`, t`$\frac{x^2+1}{2x}$`], correcta: 1, explicacion: t`$(\ln u)' = \frac{u'}{u}$.` },
      { enunciado: t`Derivada de $\sin(3x)$`, opciones: [t`$\cos(3x)$`, t`$3\cos(3x)$`, t`$-3\cos(3x)$`, t`$3\sin(3x)$`], correcta: 1, explicacion: 'Regla de la cadena: por la derivada de 3x.' },
      { enunciado: t`Derivada de $\sqrt x$`, opciones: [t`$\frac{1}{2\sqrt x}$`, t`$\frac{\sqrt x}{2}$`, t`$2\sqrt x$`, t`$\frac1{\sqrt x}$`], correcta: 0, explicacion: t`$x^{1/2}$ derivada $\frac12x^{-1/2}$.` },
      { enunciado: t`Derivada de $\dfrac{x+1}{x-1}$`, opciones: [t`$\frac{-2}{(x-1)^2}$`, t`$\frac{2}{(x-1)^2}$`, '1', t`$\frac{2x}{(x-1)^2}$`], correcta: 0, explicacion: t`$\frac{(x-1)-(x+1)}{(x-1)^2}$.` },
      { enunciado: t`Derivada de $\cos(x^2)$`, opciones: [t`$-\sin(x^2)$`, t`$-2x\sin(x^2)$`, t`$2x\cos(x^2)$`, t`$-\sin(2x)$`], correcta: 1, explicacion: 'Se multiplica por la derivada de x². Es un fallo muy citado en los informes.' },
      { enunciado: t`Si $f(x) = x^3$, ¿cuánto vale $f'(2)$?`, tipo: 'numerica', respuesta: 12, explicacion: t`$f'(x) = 3x^2$, $f'(2) = 12$.` },
      { enunciado: t`Recta tangente a $y = x^2$ en $x=1$`, opciones: [t`$y = 2x-1$`, t`$y = 2x+1$`, t`$y = x$`, t`$y = 2x$`], correcta: 0, explicacion: t`Punto $(1,1)$, pendiente $f'(1)=2$: $y-1 = 2(x-1)$.` },
      { enunciado: t`Derivada de $e^{2x}$`, opciones: [t`$e^{2x}$`, t`$2e^{2x}$`, t`$2xe^{2x-1}$`, t`$\frac{e^{2x}}{2}$`], correcta: 1, explicacion: 'Por la derivada del exponente.' }
    ]
  },
  {
    id: 'ana-derivadas-medio', bloque: 'analisis', tipo: 'practica', nivel: 'medio', tema: 'Derivadas',
    preguntas: [
      { enunciado: t`Derivada simplificada de $\ln\dfrac{1-\cos x}{1+\cos x}$`, opciones: [t`$\frac{2}{\sin x}$`, t`$2\sin x$`, t`$-\frac{2}{\sin x}$`, t`$\frac{\sin x}{1+\cos x}$`], correcta: 0, fuente: 'Junio 2000',
        explicacion: t`$\frac{\sin x}{1-\cos x}+\frac{\sin x}{1+\cos x} = \frac{2\sin x}{\sin^2x}$.` },
      { enunciado: t`Derivada de $2x\,e^{-2x^2}$`, opciones: [t`$(2-8x^2)e^{-2x^2}$`, t`$-8x^2e^{-2x^2}$`, t`$2e^{-2x^2}$`, t`$(2+8x^2)e^{-2x^2}$`], correcta: 0, fuente: 'Junio 2025',
        explicacion: t`$2e^{-2x^2} + 2x(-4x)e^{-2x^2}$.` },
      { enunciado: t`¿En qué puntos de $x^3-3x^2+x$ la tangente es paralela a $y=x$?`, opciones: [t`$(0,0)$ y $(2,-2)$`, t`$(1,-1)$`, t`$(0,0)$ y $(2,2)$`, t`$(-1,-5)$ y $(1,-1)$`], correcta: 0, fuente: 'Septiembre 2003',
        explicacion: t`$3x^2-6x+1=1\Rightarrow x=0,\,2$.` },
      { enunciado: t`Derivada de $x^x$ ($x>0$)`, opciones: [t`$x\cdot x^{x-1}$`, t`$x^x(\ln x+1)$`, t`$x^x\ln x$`, t`$\ln x+1$`], correcta: 1, explicacion: t`$x^x = e^{x\ln x}$, luego $(x^x)' = e^{x\ln x}(\ln x + 1)$.` },
      { enunciado: t`Derivada de $\arctan(2x)$`, opciones: [t`$\frac{2}{1+4x^2}$`, t`$\frac{1}{1+4x^2}$`, t`$\frac{2}{1+2x^2}$`, t`$\frac{1}{\cos^2 2x}$`], correcta: 0, explicacion: t`$(\arctan u)' = \frac{u'}{1+u^2}$.` },
      { enunciado: t`¿Es derivable $f(x) = x|x|$ en $x=0$?`, opciones: [t`Sí, y $f'(0) = 0$`, 'No, tiene un pico', t`Sí, y $f'(0)=1$`, 'No es continua'], correcta: 0, explicacion: t`$\frac{f(h)-f(0)}{h} = |h|\to0$ por ambos lados.` },
      { enunciado: t`Para que $f(x)=\begin{cases}\ln(e+\sin x)&x<0\\x^3+ax+1&x\ge0\end{cases}$ sea derivable en 0, $a$ debe valer (3 decimales):`, tipo: 'numerica', respuesta: 1/Math.E, tolerancia: 0.001, fuente: 'Junio 2003',
        explicacion: t`$f'(0^-) = \frac{\cos0}{e+\sin0} = \frac1e$ y $f'(0^+) = a$. Luego $a = \frac1e\approx0{,}368$.` },
      { enunciado: t`Recta tangente a $y=\ln x$ en $x=1$`, opciones: [t`$y=x-1$`, t`$y=x$`, t`$y=x+1$`, t`$y=1$`], correcta: 0, explicacion: t`Punto $(1,0)$ y pendiente $\frac11 = 1$.` },
      { enunciado: t`Derivada de $\sin^2x$`, opciones: [t`$\sin(2x)$`, t`$2\cos x$`, t`$\cos^2 x$`, t`$2\sin x$`], correcta: 0, explicacion: t`$2\sin x\cos x = \sin 2x$.` },
      { enunciado: t`Si $f(x) = e^x\sin x$, ¿cuánto vale $f'(0)$?`, tipo: 'numerica', respuesta: 1, explicacion: t`$f'(x) = e^x\sin x + e^x\cos x$; en 0: $0+1$.` }
    ]
  },
  {
    id: 'ana-aplicaciones-medio', bloque: 'analisis', tipo: 'practica', nivel: 'medio', tema: 'Aplicaciones de la derivada',
    preguntas: [
      { enunciado: t`Para $f(x) = \dfrac{x}{x^2+1}$:`, opciones: [t`crece en $(-1,1)$, máximo en $(1,\frac12)$ y mínimo en $(-1,-\frac12)$`, t`crece en $\mathbb R$`, t`crece fuera de $[-1,1]$`, t`decrece en $(-1,1)$`], correcta: 0, fuente: 'Junio 2003',
        explicacion: t`$f'(x) = \frac{1-x^2}{(x^2+1)^2}$: el signo lo da $1-x^2$.` },
      { enunciado: t`$f(x)=x^3+ax^2+bx+c$ vale 0 en $x=1$, tiene máximo en $x=-1$ y mínimo en $x=0$. Entonces:`, opciones: [t`$a=\frac32,\ b=0,\ c=-\frac52$`, t`$a=-\frac32,\ b=0,\ c=\frac12$`, t`$a=3,\ b=0,\ c=-4$`, t`$a=\frac32,\ b=1,\ c=-\frac72$`], correcta: 0, fuente: 'Septiembre 2002',
        explicacion: t`$f'(0)=b=0$; $f'(-1) = 3-2a=0$; $f(1) = 1+a+c = 0$.` },
      { enunciado: t`Halla $a$ para que $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+ax+1}-x\right)=2$`, tipo: 'numerica', respuesta: 4, fuente: 'Septiembre 2004',
        explicacion: t`Con el conjugado el límite es $\frac a2$.` },
      { enunciado: t`Para probar que $x^5+4x^3+3=0$ tiene exactamente una raíz en $[-1,1]$ usamos:`, opciones: ['solo Bolzano', 'Bolzano y que f es estrictamente creciente', 'solo Rolle', 'la fórmula de las raíces'], correcta: 1, fuente: 'Junio 2003',
        explicacion: t`$f(-1)<0<f(1)$ y $f'(x) = 5x^4+12x^2\ge0$ (solo se anula en 0).` },
      { enunciado: t`Extremos relativos de $f(x) = x^3-3x$`, opciones: [t`máximo $(-1,2)$ y mínimo $(1,-2)$`, t`máximo $(1,-2)$ y mínimo $(-1,2)$`, t`solo un mínimo en $(0,0)$`, 'no tiene'], correcta: 0, explicacion: t`$f'(x) = 3(x^2-1)$ cambia de $+$ a $-$ en $-1$ y de $-$ a $+$ en $1$.` },
      { enunciado: t`Máximo absoluto de $f(x) = x\,e^{-x}$`, opciones: [t`$(1,\frac1e)$`, t`$(0,0)$`, t`$(-1,-e)$`, 'no tiene'], correcta: 0, explicacion: t`$f'(x) = (1-x)e^{-x}$: crece hasta 1 y decrece después.` },
      { enunciado: t`Asíntota oblicua de $f(x) = \dfrac{x^2+1}{x}$`, opciones: [t`$y=x$`, t`$y=x+1$`, t`$y=1$`, 'no tiene'], correcta: 0, explicacion: t`$f(x) = x + \frac1x$, y $\frac1x\to0$.` },
      { enunciado: t`Abscisas de los puntos de inflexión de $f(x)=x^4-2x^2$`, opciones: [t`$x=\pm\frac{1}{\sqrt3}$`, t`$x=\pm1$`, t`$x=0$`, t`$x=\pm\sqrt3$`], correcta: 0, explicacion: t`$f''(x) = 12x^2-4$ se anula y cambia de signo en $x^2=\frac13$.` },
      { enunciado: 'Dos números positivos suman 10. ¿Cuál es el mayor producto posible?', tipo: 'numerica', respuesta: 25, explicacion: t`$P(x) = x(10-x)$, $P'(x) = 10-2x = 0\Rightarrow x=5$, y $P''<0$.` },
      { enunciado: t`Asíntotas de $f(x) = \dfrac{x-1}{x+1}$`, opciones: [t`vertical $x=-1$, horizontal $y=1$`, t`vertical $x=1$, horizontal $y=-1$`, t`vertical $x=-1$, oblicua $y=x$`, 'solo horizontal y = 1'], correcta: 0, fuente: 'Junio 2006',
        explicacion: t`El denominador se anula en $-1$ (y el numerador no); el límite en $\pm\infty$ es 1.` }
    ]
  },
  {
    id: 'ana-aplicaciones-dificil', bloque: 'analisis', tipo: 'practica', nivel: 'dificil', tema: 'Aplicaciones de la derivada',
    preguntas: [
      { enunciado: t`Área máxima del rectángulo con vértices en el origen y en un punto de $y=12-x^2$ del primer cuadrante`, tipo: 'numerica', respuesta: 16, fuente: 'Septiembre 2001',
        explicacion: t`$S(x) = 12x-x^3$, $S'(x)=0\Rightarrow x=2$, $S''(2)<0$. $S(2) = 16$.` },
      { enunciado: t`$f(x)=x^3+Ax^2+Bx+C$: $f(-1)=0$, extremo en $x=0$ y tangente en $x=-1$ paralela a $y+3x=0$. Entonces:`, opciones: [t`$A=3,\ B=0,\ C=-2$`, t`$A=-3,\ B=0,\ C=4$`, t`$A=0,\ B=-3,\ C=-2$`, t`$A=3,\ B=-3,\ C=-5$`], correcta: 0, fuente: 'Junio 2024',
        explicacion: t`$f'(0)=B=0$; $f'(-1)=3-2A=-3\Rightarrow A=3$; $f(-1)=-1+3+C=0\Rightarrow C=-2$.` },
      { enunciado: t`¿Por qué $e^{-x}(x-1) = 1$ no tiene solución?`, opciones: [t`Porque $g(x)=e^{-x}(x-1)$ tiene máximo absoluto $e^{-2}<1$`, 'Porque la exponencial nunca vale 1', 'Por el teorema de Bolzano', 'Porque x − 1 puede ser negativo'], correcta: 0, fuente: 'Junio 2024',
        explicacion: t`$g'(x) = (2-x)e^{-x}$: crece hasta 2 y decrece después; $g(2) = e^{-2}$.` },
      { enunciado: t`Derivabilidad de $f(x) = x^2-3|x|+2$ en $x=0$`, opciones: ['No es derivable: las derivadas laterales son −3 y 3', 'Es derivable con f′(0) = 0', 'No es continua', 'Es derivable con f′(0) = −3'], correcta: 0, fuente: 'Septiembre 2004',
        explicacion: t`$\frac{h^2-3|h|}{h}$ tiende a $-3$ por la derecha y a $3$ por la izquierda.` },
      { enunciado: t`Asíntotas horizontales de $f(x) = \dfrac1{1+e^x}$`, opciones: [t`$y=0$ en $+\infty$ e $y=1$ en $-\infty$`, t`$y=0$ en ambos lados`, t`$y=1$ en ambos lados`, 'no tiene'], correcta: 0, fuente: 'Junio 2026',
        explicacion: t`$e^x\to\infty$ en $+\infty$ y $e^x\to0$ en $-\infty$.` },
      { enunciado: t`¿Cuántas soluciones reales tiene $x^3-3x+1=0$?`, tipo: 'numerica', respuesta: 3,
        explicacion: t`Máximo relativo $f(-1)=3>0$ y mínimo $f(1)=-1<0$; como $f\to\mp\infty$ en $\mp\infty$, Bolzano da una raíz en cada uno de los tres tramos monótonos.` },
      { enunciado: t`Máximo de $f(x) = \dfrac{\ln x}{x}$`, opciones: [t`$(e,\frac1e)$`, t`$(1,0)$`, t`$(\frac1e,-e)$`, 'no tiene'], correcta: 0, explicacion: t`$f'(x) = \frac{1-\ln x}{x^2}$ cambia de $+$ a $-$ en $x=e$.` },
      { enunciado: t`¿Para qué valores de $k$ tiene extremos relativos $f(x) = x^3+kx$?`, opciones: [t`$k<0$`, t`$k>0$`, t`$k=0$`, 'para todos'], correcta: 0, explicacion: t`$f'(x)=3x^2+k$ solo cambia de signo si $k<0$. Con $k=0$ se anula en 0 sin cambiar de signo.` },
      { enunciado: t`Asíntota oblicua de $f(x) = \dfrac{2x^2-3x}{x+1}$`, opciones: [t`$y = 2x-5$`, t`$y = 2x-3$`, t`$y = 2x$`, t`$y = 2x+5$`], correcta: 0, explicacion: t`$m = \lim\frac{f(x)}{x} = 2$; $n = \lim(f(x)-2x) = \lim\frac{-5x}{x+1} = -5$.` },
      { enunciado: t`Abscisa del punto de $y=\sqrt x$ más cercano a $(2,0)$`, tipo: 'numerica', respuesta: 1.5,
        explicacion: t`Minimizamos $d^2 = (x-2)^2 + x$: derivada $2(x-2)+1 = 0\Rightarrow x = \frac32$.` }
    ]
  },
  {
    id: 'ana-integrales-facil', bloque: 'analisis', tipo: 'practica', nivel: 'facil', tema: 'Integrales',
    preguntas: [
      { enunciado: t`$\displaystyle\int 3x^2\,dx =$`, opciones: [t`$x^3+C$`, t`$6x+C$`, t`$3x^3+C$`, t`$x^2+C$`], correcta: 0, explicacion: t`$3\cdot\frac{x^3}{3}$. Comprueba derivando.` },
      { enunciado: t`$\displaystyle\int (2x+1)\,dx =$`, opciones: [t`$x^2+x+C$`, t`$2x^2+x+C$`, t`$2+C$`, t`$x^2+C$`], correcta: 0, explicacion: 'Término a término.' },
      { enunciado: t`$\displaystyle\int e^{2x}\,dx =$`, opciones: [t`$\frac{e^{2x}}{2}+C$`, t`$2e^{2x}+C$`, t`$e^{2x}+C$`, t`$\frac{e^{2x+1}}{2x+1}+C$`], correcta: 0, explicacion: t`Derivando $\frac{e^{2x}}{2}$ se recupera $e^{2x}$.` },
      { enunciado: t`$\displaystyle\int\cos x\,dx =$`, opciones: [t`$\sin x+C$`, t`$-\sin x+C$`, t`$\cos x+C$`, t`$-\cos x+C$`], correcta: 0, explicacion: t`$(\sin x)' = \cos x$.` },
      { enunciado: t`$\displaystyle\int\frac{1}{x+1}\,dx =$`, opciones: [t`$\ln|x+1|+C$`, t`$\frac{-1}{(x+1)^2}+C$`, t`$\ln|x|+1+C$`, t`$(x+1)^{-2}+C$`], correcta: 0, explicacion: t`Del tipo $\frac{u'}{u}$.` },
      { enunciado: t`$\displaystyle\int_0^1 x\,dx$`, tipo: 'numerica', respuesta: 0.5, explicacion: t`$\left[\frac{x^2}{2}\right]_0^1 = \frac12$.` },
      { enunciado: t`$\displaystyle\int_0^2 3x^2\,dx$`, tipo: 'numerica', respuesta: 8, explicacion: t`$[x^3]_0^2 = 8$.` },
      { enunciado: t`$\displaystyle\int_1^e\frac1x\,dx$`, tipo: 'numerica', respuesta: 1, explicacion: t`$\ln e - \ln 1 = 1$.` },
      { enunciado: t`$\displaystyle\int_0^\pi\sin x\,dx$`, tipo: 'numerica', respuesta: 2, explicacion: t`$[-\cos x]_0^\pi = 1-(-1) = 2$.` },
      { enunciado: t`Área bajo $y=x^2$ entre $x=0$ y $x=3$`, tipo: 'numerica', respuesta: 9, explicacion: t`La función es no negativa: $\left[\frac{x^3}{3}\right]_0^3 = 9$.` }
    ]
  },
  {
    id: 'ana-integrales-medio', bloque: 'analisis', tipo: 'practica', nivel: 'medio', tema: 'Integrales',
    preguntas: [
      { enunciado: t`$\displaystyle\int\frac{\cos x}{\sin^3x}\,dx =$`, opciones: [t`$-\frac{1}{2\sin^2x}+C$`, t`$\frac{1}{2\sin^2x}+C$`, t`$-\frac{3}{\sin^4x}+C$`, t`$\ln|\sin^3x|+C$`], correcta: 0, fuente: 'Junio 2002',
        explicacion: t`$\int u^{-3}u'\,dx = \frac{u^{-2}}{-2}$ con $u=\sin x$.` },
      { enunciado: t`$\displaystyle\int\frac{x}{\sqrt{1+2x^2}}\,dx =$`, opciones: [t`$\frac12\sqrt{1+2x^2}+C$`, t`$2\sqrt{1+2x^2}+C$`, t`$\frac14\sqrt{1+2x^2}+C$`, t`$\ln\sqrt{1+2x^2}+C$`], correcta: 0, fuente: 'Septiembre 2002',
        explicacion: t`$\frac14\int4x(1+2x^2)^{-1/2}dx = \frac14\cdot2(1+2x^2)^{1/2}$.` },
      { enunciado: t`$\displaystyle\int_0^{\pi/2}\sin x\cos x\,dx$`, tipo: 'numerica', respuesta: 0.5, fuente: 'Junio 2026', explicacion: t`$\left[\frac{\sin^2x}{2}\right]_0^{\pi/2} = \frac12$.` },
      { enunciado: t`Área entre $y=x^2$ e $y=2x+3$ (fracción o 3 decimales)`, tipo: 'numerica', respuesta: 32/3, tolerancia: 0.001, fuente: 'Junio 2003',
        explicacion: t`Cortes en $-1$ y $3$: $\int_{-1}^3(2x+3-x^2)dx = \frac{32}{3}$.` },
      { enunciado: t`$\displaystyle\int x\,e^x\,dx =$`, opciones: [t`$(x-1)e^x+C$`, t`$(x+1)e^x+C$`, t`$\frac{x^2}{2}e^x+C$`, t`$xe^x+C$`], correcta: 0, explicacion: t`Por partes con $u=x$, $dv=e^xdx$: $xe^x - \int e^x dx$.` },
      { enunciado: t`$\displaystyle\int x\ln x\,dx =$`, opciones: [t`$\frac{x^2}{2}\ln x-\frac{x^2}{4}+C$`, t`$\frac{x^2}{2}\ln x+C$`, t`$x\ln x - x+C$`, t`$\frac{\ln^2x}{2}+C$`], correcta: 0, explicacion: t`Por partes con $u=\ln x$, $dv = x\,dx$: $\frac{x^2}2\ln x - \int\frac x2dx$.` },
      { enunciado: t`$\displaystyle\int\frac{2x}{x^2+1}\,dx =$`, opciones: [t`$\ln(x^2+1)+C$`, t`$\arctan x+C$`, t`$\frac{x^2}{x^3/3+x}+C$`, t`$2\ln x+C$`], correcta: 0, explicacion: t`Es $\frac{u'}{u}$ con $u = x^2+1>0$.` },
      { enunciado: t`$\displaystyle\int_0^1 x\,e^{x^2}\,dx$ (3 decimales)`, tipo: 'numerica', respuesta: (Math.E - 1) / 2, tolerancia: 0.001, explicacion: t`$\left[\frac{e^{x^2}}{2}\right]_0^1 = \frac{e-1}{2}\approx0{,}859$.` },
      { enunciado: t`Una primitiva de $x\ln(1+x^2)$ es:`, opciones: [t`$\frac12\left[(1+x^2)\ln(1+x^2)-(1+x^2)\right]$`, t`$\frac{x^2}{2}\ln(1+x^2)$`, t`$\frac1{1+x^2}$`, t`$(1+x^2)\ln(1+x^2)$`], correcta: 0, fuente: 'Junio 2000',
        explicacion: t`Cambio $u=1+x^2$ y $\int\ln u\,du = u\ln u-u$.` },
      { enunciado: t`$\displaystyle\int_0^1\frac{x^3-5}{\sqrt x}\,dx$ (fracción o 3 decimales)`, tipo: 'numerica', respuesta: -68 / 7, tolerancia: 0.001, fuente: 'Junio 2026',
        explicacion: t`$\left[\frac27x^{7/2}-10x^{1/2}\right]_0^1 = -\frac{68}{7}$.` }
    ]
  },
  {
    id: 'ana-integrales-dificil', bloque: 'analisis', tipo: 'practica', nivel: 'dificil', tema: 'Integrales',
    preguntas: [
      { enunciado: t`Área limitada por $\dfrac{x}{x^2+1}$, el eje OX y $x=\pm1$ (3 decimales)`, tipo: 'numerica', respuesta: Math.LN2, tolerancia: 0.001, fuente: 'Junio 2003',
        explicacion: t`Cambia de signo en 0: $2\int_0^1\frac{x}{x^2+1}dx = \ln2\approx0{,}693$.` },
      { enunciado: t`Área limitada por $(x-2)^2(x+2)$, el eje OX y $x=-3$, $x=2$`, tipo: 'numerica', respuesta: 129 / 4, tolerancia: 0.001, fuente: 'Septiembre 2003',
        explicacion: t`$\left|\int_{-3}^{-2}f\right| + \int_{-2}^2 f = \frac{131}{12} + \frac{64}{3} = \frac{129}{4}$.` },
      { enunciado: t`$\displaystyle\int\frac{1}{x^2-1}\,dx =$`, opciones: [t`$\frac12\ln\left|\frac{x-1}{x+1}\right|+C$`, t`$\ln|x^2-1|+C$`, t`$\frac12\ln\left|\frac{x+1}{x-1}\right|+C$`, t`$\arctan x+C$`], correcta: 0, explicacion: t`Fracciones simples: $\frac{1}{x^2-1} = \frac12\left(\frac1{x-1}-\frac1{x+1}\right)$.` },
      { enunciado: t`$\displaystyle\int x^2e^x\,dx =$`, opciones: [t`$(x^2-2x+2)e^x+C$`, t`$(x^2+2x+2)e^x+C$`, t`$x^2e^x-2e^x+C$`, t`$\frac{x^3}{3}e^x+C$`], correcta: 0, explicacion: 'Por partes dos veces. Comprueba derivando.' },
      { enunciado: t`$\displaystyle\int e^x\sin x\,dx =$`, opciones: [t`$\frac{e^x(\sin x-\cos x)}{2}+C$`, t`$\frac{e^x(\sin x+\cos x)}{2}+C$`, t`$e^x\cos x+C$`, t`$-e^x\cos x+C$`], correcta: 0, explicacion: 'Por partes dos veces se vuelve a la integral inicial y se despeja.' },
      { enunciado: t`Área del recinto limitado por $y=x^2$, $y=\frac{x^2}{2}$ e $y=2x$`, tipo: 'numerica', respuesta: 4, fuente: 'Junio 2002',
        explicacion: t`$\int_0^2\frac{x^2}{2}dx + \int_2^4\left(2x-\frac{x^2}{2}\right)dx = \frac43+\frac83$.` },
      { enunciado: t`$F(x) = \int_0^x (t^2-1)e^{-t^2}dt$ tiene un mínimo relativo en…`, opciones: [t`$x=1$`, t`$x=-1$`, t`$x=0$`, t`$x=\sqrt2$`], correcta: 0, fuente: 'Junio 2002',
        explicacion: t`$F'(x) = (x^2-1)e^{-x^2}$ pasa de negativa a positiva en $x=1$.` },
      { enunciado: t`La región entre $y=\sqrt{x-1}$ e $y=\frac{x-1}{2}$ se divide en dos partes iguales con la recta $y=a$. ¿Cuánto vale $a$?`, tipo: 'numerica', respuesta: 1, fuente: 'Junio 2001',
        explicacion: t`Integrando en $y$: $\int_0^a(2y-y^2)dy = \frac23$ da $a^3-3a^2+2=0$, con solución válida $a=1$.` },
      { enunciado: t`$\displaystyle\int_0^{\ln2}\frac{e^x}{1+e^x}\,dx$ (3 decimales)`, tipo: 'numerica', respuesta: Math.log(1.5), tolerancia: 0.001, explicacion: t`$[\ln(1+e^x)]_0^{\ln2} = \ln3-\ln2 = \ln\frac32\approx0{,}405$.` },
      { enunciado: t`Área entre $y=\cos x$ e $y=\sin x$ en $[0,\frac\pi4]$ (3 decimales)`, tipo: 'numerica', respuesta: Math.SQRT2 - 1, tolerancia: 0.001, fuente: 'Septiembre 2002',
        explicacion: t`$[\sin x+\cos x]_0^{\pi/4} = \sqrt2-1\approx0{,}414$.` }
    ]
  }
);
})();

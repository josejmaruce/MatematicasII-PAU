window.M2 = window.M2 || {};
M2.tests = M2.tests || [];

(function () {
const t = String.raw;

M2.tests.push(
  /* ------------------------------ TEORÍA ------------------------------ */
  {
    id: 'geo-teoria-facil', bloque: 'geometria', tipo: 'teoria', nivel: 'facil', tema: 'Conceptos básicos',
    preguntas: [
      { enunciado: t`Si $A$ y $B$ son puntos, $\overrightarrow{AB} =$`, opciones: [t`$A-B$`, t`$B-A$`, t`$A+B$`, t`$\frac{A+B}{2}$`], correcta: 1, explicacion: t`Extremo menos origen. $\frac{A+B}{2}$ es el punto medio.` },
      { enunciado: 'El producto escalar de dos vectores es…', opciones: ['un vector', 'un número', 'una matriz', 'un plano'], correcta: 1, explicacion: t`$\vec u\cdot\vec v = |\vec u||\vec v|\cos\alpha$.` },
      { enunciado: t`Dos vectores no nulos son perpendiculares si y solo si…`, opciones: [t`$\vec u\cdot\vec v = 0$`, t`$\vec u\times\vec v = \vec 0$`, t`$|\vec u| = |\vec v|$`, 'son proporcionales'], correcta: 0, explicacion: t`$\cos90^\circ = 0$. Si el producto vectorial es nulo, son paralelos.` },
      { enunciado: t`El módulo de $(x,y,z)$ es…`, opciones: [t`$x+y+z$`, t`$\sqrt{x^2+y^2+z^2}$`, t`$x^2+y^2+z^2$`, t`$|x|+|y|+|z|$`], correcta: 1, explicacion: 'Teorema de Pitágoras en el espacio.' },
      { enunciado: '¿Cuál es la ecuación general de un plano?', opciones: [t`$(x,y,z) = (1,0,2)+\lambda(1,1,0)+\mu(0,1,1)$`, t`$x-y+z-3=0$`, t`$\frac{x-1}{1} = \frac{y}{-1} = \frac{z-2}{1}$`, t`$\vec n = (1,-1,1)$`], correcta: 1, explicacion: 'La general es Ax + By + Cz + D = 0. La expresión con λ y μ es la vectorial, la de fracciones es una recta y n es solo el vector normal.' },
      { enunciado: t`Un vector normal del plano $2x-y+3z=5$ es…`, opciones: [t`$(2,-1,3)$`, t`$(2,-1,3,5)$`, t`$(5,0,0)$`, t`$(1,2,0)$`], correcta: 0, explicacion: 'Los coeficientes de x, y, z.' },
      { enunciado: t`El punto medio de $A$ y $B$ es…`, opciones: [t`$\frac{A+B}{2}$`, t`$B-A$`, t`$\frac{B-A}{2}$`, t`$A+B$`], correcta: 0, explicacion: 'Semisuma de coordenadas.' },
      { enunciado: t`El producto vectorial $\vec u\times\vec v$ es…`, opciones: ['un número', t`un vector perpendicular a $\vec u$ y a $\vec v$`, t`un vector paralelo a $\vec u$`, 'siempre nulo'], correcta: 1, explicacion: 'Se usa para hallar normales y direcciones perpendiculares.' },
      { enunciado: 'Dos rectas con vectores directores proporcionales y sin puntos comunes son…', opciones: ['coincidentes', 'paralelas', 'secantes', 'se cruzan'], correcta: 1, explicacion: 'Si además compartieran un punto, serían coincidentes.' },
      { enunciado: t`Vector director de $r\equiv\frac{x-1}{2} = \frac{y+3}{-1} = \frac z4$`, opciones: [t`$(2,-1,4)$`, t`$(1,-3,0)$`, t`$(-1,3,0)$`, t`$(2,1,4)$`], correcta: 0, explicacion: 'Los denominadores de la forma continua. El punto es (1, −3, 0).' }
    ]
  },
  {
    id: 'geo-teoria-medio', bloque: 'geometria', tipo: 'teoria', nivel: 'medio', tema: 'Posiciones y fórmulas',
    preguntas: [
      { enunciado: t`Si el director $\vec v$ de una recta y la normal $\vec n$ de un plano cumplen $\vec v\cdot\vec n=0$, la recta…`, opciones: ['es perpendicular al plano', 'es paralela o está contenida en el plano', 'corta al plano', 'está contenida'], correcta: 1, explicacion: 'Para distinguir, comprueba si un punto de la recta está en el plano.' },
      { enunciado: t`Volumen del paralelepípedo definido por $\vec u$, $\vec v$, $\vec w$`, opciones: [t`$|\vec u\times\vec v|$`, t`$|[\vec u,\vec v,\vec w]|$`, t`$\frac16|[\vec u,\vec v,\vec w]|$`, t`$\vec u\cdot\vec v\cdot\vec w$`], correcta: 1, explicacion: 'El del tetraedro es 1/6 de ese valor.' },
      { enunciado: t`Distancia de $P(x_0,y_0,z_0)$ al plano $Ax+By+Cz+D=0$`, opciones: [t`$\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$`, t`$\frac{Ax_0+By_0+Cz_0}{A+B+C}$`, t`$|Ax_0+By_0+Cz_0+D|$`, t`$\sqrt{x_0^2+y_0^2+z_0^2}$`], correcta: 0, explicacion: 'Sin olvidar el valor absoluto ni la raíz del denominador.' },
      { enunciado: 'Área del triángulo de vértices A, B, C', opciones: [t`$|\overrightarrow{AB}\times\overrightarrow{AC}|$`, t`$\frac12|\overrightarrow{AB}\times\overrightarrow{AC}|$`, t`$\frac12\overrightarrow{AB}\cdot\overrightarrow{AC}$`, t`$\frac16|\overrightarrow{AB}\times\overrightarrow{AC}|$`], correcta: 1, explicacion: 'El módulo del producto vectorial es el área del paralelogramo.' },
      { enunciado: 'Dos planos cuyos vectores normales son proporcionales son…', opciones: ['secantes', 'paralelos o coincidentes', 'perpendiculares', 'siempre coincidentes'], correcta: 1, explicacion: 'Serán coincidentes si también es proporcional el término independiente.' },
      { enunciado: t`Dos rectas se cruzan cuando…`, opciones: [t`$\operatorname{rg}(\vec u,\vec v)=2$ y $\operatorname{rg}(\vec u,\vec v,\overrightarrow{PQ})=3$`, t`$\operatorname{rg}(\vec u,\vec v)=1$`, t`$\operatorname{rg}(\vec u,\vec v,\overrightarrow{PQ})=2$`, 'se cortan en un punto'], correcta: 0, explicacion: 'No son paralelas y no están en el mismo plano.' },
      { enunciado: t`El ángulo $\alpha$ entre una recta (director $\vec v$) y un plano (normal $\vec n$) cumple…`, opciones: [t`$\sin\alpha = \frac{|\vec v\cdot\vec n|}{|\vec v||\vec n|}$`, t`$\cos\alpha = \frac{|\vec v\cdot\vec n|}{|\vec v||\vec n|}$`, t`$\tan\alpha = \vec v\cdot\vec n$`, t`$\alpha = \vec v\times\vec n$`], correcta: 0, explicacion: 'Es el complementario del ángulo entre el director y la normal.' },
      { enunciado: t`Si $[\vec u,\vec v,\vec w] = 0$, los tres vectores…`, opciones: ['son perpendiculares', 'son coplanarios', 'son iguales', 'tienen módulo 1'], correcta: 1, explicacion: 'El paralelepípedo que definen tiene volumen 0.' },
      { enunciado: 'Una recta es perpendicular a un plano si…', opciones: ['su director es proporcional al vector normal', 'su director es perpendicular al vector normal', 'pasa por el origen', 'está contenida en él'], correcta: 0, explicacion: 'El director y la normal tienen la misma dirección.' },
      { enunciado: 'Tres puntos A, B, C están alineados si…', opciones: [t`$\overrightarrow{AB}$ y $\overrightarrow{AC}$ son proporcionales`, t`$\overrightarrow{AB}\cdot\overrightarrow{AC} = 0$`, t`$|AB| = |AC|$`, 'están en un plano'], correcta: 0, explicacion: t`Equivale a $\overrightarrow{AB}\times\overrightarrow{AC} = \vec0$.` }
    ]
  },
  {
    id: 'geo-teoria-dificil', bloque: 'geometria', tipo: 'teoria', nivel: 'dificil', tema: 'Razonamiento y justificación',
    preguntas: [
      { enunciado: t`Tres planos con $\operatorname{rg}(A)=2$ y $\operatorname{rg}(A^*)=3$…`, opciones: ['no tienen ningún punto común', 'se cortan en una recta', 'se cortan en un punto', 'son coincidentes'], correcta: 0, explicacion: 'El sistema es incompatible: se cortan dos a dos o hay dos paralelos.' },
      { enunciado: t`Tres planos con $\operatorname{rg}(A)=\operatorname{rg}(A^*)=2$…`, opciones: ['se cortan en una recta', 'se cortan en un punto', 'no tienen puntos comunes', 'son paralelos'], correcta: 0, explicacion: 'SCI con un parámetro: las soluciones forman una recta.' },
      { enunciado: t`Para hallar el simétrico $P'$ de $P$ respecto de un plano, si $M$ es la proyección de $P$:`, opciones: [t`$P' = 2M-P$`, t`$P' = M-P$`, t`$P' = \frac{M+P}{2}$`, t`$P' = 2P-M$`], correcta: 0, explicacion: t`$M$ es el punto medio de $PP'$.` },
      { enunciado: 'Distancia entre dos rectas que se cruzan (puntos P, Q y directores u, v):', opciones: [t`$\frac{|[\overrightarrow{PQ},\vec u,\vec v]|}{|\vec u\times\vec v|}$`, t`$|\overrightarrow{PQ}|$`, t`$\frac{|\overrightarrow{PQ}\cdot\vec u|}{|\vec u|}$`, t`$|\vec u\times\vec v|$`], correcta: 0, explicacion: 'Altura del paralelepípedo = volumen / área de la base.' },
      { enunciado: t`Distancia entre los planos paralelos $Ax+By+Cz+D_1=0$ y $Ax+By+Cz+D_2=0$`, opciones: [t`$\frac{|D_1-D_2|}{\sqrt{A^2+B^2+C^2}}$`, t`$|D_1-D_2|$`, t`$\frac{|D_1+D_2|}{\sqrt{A^2+B^2+C^2}}$`, '0'], correcta: 0, explicacion: 'Con los mismos coeficientes A, B, C en ambas ecuaciones.' },
      { enunciado: t`$|\vec u\times\vec v|$ es igual a…`, opciones: [t`$|\vec u||\vec v|\sin\alpha$`, t`$|\vec u||\vec v|\cos\alpha$`, t`$\vec u\cdot\vec v$`, t`$|\vec u|+|\vec v|$`], correcta: 0, explicacion: 'Por eso es el área del paralelogramo.' },
      { enunciado: 'La dirección de la recta intersección de dos planos secantes es…', opciones: [t`$\vec n_1\times\vec n_2$`, t`$\vec n_1+\vec n_2$`, t`$\vec n_1\cdot\vec n_2$`, t`$\vec n_1$`], correcta: 0, explicacion: 'La recta está en ambos planos, así que es perpendicular a las dos normales.' },
      { enunciado: t`Para el plano que contiene a $r$ y es paralelo a $s$ (que se cruzan) se usan…`, opciones: [t`un punto de $r$ y los directores de $r$ y $s$`, t`un punto de $s$ y el director de $r$`, 'los dos puntos y un director', 'solo los directores'], correcta: 0, explicacion: 'Punto de r, y dos direcciones independientes: la de r y la de s.' },
      { enunciado: 'Volumen del tetraedro de vértices A, B, C, D', opciones: [t`$\frac16|[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]|$`, t`$|[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]|$`, t`$\frac13|\overrightarrow{AB}\times\overrightarrow{AC}|$`, t`$\frac12|[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]|$`], correcta: 0, explicacion: 'Un sexto del paralelepípedo.' },
      { enunciado: t`Los puntos que equidistan de los planos paralelos $2x-3y+z=4$ y $2x-3y+z=-2$ forman…`, opciones: [t`el plano $2x-3y+z=1$`, t`el plano $2x-3y+z=2$`, 'una recta', 'ningún punto'], correcta: 0, fuente: 'Junio 2026',
        explicacion: t`$|2x-3y+z-4| = |2x-3y+z+2|$ solo tiene solución si $2x-3y+z-4 = -(2x-3y+z+2)$.` }
    ]
  },

  /* ------------------------------ PRÁCTICA ------------------------------ */
  {
    id: 'geo-vectores-facil', bloque: 'geometria', tipo: 'practica', nivel: 'facil', tema: 'Vectores',
    preguntas: [
      { enunciado: t`Módulo de $(3,4,0)$`, tipo: 'numerica', respuesta: 5, explicacion: t`$\sqrt{9+16+0} = 5$.` },
      { enunciado: t`$(1,2,3)\cdot(4,-1,2)$`, tipo: 'numerica', respuesta: 8, explicacion: t`$4-2+6 = 8$.` },
      { enunciado: t`$(1,0,0)\times(0,1,0) =$`, opciones: [t`$(0,0,1)$`, t`$(0,0,-1)$`, '0', t`$(1,1,0)$`], correcta: 0, explicacion: t`$\vec i\times\vec j = \vec k$.` },
      { enunciado: t`Halla $a$ para que $(1,a,0)$ sea perpendicular a $(3,-1,5)$`, tipo: 'numerica', respuesta: 3, fuente: 'Junio 2025', explicacion: t`$3 - a = 0$.` },
      { enunciado: t`Un vector perpendicular a $(3,-1,5)$ y $(2,6,0)$ es:`, opciones: [t`$(-30,10,20)$`, t`$(30,10,20)$`, t`$(6,-6,0)$`, t`$(5,5,5)$`], correcta: 0, fuente: 'Junio 2025', explicacion: 'Su producto vectorial.' },
      { enunciado: t`Volumen del paralelepípedo definido por $(3,-1,5)$, $(2,6,0)$ y $(-3,1,2)$`, tipo: 'numerica', respuesta: 140, fuente: 'Junio 2025', explicacion: t`Producto mixto: $3\cdot12+1\cdot4+5\cdot20 = 140$.` },
      { enunciado: t`Con $A(1,2,3)$ y $B(4,0,5)$, $\overrightarrow{AB} =$`, opciones: [t`$(3,-2,2)$`, t`$(-3,2,-2)$`, t`$(5,2,8)$`, t`$(4,0,15)$`], correcta: 0, explicacion: t`$B-A$.` },
      { enunciado: t`Punto medio de $A(2,-1,4)$ y $B(0,3,2)$`, opciones: [t`$(1,1,3)$`, t`$(2,4,6)$`, t`$(-1,2,-1)$`, t`$(1,2,3)$`], correcta: 0, explicacion: 'Semisuma de coordenadas.' },
      { enunciado: t`Ángulo entre $(1,0,0)$ y $(1,1,0)$`, opciones: [t`$45^\circ$`, t`$30^\circ$`, t`$60^\circ$`, t`$90^\circ$`], correcta: 0, explicacion: t`$\cos\alpha = \frac{1}{1\cdot\sqrt2}$.` },
      { enunciado: t`¿Son paralelos $(1,2,3)$ y $(2,4,6)$?`, opciones: ['Sí, son proporcionales', 'No', 'Solo si se cortan', 'Son perpendiculares'], correcta: 0, explicacion: 'El segundo es el doble del primero.' }
    ]
  },
  {
    id: 'geo-rectas-facil', bloque: 'geometria', tipo: 'practica', nivel: 'facil', tema: 'Rectas y planos',
    preguntas: [
      { enunciado: t`Plano que pasa por $(1,0,0)$, $(0,1,0)$ y $(0,0,1)$`, opciones: [t`$x+y+z=1$`, t`$x+y+z=0$`, t`$x-y+z=1$`, t`$(1,1,1)$`], correcta: 0, explicacion: t`Normal $\overrightarrow{AB}\times\overrightarrow{AC} = (1,1,1)$ y pasa por $A$.` },
      { enunciado: t`¿Qué punto pertenece al plano $2x-y+z=3$?`, opciones: [t`$(1,0,1)$`, t`$(0,0,0)$`, t`$(1,1,1)$`, t`$(2,1,1)$`], correcta: 0, explicacion: t`$2-0+1 = 3$.` },
      { enunciado: t`Recta por $A(1,2,3)$ con dirección $(2,0,-1)$`, opciones: [t`$x=1+2\lambda,\ y=2,\ z=3-\lambda$`, t`$x=2+\lambda,\ y=2\lambda,\ z=-1+3\lambda$`, t`$x=1+2\lambda,\ y=2+\lambda,\ z=3-\lambda$`, t`$2x-z=0$`], correcta: 0, explicacion: 'Punto + λ·director, coordenada a coordenada.' },
      { enunciado: t`Vector director de la recta que pasa por $(1,0,2)$ y $(3,1,0)$`, opciones: [t`$(2,1,-2)$`, t`$(4,1,2)$`, t`$(1,0,2)$`, t`$(-2,-1,-2)$`], correcta: 0, explicacion: 'Diferencia de los dos puntos.' },
      { enunciado: t`Plano por $(1,2,3)$ con vector normal $(1,-1,2)$`, opciones: [t`$x-y+2z-5=0$`, t`$x+2y+3z=0$`, t`$x-y+2z=0$`, t`$x-y+2z+5=0$`], correcta: 0, explicacion: t`$1-2+6+D = 0\Rightarrow D=-5$.` },
      { enunciado: t`Los planos $x+y+z=1$ y $2x+2y+2z=5$ son…`, opciones: ['paralelos y distintos', 'coincidentes', 'secantes', 'perpendiculares'], correcta: 0, explicacion: 'Normales proporcionales; el segundo equivale a x + y + z = 2,5.' },
      { enunciado: t`Un vector director de la recta $x=y=z$ es…`, opciones: [t`$(1,1,1)$`, t`$(0,0,0)$`, t`$(1,0,0)$`, t`$(1,-1,1)$`], correcta: 0, explicacion: t`Sus puntos son $(\lambda,\lambda,\lambda)$.` },
      { enunciado: t`Punto de corte de $x=t,\ y=2t,\ z=3t$ con $x+y+z=12$`, opciones: [t`$(2,4,6)$`, t`$(1,2,3)$`, t`$(12,24,36)$`, t`$(4,4,4)$`], correcta: 0, explicacion: t`$6t = 12$, $t=2$.` },
      { enunciado: t`Forma continua de la recta por $(1,-1,0)$ con dirección $(2,3,1)$`, opciones: [t`$\frac{x-1}{2} = \frac{y+1}{3} = \frac{z}{1}$`, t`$\frac{x+1}{2} = \frac{y-1}{3} = z$`, t`$\frac{x-2}{1} = \frac{y-3}{-1} = z-1$`, t`$2x+3y+z=0$`], correcta: 0, explicacion: 'Cuidado con el signo: y − (−1) = y + 1.' },
      { enunciado: t`La ecuación $z=0$ representa…`, opciones: ['el plano XY', 'el eje Z', 'el origen', 'el plano XZ'], correcta: 0, explicacion: 'Todos los puntos con altura 0.' }
    ]
  },
  {
    id: 'geo-rectas-medio', bloque: 'geometria', tipo: 'practica', nivel: 'medio', tema: 'Rectas y planos',
    preguntas: [
      { enunciado: t`Punto de corte de $r\equiv\frac x4=\frac{y-1}{-2}=\frac z2$ y $s\equiv x-1=\frac{y-m}{m-1}=\frac{z-3}{3}$`, opciones: [t`$(0,1,0)$ para todo $m$`, t`$(1,m,3)$`, 'no se cortan', t`$(4,-1,2)$`], correcta: 0, fuente: 'Junio 2025',
        explicacion: t`$\overrightarrow{PQ} = (1,m-1,3)$ coincide con el director de $s$, así que $P(0,1,0)\in s$.` },
      { enunciado: t`$\pi_1\equiv2x-3y+z=a$ y $\pi_2$ pasa por $(0,2,4)$ con vectores $(0,2,6)$ y $(1,0,b)$. ¿Qué $b$ los hace paralelos?`, tipo: 'numerica', respuesta: -2, fuente: 'Junio 2026',
        explicacion: t`$\vec n_2 = (2b,6,-2)$ debe ser proporcional a $(2,-3,1)$: razón $-2$.` },
      { enunciado: t`Intersección de $2x-3y+z=1$ y $3y-z=2$`, opciones: [t`$x=\frac32,\ y=\lambda,\ z=-2+3\lambda$`, t`$x=\lambda,\ y=0,\ z=2$`, t`$x=0,\ y=\lambda,\ z=3\lambda$`, 'No se cortan'], correcta: 0, fuente: 'Junio 2026',
        explicacion: t`Sumando las ecuaciones: $2x = 3$. Director $(2,-3,1)\times(0,3,-1) = (0,2,6)$.` },
      { enunciado: t`Posición de $r:(1,0,0)+\lambda(1,1,1)$ y el plano $x-y=1$`, opciones: ['contenida', 'paralela', 'secante', 'perpendicular'], correcta: 0, explicacion: t`$\vec v\cdot\vec n = 1-1+0 = 0$ y el punto $(1,0,0)$ cumple $1-0=1$.` },
      { enunciado: t`Posición de $r:(0,0,1)+\lambda(1,1,0)$ y el plano $x-y+z=3$`, opciones: ['paralela', 'contenida', 'secante', 'perpendicular'], correcta: 0, explicacion: t`$\vec v\cdot\vec n = 0$ pero $(0,0,1)$ da $1\neq3$.` },
      { enunciado: t`Plano que contiene a $r:(1,0,0)+\lambda(1,2,0)$ y al punto $P(0,0,1)$`, opciones: [t`$2x-y+2z-2=0$`, t`$x+2y-1=0$`, t`$2x+y+2z-2=0$`, t`$x-y+z=1$`], correcta: 0, explicacion: t`Normal $(1,2,0)\times(-1,0,1) = (2,-1,2)$, pasando por $(1,0,0)$.` },
      { enunciado: t`$r:(1,1,0)+\lambda(1,0,1)$ y $s:(0,1,-1)+\mu(2,0,2)$ son…`, opciones: ['coincidentes', 'paralelas', 'secantes', 'se cruzan'], correcta: 0, explicacion: t`Directores proporcionales y $(0,1,-1)$ está en $r$ con $\lambda=-1$.` },
      { enunciado: t`Plano perpendicular a $\frac{x-1}{2} = y = \frac{z}{-1}$ que pasa por el origen`, opciones: [t`$2x+y-z=0$`, t`$x-1=0$`, t`$2x+y-z=1$`, t`$x+y+z=0$`], correcta: 0, explicacion: 'El director de la recta es el vector normal del plano.' },
      { enunciado: t`$A(1,1,1)$ y $B(0,2,0)$ son vértices consecutivos del paralelogramo $ABCD$ de centro $E(0,0,1)$. Entonces:`, opciones: [t`$C(-1,-1,1)$, $D(0,-2,2)$`, t`$C(1,-1,1)$, $D(0,2,2)$`, t`$C(-1,1,1)$, $D(0,-2,0)$`, t`$C(0,0,1)$, $D(1,1,1)$`], correcta: 0, fuente: 'Julio 2026',
        explicacion: t`El centro es punto medio de las diagonales: $C = 2E-A$, $D = 2E-B$.` },
      { enunciado: t`Recta por $A(1,-1,0)$, contenida en $x+y=0$ y que corta a $x=y=z$`, opciones: [t`$x=\lambda,\ y=-\lambda,\ z=0$`, t`$x=1+\lambda,\ y=-1+\lambda,\ z=\lambda$`, t`$x=\lambda,\ y=\lambda,\ z=\lambda$`, t`$x=1,\ y=-1,\ z=\lambda$`], correcta: 0, fuente: 'Julio 2026',
        explicacion: t`La recta $x=y=z$ corta al plano en el origen, así que $r$ pasa por $A$ y por $O$.` }
    ]
  },
  {
    id: 'geo-rectas-dificil', bloque: 'geometria', tipo: 'practica', nivel: 'dificil', tema: 'Rectas y planos',
    preguntas: [
      { enunciado: t`¿Para qué $k$ son paralelas $r_1: x=1,\ y=kt,\ z=k-2t$ y $r_2:\begin{cases}x+2y+2z=-1\\x+y+z=k\end{cases}$?`, tipo: 'numerica', respuesta: 2, fuente: 'Junio 2024',
        explicacion: t`Director de $r_2$: $(1,2,2)\times(1,1,1) = (0,1,-1)$. Proporcional a $(0,k,-2)$ si $k=2$; y $(1,0,2)\in r_1$ no está en $r_2$.` },
      { enunciado: t`Para $k=2$, plano que contiene a $r_1$ y $r_2$`, opciones: [t`$5x+4y+4z-13=0$`, t`$x+y+z-3=0$`, t`$5x-4y+4z-13=0$`, 'No existe'], correcta: 0, fuente: 'Junio 2024',
        explicacion: t`Puntos $(1,0,2)\in r_1$ y $(5,0,-3)\in r_2$; normal $(0,1,-1)\times(4,0,-5) = (-5,-4,-4)$.` },
      { enunciado: t`Simétrico de $P(1,0,-1)$ respecto de $r\equiv\frac{x-1}{1} = \frac y2 = \frac z2$`, opciones: [t`$\left(\frac59,-\frac89,\frac19\right)$`, t`$\left(\frac79,-\frac49,-\frac49\right)$`, t`$(-1,0,1)$`, t`$\left(\frac59,\frac89,-\frac19\right)$`], correcta: 0, fuente: 'Junio 2024',
        explicacion: t`Proyección $M = \left(\frac79,-\frac49,-\frac49\right)$ y $P' = 2M-P$.` },
      { enunciado: t`Los planos $x+y+z=1$, $x-y=0$ y $2x+z=1$…`, opciones: ['se cortan en una recta', 'se cortan en un punto', 'no tienen puntos comunes', 'son paralelos'], correcta: 0, explicacion: t`El primero es la suma de los otros dos: $\operatorname{rg}(A)=\operatorname{rg}(A^*)=2$.` },
      { enunciado: t`Distancia entre $r:(0,0,0)+\lambda(1,0,0)$ y $s:(0,1,1)+\mu(0,1,0)$`, tipo: 'numerica', respuesta: 1,
        explicacion: t`$\vec u\times\vec v = (0,0,1)$ y $\overrightarrow{PQ}=(0,1,1)$: $\frac{|1|}{1} = 1$.` },
      { enunciado: t`Plano paralelo a $x+2y-2z=0$ a distancia 3 del origen`, opciones: [t`$x+2y-2z=\pm9$`, t`$x+2y-2z=\pm3$`, t`$x+2y-2z=9$ únicamente`, t`$3x+6y-6z=0$`], correcta: 0, explicacion: t`$\frac{|D|}{\sqrt{1+4+4}} = 3\Rightarrow|D|=9$.` },
      { enunciado: t`Proyección de $P(1,1,1)$ sobre el plano $x+y+z=0$`, opciones: [t`$(0,0,0)$`, t`$(1,1,-2)$`, t`$\left(\frac13,\frac13,\frac13\right)$`, t`$(-1,-1,-1)$`], correcta: 0, explicacion: t`Recta $(1+t,1+t,1+t)$; en el plano $3+3t=0$, $t=-1$.` },
      { enunciado: t`Ángulo entre los planos $x+y=0$ e $y+z=0$`, opciones: [t`$60^\circ$`, t`$45^\circ$`, t`$90^\circ$`, t`$30^\circ$`], correcta: 0, explicacion: t`$\cos\alpha = \frac{1}{\sqrt2\sqrt2} = \frac12$.` },
      { enunciado: t`Distancia del punto $(1,0,-1)$ a la recta $\frac{x-1}{1} = \frac y2 = \frac z2$ (3 decimales)`, tipo: 'numerica', respuesta: Math.sqrt(5) / 3, tolerancia: 0.001, fuente: 'Junio 2024',
        explicacion: t`Con la proyección $M$: $|\overrightarrow{PM}| = \left|\left(-\frac29,-\frac49,\frac59\right)\right| = \frac{\sqrt{45}}{9} = \frac{\sqrt5}{3}\approx0{,}745$.` },
      { enunciado: t`Volumen del tetraedro de vértices $A(1,1,1)$, $B(0,2,0)$, $E(0,0,1)$ y $O(0,0,0)$ (fracción o 3 decimales)`, tipo: 'numerica', respuesta: 1 / 3, tolerancia: 0.001, fuente: 'Julio 2026',
        explicacion: t`$\frac16\left|\begin{vmatrix}1&1&1\\0&2&0\\0&0&1\end{vmatrix}\right| = \frac26$.` }
    ]
  },
  {
    id: 'geo-distancias-medio', bloque: 'geometria', tipo: 'practica', nivel: 'medio', tema: 'Distancias y ángulos',
    preguntas: [
      { enunciado: t`Distancia de $P(1,2,3)$ al plano $2x-y+2z-3=0$`, tipo: 'numerica', respuesta: 1, explicacion: t`$\frac{|2-2+6-3|}{3} = 1$.` },
      { enunciado: t`Área del triángulo de vértices $(1,0,0)$, $(0,1,0)$, $(0,0,1)$`, opciones: [t`$\frac{\sqrt3}{2}$`, t`$\sqrt3$`, t`$\frac12$`, t`$\frac{\sqrt3}{6}$`], correcta: 0, explicacion: t`$\frac12|(1,1,1)| = \frac{\sqrt3}2$.` },
      { enunciado: t`Distancia entre $(1,2,3)$ y $(4,6,3)$`, tipo: 'numerica', respuesta: 5, explicacion: t`$\sqrt{9+16+0} = 5$.` },
      { enunciado: t`Distancia del origen al plano $x+2y+2z=6$`, tipo: 'numerica', respuesta: 2, explicacion: t`$\frac{|-6|}{\sqrt9} = 2$.` },
      { enunciado: t`Distancia entre $x+y+z=1$ y $x+y+z=4$ (3 decimales)`, tipo: 'numerica', respuesta: Math.sqrt(3), tolerancia: 0.001, explicacion: t`$\frac{|4-1|}{\sqrt3} = \sqrt3\approx1{,}732$.` },
      { enunciado: t`Ángulo entre $(1,1,0)$ y $(0,1,1)$`, opciones: [t`$60^\circ$`, t`$45^\circ$`, t`$30^\circ$`, t`$90^\circ$`], correcta: 0, explicacion: t`$\cos\alpha = \frac{1}{\sqrt2\sqrt2} = \frac12$.` },
      { enunciado: t`Área del paralelogramo definido por $(1,0,0)$ y $(0,2,0)$`, tipo: 'numerica', respuesta: 2, explicacion: t`$|(0,0,2)| = 2$.` },
      { enunciado: t`Distancia del origen a la recta $x=1,\ y=t,\ z=0$`, tipo: 'numerica', respuesta: 1, explicacion: t`El punto más cercano es $(1,0,0)$.` },
      { enunciado: t`Ángulo entre la recta de director $(1,0,0)$ y el plano $z=0$`, opciones: [t`$0^\circ$ (paralela)`, t`$90^\circ$`, t`$45^\circ$`, t`$30^\circ$`], correcta: 0, explicacion: t`$\sin\alpha = \frac{|(1,0,0)\cdot(0,0,1)|}{1} = 0$.` },
      { enunciado: t`Volumen del tetraedro de vértices $O$, $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ (3 decimales)`, tipo: 'numerica', respuesta: 1 / 6, tolerancia: 0.001, explicacion: t`$\frac16\cdot|\det I| = \frac16$.` }
    ]
  },
  {
    id: 'geo-distancias-dificil', bloque: 'geometria', tipo: 'practica', nivel: 'dificil', tema: 'Distancias y ángulos',
    preguntas: [
      { enunciado: t`Plano formado por los puntos que equidistan de $2x-3y+z=4$ y $2x-3y+z=-2$`, opciones: [t`$2x-3y+z=1$`, t`$2x-3y+z=2$`, t`$2x-3y+z=3$`, 'No existe'], correcta: 0, fuente: 'Junio 2026',
        explicacion: t`$|2x-3y+z-4| = |2x-3y+z+2|$ lleva a $4x-6y+2z=2$.` },
      { enunciado: t`Distancia entre $r:(1,0,0)+\lambda(1,1,0)$ y $s:(0,0,2)+\mu(0,1,1)$ (3 decimales)`, tipo: 'numerica', respuesta: 1 / Math.sqrt(3), tolerancia: 0.001,
        explicacion: t`$\vec u\times\vec v = (1,-1,1)$, $\overrightarrow{PQ} = (-1,0,2)$: $\frac{|-1+0+2|}{\sqrt3}\approx0{,}577$.` },
      { enunciado: t`Puntos de la recta $x=y=z$ a distancia $\sqrt3$ del origen`, opciones: [t`$(1,1,1)$ y $(-1,-1,-1)$`, t`$(\sqrt3,\sqrt3,\sqrt3)$`, t`$(1,1,1)$ únicamente`, t`$(3,3,3)$`], correcta: 0, explicacion: t`$|(t,t,t)| = |t|\sqrt3 = \sqrt3$.` },
      { enunciado: t`Plano mediador del segmento de extremos $A(1,0,0)$ y $B(3,2,0)$`, opciones: [t`$x+y-3=0$`, t`$x+y-2=0$`, t`$x-y-1=0$`, t`$2x+2y=0$`], correcta: 0, explicacion: t`Normal $\overrightarrow{AB}\parallel(1,1,0)$ y pasa por el punto medio $(2,1,0)$.` },
      { enunciado: t`Proyección de $(2,1,0)$ sobre la recta $x=y=z$`, opciones: [t`$(1,1,1)$`, t`$(2,2,2)$`, t`$(0,0,0)$`, t`$\left(\frac23,\frac23,\frac23\right)$`], correcta: 0, explicacion: t`Buscamos $t$ con $(2-t,1-t,-t)\cdot(1,1,1) = 0$: $3-3t=0$.` },
      { enunciado: t`Área del triángulo $A(1,1,1)$, $B(0,2,0)$, $C(-1,-1,1)$ (3 decimales)`, tipo: 'numerica', respuesta: Math.sqrt(6), tolerancia: 0.001,
        explicacion: t`$\overrightarrow{AB}\times\overrightarrow{AC} = (-2,2,4)$, de módulo $2\sqrt6$; la mitad es $\sqrt6\approx2{,}449$.` },
      { enunciado: t`Simétrico de $(1,2,3)$ respecto del plano $z=0$`, opciones: [t`$(1,2,-3)$`, t`$(-1,-2,3)$`, t`$(1,2,0)$`, t`$(-1,-2,-3)$`], correcta: 0, explicacion: 'Solo cambia de signo la coordenada perpendicular al plano.' },
      { enunciado: t`Ángulo entre la recta $\lambda(1,1,0)$ y el plano $x=0$`, opciones: [t`$45^\circ$`, t`$90^\circ$`, t`$0^\circ$`, t`$60^\circ$`], correcta: 0, explicacion: t`$\sin\alpha = \frac{|1|}{\sqrt2\cdot1}$.` },
      { enunciado: t`Distancia de $(3,1,2)$ al plano $2x-2y+z=1$ (fracción o 3 decimales)`, tipo: 'numerica', respuesta: 5 / 3, tolerancia: 0.001, explicacion: t`$\frac{|6-2+2-1|}{3} = \frac53$.` },
      { enunciado: t`¿Para qué valores de $m$ dista 3 el punto $(m,0,0)$ del plano $3x+4z=0$?`, opciones: [t`$m=\pm5$`, t`$m=\pm3$`, t`$m=5$`, t`$m=\pm1$`], correcta: 0, explicacion: t`$\frac{|3m|}{5} = 3$.` }
    ]
  }
);
})();

window.M2 = window.M2 || {};
M2.tests = M2.tests || [];

(function () {
const t = String.raw;

M2.tests.push(
  /* ------------------------------ TEORÍA ------------------------------ */
  {
    id: 'pro-teoria-facil', bloque: 'probabilidad', tipo: 'teoria', nivel: 'facil', tema: 'Conceptos básicos',
    preguntas: [
      { enunciado: 'La probabilidad de un suceso es siempre un número…', opciones: ['entre 0 y 1', 'entre 0 y 100', 'positivo cualquiera', 'entre −1 y 1'], correcta: 0, explicacion: 'Se expresa en tanto por uno. Un porcentaje no es una probabilidad.' },
      { enunciado: t`$P(\bar A) =$`, opciones: [t`$1-P(A)$`, t`$-P(A)$`, t`$\frac{1}{P(A)}$`, t`$P(A)-1$`], correcta: 0, explicacion: 'Probabilidad del suceso contrario.' },
      { enunciado: 'La regla de Laplace se puede aplicar cuando…', opciones: ['los resultados son equiprobables', 'los sucesos son independientes', 'hay dos resultados', 'siempre'], correcta: 0, explicacion: 'Casos favorables entre casos posibles, todos igual de probables.' },
      { enunciado: t`$A$ y $B$ son incompatibles cuando…`, opciones: [t`$P(A\cap B) = P(A)P(B)$`, t`$P(A\cap B) = 0$`, t`$P(A\cup B) = 1$`, t`$P(A\mid B) = P(A)$`], correcta: 1, explicacion: 'No pueden ocurrir a la vez.' },
      { enunciado: t`$P(A\cup B) =$`, opciones: [t`$P(A)+P(B)-P(A\cap B)$`, t`$P(A)+P(B)$`, t`$P(A)P(B)$`, t`$P(A)+P(B)+P(A\cap B)$`], correcta: 0, explicacion: 'Si no se resta la intersección, se cuenta dos veces.' },
      { enunciado: '¿Cuántos resultados tiene el espacio muestral de lanzar una moneda dos veces?', tipo: 'numerica', respuesta: 4, explicacion: 'CC, CX, XC, XX.' },
      { enunciado: 'La probabilidad del suceso imposible es…', opciones: ['0', '1', '0,5', 'no está definida'], correcta: 0, explicacion: t`$P(\emptyset) = 0$.` },
      { enunciado: 'En un diagrama de árbol, la probabilidad de un camino se obtiene…', opciones: ['multiplicando las probabilidades de sus ramas', 'sumando las probabilidades de sus ramas', 'con la rama mayor', 'dividiendo'], correcta: 0, explicacion: 'Y la de un suceso formado por varios caminos, sumando esos caminos.' },
      { enunciado: '«El 15 % de los móviles de la marca A tienen el software». La forma correcta de escribirlo es:', opciones: [t`$P(A) = 15\%$`, t`$P(S\cap A) = 0{,}15$`, t`$P(S\mid A) = 0{,}15$`, t`$P(A\mid S) = 0{,}15$`], correcta: 2, explicacion: 'Es una condicionada (dentro de la marca A) en tanto por uno.' },
      { enunciado: 'Obtienes una probabilidad igual a 1,18. ¿Qué significa?', opciones: ['Que es muy probable', 'Que hay un error', 'Que hay que dividir entre 100', 'Nada'], correcta: 1, explicacion: 'Revisa los cálculos: una probabilidad está entre 0 y 1.' }
    ]
  },
  {
    id: 'pro-teoria-medio', bloque: 'probabilidad', tipo: 'teoria', nivel: 'medio', tema: 'Teoremas y notación',
    preguntas: [
      { enunciado: t`$A$ y $B$ son independientes cuando…`, opciones: [t`$A\cap B = \emptyset$`, t`$P(A\cap B) = P(A)P(B)$`, t`$P(A)+P(B)=1$`, t`$P(A\cup B) = P(A)+P(B)$`], correcta: 1, explicacion: 'Si multiplicas para calcular una intersección, justifica la independencia.' },
      { enunciado: 'Para aplicar el teorema de la probabilidad total, los sucesos A₁, …, Aₙ deben…', opciones: ['ser independientes', 'formar un sistema completo de sucesos', 'ser equiprobables', 'ser compatibles'], correcta: 1, explicacion: 'Incompatibles dos a dos y con unión igual al espacio muestral. Hay que decirlo.' },
      { enunciado: t`$P(A\mid B)$ se define como…`, opciones: [t`$\frac{P(A\cap B)}{P(A)}$`, t`$\frac{P(A\cap B)}{P(B)}$`, t`$P(A)P(B)$`, t`$\frac{P(B\mid A)}{P(B)}$`], correcta: 1, explicacion: t`Con $P(B)>0$.` },
      { enunciado: t`Si $X\sim N(\mu,\sigma)$, la variable tipificada es…`, opciones: [t`$\frac{X-\sigma}{\mu}$`, t`$\frac{X-\mu}{\sigma}$`, t`$\frac{X-\mu}{\sigma^2}$`, t`$X-\mu$`], correcta: 1, explicacion: t`$Z\sim N(0,1)$.` },
      { enunciado: t`Si $Z\sim N(0,1)$, $P(Z>1{,}2) =$`, opciones: [t`$P(Z\le1{,}2)$`, t`$1-P(Z\le1{,}2)$`, t`$P(Z\le-1{,}2)-1$`, t`$0{,}5+P(Z\le1{,}2)$`], correcta: 1, explicacion: t`La tabla da $P(Z\le z)$.` },
      { enunciado: 'Teorema de Bayes:', opciones: [t`$P(A_i\mid B) = \frac{P(A_i)P(B\mid A_i)}{P(B)}$`, t`$P(A_i\mid B) = P(A_i)P(B)$`, t`$P(B) = \sum P(A_i)$`, t`$P(A_i\mid B) = P(B\mid A_i)$`], correcta: 0, explicacion: 'P(B) se calcula con la probabilidad total.' },
      { enunciado: 'En extracciones sucesivas sin reemplazamiento, los resultados…', opciones: ['son dependientes', 'son independientes', 'son incompatibles', 'son equiprobables siempre'], correcta: 0, explicacion: 'La composición de la urna cambia tras cada extracción.' },
      { enunciado: t`Si $A\subset B$, entonces…`, opciones: [t`$P(A)\le P(B)$`, t`$P(A)\ge P(B)$`, t`$P(A)=P(B)$`, t`$P(A\cap B)=0$`], correcta: 0, explicacion: t`Además $P(A\cap B) = P(A)$.` },
      { enunciado: t`$P(\bar A\cap\bar B) =$`, opciones: [t`$1-P(A\cup B)$`, t`$1-P(A\cap B)$`, t`$P(\bar A)+P(\bar B)$`, t`$1-P(A)P(B)$`], correcta: 0, explicacion: 'Ley de De Morgan.' },
      { enunciado: t`Por la simetría de la normal, $P(Z\le-a) =$`, opciones: [t`$1-P(Z\le a)$`, t`$-P(Z\le a)$`, t`$P(Z\le a)$`, t`$P(Z\le a)-0{,}5$`], correcta: 0, explicacion: 'Las dos colas son iguales.' }
    ]
  },
  {
    id: 'pro-teoria-dificil', bloque: 'probabilidad', tipo: 'teoria', nivel: 'dificil', tema: 'Razonamiento y justificación',
    preguntas: [
      { enunciado: t`Si $A$ y $B$ son independientes, entonces $A$ y $\bar B$…`, opciones: ['también son independientes', 'son incompatibles', 'son dependientes', 'no se puede saber'], correcta: 0, explicacion: t`$P(A\cap\bar B) = P(A)-P(A)P(B) = P(A)P(\bar B)$.` },
      { enunciado: 'Dos sucesos incompatibles con probabilidades positivas…', opciones: ['no pueden ser independientes', 'siempre son independientes', 'tienen unión 1', 'son contrarios'], correcta: 0, explicacion: t`$P(A\cap B) = 0 \neq P(A)P(B) > 0$.` },
      { enunciado: t`$P(A\mid B) + P(\bar A\mid B) =$`, opciones: ['1', t`$P(B)$`, '0', t`$P(A)$`], correcta: 0, explicacion: 'Condicionar a B da una probabilidad en toda regla.' },
      { enunciado: t`Siempre se cumple que $P(A\cap B)$…`, opciones: [t`$\le\min\{P(A),P(B)\}$`, t`$\ge P(A)+P(B)$`, t`$=P(A)P(B)$`, t`$>0$`], correcta: 0, explicacion: t`$A\cap B\subset A$ y $A\cap B\subset B$.` },
      { enunciado: t`En una normal, $P(\mu-\sigma<X<\mu+\sigma)$ es aproximadamente…`, opciones: ['0,6826', '0,5', '0,9544', '0,3413'], correcta: 0, explicacion: t`$2\cdot0{,}8413-1$. Para $2\sigma$ es 0,9544.` },
      { enunciado: t`Si $X$ es una variable continua (como la normal), $P(X = a)$ vale…`, opciones: ['0', 'la densidad en a', '1', '0,5'], correcta: 0, explicacion: t`Por eso $P(X\le a) = P(X<a)$.` },
      { enunciado: t`Si $P(A\mid B) = P(A)$ (con $P(B)>0$), entonces…`, opciones: ['A y B son independientes', 'A y B son incompatibles', t`$A = B$`, t`$P(B)=1$`], correcta: 0, explicacion: 'Saber que ocurre B no cambia la probabilidad de A.' },
      { enunciado: 'Un sistema completo de sucesos es un conjunto de sucesos…', opciones: ['incompatibles dos a dos cuya unión es el espacio muestral', 'independientes', 'equiprobables', 'cuya intersección es el espacio muestral'], correcta: 0, explicacion: 'Es la condición de los teoremas de probabilidad total y de Bayes.' },
      { enunciado: t`$P(A\cup B\cup C) = P(A)+P(B)+P(C)-P(A\cap B)-P(A\cap C)-P(B\cap C)+\ldots$`, opciones: [t`$+P(A\cap B\cap C)$`, t`$-P(A\cap B\cap C)$`, 'nada más', t`$+1$`], correcta: 0, explicacion: 'Inclusión-exclusión: al restar las intersecciones dobles, la triple se ha quitado de más.' },
      { enunciado: 'En Bayes, el denominador P(B) se calcula normalmente…', opciones: ['con el teorema de la probabilidad total', 'con la regla de Laplace', 'multiplicando todas las probabilidades', 'como 1 − P(A)'], correcta: 0, explicacion: t`$P(B) = \sum_i P(A_i)P(B\mid A_i)$.` }
    ]
  },

  /* ------------------------------ PRÁCTICA ------------------------------ */
  {
    id: 'pro-condicionada-facil', bloque: 'probabilidad', tipo: 'practica', nivel: 'facil', tema: 'Probabilidad y condicionada',
    preguntas: [
      { enunciado: 'Se lanza un dado. Probabilidad de obtener un número par:', tipo: 'numerica', respuesta: 0.5, explicacion: t`$\frac36$.` },
      { enunciado: 'Se lanzan dos monedas. Probabilidad de al menos una cara:', tipo: 'numerica', respuesta: 0.75, explicacion: t`$1-P(\text{ninguna cara}) = 1-\frac14$.` },
      { enunciado: 'De una baraja española de 40 cartas se extrae una. Probabilidad de que sea de oros:', tipo: 'numerica', respuesta: 0.25, explicacion: t`$\frac{10}{40}$.` },
      { enunciado: t`Si $P(A) = 0{,}3$, ¿cuánto vale $P(\bar A)$?`, tipo: 'numerica', respuesta: 0.7, explicacion: t`$1-0{,}3$.` },
      { enunciado: t`$P(A)=0{,}4$, $P(B)=0{,}5$, independientes. $P(A\cup B) =$`, tipo: 'numerica', respuesta: 0.7, explicacion: t`$0{,}4+0{,}5-0{,}4\cdot0{,}5$.` },
      { enunciado: t`$P(A\cap B) = 0{,}2$ y $P(B) = 0{,}5$. $P(A\mid B) =$`, tipo: 'numerica', respuesta: 0.4, explicacion: t`$\frac{0{,}2}{0{,}5}$.` },
      { enunciado: 'Se lanza un dado. Probabilidad de obtener más de 4 (fracción o 3 decimales):', tipo: 'numerica', respuesta: 1 / 3, tolerancia: 0.001, explicacion: t`Casos 5 y 6: $\frac26$.` },
      { enunciado: 'Se lanzan dos dados. Probabilidad de que sumen 7 (fracción o 3 decimales):', tipo: 'numerica', respuesta: 1 / 6, tolerancia: 0.001, explicacion: t`6 casos favorables de 36.` },
      { enunciado: t`$A$ y $B$ incompatibles con $P(A)=0{,}3$ y $P(B)=0{,}4$. $P(A\cup B)=$`, tipo: 'numerica', respuesta: 0.7, explicacion: 'La intersección es vacía.' },
      { enunciado: 'Una urna tiene 3 bolas rojas y 2 azules. Probabilidad de sacar roja:', tipo: 'numerica', respuesta: 0.6, explicacion: t`$\frac35$.` }
    ]
  },
  {
    id: 'pro-condicionada-medio', bloque: 'probabilidad', tipo: 'practica', nivel: 'medio', tema: 'Probabilidad y condicionada',
    preguntas: [
      { enunciado: 'Urna con 4 rojas y 2 azules; se sacan dos sin reemplazamiento. Probabilidad de que sean de distinto color:', opciones: [t`$\frac8{15}$`, t`$\frac4{15}$`, t`$\frac49$`, t`$\frac12$`], correcta: 0, fuente: 'Junio 2025',
        explicacion: t`$\frac46\cdot\frac25+\frac26\cdot\frac45 = \frac{16}{30}$.` },
      { enunciado: 'De 20 fichas numeradas del 1 al 20 se extraen 2 sin reemplazamiento. Probabilidad de que ambas sean múltiplo de 3 (3 decimales):', tipo: 'numerica', respuesta: 3 / 38, tolerancia: 0.001, fuente: 'Junio 2026',
        explicacion: t`Hay 6 múltiplos de 3: $\frac6{20}\cdot\frac5{19} = \frac3{38}\approx0{,}079$.` },
      { enunciado: 'Con las mismas fichas, probabilidad de que la segunda sea impar sabiendo que la primera lo es (3 decimales):', tipo: 'numerica', respuesta: 9 / 19, tolerancia: 0.001, fuente: 'Junio 2026',
        explicacion: t`Quedan 9 impares entre 19: $\frac9{19}\approx0{,}474$.` },
      { enunciado: 'Con las mismas fichas, probabilidad de que la primera sea múltiplo de 6 y la segunda múltiplo de 3 (3 decimales):', tipo: 'numerica', respuesta: 3 / 76, tolerancia: 0.001, fuente: 'Junio 2026',
        explicacion: t`$\frac3{20}\cdot\frac5{19}$: la primera ya era múltiplo de 3, así que quedan 5.` },
      { enunciado: t`$P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\cup B)=0{,}7$. ¿Son independientes?`, opciones: [t`Sí: $P(A\cap B) = 0{,}2 = P(A)P(B)$`, 'No, porque la unión no es 1', 'Son incompatibles', 'No se puede saber'], correcta: 0, explicacion: t`$P(A\cap B) = 0{,}5+0{,}4-0{,}7 = 0{,}2$.` },
      { enunciado: t`$P(A)=0{,}6$ y $P(B\mid A)=0{,}5$. $P(A\cap B)=$`, tipo: 'numerica', respuesta: 0.3, explicacion: t`$P(A)P(B\mid A)$.` },
      { enunciado: 'Se lanzan dos dados. Si el primero es un 3, probabilidad de que sumen 8 (3 decimales):', tipo: 'numerica', respuesta: 1 / 6, tolerancia: 0.001, explicacion: 'Hace falta un 5 en el segundo dado.' },
      { enunciado: 'En una clase hay 30 chicos (12 con gafas) y 20 chicas (10 con gafas). Se elige alguien con gafas. Probabilidad de que sea chica (3 decimales):', tipo: 'numerica', respuesta: 10 / 22, tolerancia: 0.001,
        explicacion: t`Hay 22 personas con gafas y 10 son chicas: $\frac{10}{22}\approx0{,}455$.` },
      { enunciado: t`$P(A\cup B) = 0{,}8$. ¿Cuánto vale $P(\bar A\cap\bar B)$?`, tipo: 'numerica', respuesta: 0.2, explicacion: 'De Morgan: 1 − 0,8.' },
      { enunciado: 'Taller: 48 % coches (3/4 requieren reparación), 28 % motos (la mitad) y 24 % furgonetas (un tercio). ¿Son independientes «coche» y «requiere reparación»?', opciones: [t`No: $P(C\cap R) = 0{,}36\neq P(C)P(R) = 0{,}2784$`, 'Sí, son sucesos distintos', 'Sí, se cumple la igualdad', 'No se puede saber'], correcta: 0, fuente: 'Junio 2024',
        explicacion: t`$P(R) = 0{,}36+0{,}14+0{,}08 = 0{,}58$.` }
    ]
  },
  {
    id: 'pro-bayes-medio', bloque: 'probabilidad', tipo: 'practica', nivel: 'medio', tema: 'Probabilidad total y Bayes',
    preguntas: [
      { enunciado: 'El 20 % de los móviles son de la marca A, el 40 % de N y el resto de M. Tienen software espía el 15 % de A, el 10 % de N y el 12 % de M. Probabilidad de que un móvil lo tenga:', tipo: 'numerica', respuesta: 0.118, tolerancia: 0.0005, fuente: 'Junio 2026',
        explicacion: t`$0{,}2\cdot0{,}15+0{,}4\cdot0{,}10+0{,}4\cdot0{,}12 = 0{,}118$.` },
      { enunciado: 'Con los mismos datos, si un móvil tiene el software, probabilidad de que sea de A (3 decimales):', tipo: 'numerica', respuesta: 0.03 / 0.118, tolerancia: 0.001, fuente: 'Junio 2026',
        explicacion: t`$\frac{0{,}03}{0{,}118} = \frac{15}{59}\approx0{,}254$.` },
      { enunciado: 'Lucía hace el 45 % de los ejercicios (90 % bien), Gloria el 30 % (95 % bien) y María el resto (80 % bien). Probabilidad de que un ejercicio esté bien:', tipo: 'numerica', respuesta: 0.89, tolerancia: 0.0005, fuente: 'Julio 2026',
        explicacion: t`$0{,}405+0{,}285+0{,}2$.` },
      { enunciado: 'Con los mismos datos, si el ejercicio está mal, probabilidad de que sea de Gloria (3 decimales):', tipo: 'numerica', respuesta: 0.015 / 0.11, tolerancia: 0.001, fuente: 'Julio 2026',
        explicacion: t`$\frac{0{,}3\cdot0{,}05}{0{,}11} = \frac3{22}\approx0{,}136$.` },
      { enunciado: 'Un autobús tiene accidente con probabilidad 0,09 en día nublado y 0,005 en día seco. Hubo 3 días nublados y 7 secos, y un accidente. Probabilidad de que fuera nublado (3 decimales):', tipo: 'numerica', respuesta: 0.027 / 0.0305, tolerancia: 0.001, fuente: 'Junio 2025',
        explicacion: t`$\frac{0{,}027}{0{,}0305}\approx0{,}885$.` },
      { enunciado: 'Urna con 4 rojas y 2 azules, dos extracciones sin reemplazamiento. Probabilidad de que la segunda sea azul (3 decimales):', tipo: 'numerica', respuesta: 1 / 3, tolerancia: 0.001, fuente: 'Junio 2025',
        explicacion: t`$\frac46\cdot\frac25+\frac26\cdot\frac15 = \frac13$.` },
      { enunciado: 'Con la misma urna, si la segunda es azul, probabilidad de que la primera fuera roja:', opciones: [t`$\frac45$`, t`$\frac4{15}$`, t`$\frac25$`, t`$\frac23$`], correcta: 0, fuente: 'Junio 2025',
        explicacion: t`$\frac{8/30}{1/3}$.` },
      { enunciado: 'Taller: 48 % coches (3/4 requieren reparación), 28 % motos (la mitad) y 24 % furgonetas (un tercio). Probabilidad de que un vehículo requiera reparación:', tipo: 'numerica', respuesta: 0.58, tolerancia: 0.0005, fuente: 'Junio 2024',
        explicacion: t`$0{,}36+0{,}14+0{,}08$.` },
      { enunciado: 'Con los mismos datos, si un vehículo requiere reparación, probabilidad de que sea un coche (3 decimales):', tipo: 'numerica', respuesta: 0.36 / 0.58, tolerancia: 0.001, fuente: 'Junio 2024',
        explicacion: t`$\frac{0{,}36}{0{,}58}\approx0{,}621$.` },
      { enunciado: '«Sabiendo que ha ocurrido un efecto, calcula la probabilidad de una de sus causas». ¿Qué teorema se usa?', opciones: ['Bayes', 'Probabilidad total', 'Laplace', 'De Morgan'], correcta: 0, explicacion: 'La probabilidad total calcula el efecto; Bayes, la causa a posteriori.' }
    ]
  },
  {
    id: 'pro-bayes-dificil', bloque: 'probabilidad', tipo: 'practica', nivel: 'dificil', tema: 'Probabilidad total y Bayes',
    preguntas: [
      { enunciado: 'Una enfermedad afecta al 1 %. La prueba da positivo en el 95 % de los enfermos y en el 5 % de los sanos. Si alguien da positivo, probabilidad de que esté enfermo (3 decimales):', tipo: 'numerica', respuesta: 0.0095 / 0.059, tolerancia: 0.001,
        explicacion: t`$P(+) = 0{,}01\cdot0{,}95+0{,}99\cdot0{,}05 = 0{,}059$ y $\frac{0{,}0095}{0{,}059}\approx0{,}161$.` },
      { enunciado: 'U₁ tiene 3 rojas y 2 blancas; U₂, 1 roja y 4 blancas. Se elige urna con una moneda y se saca una bola. Probabilidad de que sea roja:', tipo: 'numerica', respuesta: 0.4, explicacion: t`$0{,}5\cdot\frac35+0{,}5\cdot\frac15$.` },
      { enunciado: 'Con las mismas urnas, si la bola es roja, probabilidad de que venga de U₁:', tipo: 'numerica', respuesta: 0.75, explicacion: t`$\frac{0{,}3}{0{,}4}$.` },
      { enunciado: 'Tres máquinas producen el 50 %, 30 % y 20 % de las piezas, con un 2 %, 3 % y 4 % de defectuosas. Probabilidad de que una pieza sea defectuosa:', tipo: 'numerica', respuesta: 0.027, tolerancia: 0.0005, explicacion: t`$0{,}01+0{,}009+0{,}008$.` },
      { enunciado: 'Con los mismos datos, si una pieza es defectuosa, probabilidad de que venga de la tercera máquina (3 decimales):', tipo: 'numerica', respuesta: 0.008 / 0.027, tolerancia: 0.001, explicacion: t`$\frac{0{,}008}{0{,}027} = \frac8{27}\approx0{,}296$.` },
      { enunciado: 'Con los mismos datos, si una pieza NO es defectuosa, probabilidad de que venga de la primera máquina (3 decimales):', tipo: 'numerica', respuesta: 0.49 / 0.973, tolerancia: 0.001, explicacion: t`$\frac{0{,}5\cdot0{,}98}{1-0{,}027} = \frac{0{,}49}{0{,}973}\approx0{,}504$.` },
      { enunciado: 'U₁ tiene 2 rojas y 1 blanca; U₂, 1 roja y 1 blanca. Se pasa una bola de U₁ a U₂ y después se saca una bola de U₂. Probabilidad de que sea roja (3 decimales):', tipo: 'numerica', respuesta: 5 / 9, tolerancia: 0.001,
        explicacion: t`$\frac23\cdot\frac23+\frac13\cdot\frac13 = \frac59$.` },
      { enunciado: 'En la situación anterior, si la bola extraída de U₂ es roja, probabilidad de que la bola pasada fuera roja:', tipo: 'numerica', respuesta: 0.8, explicacion: t`$\frac{4/9}{5/9}$.` },
      { enunciado: 'Autobús: accidente con probabilidad 0,09 en día nublado y 0,005 en seco; 3 nublados y 7 secos. Sabiendo que hubo accidente, probabilidad de que fuera día seco (3 decimales):', tipo: 'numerica', respuesta: 0.0035 / 0.0305, tolerancia: 0.001, fuente: 'Junio 2025',
        explicacion: t`$\frac{0{,}7\cdot0{,}005}{0{,}0305} = \frac7{61}\approx0{,}115$.` },
      { enunciado: t`En $P(A\mid S) = \frac{P(A\cap S)}{P(S)}$, ¿cómo se calcula el numerador si conoces $P(A)$ y $P(S\mid A)$?`, opciones: [t`$P(A)\cdot P(S\mid A)$`, t`$P(A)\cdot P(S)$`, t`$P(A)+P(S\mid A)$`, t`$\frac{P(S\mid A)}{P(A)}$`], correcta: 0,
        explicacion: 'Los correctores piden indicar este paso, no poner el número directamente. P(A)·P(S) solo valdría si fueran independientes.' }
    ]
  },
  {
    id: 'pro-normal-facil', bloque: 'probabilidad', tipo: 'practica', nivel: 'facil', tema: 'Distribución normal',
    preguntas: [
      { enunciado: t`$Z\sim N(0,1)$. $P(Z\le1)$ (4 decimales con la tabla)`, tipo: 'numerica', respuesta: 0.8413, tolerancia: 0.0006, explicacion: 'Lectura directa en la tabla.' },
      { enunciado: t`$P(Z>1)$ (4 decimales)`, tipo: 'numerica', respuesta: 0.1587, tolerancia: 0.0006, explicacion: t`$1-0{,}8413$.` },
      { enunciado: t`$P(Z\le-1)$ (4 decimales)`, tipo: 'numerica', respuesta: 0.1587, tolerancia: 0.0006, explicacion: t`Por simetría, $P(Z\ge1)$.` },
      { enunciado: t`$P(-1<Z<1)$ (4 decimales)`, tipo: 'numerica', respuesta: 0.6826, tolerancia: 0.0006, explicacion: t`$0{,}8413-0{,}1587$.` },
      { enunciado: t`$P(Z\le0)$`, tipo: 'numerica', respuesta: 0.5, explicacion: 'La normal es simétrica respecto de su media.' },
      { enunciado: t`$X\sim N(10,2)$. Valor tipificado de $x=13$`, tipo: 'numerica', respuesta: 1.5, explicacion: t`$z = \frac{13-10}{2}$.` },
      { enunciado: t`$X\sim N(10,2)$. $P(X\le13)$ (4 decimales)`, tipo: 'numerica', respuesta: 0.9332, tolerancia: 0.0006, explicacion: t`$P(Z\le1{,}5)$.` },
      { enunciado: t`$P(Z\le1{,}96)$ (4 decimales)`, tipo: 'numerica', respuesta: 0.975, tolerancia: 0.0006, explicacion: 'Fila 1,9 y columna 0,06.' },
      { enunciado: t`Si $X\sim N(\mu,\sigma)$, $P(X<\mu)$ vale…`, opciones: ['0,5', '0', '1', 'depende de σ'], correcta: 0, explicacion: 'La media es el centro de simetría.' },
      { enunciado: t`$X\sim N(50,5)$. $P(X>50)$`, tipo: 'numerica', respuesta: 0.5, explicacion: 'Mitad de la distribución.' }
    ]
  },
  {
    id: 'pro-normal-medio', bloque: 'probabilidad', tipo: 'practica', nivel: 'medio', tema: 'Distribución normal',
    preguntas: [
      { enunciado: t`El uso diario del móvil sigue $N(160,30)$ minutos. Probabilidad de usarlo menos de 2 horas (4 decimales)`, tipo: 'numerica', respuesta: 0.0918, tolerancia: 0.0006, fuente: 'Junio 2024',
        explicacion: t`$P(Z<-1{,}33) = 1-0{,}9082$.` },
      { enunciado: t`Con $N(160,30)$, probabilidad de usarlo más de 3 h 50 min (4 decimales)`, tipo: 'numerica', respuesta: 0.0099, tolerancia: 0.0006, fuente: 'Junio 2024',
        explicacion: t`230 min: $z = 2{,}33$ y $1-0{,}9901$.` },
      { enunciado: t`El agua del pantano sigue $N(337{,}2;\ 40{,}5)$. $P(X>299{,}94)$ (4 decimales)`, tipo: 'numerica', respuesta: 0.8212, tolerancia: 0.0006, fuente: 'Julio 2026',
        explicacion: t`$z=-0{,}92$; $P(Z>-0{,}92) = P(Z<0{,}92)$.` },
      { enunciado: t`Con $N(337{,}2;\ 40{,}5)$, $P(299{,}94<X<350{,}16)$ (4 decimales)`, tipo: 'numerica', respuesta: 0.4467, tolerancia: 0.0006, fuente: 'Julio 2026',
        explicacion: t`$z$ entre $-0{,}92$ y $0{,}32$: $0{,}6255-0{,}1788$.` },
      { enunciado: 'Con ese resultado, ¿cuántos días de 365 se esperan en ese intervalo? (entero)', tipo: 'numerica', respuesta: 163, tolerancia: 0.6, fuente: 'Julio 2026',
        explicacion: t`$365\cdot0{,}4467\approx163$.` },
      { enunciado: t`$X\sim N(100,15)$. $P(85<X<115)$ (4 decimales)`, tipo: 'numerica', respuesta: 0.6826, tolerancia: 0.0006, explicacion: t`Es $P(-1<Z<1)$.` },
      { enunciado: t`$X\sim N(70,10)$. $P(X>90)$ (4 decimales)`, tipo: 'numerica', respuesta: 0.0228, tolerancia: 0.0006, explicacion: t`$z=2$: $1-0{,}9772$.` },
      { enunciado: t`$X\sim N(20,4)$. Halla $k$ tal que $P(X\le k) = 0{,}8413$`, tipo: 'numerica', respuesta: 24, tolerancia: 0.05, explicacion: t`En la tabla, $z=1$: $k = 20+4\cdot1$.` },
      { enunciado: t`$P(0{,}5<Z<1{,}5)$ (4 decimales)`, tipo: 'numerica', respuesta: 0.2417, tolerancia: 0.0006, explicacion: t`$0{,}9332-0{,}6915$.` },
      { enunciado: t`Las notas siguen $N(50,10)$. ¿Qué porcentaje supera los 65 puntos? (2 decimales)`, tipo: 'numerica', respuesta: 6.68, tolerancia: 0.06,
        explicacion: t`$z=1{,}5$: $1-0{,}9332 = 0{,}0668$, es decir, 6,68 %. Aquí sí se pide un porcentaje.` }
    ]
  }
);
})();

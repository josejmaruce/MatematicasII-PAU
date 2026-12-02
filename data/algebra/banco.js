// PAU Castilla y León · Álgebra · Actualizado el 2 de diciembre de 2026.
(function () {
M2.temasAlgebra = [
  {
    "id": "matrices",
    "nombre": "Álgebra de matrices: operaciones y productos"
  },
  {
    "id": "determinantes",
    "nombre": "Determinantes y sus propiedades"
  },
  {
    "id": "rango",
    "nombre": "Rango de matrices"
  },
  {
    "id": "inversas",
    "nombre": "Matrices inversas"
  },
  {
    "id": "ecuaciones",
    "nombre": "Ecuaciones matriciales"
  },
  {
    "id": "sistemas",
    "nombre": "Sistemas lineales con parámetros"
  },
  {
    "id": "modelizacion",
    "nombre": "Planteamiento y problemas de sistemas"
  }
];
M2.series.alg = { nombre: "Álgebra: matrices, determinantes y sistemas" };
M2.listado.push(...[
  {
    "year": 2003,
    "conv": "Septiembre",
    "code": "Prueba A · C1",
    "tema": "matrices",
    "enunciado": "$A=\\left(\\begin{matrix}1 & 2 & m\\\\1 & -1 & -1\\end{matrix}\\right)$, $B=\\left(\\begin{matrix}1 & 3\\\\m & 0\\\\0 & 2\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "",
        "texto": "Hallar $m$ para que $AB$ sea invertible.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "",
        "pasos": [
          "$$AB=\\left(\\begin{matrix}2 m + 1 & 2 m + 3\\\\1 - m & 1\\end{matrix}\\right)$$.",
          "$\\det(AB)=\\left(m + 2\\right) \\left(2 m - 1\\right)$.",
          "Es invertible exactamente cuando $m\\ne-2,1/2$."
        ],
        "resultado": null
      }
    ],
    "url": "https://compartetusclases.com/wp-content/uploads/2021/01/MATS03.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Comprobar primero las dimensiones; después operar entrada a entrada y respetar el orden de los factores.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-1",
    "num": 1,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2003 · Prueba A · C1"
  },
  {
    "year": 2007,
    "conv": "Junio",
    "code": "Dosier 9",
    "tema": "matrices",
    "enunciado": "$A=\\left(\\begin{matrix}1\\\\2\\\\3\\end{matrix}\\right)$, $B=\\left(\\begin{matrix}7\\\\2\\\\-2\\end{matrix}\\right)$, $C=\\left(\\begin{matrix}0 & 0 & 0\\\\0 & 1 & 0\\\\0 & 0 & 1\\end{matrix}\\right)$, $D=\\left(\\begin{matrix}0\\\\2\\\\2\\end{matrix}\\right)$, $E=\\left(\\begin{matrix}2\\\\5\\\\3\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular $AB^t$ e indicar si es invertible.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Calcular el rango de $A^tD$.",
        "puntos": null
      },
      {
        "letra": "c",
        "texto": "Hallar $M=(x,y,z)^t$ tal que $(AB^t+C)M=E$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$$AB^t=\\left(\\begin{matrix}7 & 2 & -2\\\\14 & 4 & -4\\\\21 & 6 & -6\\end{matrix}\\right)$$.",
          "Sus filas son proporcionales; su rango es 1 y su determinante es 0. No tiene inversa."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$$A^tD=\\left(\\begin{matrix}10\\end{matrix}\\right)$$.",
          "Es una matriz $1\\times1$ no nula, de rango 1."
        ],
        "resultado": null
      },
      {
        "letra": "c",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}7 & 2 & -2\\\\14 & 5 & -4\\\\21 & 6 & -5\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}7 & 2 & -2 & 2\\\\14 & 5 & -4 & 5\\\\21 & 6 & -5 & 3\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{7}F_{1}$; $F_{2}\\leftarrow F_{2}-(14)F_{1}$; $F_{3}\\leftarrow F_{3}-(21)F_{1}$; $F_{1}\\leftarrow F_{1}-(\\frac{2}{7})F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{2}{7})F_{3}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & - \\frac{6}{7}\\\\0 & 1 & 0 & 1\\\\0 & 0 & 1 & -3\\end{matrix}\\right)$$.",
          "$(x,y,z)=(- \\frac{6}{7},1,-3)$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 9,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 9 de las fotografías",
    "idea": "Comprobar primero las dimensiones; después operar entrada a entrada y respetar el orden de los factores.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-2",
    "num": 2,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2007 · Dosier 9"
  },
  {
    "year": 2010,
    "conv": "Junio (fase general)",
    "code": "Opción A · E3",
    "tema": "matrices",
    "enunciado": "Sea $B$ una matriz $3\\times3$ tal que $B^2=16I$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular los posibles valores de $\\det B$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Hallar todas las matrices $X$ tales que $\\begin{pmatrix}0&1\\\\0&2\\end{pmatrix}X=\\begin{pmatrix}0&0&1\\\\0&0&2\\end{pmatrix}$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$(\\det B)^2=\\det(16I)=16^3=4096$, luego $\\det B=\\pm64$.",
          "Ambos signos son posibles: por ejemplo, $B=4I$ y $B=-4I$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "La segunda fila de $X$ debe ser $(0,0,1)$; la primera es libre.",
          "$X=\\begin{pmatrix}u&v&w\\\\0&0&1\\end{pmatrix}$, $u,v,w\\in\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/acceso_grados/pau/2010/MATGJ2010.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Comprobar primero las dimensiones; después operar entrada a entrada y respetar el orden de los factores.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-3",
    "num": 3,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio (fase general) 2010 · Opción A · E3"
  },
  {
    "year": 2013,
    "conv": "Junio",
    "code": "Opción A · E1",
    "tema": "matrices",
    "enunciado": "$A=\\left(\\begin{matrix}2\\\\1\\\\a\\end{matrix}\\right)$, $B=\\left(\\begin{matrix}3\\\\-1\\\\-4\\end{matrix}\\right)$, $C=\\left(\\begin{matrix}1\\\\2\\\\1\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular $CB^t$, $B^tC$ y $BC$ cuando estén definidos.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Hallar $a$ para que $xA+yB=4C$ sea compatible determinado y resolverlo.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$$CB^t=\\left(\\begin{matrix}3 & -1 & -4\\\\6 & -2 & -8\\\\3 & -1 & -4\\end{matrix}\\right)$$, $$B^tC=\\left(\\begin{matrix}-3\\end{matrix}\\right)$$.",
          "El producto $BC$ no existe: ambos factores tienen tamaño $3\\times1$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Las primeras dos ecuaciones son $2x+3y=4$, $x-y=8$. De ellas $x=28/5$, $y=-12/5$.",
          "La tercera exige $a(28/5)-4(-12/5)=4$, luego $a=-1$.",
          "Para $a=-1$, la solución única es $(x,y)=(28/5,-12/5)$. El menor de las dos primeras filas vale $-5\\ne0$, justificando rango 2."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/PAU/Matematicasjun2013.pdf",
    "original": 26,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 26 de las fotografías",
    "idea": "Comprobar primero las dimensiones; después operar entrada a entrada y respetar el orden de los factores.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-4",
    "num": 4,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2013 · Opción A · E1"
  },
  {
    "year": 2020,
    "conv": "Septiembre",
    "code": "Problemas E2",
    "tema": "matrices",
    "enunciado": "Sea la matriz $A = \\begin{pmatrix} 1 & 0 \\\\ m & n \\end{pmatrix}$",
    "partes": [
      {
        "letra": "a",
        "texto": "Encontrar los valores de $m$ y $n$ para que se verifique: $A^2 = A^t$ ($A^t \\equiv$ la traspuesta de $A$).",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "¿Para qué valores de $m$ y $n$ la matriz $A$ no es invertible?",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$$A^2=\\left(\\begin{matrix}1 & 0\\\\m n + m & n^{2}\\end{matrix}\\right)$$, $$A^t=\\left(\\begin{matrix}1 & m\\\\0 & n\\end{matrix}\\right)$$.",
          "Igualar entradas da $m=0$ y $n^2=n$. Por tanto $(m,n)=(0,0)$ o $(0,1)$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$\\det A=n$; no tiene inversa exactamente cuando $n=0$, para cualquier $m$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_sept_2020.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Comprobar primero las dimensiones; después operar entrada a entrada y respetar el orden de los factores.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-5",
    "num": 5,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2020 · Problemas E2"
  },
  {
    "year": 2022,
    "conv": "Julio",
    "code": "Problemas E2",
    "tema": "matrices",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Dadas las matrices $A = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix}$, $B = \\begin{pmatrix} 0 & 2 \\\\ 1 & 0 \\end{pmatrix}$, $C = \\begin{pmatrix} 1 & 3 \\\\ 2 & 2 \\end{pmatrix}$, hállese la matriz $X$ tal que $AX + B = C$.",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "Dadas las matrices $M = \\begin{pmatrix} 1 & 0 & 1 \\\\ -1 & 1 & 0 \\end{pmatrix}$, $N = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$, $P = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 0 & 0 \\end{pmatrix}$, explíquese cuales de los productos $MN$, $MP$, $NP$ pueden calcularse, y calcúlense cuando se pueda.",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=1$, $X=A^{-1}(C-B)$.",
          "$$X=\\left(\\begin{matrix}1 & 1\\\\0 & 1\\end{matrix}\\right)$$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$M$ tiene tamaño $2\\times3$, $N$ tamaño $2\\times2$ y $P$ tamaño $3\\times2$.",
          "Solo existe $MP$: el número de columnas del primer factor coincide con el de filas del segundo.",
          "$$MP=\\left(\\begin{matrix}1 & 0\\\\0 & 1\\end{matrix}\\right)$$. $MN$ y $NP$ no están definidos."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ebau_julio_2022.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Comprobar primero las dimensiones; después operar entrada a entrada y respetar el orden de los factores.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-6",
    "num": 6,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2022 · Problemas E2"
  },
  {
    "year": 2024,
    "conv": "Junio (mejora de nota)",
    "code": "Problemas E2",
    "tema": "matrices",
    "enunciado": "Dadas las matrices $A = \\begin{pmatrix} 1 & 1 & 2 \\\\ 0 & 1 & a \\end{pmatrix}$ y $B = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\\\ -1 & a \\end{pmatrix}$ siendo $a \\in \\mathbb{R}$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular $AB$.",
        "puntos": "0,5 puntos"
      },
      {
        "letra": "b",
        "texto": "Estudiar para qué valores de $a$ la matriz $AB$ tiene inversa, calculándola cuando $a = 1$.",
        "puntos": "1,5 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$$AB=\\left(\\begin{matrix}-1 & 2 a + 1\\\\1 - a & a^{2}\\end{matrix}\\right)$$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$\\det (AB)=a^{2} - a - 1$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "El determinante vale $a^2-a-1$: tiene inversa si $a\\ne(1-\\sqrt5)/2,(1+\\sqrt5)/2$.",
          "Para $a=1$, $$(AB)^{-1}=\\left(\\begin{matrix}-1 & 3\\\\0 & 1\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_fase_mejora_nota_ebau_junio_2024.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Comprobar primero las dimensiones; después operar entrada a entrada y respetar el orden de los factores.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-7",
    "num": 7,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio (mejora de nota) 2024 · Problemas E2"
  },
  {
    "year": 2025,
    "conv": "Junio",
    "code": "1B",
    "tema": "matrices",
    "enunciado": "Se consideran las matrices $A=\\begin{pmatrix}1&1\\\\-1&-1\\end{pmatrix}$, $B=\\begin{pmatrix}0\\\\1\\end{pmatrix}$, $N=\\begin{pmatrix}2&2\\\\2&1\\end{pmatrix}$ y $C=\\begin{pmatrix}2&-2\\\\-2&2\\\\4&4\\end{pmatrix}$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular $M = A^tA - BB^t$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Hallar la matriz $X$ que cumple $XN = C$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$A^tA = \\begin{pmatrix}1&-1\\\\1&-1\\end{pmatrix}\\begin{pmatrix}1&1\\\\-1&-1\\end{pmatrix} = \\begin{pmatrix}2&2\\\\2&2\\end{pmatrix}$.",
          "$BB^t = \\begin{pmatrix}0\\\\1\\end{pmatrix}\\begin{pmatrix}0&1\\end{pmatrix} = \\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}$."
        ],
        "resultado": "$M = \\begin{pmatrix}2&2\\\\2&1\\end{pmatrix}$"
      },
      {
        "letra": "b",
        "pasos": [
          "$|N| = 2-4 = -2\\neq0$, luego $N$ es invertible y $X = CN^{-1}$ (por la derecha). $X$ será $3\\times2$.",
          "$N^{-1} = \\frac{1}{-2}\\begin{pmatrix}1&-2\\\\-2&2\\end{pmatrix} = \\begin{pmatrix}-\\frac12&1\\\\1&-1\\end{pmatrix}$.",
          "$X = \\begin{pmatrix}2&-2\\\\-2&2\\\\4&4\\end{pmatrix}\\begin{pmatrix}-\\frac12&1\\\\1&-1\\end{pmatrix}$."
        ],
        "resultado": "$X = \\begin{pmatrix}-3&4\\\\3&-4\\\\2&0\\end{pmatrix}$"
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_pau_junio_2025.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Comprobar primero las dimensiones; después operar entrada a entrada y respetar el orden de los factores.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-8",
    "num": 8,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2025 · 1B"
  },
  {
    "year": 2010,
    "conv": "Septiembre (fase general)",
    "code": "Opción B · E4",
    "tema": "determinantes",
    "enunciado": "Sea $\\det\\begin{pmatrix}a_1&b_1&c_1\\\\a_2&b_2&c_2\\\\a_3&b_3&c_3\\end{pmatrix}=5$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular $\\det\\begin{pmatrix}a_1&2a_2&3a_3\\\\b_1&2b_2&3b_3\\\\c_1&2c_2&3c_3\\end{pmatrix}$ y $\\det\\begin{pmatrix}a_1&b_1&c_1\\\\a_2+a_3&b_2+b_3&c_2+c_3\\\\a_2&b_2&c_2\\end{pmatrix}$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Si una matriz $A$ de orden 2 cumple $A^{-1}=A^t$, ¿puede ser $\\det A=3$?",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "El primero es el traspuesto del original con sus columnas multiplicadas por 1, 2 y 3: vale $1\\cdot2\\cdot3\\cdot5=30$.",
          "En el segundo, restamos la tercera fila a la segunda; quedan las filas $F_1,F_3,F_2$, por lo que vale $-5$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$1/\\det A=\\det A$, luego $(\\det A)^2=1$. Solo puede valer $1$ o $-1$; nunca 3."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/acceso_grados/pau/2010/MATGS2010.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aplicar las propiedades de los determinantes: trasposición, producto, factores por filas o columnas e inversa.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-9",
    "num": 9,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre (fase general) 2010 · Opción B · E4"
  },
  {
    "year": 2016,
    "conv": "Septiembre",
    "code": "Opción B · E1",
    "tema": "determinantes",
    "enunciado": "Sea $A$ de orden 3 con $\\det A=2$.",
    "partes": [
      {
        "letra": "a",
        "texto": "¿Tiene inversa $A^4$? Calcular $\\det(5A^{-1})$ y $\\det((5A)^{-1})$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Hallar $a$ para que $\\begin{pmatrix}a+1&6\\\\2&a\\end{pmatrix}$ tenga rango 1.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det(A^4)=2^4=16\\ne0$: sí tiene inversa.",
          "$\\det(5A^{-1})=5^3/2=125/2$; $\\det((5A)^{-1})=1/(5^3\\cdot2)=1/250$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "El determinante es $a(a+1)-12=(a+4)(a-3)$, que se anula si $a=-4$ o $a=3$.",
          "Como hay elementos constantes no nulos, el rango es 1 en ambos casos."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/MatematicasII_sept_2016.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aplicar las propiedades de los determinantes: trasposición, producto, factores por filas o columnas e inversa.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-10",
    "num": 10,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2016 · Opción B · E1"
  },
  {
    "year": 2018,
    "conv": "Junio",
    "code": "Opción B E1",
    "tema": "determinantes",
    "enunciado": "Dadas las matrices $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 5 \\end{pmatrix}$, $B = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix}$ y $M = \\begin{pmatrix} 1 & 1 \\\\ a & b \\end{pmatrix}$, calcúlense $a$ y $b$ para que se verifiquen $|MA| = 2$ y $|M + B| = 3$, donde se está usando la notación habitual (con barras verticales) para denotar al determinante de una matriz.",
    "partes": [],
    "solucion": [
      {
        "letra": "",
        "pasos": [
          "$\\det A=1$, luego $\\det(MA)=\\det M\\det A=b-a=2$.",
          "$\\det(M+B)=\\begin{vmatrix}2&1\\\\a+1&b+1\\end{vmatrix}=2b-a+1=3$.",
          "El sistema $b-a=2$, $2b-a=2$ da $b=0$, $a=-2$."
        ],
        "resultado": "$a=-2,\\quad b=0$"
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_jun_2018.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aplicar las propiedades de los determinantes: trasposición, producto, factores por filas o columnas e inversa.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-11",
    "num": 11,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2018 · Opción B E1"
  },
  {
    "year": 2003,
    "conv": "Junio",
    "code": "Dosier 1",
    "tema": "rango",
    "enunciado": "Dadas $A=\\left(\\begin{matrix}-1 & 0 & 1\\\\2 & 1 & 0\\\\3 & 2 & -1\\end{matrix}\\right)$ y $B=\\left(\\begin{matrix}1 & 0 & -1\\\\1 & 1 & 1\\\\-2 & 0 & 0\\end{matrix}\\right)$, sea $C=A+mB$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Hallar los valores de $m$ para los que $C$ tiene rango menor que 3.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Para $m=-1$, resolver el sistema homogéneo de matriz $C$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=- 2 \\left(m - 1\\right) \\left(m + 1\\right)^{2}$.",
          "Un menor no nulo es $$\\left(\\begin{matrix}m - 1 & 0 & 1 - m\\\\m + 2 & m + 1 & m\\\\3 - 2 m & 2 & -1\\end{matrix}\\right)$$, de determinante $- 2 \\left(m - 1\\right) \\left(m + 1\\right)^{2}$.",
          "Fuera de los valores excepcionales $\\left\\{-1, 1\\right\\}$, el rango es 3.",
          "Para $m=-1$: $$A=\\left(\\begin{matrix}-2 & 0 & 2\\\\1 & 0 & -1\\\\5 & 2 & -1\\end{matrix}\\right)$$, rango 2. Un menor no nulo es $$\\left(\\begin{matrix}-2 & 0\\\\5 & 2\\end{matrix}\\right)$$, de determinante $-4$.",
          "Para $m=1$: $$A=\\left(\\begin{matrix}0 & 0 & 0\\\\3 & 2 & 1\\\\1 & 2 & -1\\end{matrix}\\right)$$, rango 2. Un menor no nulo es $$\\left(\\begin{matrix}3 & 2\\\\1 & 2\\end{matrix}\\right)$$, de determinante $4$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}-2 & 0 & 2\\\\1 & 0 & -1\\\\5 & 2 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}-2 & 0 & 2 & 0\\\\1 & 0 & -1 & 0\\\\5 & 2 & -1 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow - \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(5)F_{1}$; $F_{2}\\leftrightarrow F_{3}$; $F_{2}\\leftarrow \\frac{1}{2}F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & 2 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(z,- 2 z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 1,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 1 de las fotografías",
    "idea": "Estudiar los menores de mayor orden y justificar los casos excepcionales con menores no nulos.",
    "debiles": [
      "Concluir el rango exacto únicamente porque el determinante es cero.",
      "No estudiar por separado los valores que anulan los menores."
    ],
    "id": "alg-12",
    "num": 12,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2003 · Dosier 1"
  },
  {
    "year": 2011,
    "conv": "Junio",
    "code": "Opción A · E3",
    "tema": "rango",
    "enunciado": "$A=\\left(\\begin{matrix}1 & 2 & 3 & 4\\\\5 & 6 & 7 & 8\\\\9 & 10 & 11 & 12\\\\13 & 14 & 15 & 16\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular el rango de $A$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Si $B$ es $3\\times3$ y $\\det B=4$, calcular $\\det(5B)$ y $\\det(B^2)$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Las filas cumplen $F_3=2F_2-F_1$ y $F_4=3F_2-2F_1$, por lo que el rango es a lo sumo 2.",
          "El menor $\\begin{vmatrix}1&2\\\\5&6\\end{vmatrix}=-4\\ne0$ da rango exactamente 2."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$\\det(5B)=5^3\\det B=500$ y $\\det(B^2)=(\\det B)^2=16$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/MATJ2011.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Estudiar los menores de mayor orden y justificar los casos excepcionales con menores no nulos.",
    "debiles": [
      "Concluir el rango exacto únicamente porque el determinante es cero.",
      "No estudiar por separado los valores que anulan los menores."
    ],
    "id": "alg-13",
    "num": 13,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2011 · Opción A · E3"
  },
  {
    "year": 2012,
    "conv": "Septiembre",
    "code": "Opción B · E3",
    "tema": "rango",
    "enunciado": "$A=\\left(\\begin{matrix}1 & a & -1\\\\1 & 0 & -1\\\\3 & a & a\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Estudiar el rango según $a$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Sean $\\det C=5$, $\\det B=2$, ambas de orden 2. Si $D$ tiene columnas $4C_2$ y $C_1-C_2$, hallar $\\det(BD^{-1})$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=- a \\left(a + 3\\right)$.",
          "Un menor no nulo es $$\\left(\\begin{matrix}1 & a & -1\\\\1 & 0 & -1\\\\3 & a & a\\end{matrix}\\right)$$, de determinante $- a \\left(a + 3\\right)$.",
          "Fuera de los valores excepcionales $\\left\\{-3, 0\\right\\}$, el rango es 3.",
          "Para $a=-3$: $$A=\\left(\\begin{matrix}1 & -3 & -1\\\\1 & 0 & -1\\\\3 & -3 & -3\\end{matrix}\\right)$$, rango 2. Un menor no nulo es $$\\left(\\begin{matrix}1 & -3\\\\1 & 0\\end{matrix}\\right)$$, de determinante $3$.",
          "Para $a=0$: $$A=\\left(\\begin{matrix}1 & 0 & -1\\\\1 & 0 & -1\\\\3 & 0 & 0\\end{matrix}\\right)$$, rango 2. Un menor no nulo es $$\\left(\\begin{matrix}1 & -1\\\\3 & 0\\end{matrix}\\right)$$, de determinante $3$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$\\det D=4\\det(C_2,C_1-C_2)=4(-\\det C)=-20$.",
          "Es invertible y $\\det(BD^{-1})=\\det B/\\det D=-1/10$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/mats_sept_2012.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Estudiar los menores de mayor orden y justificar los casos excepcionales con menores no nulos.",
    "debiles": [
      "Concluir el rango exacto únicamente porque el determinante es cero.",
      "No estudiar por separado los valores que anulan los menores."
    ],
    "id": "alg-14",
    "num": 14,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2012 · Opción B · E3"
  },
  {
    "year": 2013,
    "conv": "Junio",
    "code": "Opción B · E1",
    "tema": "rango",
    "enunciado": "$A=\\left(\\begin{matrix}a & -2 & 0\\\\0 & -2 & 0\\\\0 & 1 & a\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Estudiar cuándo tiene inversa.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Calcular su rango según $a$.",
        "puntos": null
      },
      {
        "letra": "c",
        "texto": "Hallar $a$ si $A^{-1}=\\tfrac14 A$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=- 2 a^{2}$. La matriz es invertible exactamente cuando este determinante es distinto de cero."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$\\det A=- 2 a^{2}$.",
          "Un menor no nulo es $$\\left(\\begin{matrix}a & -2 & 0\\\\0 & -2 & 0\\\\0 & 1 & a\\end{matrix}\\right)$$, de determinante $- 2 a^{2}$.",
          "Fuera de los valores excepcionales $\\left\\{0\\right\\}$, el rango es 3.",
          "Para $a=0$: $$A=\\left(\\begin{matrix}0 & -2 & 0\\\\0 & -2 & 0\\\\0 & 1 & 0\\end{matrix}\\right)$$, rango 1. Un menor no nulo es $$\\left(\\begin{matrix}-2\\end{matrix}\\right)$$, de determinante $-2$."
        ],
        "resultado": null
      },
      {
        "letra": "c",
        "pasos": [
          "$A^{-1}=\\tfrac14A$ equivale a $A^2=4I$, con $a\\ne0$.",
          "Al calcular $A^2$, la entrada $(3,2)$ es $a-2$, así que $a=2$. Para este valor, $A^2=4I$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/PAU/Matematicasjun2013.pdf",
    "original": null,
    "nota": "La misma matriz se reutiliza en julio de 2024 (mejora de nota). Se conservan ambas convocatorias y sus apartados.",
    "tags": [],
    "idea": "Estudiar los menores de mayor orden y justificar los casos excepcionales con menores no nulos.",
    "debiles": [
      "Concluir el rango exacto únicamente porque el determinante es cero.",
      "No estudiar por separado los valores que anulan los menores."
    ],
    "id": "alg-15",
    "num": 15,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2013 · Opción B · E1"
  },
  {
    "year": 2014,
    "conv": "Junio",
    "code": "Opción B · E1",
    "tema": "rango",
    "enunciado": "$A=\\left(\\begin{matrix}a & a + 1 & a + 2\\\\a & a + 3 & a + 4\\\\a & a + 5 & a + 6\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el rango según $a$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Para $a=1$, resolver $A^tX=0$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=0$.",
          "Un menor no nulo es $$\\left(\\begin{matrix}a & a + 1\\\\a & a + 3\\end{matrix}\\right)$$, de determinante $2 a$.",
          "El rango es 2 para todo valor real del parámetro."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\2 & 4 & 6\\\\3 & 5 & 7\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 0\\\\2 & 4 & 6 & 0\\\\3 & 5 & 7 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(3)F_{1}$; $F_{2}\\leftarrow \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(2)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & 2 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(z,- 2 z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_junio_2014.pdf",
    "original": 29,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 29 de las fotografías",
    "idea": "Estudiar los menores de mayor orden y justificar los casos excepcionales con menores no nulos.",
    "debiles": [
      "Concluir el rango exacto únicamente porque el determinante es cero.",
      "No estudiar por separado los valores que anulan los menores."
    ],
    "id": "alg-16",
    "num": 16,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2014 · Opción B · E1"
  },
  {
    "year": 2015,
    "conv": "Septiembre",
    "code": "Opción B · E1",
    "tema": "rango",
    "enunciado": "$M=\\left(\\begin{matrix}a \\left(a - 4\\right) & a - 4\\\\a - 4 & a \\left(a - 4\\right)\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular el rango en función de $a$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Para $a=1$, resolver $M(x,y)^t=-6(x,y)^t$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=\\left(a - 4\\right)^{2} \\left(a - 1\\right) \\left(a + 1\\right)$.",
          "Un menor no nulo es $$\\left(\\begin{matrix}a \\left(a - 4\\right) & a - 4\\\\a - 4 & a \\left(a - 4\\right)\\end{matrix}\\right)$$, de determinante $\\left(a - 4\\right)^{2} \\left(a - 1\\right) \\left(a + 1\\right)$.",
          "Fuera de los valores excepcionales $\\left\\{-1, 1, 4\\right\\}$, el rango es 2.",
          "Para $a=-1$: $$A=\\left(\\begin{matrix}5 & -5\\\\-5 & 5\\end{matrix}\\right)$$, rango 1. Un menor no nulo es $$\\left(\\begin{matrix}5\\end{matrix}\\right)$$, de determinante $5$.",
          "Para $a=1$: $$A=\\left(\\begin{matrix}-3 & -3\\\\-3 & -3\\end{matrix}\\right)$$, rango 1. Un menor no nulo es $$\\left(\\begin{matrix}-3\\end{matrix}\\right)$$, de determinante $-3$.",
          "Para $a=4$: $$A=\\left(\\begin{matrix}0 & 0\\\\0 & 0\\end{matrix}\\right)$$, rango 0. Todos sus elementos son cero."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}3 & -3\\\\-3 & 3\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}3 & -3 & 0\\\\-3 & 3 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{3}F_{1}$; $F_{2}\\leftarrow F_{2}-(-3)F_{1}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & -1 & 0\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y)=(y,y)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_sept_2015.pdf",
    "original": 33,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 33 de las fotografías",
    "idea": "Estudiar los menores de mayor orden y justificar los casos excepcionales con menores no nulos.",
    "debiles": [
      "Concluir el rango exacto únicamente porque el determinante es cero.",
      "No estudiar por separado los valores que anulan los menores."
    ],
    "id": "alg-17",
    "num": 17,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2015 · Opción B · E1"
  },
  {
    "year": 2024,
    "conv": "Junio (fase general)",
    "code": "Problemas E2",
    "tema": "rango",
    "enunciado": "Sean $a \\in \\mathbb{R}$ y $M = \\begin{pmatrix} 1 & 1 & 2 \\\\ a & 1 & 0 \\\\ 1 & 1 & a \\end{pmatrix}$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular el determinante y el rango de $M$ para cada valor $a \\in \\mathbb{R}$.",
        "puntos": "1 punto"
      },
      {
        "letra": "b",
        "texto": "Para $a = 0$, calcular el determinante de la matriz $P$ cuando $2PM = M^3$.",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=- \\left(a - 2\\right) \\left(a - 1\\right)$.",
          "Un menor no nulo es $$\\left(\\begin{matrix}1 & 1 & 2\\\\a & 1 & 0\\\\1 & 1 & a\\end{matrix}\\right)$$, de determinante $- \\left(a - 2\\right) \\left(a - 1\\right)$.",
          "Fuera de los valores excepcionales $\\left\\{1, 2\\right\\}$, el rango es 3.",
          "Para $a=1$: $$A=\\left(\\begin{matrix}1 & 1 & 2\\\\1 & 1 & 0\\\\1 & 1 & 1\\end{matrix}\\right)$$, rango 2. Un menor no nulo es $$\\left(\\begin{matrix}1 & 2\\\\1 & 0\\end{matrix}\\right)$$, de determinante $-2$.",
          "Para $a=2$: $$A=\\left(\\begin{matrix}1 & 1 & 2\\\\2 & 1 & 0\\\\1 & 1 & 2\\end{matrix}\\right)$$, rango 2. Un menor no nulo es $$\\left(\\begin{matrix}1 & 1\\\\2 & 1\\end{matrix}\\right)$$, de determinante $-1$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Para $a=0$, $\\det M=2\\ne0$. De $2PM=M^3$ resulta $P=\\tfrac12 M^2$.",
          "Al ser de orden 3, $\\det P=(\\tfrac12)^3(\\det M)^2=\\tfrac12$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_fase_general_ebau_junio_2024.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Estudiar los menores de mayor orden y justificar los casos excepcionales con menores no nulos.",
    "debiles": [
      "Concluir el rango exacto únicamente porque el determinante es cero.",
      "No estudiar por separado los valores que anulan los menores."
    ],
    "id": "alg-18",
    "num": 18,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio (fase general) 2024 · Problemas E2"
  },
  {
    "year": 2024,
    "conv": "Julio (mejora de nota)",
    "code": "Problemas E2",
    "tema": "rango",
    "enunciado": "Sea la matriz $A = \\begin{bmatrix} a & -2 & 0 \\\\ 0 & -2 & 0 \\\\ 0 & 1 & a \\end{bmatrix}$.",
    "partes": [
      {
        "letra": "a",
        "texto": "¿Para qué valores de $a$ la matriz $A$ tiene inversa?",
        "puntos": "0,4 puntos"
      },
      {
        "letra": "b",
        "texto": "Estudiar el rango de la matriz según los valores de $a$.",
        "puntos": "0,6 puntos"
      },
      {
        "letra": "c",
        "texto": "Hallar $a$ para que se cumpla $A^{-1} = \\frac14 A$",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=- 2 a^{2}$. La matriz es invertible exactamente cuando este determinante es distinto de cero."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$\\det A=- 2 a^{2}$.",
          "Un menor no nulo es $$\\left(\\begin{matrix}a & -2 & 0\\\\0 & -2 & 0\\\\0 & 1 & a\\end{matrix}\\right)$$, de determinante $- 2 a^{2}$.",
          "Fuera de los valores excepcionales $\\left\\{0\\right\\}$, el rango es 3.",
          "Para $a=0$: $$A=\\left(\\begin{matrix}0 & -2 & 0\\\\0 & -2 & 0\\\\0 & 1 & 0\\end{matrix}\\right)$$, rango 1. Un menor no nulo es $$\\left(\\begin{matrix}-2\\end{matrix}\\right)$$, de determinante $-2$."
        ],
        "resultado": null
      },
      {
        "letra": "c",
        "pasos": [
          "Bajo $a\\ne0$, $A^{-1}=\\tfrac14 A$ equivale a $A^2=4I$.",
          "$$A^2=\\left(\\begin{matrix}a^{2} & 4 - 2 a & 0\\\\0 & 4 & 0\\\\0 & a - 2 & a^{2}\\end{matrix}\\right)$$.",
          "Las entradas fuera de la diagonal exigen $a-2=0$; con $a=2$ las diagonales también valen 4. Por tanto $a=2$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_fase_mejora_nota_ebau_julio_2024.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Estudiar los menores de mayor orden y justificar los casos excepcionales con menores no nulos.",
    "debiles": [
      "Concluir el rango exacto únicamente porque el determinante es cero.",
      "No estudiar por separado los valores que anulan los menores."
    ],
    "id": "alg-19",
    "num": 19,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio (mejora de nota) 2024 · Problemas E2"
  },
  {
    "year": 2010,
    "conv": "Septiembre (fase específica)",
    "code": "Opción A · E4",
    "tema": "inversas",
    "enunciado": "Sea $A^2-3A=-2I$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Probar que $A$ tiene inversa y expresarla en función de $A$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Sea $B=\\begin{pmatrix}1&2&m\\\\2&0&1\\\\m&1&2\\end{pmatrix}$ la matriz de coeficientes de un sistema. ¿Para qué valores de $m$ es compatible determinado?",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$A(3I-A)=(3I-A)A=2I$, luego $A^{-1}=\\tfrac12(3I-A)$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$\\det B=4 m - 9=4m-9$.",
          "Hay tantas ecuaciones como incógnitas: SCD exactamente si $m\\ne9/4$, independientemente de los términos independientes."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/acceso_grados/pau/2010/MATES2010.pdf",
    "original": 20,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 20 de las fotografías",
    "idea": "Una matriz cuadrada tiene inversa si y solo si su determinante no es cero.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-20",
    "num": 20,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre (fase específica) 2010 · Opción A · E4"
  },
  {
    "year": 2011,
    "conv": "Septiembre",
    "code": "Opción A · E3",
    "tema": "inversas",
    "enunciado": "$A=\\left(\\begin{matrix}-1 & 0 & 1\\\\-1 & 1 & - m\\\\0 & m & -2\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "¿Para qué valores de $m$ no tiene inversa?",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Calcular $A^{-1}$ para $m=0$.",
        "puntos": null
      },
      {
        "letra": "c",
        "texto": "Si $\\det A=-1$ y $\\det(2A)=-16$, hallar el orden de $A$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=- \\left(m - 1\\right) \\left(m + 2\\right)$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "$\\det A=-(m+2)(m-1)$: no tiene inversa para $m=-2,1$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$$A^{-1}=\\left(\\begin{matrix}-1 & 0 & - \\frac{1}{2}\\\\-1 & 1 & - \\frac{1}{2}\\\\0 & 0 & - \\frac{1}{2}\\end{matrix}\\right)$$."
        ],
        "resultado": null
      },
      {
        "letra": "c",
        "pasos": [
          "Si el orden es $r$, $\\det(2A)=2^r\\det A=-2^r=-16$, luego $r=4$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/MATS2011.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Una matriz cuadrada tiene inversa si y solo si su determinante no es cero.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-21",
    "num": 21,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2011 · Opción A · E3"
  },
  {
    "year": 2015,
    "conv": "Junio",
    "code": "Opción A · E1",
    "tema": "inversas",
    "enunciado": "$A=\\left(\\begin{matrix}m + 2 & 0 & 0\\\\-3 & m + 1 & 1\\\\1 & 0 & m - 1\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "¿Para qué valores de $m$ tiene inversa $A^{10}$?",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Calcular $A^{-1}$ para $m=0$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det(A^{10})=(\\det A)^{10}$ y $\\det A=(m+2)(m+1)(m-1)$.",
          "Tiene inversa si $m\\notin\\{-2,-1,1\\}$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$$A^{-1}=\\left(\\begin{matrix}\\frac{1}{2} & 0 & 0\\\\1 & 1 & 1\\\\\\frac{1}{2} & 0 & -1\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_jun_2015.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Una matriz cuadrada tiene inversa si y solo si su determinante no es cero.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-22",
    "num": 22,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2015 · Opción A · E1"
  },
  {
    "year": 2016,
    "conv": "Junio",
    "code": "Opción A · E1",
    "tema": "inversas",
    "enunciado": "$M=\\left(\\begin{matrix}-5 & a\\\\10 & - a - 1\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Estudiar para qué valores de $a$ tiene inversa y calcularla para $a=0$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Si $B$ es de orden 3 y $\\det B=-5$, calcular $\\det(2B^t)$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det M=- 5 \\left(a - 1\\right)$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "Para $a=0$, $$M^{-1}=\\left(\\begin{matrix}- \\frac{1}{5} & 0\\\\-2 & -1\\end{matrix}\\right)$$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$\\det(2B^t)=2^3\\det B=8(-5)=-40$."
        ],
        "resultado": null
      }
    ],
    "url": "https://compartetusclases.com/wp-content/uploads/2021/01/MatematicasII_junio_2016.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Una matriz cuadrada tiene inversa si y solo si su determinante no es cero.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-23",
    "num": 23,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2016 · Opción A · E1"
  },
  {
    "year": 2017,
    "conv": "Septiembre",
    "code": "Opción A E1",
    "tema": "inversas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Sea $M = \\begin{pmatrix} 1 & 2 \\\\ 3 & a \\end{pmatrix}$. Estudiar, en función del parámetro $a$, cuando $M$ posee inversa.",
        "puntos": "0,5 puntos"
      },
      {
        "letra": "b",
        "texto": "Siendo $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 7 \\end{pmatrix}$, calcular $A^2$ y $A^{-1}$.",
        "puntos": "1,75 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det M=a - 6$. La matriz es invertible exactamente cuando este determinante es distinto de cero."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$$A^2=\\left(\\begin{matrix}7 & 16\\\\24 & 55\\end{matrix}\\right)$$.",
          "$\\det A=1$, de modo que $$A^{-1}=\\left(\\begin{matrix}7 & -2\\\\-3 & 1\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/Matem%C3%A1ticas_II_Sept_2017.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Una matriz cuadrada tiene inversa si y solo si su determinante no es cero.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-24",
    "num": 24,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2017 · Opción A E1"
  },
  {
    "year": 2019,
    "conv": "Junio",
    "code": "Opción B E1",
    "tema": "inversas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Encontrar los valores de $k$ para que la matriz $A = \\begin{pmatrix} k-1 & 2 & -2 \\\\ 0 & k-2 & 1 \\\\ 1 & 0 & 1 \\end{pmatrix}$ sea invertible.",
        "puntos": "1 punto"
      },
      {
        "letra": "b",
        "texto": "Encontrar la inversa de $A$ para $k = 2$.",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=k \\left(k - 1\\right)$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "$\\det A=k(k-3)$: invertible si $k\\ne0,3$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Para $k=2$, $\\det A=-2$ y $$A^{-1}=\\left(\\begin{matrix}0 & -1 & 1\\\\\\frac{1}{2} & \\frac{3}{2} & - \\frac{1}{2}\\\\0 & 1 & 0\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_junio_2019.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Una matriz cuadrada tiene inversa si y solo si su determinante no es cero.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-25",
    "num": 25,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2019 · Opción B E1"
  },
  {
    "year": 2003,
    "conv": "Septiembre",
    "code": "Prueba B · C1",
    "tema": "ecuaciones",
    "enunciado": "Dos matrices cuadradas cumplen $AB=B^2$.",
    "partes": [
      {
        "letra": "",
        "texto": "¿Bajo qué condición se puede asegurar que $A=B$?",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "",
        "pasos": [
          "Si $B$ es invertible, multiplicamos $AB=B^2$ por $B^{-1}$ por la derecha y obtenemos $A=B$.",
          "Si $B$ no es invertible no se puede cancelar en general. Por ejemplo, con $B=0$ y $A=I$ se cumple $AB=B^2$, pero $A\\ne B$."
        ],
        "resultado": null
      }
    ],
    "url": "https://compartetusclases.com/wp-content/uploads/2021/01/MATS03.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-26",
    "num": 26,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2003 · Prueba B · C1"
  },
  {
    "year": 2010,
    "conv": "Junio (fase específica)",
    "code": "Opción A · E3",
    "tema": "ecuaciones",
    "enunciado": "$B=\\left(\\begin{matrix}1 & 0 & 0\\\\0 & 1 & 0\\\\0 & -1 & m\\end{matrix}\\right)$, $C=\\left(\\begin{matrix}1 & -3 & 5\\\\-2 & 4 & -6\\end{matrix}\\right)$, $D=\\left(\\begin{matrix}1 & 2 & 3\\\\0 & 1 & 0\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Estudiar cuándo existe $B^{-1}$ y calcularla para $m=1$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Para $m=1$, hallar $X$ si $XB+C=D$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det B=m$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "Para $m=1$, $$B^{-1}=\\left(\\begin{matrix}1 & 0 & 0\\\\0 & 1 & 0\\\\0 & 1 & 1\\end{matrix}\\right)$$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$X=(D-C)B^{-1}$.",
          "$$X=\\left(\\begin{matrix}0 & 3 & -2\\\\2 & 3 & 6\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/acceso_grados/pau/2010/MATEJ2010.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-27",
    "num": 27,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio (fase específica) 2010 · Opción A · E3"
  },
  {
    "year": 2010,
    "conv": "Septiembre (fase específica)",
    "code": "Opción B · E4",
    "tema": "ecuaciones",
    "enunciado": "$A=\\left(\\begin{matrix}3 & 0 & 2\\\\0 & 0 & 1\\\\0 & 1 & 0\\end{matrix}\\right)$, $B=\\left(\\begin{matrix}2\\\\1\\\\0\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular $A^{-1}$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver $AX+2AB=B$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=-3$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "$$A^{-1}=\\left(\\begin{matrix}\\frac{1}{3} & - \\frac{2}{3} & 0\\\\0 & 0 & 1\\\\0 & 1 & 0\\end{matrix}\\right)$$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Multiplicando por $A^{-1}$ a la izquierda: $X=A^{-1}B-2B$.",
          "$$X=\\left(\\begin{matrix}-4\\\\-2\\\\1\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/acceso_grados/pau/2010/MATES2010.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-28",
    "num": 28,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre (fase específica) 2010 · Opción B · E4"
  },
  {
    "year": 2012,
    "conv": "Junio",
    "code": "Opción B · E3",
    "tema": "ecuaciones",
    "enunciado": "Una matriz cuadrada $M$ verifica $M^2-2M=3I$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Estudiar si tiene inversa y expresarla en términos de $M$ e $I$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Hallar todas las matrices $M=\\begin{pmatrix}a&b\\\\b&a\\end{pmatrix}$ que verifican la igualdad.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$M(M-2I)=(M-2I)M=3I$, luego $M^{-1}=\\tfrac13(M-2I)$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$M^2-2M=3I$ equivale a $a^2+b^2-2a=3$, $2b(a-1)=0$.",
          "Si $b=0$, $a=3$ o $a=-1$. Si $a=1$, $b=2$ o $b=-2$.",
          "Las cuatro matrices son $3I$, $-I$, $\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ y $\\begin{pmatrix}1&-2\\\\-2&1\\end{pmatrix}$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/mat_junio_2012.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-29",
    "num": 29,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2012 · Opción B · E3"
  },
  {
    "year": 2013,
    "conv": "Septiembre",
    "code": "Opción B · E1",
    "tema": "ecuaciones",
    "enunciado": "$M=\\left(\\begin{matrix}1 & 1 & 1\\\\0 & 2 & 1\\\\-1 & -2 & -2\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular $M^{-1}$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver $XM+M=2M^2$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det M=-1$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "$$M^{-1}=\\left(\\begin{matrix}2 & 0 & 1\\\\1 & 1 & 1\\\\-2 & -1 & -2\\end{matrix}\\right)$$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$XM=2M^2-M$; multiplicamos por $M^{-1}$ a la derecha: $X=2M-I$.",
          "$$X=\\left(\\begin{matrix}1 & 2 & 2\\\\0 & 3 & 2\\\\-2 & -4 & -5\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/PAU/Matematicas II sept13.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-30",
    "num": 30,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2013 · Opción B · E1"
  },
  {
    "year": 2014,
    "conv": "Septiembre",
    "code": "Opción A · E1",
    "tema": "ecuaciones",
    "enunciado": "$A=\\left(\\begin{matrix}5 & 2\\\\3 & 1\\end{matrix}\\right)$, $B=\\left(\\begin{matrix}2 & 1\\\\3 & -2\\end{matrix}\\right)$, $C=\\left(\\begin{matrix}1 & -1\\\\1 & 2\\end{matrix}\\right)$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Resolver $XA=B-C$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Si una matriz de orden 3 tiene filas $F_1,F_2,F_3$ y determinante 5, hallar el determinante de la matriz de filas $3F_1-F_3,F_2,2F_3$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=-1$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "$X=(B-C)A^{-1}$.",
          "$$X=\\left(\\begin{matrix}5 & -8\\\\-14 & 24\\end{matrix}\\right)$$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Por multilinealidad, $\\det(3F_1-F_3,F_2,2F_3)=6\\det(F_1,F_2,F_3)-2\\det(F_3,F_2,F_3)=30$.",
          "El segundo sumando es cero por tener dos filas iguales."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/PAU/Matemáticas_II_sept_2014.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-31",
    "num": 31,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2014 · Opción A · E1"
  },
  {
    "year": 2017,
    "conv": "Junio",
    "code": "Opción A E1",
    "tema": "ecuaciones",
    "enunciado": "Sean $A = \\begin{pmatrix} 1 & -4 \\\\ -1 & 3 \\end{pmatrix}$ y $B = \\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix}$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Estudiar si $A$ y $B$ tienen inversa y calcularla cuando sea posible.",
        "puntos": "1 punto"
      },
      {
        "letra": "b",
        "texto": "Determinar $X$ tal que $AX = 2B + I$ siendo $I = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.",
        "puntos": "1,25 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=-1$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "$$A^{-1}=\\left(\\begin{matrix}-3 & -4\\\\-1 & -1\\end{matrix}\\right)$$.",
          "$\\det B=0$, por lo que $B$ no tiene inversa."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Multiplicamos por $A^{-1}$ por la izquierda: $X=A^{-1}(2B+I)$.",
          "$$X=\\left(\\begin{matrix}-1 & -6\\\\-1 & -1\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/Matem%C3%A1ticas_Jun_2017.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-32",
    "num": 32,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2017 · Opción A E1"
  },
  {
    "year": 2018,
    "conv": "Julio",
    "code": "Opción B E1",
    "tema": "ecuaciones",
    "enunciado": "Dadas las matrices: $A = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 0 \\\\ 1 & 0 & k \\end{pmatrix}$ $B = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 2 \\\\ 1 & 1 & 2 \\end{pmatrix}$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir, según los valores de $k$, cuándo $A$ tiene inversa y calcularla para $k = 2$.",
        "puntos": "1 punto"
      },
      {
        "letra": "b",
        "texto": "Para $k = 2$, resolver la siguiente ecuación matricial: $AX + B = AB$.",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=k - 1$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "Para $k=2$, $$A^{-1}=\\left(\\begin{matrix}2 & 0 & -1\\\\0 & 1 & 0\\\\-1 & 0 & 1\\end{matrix}\\right)$$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$AX=AB-B$, luego $X=A^{-1}(AB-B)=B-A^{-1}B$.",
          "$$X=\\left(\\begin{matrix}0 & 1 & 2\\\\0 & 0 & 0\\\\1 & 0 & 0\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_julio_2018.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-33",
    "num": 33,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2018 · Opción B E1"
  },
  {
    "year": 2019,
    "conv": "Julio",
    "code": "Opción B E1",
    "tema": "ecuaciones",
    "enunciado": "Dadas las matrices $A = \\begin{pmatrix} 1 & 0 & 1 \\\\ -1 & 1 & 0 \\end{pmatrix}$, $M = \\begin{pmatrix} x & 0 \\\\ y & 1 \\\\ x-y & 1 \\end{pmatrix}$ y $N = \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$, calcular los valores de $x$ e $y$, para que el producto $AM$ sea igual a la inversa de la matriz $N$.",
    "partes": [],
    "solucion": [
      {
        "letra": "",
        "pasos": [
          "$$N^{-1}=\\left(\\begin{matrix}2 & 1\\\\1 & 1\\end{matrix}\\right)$$.",
          "$$AM=\\left(\\begin{matrix}2 x - y & 1\\\\- x + y & 1\\end{matrix}\\right)$$.",
          "Igualando entradas: $2x-y=2$, $-x+y=1$. Así $x=3$, $y=4$. Las otras dos entradas coinciden automáticamente."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_julio_2019.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-34",
    "num": 34,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2019 · Opción B E1"
  },
  {
    "year": 2020,
    "conv": "Julio",
    "code": "Problemas E2",
    "tema": "ecuaciones",
    "enunciado": "Sea la matriz $A = \\begin{pmatrix} a+1 & 1 \\\\ a-3 & a-3 \\end{pmatrix}$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Indique para qué valores de $a$ existe la matriz inversa $A^{-1}$.",
        "puntos": "0,5 puntos"
      },
      {
        "letra": "b",
        "texto": "Si $a = 4$, $B = \\begin{pmatrix} 2 & 0 \\\\ 1 & 1 \\end{pmatrix}$, $C = \\begin{pmatrix} 1 & 1 \\\\ 0 & 2 \\end{pmatrix}$, encuentre la matriz $X$ que verifica que $B + XA = C$.",
        "puntos": "1,5 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=a \\left(a - 3\\right)$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "$\\det A=a(a-3)$: $a\\ne0,3$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Para $a=4$, $XA=C-B$; multiplicamos por $A^{-1}$ por la derecha.",
          "$$X=\\left(\\begin{matrix}- \\frac{1}{2} & \\frac{3}{2}\\\\- \\frac{1}{2} & \\frac{3}{2}\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_ebau_2020.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-35",
    "num": 35,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2020 · Problemas E2"
  },
  {
    "year": 2021,
    "conv": "Junio",
    "code": "Problemas E2",
    "tema": "ecuaciones",
    "enunciado": "Sea la matriz $A = \\begin{pmatrix} n-1 & 0 \\\\ 1 & -1 \\end{pmatrix}$",
    "partes": [
      {
        "letra": "a",
        "texto": "Determinar los valores de $n$ para los que la matriz $A^2$ tiene inversa.",
        "puntos": "1 punto"
      },
      {
        "letra": "b",
        "texto": "Para $n = 2$, hallar la matriz $X$ que verifica la ecuación $AX + A = 2I$, siendo $I$ la matriz identidad de orden 2.",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det(A^2)=(\\det A)^2=(1-n)^2$. Invertible si $n\\ne1$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Para $n=2$, $X=A^{-1}(2I-A)=2A^{-1}-I$.",
          "$$X=\\left(\\begin{matrix}1 & 0\\\\2 & -3\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_ebau_junio_2021.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-36",
    "num": 36,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2021 · Problemas E2"
  },
  {
    "year": 2021,
    "conv": "Julio",
    "code": "Problemas E2",
    "tema": "ecuaciones",
    "enunciado": "Dadas las matrices $M = \\begin{bmatrix} 0 & 1 \\\\ -1 & 1 \\end{bmatrix}$ y $N = \\begin{bmatrix} -1 & 0 \\\\ 0 & 2 \\end{bmatrix}$, hallar la matriz $P$ que verifica que $M^{-1}PM = N$.",
    "partes": [],
    "solucion": [
      {
        "letra": "",
        "pasos": [
          "$\\det M=1$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "Multiplicamos por $M$ a la izquierda y por $M^{-1}$ a la derecha: $P=MNM^{-1}$.",
          "$$P=\\left(\\begin{matrix}2 & 0\\\\3 & -1\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ebau_julio_2021.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-37",
    "num": 37,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2021 · Problemas E2"
  },
  {
    "year": 2022,
    "conv": "Junio",
    "code": "Problemas E2",
    "tema": "ecuaciones",
    "enunciado": "Dada la matriz $A = \\begin{pmatrix} a & a \\\\ 0 & 1 \\end{pmatrix}$, calcule el valor de $a$ que hace que:\n$$A^2 = A^{-1} + \\begin{pmatrix} 0 & 3 \\\\ 0 & 0 \\end{pmatrix}$$",
    "partes": [],
    "solucion": [
      {
        "letra": "",
        "pasos": [
          "$\\det A=a$, así que necesariamente $a\\ne0$.",
          "$$A^2=\\left(\\begin{matrix}a^{2} & a^{2} + a\\\\0 & 1\\end{matrix}\\right)$$, $$A^{-1}=\\left(\\begin{matrix}\\frac{1}{a} & -1\\\\0 & 1\\end{matrix}\\right)$$.",
          "La entrada $(1,1)$ exige $a^2=1/a$, esto es, $a^3=1$; como $a$ es real, $a=1$.",
          "Con $a=1$, la entrada $(1,2)$ cumple $2=-1+3$ y las restantes también coinciden. La única solución es $a=1$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ebau_junio_2022.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-38",
    "num": 38,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2022 · Problemas E2"
  },
  {
    "year": 2023,
    "conv": "Junio",
    "code": "Problemas E2",
    "tema": "ecuaciones",
    "enunciado": "Dadas las matrices $A = \\begin{pmatrix} 1 & 0 & 1 \\\\ -1 & 1 & 0 \\end{pmatrix}$, $B = \\begin{pmatrix} x & 0 \\\\ y & 1 \\\\ z & x+y \\end{pmatrix}$ y $C = \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$, calcular los valores de $x, y, z \\in \\mathbb{R}$ para que $AB$ sea igual a la inversa $C^{-1}$ de la matriz $C$.",
    "partes": [],
    "solucion": [
      {
        "letra": "",
        "pasos": [
          "$$C^{-1}=\\left(\\begin{matrix}2 & 1\\\\1 & 1\\end{matrix}\\right)$$, $$AB=\\left(\\begin{matrix}x + z & x + y\\\\- x + y & 1\\end{matrix}\\right)$$.",
          "Igualando entradas: $x+z=2$, $x+y=1$, $-x+y=1$.",
          "Se obtiene $x=0$, $y=1$, $z=2$; la entrada $(2,2)$ ya es 1."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_ebau_junio_2023.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-39",
    "num": 39,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2023 · Problemas E2"
  },
  {
    "year": 2023,
    "conv": "Julio",
    "code": "Problemas E2",
    "tema": "ecuaciones",
    "enunciado": "Dadas las matrices $A = \\begin{pmatrix} 1 & 1 \\\\ 0 & a \\\\ 1 & 1 \\end{pmatrix}$ y $B = \\begin{pmatrix} 3 & -1 \\\\ a & 0 \\\\ 3 & -1 \\end{pmatrix}$ con $a \\in \\mathbb{R} - \\{0\\}$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular la matriz $C$, siendo $c_{11} = 2$, tal que $AC = B$.",
        "puntos": "1 punto"
      },
      {
        "letra": "b",
        "texto": "Si $D = B^t A$ siendo $B^t$ la traspuesta de $B$, determinar los valores de $a$ para los que $D$ tiene matriz inversa.",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Sea $C=\\begin{pmatrix}2&u\\\\v&w\\end{pmatrix}$. La segunda fila de $AC=B$ exige $av=a$, $aw=0$; como $a\\ne0$, $v=1$, $w=0$.",
          "La entrada $(1,2)$ exige $u+w=-1$, luego $u=-1$.",
          "$C=\\begin{pmatrix}2&-1\\\\1&0\\end{pmatrix}$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$$D=B^tA=\\left(\\begin{matrix}6 & a^{2} + 6\\\\-2 & -2\\end{matrix}\\right)$$.",
          "$\\det D=2 a^{2}$. Como el enunciado impone $a\\ne0$, $D$ tiene inversa para todos los valores permitidos."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ebau_julio_2023.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-40",
    "num": 40,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2023 · Problemas E2"
  },
  {
    "year": 2024,
    "conv": "Julio (fase general)",
    "code": "Problemas E2",
    "tema": "ecuaciones",
    "enunciado": "Dadas las matrices $A = \\begin{pmatrix} 1 & 0 & 1 \\\\ 1 & 1 & 0 \\end{pmatrix}$, $B = \\begin{pmatrix} 0 & 2 \\\\ 1 & 0 \\\\ -1 & 1 \\end{pmatrix}$, $C = \\begin{pmatrix} 1 & -1 \\\\ 0 & 1 \\end{pmatrix}$ y $D = \\begin{pmatrix} 0 & 3 \\\\ 1 & 3 \\end{pmatrix}$, hallar la matriz $X$ tal que $AB + CX = D$.",
    "partes": [],
    "solucion": [
      {
        "letra": "",
        "pasos": [
          "$$AB=\\left(\\begin{matrix}-1 & 3\\\\1 & 2\\end{matrix}\\right)$$.",
          "$\\det C=1$, así que $X=C^{-1}(D-AB)$.",
          "$$X=\\left(\\begin{matrix}1 & 1\\\\0 & 1\\end{matrix}\\right)$$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_fase_general_ebau_julio_2024.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-41",
    "num": 41,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio (fase general) 2024 · Problemas E2"
  },
  {
    "year": 2026,
    "conv": "Junio",
    "code": "1B",
    "tema": "ecuaciones",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Calcular $A$ si $(AB)^t = \\begin{pmatrix}1&0\\\\2&1\\end{pmatrix}$ y $B = \\begin{pmatrix}1&1\\\\-1&1\\end{pmatrix}$.",
        "puntos": "1"
      },
      {
        "letra": "b",
        "texto": "Si $M = \\begin{pmatrix}3&x\\\\y&z\\end{pmatrix}$ es invertible, calcula $x, y, z$ sabiendo que $(3z)M^{-1} + I = \\begin{pmatrix}2&0\\\\-1&4\\end{pmatrix}$.",
        "puntos": "1,5"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$AB = \\left((AB)^t\\right)^t = \\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$.",
          "$|B| = 2\\neq0$, $\\;B^{-1} = \\frac12\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}$. Multiplicando por la derecha: $A = (AB)\\,B^{-1}$.",
          "$A = \\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}\\cdot\\frac12\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix} = \\frac12\\begin{pmatrix}3&1\\\\1&1\\end{pmatrix}$."
        ],
        "resultado": "$A = \\begin{pmatrix}\\frac32&\\frac12\\\\[2pt]\\frac12&\\frac12\\end{pmatrix}$"
      },
      {
        "letra": "b",
        "pasos": [
          "$(3z)M^{-1} = \\begin{pmatrix}2&0\\\\-1&4\\end{pmatrix} - I = \\begin{pmatrix}1&0\\\\-1&3\\end{pmatrix}$. Necesariamente $z\\neq0$.",
          "Con $|M| = 3z-xy$ y $k = \\frac{3z}{3z-xy}$: $\\;k\\begin{pmatrix}z&-x\\\\-y&3\\end{pmatrix} = \\begin{pmatrix}1&0\\\\-1&3\\end{pmatrix}$.",
          "De la posición (2,2): $3k = 3\\Rightarrow k=1$. De la (1,2): $-x = 0\\Rightarrow x = 0$. De la (1,1): $z = 1$. De la (2,1): $-y = -1\\Rightarrow y = 1$.",
          "Comprobación: $|M| = 3\\neq0$ y $k = \\frac{3}{3} = 1$ ✓."
        ],
        "resultado": "$x = 0,\\ y = 1,\\ z = 1$"
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_pau_junio_2026_0.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-42",
    "num": 42,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2026 · 1B"
  },
  {
    "year": 2026,
    "conv": "Julio",
    "code": "Apartado 1 Problema 1",
    "tema": "ecuaciones",
    "enunciado": "Sean las matrices $A = \\begin{pmatrix} 2 & 2 & 0 \\\\ 0 & 2 & 0 \\\\ 2 & 0 & 4 \\end{pmatrix}$, $B = \\begin{pmatrix} -3 & 4 & -6 \\\\ -2 & 1 & -2 \\\\ -11 & 3 & -8 \\end{pmatrix}$ e $I = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Resolver la ecuación matricial $\\frac14 A^2 - AX = B$.",
        "puntos": "0,5 puntos"
      },
      {
        "letra": "b",
        "texto": "Discutir el sistema de ecuaciones: $(A - \\alpha I)\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}$, en función del parámetro $\\alpha \\in \\mathbb{R}$.",
        "puntos": "1,5 puntos"
      },
      {
        "letra": "c",
        "texto": "Si $\\begin{vmatrix} a & b & c \\\\ d & e & f \\\\ g & h & i \\end{vmatrix} = -2$, calcular el valor de $\\begin{vmatrix} g - 5a & 2d & a \\\\ 2h - 10b & 4e & 2b \\\\ i - 5c & 2f & c \\end{vmatrix}$.",
        "puntos": "0,5 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "$\\det A=16$. La matriz es invertible exactamente cuando este determinante es distinto de cero.",
          "$AX=\\tfrac14 A^2-B$, luego $X=\\tfrac14 A-A^{-1}B$.",
          "$$X=\\left(\\begin{matrix}1 & -1 & 2\\\\1 & 0 & 1\\\\3 & 0 & 2\\end{matrix}\\right)$$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}2 - \\alpha & 2 & 0\\\\0 & 2 - \\alpha & 0\\\\2 & 0 & 4 - \\alpha\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}2 - \\alpha & 2 & 0 & 0\\\\0 & 2 - \\alpha & 0 & 0\\\\2 & 0 & 4 - \\alpha & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- \\left(\\alpha - 4\\right) \\left(\\alpha - 2\\right)^{2}$.",
          "Para $\\alpha\\notin \\left\\{2, 4\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $\\alpha=2$: Operaciones de Gauss: $F_{1}\\leftrightarrow F_{3}$; $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftrightarrow F_{3}$; $F_{2}\\leftarrow \\frac{1}{2}F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 1 & \\frac{1}{2}\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- \\frac{2 z - 1}{2},0,z)$. Las variables libres $z$ recorren $\\mathbb R$.",
          "Si $\\alpha=4$: Operaciones de Gauss: $F_{1}\\leftarrow - \\frac{1}{2}F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(2)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      },
      {
        "letra": "c",
        "pasos": [
          "Trasponer el determinante inicial no cambia su valor: las columnas pasan a ser $(g,h,i)^t$, $(d,e,f)^t$, $(a,b,c)^t$ después de intercambiar las columnas primera y tercera; este intercambio cambia el signo.",
          "La segunda columna se multiplica por 2; a la primera se le resta 5 veces la tercera (no cambia el determinante); después se multiplica la segunda fila por 2.",
          "El factor total es $(-1)\\cdot2\\cdot2=-4$. El determinante pedido vale $(-4)(-2)=8$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_pau_julio_2026.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Aislar la matriz incógnita y multiplicar por la inversa en el lado correcto, sin conmutar los factores.",
    "debiles": [
      "Cambiar el orden de los factores.",
      "Multiplicar por la inversa en el lado incorrecto.",
      "No justificar que la matriz que se invierte es invertible."
    ],
    "id": "alg-43",
    "num": 43,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2026 · Apartado 1 Problema 1"
  },
  {
    "year": 2003,
    "conv": "Septiembre",
    "code": "Prueba A · PR1",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}2 x - 3 y=0\\\\x - y + z=0\\\\m z + x + 2 y=m\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $m$. Resolverlo cuando sea compatible.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}2 & -3 & 0\\\\1 & -1 & 1\\\\1 & 2 & m\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}2 & -3 & 0 & 0\\\\1 & -1 & 1 & 0\\\\1 & 2 & m & m\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=m - 7$.",
          "Para $m\\notin \\left\\{7\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Solución en ese caso: $(x,y,z)=(- \\frac{3 m}{m - 7},- \\frac{2 m}{m - 7},\\frac{m}{m - 7})$.",
          "Si $m=7$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow 2F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{3}{2})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{7}{2})F_{2}$; $F_{3}\\leftarrow \\frac{1}{7}F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 3 & 0\\\\0 & 1 & 2 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      }
    ],
    "url": "https://compartetusclases.com/wp-content/uploads/2021/01/MATS03.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-44",
    "num": 44,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2003 · Prueba A · PR1"
  },
  {
    "year": 2004,
    "conv": "Junio",
    "code": "Dosier 2",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}x + y + z=\\lambda\\\\\\lambda z + x + y=1\\\\\\lambda y + x + z=1\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $\\lambda$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $\\lambda=-3$.",
        "puntos": null
      },
      {
        "letra": "c",
        "texto": "Resolver para $\\lambda=1$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & 1 & \\lambda\\\\1 & \\lambda & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & \\lambda\\\\1 & 1 & \\lambda & 1\\\\1 & \\lambda & 1 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- \\left(\\lambda - 1\\right)^{2}$.",
          "Para $\\lambda\\notin \\left\\{1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $\\lambda=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & 1 & 1\\\\0 & 0 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- y - z + 1,y,z)$. Las variables libres $y$, $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & 1 & -3\\\\1 & -3 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & -3\\\\1 & 1 & -3 & 1\\\\1 & -3 & 1 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftrightarrow F_{3}$; $F_{2}\\leftarrow - \\frac{1}{4}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow - \\frac{1}{4}F_{3}$; $F_{1}\\leftarrow F_{1}-(1)F_{3}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & -1\\\\0 & 1 & 0 & -1\\\\0 & 0 & 1 & -1\\end{matrix}\\right)$$.",
          "$(x,y,z)=(-1,-1,-1)$."
        ],
        "resultado": null
      },
      {
        "letra": "c",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & 1 & 1\\\\1 & 1 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 1\\\\1 & 1 & 1 & 1\\\\1 & 1 & 1 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 1 & 1 & 1\\\\0 & 0 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(- y - z + 1,y,z)$. Las variables libres $y$, $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 2,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 2 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-45",
    "num": 45,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2004 · Dosier 2"
  },
  {
    "year": 2004,
    "conv": "Septiembre",
    "code": "Dosier 3",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}x + 2 y + 3 z=1\\\\a y + x + 3 z=2\\\\a y + 2 x + 2 y + 6 z=3\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "¿Existe algún valor de $a$ para el que el sistema sea incompatible? ¿Y compatible determinado? Justificar ambas respuestas.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $a=0$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 2 & 3\\\\1 & a & 3\\\\2 & a + 2 & 6\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 2 & 3 & 1\\\\1 & a & 3 & 2\\\\2 & a + 2 & 6 & 3\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=0$.",
          "Para $a\\notin \\left\\{2\\right\\}$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$. SCI (infinitas soluciones).",
          "Si $a=2$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 2 & 3 & 0\\\\0 & 0 & 0 & 1\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=2$: SI (sin solución)."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 2 & 3\\\\1 & 0 & 3\\\\2 & 2 & 6\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 2 & 3 & 1\\\\1 & 0 & 3 & 2\\\\2 & 2 & 6 & 3\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(2)F_{2}$; $F_{3}\\leftarrow F_{3}-(-2)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 3 & 2\\\\0 & 1 & 0 & - \\frac{1}{2}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(2 - 3 z,- \\frac{1}{2},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 3,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 3 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-46",
    "num": 46,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2004 · Dosier 3"
  },
  {
    "year": 2005,
    "conv": "Junio",
    "code": "Dosier 4",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}a y + x - z=2\\\\a z + 2 x + y=0\\\\a y + 3 x + y - z=a - 1\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $a=1$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & a & -1\\\\2 & 1 & a\\\\3 & a + 1 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & a & -1 & 2\\\\2 & 1 & a & 0\\\\3 & a + 1 & -1 & a - 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=a \\left(2 a - 1\\right)$.",
          "Para $a\\notin \\left\\{0, \\frac{1}{2}\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $a=0$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(3)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$; $F_{3}\\leftarrow - \\frac{1}{3}F_{3}$; $F_{1}\\leftarrow F_{1}-(2)F_{3}$; $F_{2}\\leftarrow F_{2}-(-4)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & 2 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $a=\\frac{1}{2}$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(3)F_{1}$; $F_{2}\\leftarrow \\frac{2}{5}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(2)F_{2}$; $F_{3}\\leftarrow - \\frac{10}{33}F_{3}$; $F_{1}\\leftarrow F_{1}-(\\frac{2}{5})F_{3}$; $F_{2}\\leftarrow F_{2}-(- \\frac{8}{5})F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & \\frac{1}{2} & 0 & 0\\\\0 & 0 & 1 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & -1\\\\2 & 1 & 1\\\\3 & 2 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & -1 & 2\\\\2 & 1 & 1 & 0\\\\3 & 2 & -1 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(3)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-1)F_{2}$; $F_{3}\\leftarrow -1F_{3}$; $F_{1}\\leftarrow F_{1}-(2)F_{3}$; $F_{2}\\leftarrow F_{2}-(-3)F_{3}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & -6\\\\0 & 1 & 0 & 10\\\\0 & 0 & 1 & 2\\end{matrix}\\right)$$.",
          "$(x,y,z)=(-6,10,2)$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 4,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 4 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-47",
    "num": 47,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2005 · Dosier 4"
  },
  {
    "year": 2005,
    "conv": "Septiembre",
    "code": "Dosier 5",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}k x + y + z=1\\\\k y + x + z=k\\\\k z + x + y=k^{2}\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $k$. Interpretar geométricamente el resultado.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $k=2$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}k & 1 & 1\\\\1 & k & 1\\\\1 & 1 & k\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}k & 1 & 1 & 1\\\\1 & k & 1 & k\\\\1 & 1 & k & k^{2}\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(k - 1\\right)^{2} \\left(k + 2\\right)$.",
          "Para $k\\notin \\left\\{-2, 1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $k=-2$: Operaciones de Gauss: $F_{1}\\leftarrow - \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow - \\frac{2}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{2})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{3}{2})F_{2}$; $F_{3}\\leftarrow \\frac{1}{3}F_{3}$; $F_{2}\\leftarrow F_{2}-(1)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & -1 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $k=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & 1 & 1\\\\0 & 0 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- y - z + 1,y,z)$. Las variables libres $y$, $z$ recorren $\\mathbb R$.",
          "SCD: los tres planos se cortan en un punto. Para $k=1$ coinciden los tres planos y la intersección es un plano. Para $k=-2$, las normales tienen rango 2 y los tres planos no tienen punto común (se cortan dos a dos en rectas paralelas)."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}2 & 1 & 1\\\\1 & 2 & 1\\\\1 & 1 & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}2 & 1 & 1 & 1\\\\1 & 2 & 1 & 2\\\\1 & 1 & 2 & 4\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{2}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{1}{2})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{1}{2})F_{2}$; $F_{3}\\leftarrow \\frac{3}{4}F_{3}$; $F_{1}\\leftarrow F_{1}-(\\frac{1}{3})F_{3}$; $F_{2}\\leftarrow F_{2}-(\\frac{1}{3})F_{3}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & - \\frac{3}{4}\\\\0 & 1 & 0 & \\frac{1}{4}\\\\0 & 0 & 1 & \\frac{9}{4}\\end{matrix}\\right)$$.",
          "$(x,y,z)=(- \\frac{3}{4},\\frac{1}{4},\\frac{9}{4})$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 5,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 5 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-48",
    "num": 48,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2005 · Dosier 5"
  },
  {
    "year": 2006,
    "conv": "Junio",
    "code": "Dosier 6",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}x + 2 y + z=3\\\\a y + y + z=4\\\\a z + x + 2 y=4\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $a=2$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 2 & 1\\\\0 & a + 1 & 1\\\\1 & 2 & a\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 2 & 1 & 3\\\\0 & a + 1 & 1 & 4\\\\1 & 2 & a & 4\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(a - 1\\right) \\left(a + 1\\right)$.",
          "Para $a\\notin \\left\\{-1, 1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $a=-1$: Operaciones de Gauss: $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-2)F_{2}$; $F_{3}\\leftarrow \\frac{1}{9}F_{3}$; $F_{1}\\leftarrow F_{1}-(-1)F_{3}$; $F_{2}\\leftarrow F_{2}-(4)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 2 & 0 & 0\\\\0 & 0 & 1 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $a=1$: Operaciones de Gauss: $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(2)F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{3}$; $F_{2}\\leftarrow F_{2}-(2)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & \\frac{1}{2} & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 2 & 1\\\\0 & 3 & 1\\\\1 & 2 & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 2 & 1 & 3\\\\0 & 3 & 1 & 4\\\\1 & 2 & 2 & 4\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$.",
          "Operaciones de Gauss: $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{1}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(2)F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{1}{3})F_{3}$; $F_{2}\\leftarrow F_{2}-(\\frac{1}{3})F_{3}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & 0 & 1\\\\0 & 0 & 1 & 1\\end{matrix}\\right)$$.",
          "$(x,y,z)=(0,1,1)$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 6,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 6 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-49",
    "num": 49,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2006 · Dosier 6"
  },
  {
    "year": 2006,
    "conv": "Septiembre",
    "code": "Cuestión · Dosier 7",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}x + y + z=0\\\\m y + m z + x=0\\\\m y + 2 x + y + 2 z=0\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $m$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & m & m\\\\2 & m + 1 & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 0\\\\1 & m & m & 0\\\\2 & m + 1 & 2 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- \\left(m - 1\\right)^{2}$.",
          "Para $m\\notin \\left\\{1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $m=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & 1 & 0\\\\0 & 0 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- y - z,y,z)$. Las variables libres $y$, $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 7,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 7 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-50",
    "num": 50,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2006 · Cuestión · Dosier 7"
  },
  {
    "year": 2006,
    "conv": "Septiembre",
    "code": "Problema · Dosier 8",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}k x + 3 y=0\\\\3 x + 2 y=k\\\\k y + 3 x=0\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $k$. Resolverlo cuando sea compatible.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}k & 3\\\\3 & 2\\\\3 & k\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}k & 3 & 0\\\\3 & 2 & k\\\\3 & k & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "Un menor no nulo es $$\\left(\\begin{matrix}k & 3\\\\3 & 2\\end{matrix}\\right)$$, de determinante $2 k - 9$.",
          "Para $k\\notin \\left\\{-3, 0, 3\\right\\}$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$. SI (sin solución).",
          "Si $k=-3$: Operaciones de Gauss: $F_{1}\\leftarrow - \\frac{1}{3}F_{1}$; $F_{2}\\leftarrow F_{2}-(3)F_{1}$; $F_{3}\\leftarrow F_{3}-(3)F_{1}$; $F_{2}\\leftarrow \\frac{1}{5}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & - \\frac{3}{5}\\\\0 & 1 & - \\frac{3}{5}\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCD (una solución).",
          "$(x,y)=(- \\frac{3}{5},- \\frac{3}{5})$.",
          "Si $k=0$: Operaciones de Gauss: $F_{1}\\leftrightarrow F_{2}$; $F_{1}\\leftarrow \\frac{1}{3}F_{1}$; $F_{3}\\leftarrow F_{3}-(3)F_{1}$; $F_{2}\\leftarrow \\frac{1}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{2}{3})F_{2}$; $F_{3}\\leftarrow F_{3}-(-2)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0\\\\0 & 1 & 0\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCD (una solución).",
          "$(x,y)=(0,0)$.",
          "Si $k=3$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{3}F_{1}$; $F_{2}\\leftarrow F_{2}-(3)F_{1}$; $F_{3}\\leftarrow F_{3}-(3)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 3\\\\0 & 1 & -3\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCD (una solución).",
          "$(x,y)=(3,-3)$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 8,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 8 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-51",
    "num": 51,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2006 · Problema · Dosier 8"
  },
  {
    "year": 2007,
    "conv": "Junio",
    "code": "Cuestión · Dosier 10",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}a x + a y=a\\\\- a y + x=1\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}a & a\\\\1 & - a\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}a & a & a\\\\1 & - a & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- a \\left(a + 1\\right)$.",
          "Para $a\\notin \\left\\{-1, 0\\right\\}$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$. SCD (una solución).",
          "Si $a=-1$: Operaciones de Gauss: $F_{1}\\leftarrow -1F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & 1\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$: SCI (infinitas soluciones).",
          "$(x,y)=(1 - y,y)$. Las variables libres $y$ recorren $\\mathbb R$.",
          "Si $a=0$: Operaciones de Gauss: $F_{1}\\leftrightarrow F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 1\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$: SCI (infinitas soluciones).",
          "$(x,y)=(1,y)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 10,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 10 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-52",
    "num": 52,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2007 · Cuestión · Dosier 10"
  },
  {
    "year": 2007,
    "conv": "Septiembre",
    "code": "Dosier 11",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}a z + x + y=4\\\\a x + y - z=0\\\\2 x + 2 y - z=2\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $a=1$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & a\\\\a & 1 & -1\\\\2 & 2 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & a & 4\\\\a & 1 & -1 & 0\\\\2 & 2 & -1 & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(a - 1\\right) \\left(2 a + 1\\right)$.",
          "Para $a\\notin \\left\\{- \\frac{1}{2}, 1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $a=- \\frac{1}{2}$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(- \\frac{1}{2})F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow \\frac{2}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow - \\frac{1}{6}F_{3}$; $F_{1}\\leftarrow F_{1}-(\\frac{8}{3})F_{3}$; $F_{2}\\leftarrow F_{2}-(\\frac{4}{3})F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & \\frac{1}{3} & 0\\\\0 & 1 & - \\frac{5}{6} & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $a=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-3)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & 0 & 2\\\\0 & 0 & 1 & 2\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(2 - y,y,2)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & 1 & -1\\\\2 & 2 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 4\\\\1 & 1 & -1 & 0\\\\2 & 2 & -1 & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-3)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 1 & 0 & 2\\\\0 & 0 & 1 & 2\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(2 - y,y,2)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 11,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 11 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-53",
    "num": 53,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2007 · Dosier 11"
  },
  {
    "year": 2008,
    "conv": "Junio",
    "code": "Dosier 12",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}x - y + z=-1\\\\y + z=2 a\\\\x + 2 z=a^{2}\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $a=0$.",
        "puntos": null
      },
      {
        "letra": "c",
        "texto": "Resolver para $a=1$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & -1 & 1\\\\0 & 1 & 1\\\\1 & 0 & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & -1 & 1 & -1\\\\0 & 1 & 1 & 2 a\\\\1 & 0 & 2 & a^{2}\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=0$.",
          "Para $a\\notin \\left\\{1\\right\\}$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$. SI (sin solución).",
          "Si $a=1$: Operaciones de Gauss: $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 2 & 1\\\\0 & 1 & 1 & 2\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(1 - 2 z,2 - z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & -1 & 1\\\\0 & 1 & 1\\\\1 & 0 & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & -1 & 1 & -1\\\\0 & 1 & 1 & 0\\\\1 & 0 & 2 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$.",
          "Operaciones de Gauss: $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{3}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 2 & 0\\\\0 & 1 & 1 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "No tiene solución."
        ],
        "resultado": null
      },
      {
        "letra": "c",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & -1 & 1\\\\0 & 1 & 1\\\\1 & 0 & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & -1 & 1 & -1\\\\0 & 1 & 1 & 2\\\\1 & 0 & 2 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 2 & 1\\\\0 & 1 & 1 & 2\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(1 - 2 z,2 - z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 12,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 12 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-54",
    "num": 54,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2008 · Dosier 12"
  },
  {
    "year": 2008,
    "conv": "Septiembre",
    "code": "Cuestión · Dosier 14",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}a x + y=0\\\\a y + 2 x - y=0\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}a & 1\\\\2 & a - 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}a & 1 & 0\\\\2 & a - 1 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(a - 2\\right) \\left(a + 1\\right)$.",
          "Para $a\\notin \\left\\{-1, 2\\right\\}$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$. SCD (una solución).",
          "Si $a=-1$: Operaciones de Gauss: $F_{1}\\leftarrow -1F_{1}$; $F_{2}\\leftarrow F_{2}-(2)F_{1}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & -1 & 0\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$: SCI (infinitas soluciones).",
          "$(x,y)=(y,y)$. Las variables libres $y$ recorren $\\mathbb R$.",
          "Si $a=2$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(2)F_{1}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & \\frac{1}{2} & 0\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$: SCI (infinitas soluciones).",
          "$(x,y)=(- \\frac{y}{2},y)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 14,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 14 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-55",
    "num": 55,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2008 · Cuestión · Dosier 14"
  },
  {
    "year": 2008,
    "conv": "Septiembre",
    "code": "Problema · Dosier 13",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}a y + x + z=a + 2\\\\- a x + x + y + 2 z=1\\\\a x - y - z=1 - a\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & a & 1\\\\1 - a & 1 & 2\\\\a & -1 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & a & 1 & a + 2\\\\1 - a & 1 & 2 & 1\\\\a & -1 & -1 & 1 - a\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=a \\left(a + 1\\right)$.",
          "Para $a\\notin \\left\\{-1, 0\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $a=-1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(-1)F_{1}$; $F_{2}\\leftarrow \\frac{1}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-2)F_{2}$; $F_{3}\\leftarrow \\frac{3}{7}F_{3}$; $F_{1}\\leftarrow F_{1}-(\\frac{2}{3})F_{3}$; $F_{2}\\leftarrow F_{2}-(- \\frac{1}{3})F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 1 & 0\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $a=0$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(-1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 1 & 2\\\\0 & 1 & 1 & -1\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(2 - z,- z - 1,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 13,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 13 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-56",
    "num": 56,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2008 · Problema · Dosier 13"
  },
  {
    "year": 2009,
    "conv": "Junio",
    "code": "Dosier 15",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}x - y=5\\\\\\lambda y + z=\\lambda\\\\x - 2 z=3\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $\\lambda$. Resolverlo cuando sea compatible.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & -1 & 0\\\\0 & \\lambda & 1\\\\1 & 0 & -2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & -1 & 0 & 5\\\\0 & \\lambda & 1 & \\lambda\\\\1 & 0 & -2 & 3\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- 2 \\lambda - 1$.",
          "Para $\\lambda\\notin \\left\\{- \\frac{1}{2}\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Solución en ese caso: $(x,y,z)=(\\frac{3 \\left(4 \\lambda + 1\\right)}{2 \\lambda + 1},\\frac{2 \\left(\\lambda - 1\\right)}{2 \\lambda + 1},\\frac{3 \\lambda}{2 \\lambda + 1})$.",
          "Si $\\lambda=- \\frac{1}{2}$: Operaciones de Gauss: $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow -2F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$; $F_{3}\\leftarrow - \\frac{1}{3}F_{3}$; $F_{1}\\leftarrow F_{1}-(6)F_{3}$; $F_{2}\\leftarrow F_{2}-(1)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -2 & 0\\\\0 & 1 & -2 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 15,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 15 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-57",
    "num": 57,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2009 · Dosier 15"
  },
  {
    "year": 2009,
    "conv": "Septiembre",
    "code": "Dosier 16",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}2 x + y + z=4\\\\- a y + x + z=a\\\\3 x + 2 z=5\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Interpretar la discusión mediante la posición relativa de los tres planos."
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}2 & 1 & 1\\\\1 & - a & 1\\\\3 & 0 & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}2 & 1 & 1 & 4\\\\1 & - a & 1 & a\\\\3 & 0 & 2 & 5\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=1 - a$.",
          "Para $a\\notin \\left\\{1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $a=1$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(3)F_{1}$; $F_{2}\\leftarrow - \\frac{2}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{1}{2})F_{2}$; $F_{3}\\leftarrow F_{3}-(- \\frac{3}{2})F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & \\frac{2}{3} & \\frac{5}{3}\\\\0 & 1 & - \\frac{1}{3} & \\frac{2}{3}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- \\frac{2 z - 5}{3},\\frac{z + 2}{3},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Si $a\\ne1$, los tres planos se cortan en un único punto. Si $a=1$, la tercera ecuación es suma de las dos primeras: son tres planos distintos que se cortan en una recta común."
        ],
        "resultado": null
      }
    ],
    "url": null,
    "original": 16,
    "nota": null,
    "tags": [],
    "tipo": "dosier",
    "referenciaDosier": "Ejercicio 16 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-58",
    "num": 58,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2009 · Dosier 16"
  },
  {
    "year": 2010,
    "conv": "Junio (fase específica)",
    "code": "Opción B · E3",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}x + z=1\\\\a z + y - z=0\\\\a y + a z + x - y=a\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$. Resolverlo cuando sea compatible.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 0 & 1\\\\0 & 1 & a - 1\\\\1 & a - 1 & a\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 0 & 1 & 1\\\\0 & 1 & a - 1 & 0\\\\1 & a - 1 & a & a\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- \\left(a - 2\\right) \\left(a - 1\\right)$.",
          "Para $a\\notin \\left\\{1, 2\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Solución en ese caso: $(x,y,z)=(\\frac{a - 1}{a - 2},\\frac{a - 1}{a - 2},- \\frac{1}{a - 2})$.",
          "Si $a=1$: Operaciones de Gauss: $F_{3}\\leftarrow F_{3}-(1)F_{1}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 1 & 1\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(1 - z,0,z)$. Las variables libres $z$ recorren $\\mathbb R$.",
          "Si $a=2$: Operaciones de Gauss: $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 1 & 0\\\\0 & 1 & 1 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/acceso_grados/pau/2010/MATEJ2010.pdf",
    "original": 17,
    "nota": "Los ejercicios 17 y 19 de las fotografías son el mismo enunciado; se incluyen una sola vez.",
    "tags": [],
    "referenciaDosier": "Ejercicio 17 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-59",
    "num": 59,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio (fase específica) 2010 · Opción B · E3"
  },
  {
    "year": 2010,
    "conv": "Junio (fase general)",
    "code": "Opción B · E3",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}a z + 2 x - y=a + 1\\\\- a y + x + z=1\\\\x + y + 3 z=a\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $a=1$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}2 & -1 & a\\\\1 & - a & 1\\\\1 & 1 & 3\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}2 & -1 & a & a + 1\\\\1 & - a & 1 & 1\\\\1 & 1 & 3 & a\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=a \\left(a - 5\\right)$.",
          "Para $a\\notin \\left\\{0, 5\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $a=0$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow 2F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{2})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{3}{2})F_{2}$; $F_{3}\\leftarrow - \\frac{1}{2}F_{3}$; $F_{1}\\leftarrow F_{1}-(1)F_{3}$; $F_{2}\\leftarrow F_{2}-(1)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 1 & 0\\\\0 & 1 & 2 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $a=5$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow - \\frac{2}{9}F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{2})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{3}{2})F_{2}$; $F_{3}\\leftarrow \\frac{3}{4}F_{3}$; $F_{1}\\leftarrow F_{1}-(\\frac{29}{9})F_{3}$; $F_{2}\\leftarrow F_{2}-(\\frac{4}{9})F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & \\frac{8}{3} & 0\\\\0 & 1 & \\frac{1}{3} & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}2 & -1 & 1\\\\1 & -1 & 1\\\\1 & 1 & 3\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}2 & -1 & 1 & 2\\\\1 & -1 & 1 & 1\\\\1 & 1 & 3 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow -2F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{2})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{3}{2})F_{2}$; $F_{3}\\leftarrow \\frac{1}{4}F_{3}$; $F_{2}\\leftarrow F_{2}-(-1)F_{3}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & 1\\\\0 & 1 & 0 & 0\\\\0 & 0 & 1 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(1,0,0)$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/acceso_grados/pau/2010/MATGJ2010.pdf",
    "original": 18,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 18 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-60",
    "num": 60,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio (fase general) 2010 · Opción B · E3"
  },
  {
    "year": 2010,
    "conv": "Septiembre (fase general)",
    "code": "Opción A · E4",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}a x + y - z=1\\\\x + 2 y + z=2\\\\x + 3 y - z=0\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$. Resolverlo cuando sea compatible.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}a & 1 & -1\\\\1 & 2 & 1\\\\1 & 3 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}a & 1 & -1 & 1\\\\1 & 2 & 1 & 2\\\\1 & 3 & -1 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=1 - 5 a$.",
          "Para $a\\notin \\left\\{\\frac{1}{5}\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Solución en ese caso: $(x,y,z)=(\\frac{9}{5 a - 1},\\frac{2 \\left(a - 2\\right)}{5 a - 1},\\frac{3 \\left(2 a - 1\\right)}{5 a - 1})$.",
          "Si $a=\\frac{1}{5}$: Operaciones de Gauss: $F_{1}\\leftarrow 5F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(5)F_{2}$; $F_{3}\\leftarrow F_{3}-(-2)F_{2}$; $F_{3}\\leftarrow - \\frac{1}{3}F_{3}$; $F_{2}\\leftarrow F_{2}-(1)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 5 & 0\\\\0 & 1 & -2 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/acceso_grados/pau/2010/MATGS2010.pdf",
    "original": 21,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 21 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-61",
    "num": 61,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre (fase general) 2010 · Opción A · E4"
  },
  {
    "year": 2011,
    "conv": "Junio",
    "code": "Opción B · E3",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}x + y + z=1\\\\x - y - z=0\\\\m y + 3 x + z=m + 1\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $m$. Resolverlo cuando sea compatible.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & -1 & -1\\\\3 & m & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 1\\\\1 & -1 & -1 & 0\\\\3 & m & 1 & m + 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=2 \\left(m - 1\\right)$.",
          "Para $m\\notin \\left\\{1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Solución en ese caso: $(x,y,z)=(\\frac{1}{2},1,- \\frac{1}{2})$.",
          "Si $m=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(3)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-2)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0 & \\frac{1}{2}\\\\0 & 1 & 1 & \\frac{1}{2}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(\\frac{1}{2},- \\frac{2 z - 1}{2},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/MATJ2011.pdf",
    "original": 22,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 22 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-62",
    "num": 62,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2011 · Opción B · E3"
  },
  {
    "year": 2011,
    "conv": "Septiembre",
    "code": "Opción B · E3",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}m x + y=2\\\\m y + x=m\\\\x + y=2\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $m$. Resolverlo cuando sea compatible.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}m & 1\\\\1 & m\\\\1 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}m & 1 & 2\\\\1 & m & m\\\\1 & 1 & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "Un menor no nulo es $$\\left(\\begin{matrix}m & 1\\\\1 & m\\end{matrix}\\right)$$, de determinante $\\left(m - 1\\right) \\left(m + 1\\right)$.",
          "Para $m\\notin \\left\\{0, 1\\right\\}$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$. SI (sin solución).",
          "Si $m=0$: Operaciones de Gauss: $F_{1}\\leftrightarrow F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0\\\\0 & 1 & 2\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCD (una solución).",
          "$(x,y)=(0,2)$.",
          "Si $m=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(2)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & 0\\\\0 & 0 & 1\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=2$: SI (sin solución)."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/webusal/files/MATS2011.pdf",
    "original": 23,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 23 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-63",
    "num": 63,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2011 · Opción B · E3"
  },
  {
    "year": 2012,
    "conv": "Junio",
    "code": "Opción A · E3",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}a x + y + z=\\left(a - 1\\right) \\left(a + 2\\right)\\\\a y + x + z=\\left(a - 1\\right)^{2} \\left(a + 2\\right)\\\\a z + x + y=\\left(a - 1\\right)^{3} \\left(a + 2\\right)\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $a=1$.",
        "puntos": null
      },
      {
        "letra": "c",
        "texto": "Resolver para $a=-2$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}a & 1 & 1\\\\1 & a & 1\\\\1 & 1 & a\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}a & 1 & 1 & \\left(a - 1\\right) \\left(a + 2\\right)\\\\1 & a & 1 & \\left(a - 1\\right)^{2} \\left(a + 2\\right)\\\\1 & 1 & a & \\left(a - 1\\right)^{3} \\left(a + 2\\right)\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(a - 1\\right)^{2} \\left(a + 2\\right)$.",
          "Para $a\\notin \\left\\{-2, 1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $a=-2$: Operaciones de Gauss: $F_{1}\\leftarrow - \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow - \\frac{2}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{2})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{3}{2})F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & -1 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(z,z,z)$. Las variables libres $z$ recorren $\\mathbb R$.",
          "Si $a=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & 1 & 0\\\\0 & 0 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- y - z,y,z)$. Las variables libres $y$, $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & 1 & 1\\\\1 & 1 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 0\\\\1 & 1 & 1 & 0\\\\1 & 1 & 1 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 1 & 1 & 0\\\\0 & 0 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(- y - z,y,z)$. Las variables libres $y$, $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "c",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}-2 & 1 & 1\\\\1 & -2 & 1\\\\1 & 1 & -2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}-2 & 1 & 1 & 0\\\\1 & -2 & 1 & 0\\\\1 & 1 & -2 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow - \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow - \\frac{2}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{2})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{3}{2})F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & -1 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(z,z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/mat_junio_2012.pdf",
    "original": 24,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 24 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-64",
    "num": 64,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2012 · Opción A · E3"
  },
  {
    "year": 2012,
    "conv": "Septiembre",
    "code": "Opción A · E3",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}a y + x - z=2\\\\a z + 2 x + y=0\\\\x + y - z=a + 1\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $a=1$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & a & -1\\\\2 & 1 & a\\\\1 & 1 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & a & -1 & 2\\\\2 & 1 & a & 0\\\\1 & 1 & -1 & a + 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(a - 1\\right) \\left(a + 2\\right)$.",
          "Para $a\\notin \\left\\{-2, 1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $a=-2$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{1}{5}F_{2}$; $F_{1}\\leftarrow F_{1}-(-2)F_{2}$; $F_{3}\\leftarrow F_{3}-(3)F_{2}$; $F_{3}\\leftarrow - \\frac{5}{3}F_{3}$; $F_{1}\\leftarrow F_{1}-(\\frac{2}{5})F_{3}$; $F_{2}\\leftarrow F_{2}-(- \\frac{4}{5})F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $a=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 2 & -2\\\\0 & 1 & -3 & 4\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- 2 \\left(z + 1\\right),3 z + 4,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & -1\\\\2 & 1 & 1\\\\1 & 1 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & -1 & 2\\\\2 & 1 & 1 & 0\\\\1 & 1 & -1 & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 2 & -2\\\\0 & 1 & -3 & 4\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(- 2 \\left(z + 1\\right),3 z + 4,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/mats_sept_2012.pdf",
    "original": 25,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 25 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-65",
    "num": 65,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2012 · Opción A · E3"
  },
  {
    "year": 2013,
    "conv": "Septiembre",
    "code": "Opción A · E1",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}m z + 3 x - y=0\\\\x + y=m\\\\m x + m z - 3 y=- 2 m\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $m$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $m=0$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}3 & -1 & m\\\\1 & 1 & 0\\\\m & -3 & m\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}3 & -1 & m & 0\\\\1 & 1 & 0 & m\\\\m & -3 & m & - 2 m\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- m \\left(m - 1\\right)$.",
          "Para $m\\notin \\left\\{0, 1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $m=0$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{3}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{3}{4}F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{3})F_{2}$; $F_{3}\\leftarrow F_{3}-(-3)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(0,0,z)$. Las variables libres $z$ recorren $\\mathbb R$.",
          "Si $m=1$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{3}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{3}{4}F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{3})F_{2}$; $F_{3}\\leftarrow F_{3}-(- \\frac{8}{3})F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & \\frac{1}{4} & \\frac{1}{4}\\\\0 & 1 & - \\frac{1}{4} & \\frac{3}{4}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- \\frac{z - 1}{4},\\frac{z + 3}{4},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}3 & -1 & 0\\\\1 & 1 & 0\\\\0 & -3 & 0\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}3 & -1 & 0 & 0\\\\1 & 1 & 0 & 0\\\\0 & -3 & 0 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{3}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{3}{4}F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{3})F_{2}$; $F_{3}\\leftarrow F_{3}-(-3)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(0,0,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/PAU/Matematicas II sept13.pdf",
    "original": 27,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 27 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-66",
    "num": 66,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2013 · Opción A · E1"
  },
  {
    "year": 2014,
    "conv": "Junio",
    "code": "Opción A · E1",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}m x + y=1\\\\m y + x=m\\\\2 m x + 2 y=m + 1\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $m$. Resolverlo cuando sea compatible.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}m & 1\\\\1 & m\\\\2 m & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}m & 1 & 1\\\\1 & m & m\\\\2 m & 2 & m + 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "Un menor no nulo es $$\\left(\\begin{matrix}m & 1\\\\1 & m\\end{matrix}\\right)$$, de determinante $\\left(m - 1\\right) \\left(m + 1\\right)$.",
          "Para $m\\notin \\left\\{-1, 1\\right\\}$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$. SI (sin solución).",
          "Si $m=-1$: Operaciones de Gauss: $F_{1}\\leftarrow -1F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(-2)F_{1}$; $F_{2}\\leftrightarrow F_{3}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & -1 & 0\\\\0 & 0 & 1\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=2$: SI (sin solución).",
          "Si $m=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & 1\\\\0 & 0 & 0\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$: SCI (infinitas soluciones).",
          "$(x,y)=(1 - y,y)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_junio_2014.pdf",
    "original": 28,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 28 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-67",
    "num": 67,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2014 · Opción A · E1"
  },
  {
    "year": 2014,
    "conv": "Septiembre",
    "code": "Opción B · E1",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}m x - y=1\\\\m y - x=1 - 2 m\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $m$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Hallar los valores de $m$ para los que alguna solución verifica $x=2$."
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}m & -1\\\\-1 & m\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}m & -1 & 1\\\\-1 & m & 1 - 2 m\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(m - 1\\right) \\left(m + 1\\right)$.",
          "Para $m\\notin \\left\\{-1, 1\\right\\}$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$. SCD (una solución).",
          "Si $m=-1$: Operaciones de Gauss: $F_{1}\\leftarrow -1F_{1}$; $F_{2}\\leftarrow F_{2}-(-1)F_{1}$; $F_{2}\\leftarrow \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & 0\\\\0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=2$: SI (sin solución).",
          "Si $m=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(-1)F_{1}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & -1 & 1\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$: SCI (infinitas soluciones).",
          "$(x,y)=(y + 1,y)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "La primera ecuación da $y=2m-1$. En la segunda: $-2+m(2m-1)=1-2m$, esto es, $2m^2+m-3=0$.",
          "Se obtiene $m=1$ o $m=-3/2$; ambos son válidos, con $y=1$ y $y=-4$, respectivamente."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/PAU/Matemáticas_II_sept_2014.pdf",
    "original": 30,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 30 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-68",
    "num": 68,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2014 · Opción B · E1"
  },
  {
    "year": 2015,
    "conv": "Junio",
    "code": "Opción B · E1",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}m y + x=-1\\\\- 2 m x + x - y=m\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $m$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver en los casos en que la solución no sea única."
      },
      {
        "letra": "c",
        "texto": "Hallar $m$ para que $x=-3$, $y=2$ sea solución."
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & m\\\\1 - 2 m & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & m & -1\\\\1 - 2 m & -1 & m\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(m - 1\\right) \\left(2 m + 1\\right)$.",
          "Para $m\\notin \\left\\{- \\frac{1}{2}, 1\\right\\}$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$. SCD (una solución).",
          "Si $m=- \\frac{1}{2}$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{2}\\leftarrow \\frac{2}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & - \\frac{1}{2} & 0\\\\0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=2$: SI (sin solución).",
          "Si $m=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(-1)F_{1}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & -1\\\\0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=1$: SCI (infinitas soluciones).",
          "$(x,y)=(- y - 1,y)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Para $m=-1/2$ no existe solución. Para $m=1$, las ecuaciones coinciden y $(x,y)=(-1-t,t)$, $t\\in\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "c",
        "pasos": [
          "La primera ecuación exige $-3+2m=-1$, así que $m=1$. La segunda se verifica para ese valor."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_jun_2015.pdf",
    "original": 31,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 31 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-69",
    "num": 69,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2015 · Opción B · E1"
  },
  {
    "year": 2015,
    "conv": "Septiembre",
    "code": "Opción A · E1",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}x + 2 y + 3 z=4\\\\a y + 3 y=0\\\\a z + 2 z=1\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $a$. Resolverlo cuando sea compatible.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 2 & 3\\\\0 & a + 3 & 0\\\\0 & 0 & a + 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 2 & 3 & 4\\\\0 & a + 3 & 0 & 0\\\\0 & 0 & a + 2 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(a + 2\\right) \\left(a + 3\\right)$.",
          "Para $a\\notin \\left\\{-3, -2\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Solución en ese caso: $(x,y,z)=(\\frac{4 a + 5}{a + 2},0,\\frac{1}{a + 2})$.",
          "Si $a=-3$: Operaciones de Gauss: $F_{2}\\leftrightarrow F_{3}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(3)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 2 & 0 & 7\\\\0 & 0 & 1 & -1\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(7 - 2 y,y,-1)$. Las variables libres $y$ recorren $\\mathbb R$.",
          "Si $a=-2$: Operaciones de Gauss: $F_{1}\\leftarrow F_{1}-(2)F_{2}$; $F_{1}\\leftarrow F_{1}-(4)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 3 & 0\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_sept_2015.pdf",
    "original": 32,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 32 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-70",
    "num": 70,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2015 · Opción A · E1"
  },
  {
    "year": 2016,
    "conv": "Junio",
    "code": "Opción B · E1",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}m z + x + y=2\\\\m y + x + z=2 m\\\\- m z + x + y=0\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $m$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $m=1$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & m\\\\1 & m & 1\\\\1 & 1 & - m\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & m & 2\\\\1 & m & 1 & 2 m\\\\1 & 1 & - m & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- 2 m \\left(m - 1\\right)$.",
          "Para $m\\notin \\left\\{0, 1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $m=0$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow - \\frac{1}{2}F_{3}$; $F_{2}\\leftarrow F_{2}-(2)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 1 & 0\\\\0 & 1 & -1 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $m=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftrightarrow F_{3}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & 0 & 1\\\\0 & 0 & 1 & 1\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(1 - y,y,1)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & 1 & 1\\\\1 & 1 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 2\\\\1 & 1 & 1 & 2\\\\1 & 1 & -1 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftrightarrow F_{3}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 1 & 0 & 1\\\\0 & 0 & 1 & 1\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(1 - y,y,1)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://compartetusclases.com/wp-content/uploads/2021/01/MatematicasII_junio_2016.pdf",
    "original": 34,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 34 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-71",
    "num": 71,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2016 · Opción B · E1"
  },
  {
    "year": 2016,
    "conv": "Septiembre",
    "code": "Opción A · E1",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}m x + y + z=0\\\\m y + m z=2\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $m$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $m=-1$.",
        "puntos": null
      },
      {
        "letra": "c",
        "texto": "Para $m=1$, añadir una ecuación para obtener un SCD y otra para obtener un SI."
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}m & 1 & 1\\\\0 & m & m\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}m & 1 & 1 & 0\\\\0 & m & m & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "Un menor no nulo es $$\\left(\\begin{matrix}m & 1\\\\0 & m\\end{matrix}\\right)$$, de determinante $m^{2}$.",
          "Para $m\\notin \\left\\{0\\right\\}$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$. SCI (infinitas soluciones).",
          "Si $m=0$: Operaciones de Gauss: $F_{2}\\leftarrow \\frac{1}{2}F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}0 & 1 & 1 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=1,\\quad\\operatorname{rg}A^*=2$: SI (sin solución)."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}-1 & 1 & 1\\\\0 & -1 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}-1 & 1 & 1 & 0\\\\0 & -1 & -1 & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow -1F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & -2\\\\0 & 1 & 1 & -2\\end{matrix}\\right)$$.",
          "$(x,y,z)=(-2,- z - 2,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "c",
        "pasos": [
          "Para $m=1$, $y+z=2$ y $x=-2$.",
          "Añadiendo $y=0$ se obtiene el SCD con solución $(-2,0,2)$. Añadiendo $x=0$ se obtiene un SI porque contradice $x=-2$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/MatematicasII_sept_2016.pdf",
    "original": 35,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 35 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-72",
    "num": 72,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2016 · Opción A · E1"
  },
  {
    "year": 2017,
    "conv": "Junio",
    "code": "Opción B E1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el siguiente sistema de ecuaciones según los valores del parámetro $\\lambda$:\n$$\\begin{cases} x + \\lambda y + \\lambda z = 1 \\\\ x + y + z = 1 \\\\ x + 2y + 4z = 2 \\end{cases}$$",
        "puntos": "1,25 puntos"
      },
      {
        "letra": "b",
        "texto": "Resolverlo para $\\lambda = 1$.",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & \\lambda & \\lambda\\\\1 & 1 & 1\\\\1 & 2 & 4\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & \\lambda & \\lambda & 1\\\\1 & 1 & 1 & 1\\\\1 & 2 & 4 & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- 2 \\left(\\lambda - 1\\right)$.",
          "Para $\\lambda\\notin \\left\\{1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $\\lambda=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftrightarrow F_{3}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -2 & 0\\\\0 & 1 & 3 & 1\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(2 z,1 - 3 z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & 1 & 1\\\\1 & 2 & 4\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 1\\\\1 & 1 & 1 & 1\\\\1 & 2 & 4 & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftrightarrow F_{3}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & -2 & 0\\\\0 & 1 & 3 & 1\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(2 z,1 - 3 z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/Matem%C3%A1ticas_Jun_2017.pdf",
    "original": 37,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 37 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-73",
    "num": 73,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2017 · Opción B E1"
  },
  {
    "year": 2017,
    "conv": "Septiembre",
    "code": "Opción B E1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir según los valores del parámetro $m$ el sistema de ecuaciones lineales $\\begin{cases} mx + y + z = 1 \\\\ x + y + 2z = 1 \\end{cases}$.",
        "puntos": "1,25 puntos"
      },
      {
        "letra": "b",
        "texto": "Resolverlo para $m = 1$.",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}m & 1 & 1\\\\1 & 1 & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}m & 1 & 1 & 1\\\\1 & 1 & 2 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "Un menor no nulo es $$\\left(\\begin{matrix}m & 1\\\\1 & 1\\end{matrix}\\right)$$, de determinante $m - 1$.",
          "Para todo $m\\in\\mathbb R$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$. SCI (infinitas soluciones)."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & 1 & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 1\\\\1 & 1 & 2 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 1 & 0 & 1\\\\0 & 0 & 1 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(1 - y,y,0)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/Matem%C3%A1ticas_II_Sept_2017.pdf",
    "original": 38,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 38 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-74",
    "num": 74,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2017 · Opción B E1"
  },
  {
    "year": 2017,
    "conv": "Modelo 0 (curso 2016-17)",
    "code": "Dosier 36",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $$\\begin{cases}x - y + z=1\\\\\\lambda y + 3 x=1\\\\\\lambda z + 4 x=2\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $\\lambda$.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver para $\\lambda=1$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & -1 & 1\\\\3 & \\lambda & 0\\\\4 & 0 & \\lambda\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & -1 & 1 & 1\\\\3 & \\lambda & 0 & 1\\\\4 & 0 & \\lambda & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\lambda \\left(\\lambda - 1\\right)$.",
          "Para $\\lambda\\notin \\left\\{0, 1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $\\lambda=0$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(3)F_{1}$; $F_{3}\\leftarrow F_{3}-(4)F_{1}$; $F_{2}\\leftarrow \\frac{1}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(4)F_{2}$; $F_{3}\\leftarrow \\frac{3}{2}F_{3}$; $F_{1}\\leftarrow F_{1}-(\\frac{1}{3})F_{3}$; $F_{2}\\leftarrow F_{2}-(- \\frac{2}{3})F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & -1 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $\\lambda=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(3)F_{1}$; $F_{3}\\leftarrow F_{3}-(4)F_{1}$; $F_{2}\\leftarrow \\frac{1}{4}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(4)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & \\frac{1}{4} & \\frac{1}{2}\\\\0 & 1 & - \\frac{3}{4} & - \\frac{1}{2}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- \\frac{z - 2}{4},\\frac{3 z - 2}{4},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & -1 & 1\\\\3 & 1 & 0\\\\4 & 0 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & -1 & 1 & 1\\\\3 & 1 & 0 & 1\\\\4 & 0 & 1 & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(3)F_{1}$; $F_{3}\\leftarrow F_{3}-(4)F_{1}$; $F_{2}\\leftarrow \\frac{1}{4}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(4)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & \\frac{1}{4} & \\frac{1}{2}\\\\0 & 1 & - \\frac{3}{4} & - \\frac{1}{2}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(- \\frac{z - 2}{4},\\frac{3 z - 2}{4},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/Matem%C3%A1ticas_Jun_2017.pdf",
    "original": 36,
    "nota": null,
    "tags": [],
    "tipo": "modelo",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-75",
    "num": 75,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Modelo 0 · Curso 2016-17"
  },
  {
    "year": 2018,
    "conv": "Junio",
    "code": "Opción A E1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema de ecuaciones lineales según los valores del parámetro $\\lambda$:\n$$\\begin{cases} \\lambda x + z = 1 \\\\ x + y + \\lambda z = 1 \\\\ x - y + z = 1 \\end{cases}$$",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "Resolverlo para $\\lambda = 1$.",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}\\lambda & 0 & 1\\\\1 & 1 & \\lambda\\\\1 & -1 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}\\lambda & 0 & 1 & 1\\\\1 & 1 & \\lambda & 1\\\\1 & -1 & 1 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(\\lambda - 1\\right) \\left(\\lambda + 2\\right)$.",
          "Para $\\lambda\\notin \\left\\{-2, 1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $\\lambda=-2$: Operaciones de Gauss: $F_{1}\\leftarrow - \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(-1)F_{2}$; $F_{3}\\leftarrow \\frac{1}{3}F_{3}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{2})F_{3}$; $F_{2}\\leftarrow F_{2}-(\\frac{3}{2})F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & - \\frac{1}{2} & 0\\\\0 & 1 & - \\frac{3}{2} & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $\\lambda=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(-1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 1 & 1\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(1 - z,0,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 0 & 1\\\\1 & 1 & 1\\\\1 & -1 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 0 & 1 & 1\\\\1 & 1 & 1 & 1\\\\1 & -1 & 1 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(-1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 1 & 1\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(1 - z,0,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_jun_2018.pdf",
    "original": 39,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 39 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-76",
    "num": 76,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2018 · Opción A E1"
  },
  {
    "year": 2019,
    "conv": "Junio",
    "code": "Opción A E1",
    "tema": "sistemas",
    "enunciado": "Dado el sistema de ecuaciones: $\\begin{pmatrix} 1 & 1 & m \\\\ 2 & 1 & 0 \\\\ 2 & 2 & 2 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 3 \\\\ 6 \\end{pmatrix}$.",
    "partes": [
      {
        "letra": "a",
        "texto": "Estudie la existencia y unicidad de soluciones según los valores del parámetro $m$.",
        "puntos": "1 punto"
      },
      {
        "letra": "b",
        "texto": "Resuelva el sistema de ecuaciones anterior para el caso $m = 2$.",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & m\\\\2 & 1 & 0\\\\2 & 2 & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & m & 4\\\\2 & 1 & 0 & 3\\\\2 & 2 & 2 & 6\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=2 \\left(m - 1\\right)$.",
          "Para $m\\notin \\left\\{1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $m=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow - \\frac{1}{2}F_{3}$; $F_{1}\\leftarrow F_{1}-(-1)F_{3}$; $F_{2}\\leftarrow F_{2}-(5)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & 2 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 2\\\\2 & 1 & 0\\\\2 & 2 & 2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 2 & 4\\\\2 & 1 & 0 & 3\\\\2 & 2 & 2 & 6\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow - \\frac{1}{2}F_{3}$; $F_{1}\\leftarrow F_{1}-(-2)F_{3}$; $F_{2}\\leftarrow F_{2}-(4)F_{3}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & 1\\\\0 & 1 & 0 & 1\\\\0 & 0 & 1 & 1\\end{matrix}\\right)$$.",
          "$(x,y,z)=(1,1,1)$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_junio_2019.pdf",
    "original": 41,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 41 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-77",
    "num": 77,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2019 · Opción A E1"
  },
  {
    "year": 2019,
    "conv": "Julio",
    "code": "Opción A E1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir según los valores del parámetro $m$ el sistema de ecuaciones lineales\n$$\\begin{cases} x + y - z = 1 \\\\ 2x + y + mz = 4 \\end{cases}$$",
        "puntos": "1 punto"
      },
      {
        "letra": "b",
        "texto": "Resolverlo para $m = 1$.",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & -1\\\\2 & 1 & m\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & -1 & 1\\\\2 & 1 & m & 4\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "Un menor no nulo es $$\\left(\\begin{matrix}1 & 1\\\\2 & 1\\end{matrix}\\right)$$, de determinante $-1$.",
          "Para todo $m\\in\\mathbb R$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$. SCI (infinitas soluciones)."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & -1\\\\2 & 1 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & -1 & 1\\\\2 & 1 & 1 & 4\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 2 & 3\\\\0 & 1 & -3 & -2\\end{matrix}\\right)$$.",
          "$(x,y,z)=(3 - 2 z,3 z - 2,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_julio_2019.pdf",
    "original": 42,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 42 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-78",
    "num": 78,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2019 · Opción A E1"
  },
  {
    "year": 2020,
    "conv": "Julio",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "Se considera el sistema de ecuaciones lineales: $\\begin{cases} x - y + az = 0 \\\\ x - z = 0 \\\\ 2x + ay - 2z = 0 \\end{cases}$",
    "partes": [
      {
        "letra": "a",
        "texto": "Estudie la existencia y número de soluciones según los valores del parámetro real $a$.",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "Resuélvalo, si es posible, para el valor del parámetro $a = -1$.",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & -1 & a\\\\1 & 0 & -1\\\\2 & a & -2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & -1 & a & 0\\\\1 & 0 & -1 & 0\\\\2 & a & -2 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=a \\left(a + 1\\right)$.",
          "Para $a\\notin \\left\\{-1, 0\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $a=-1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(z,0,z)$. Las variables libres $z$ recorren $\\mathbb R$.",
          "Si $a=0$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(2)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & -1 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(z,z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & -1 & -1\\\\1 & 0 & -1\\\\2 & -1 & -2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & -1 & -1 & 0\\\\1 & 0 & -1 & 0\\\\2 & -1 & -2 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(z,0,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_ebau_2020.pdf",
    "original": 43,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 43 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-79",
    "num": 79,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2020 · Problemas E1"
  },
  {
    "year": 2020,
    "conv": "Septiembre",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema de ecuaciones lineales según los valores del parámetro $\\lambda$:\n$$\\begin{cases} \\lambda x + y = 1 \\\\ x + \\lambda y + z = 2 \\\\ x + y + z = 2 \\end{cases}$$",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "Resolverlo para $\\lambda = 1$.",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}\\lambda & 1 & 0\\\\1 & \\lambda & 1\\\\1 & 1 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}\\lambda & 1 & 0 & 1\\\\1 & \\lambda & 1 & 2\\\\1 & 1 & 1 & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\lambda \\left(\\lambda - 1\\right)$.",
          "Para $\\lambda\\notin \\left\\{0, 1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $\\lambda=0$: Operaciones de Gauss: $F_{1}\\leftrightarrow F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$; $F_{3}\\leftarrow -1F_{3}$; $F_{1}\\leftarrow F_{1}-(2)F_{3}$; $F_{2}\\leftarrow F_{2}-(1)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 1 & 0\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $\\lambda=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 1 & 0 & 1\\\\0 & 0 & 1 & 1\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(1 - y,y,1)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 0\\\\1 & 1 & 1\\\\1 & 1 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 0 & 1\\\\1 & 1 & 1 & 2\\\\1 & 1 & 1 & 2\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 1 & 0 & 1\\\\0 & 0 & 1 & 1\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(1 - y,y,1)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_sept_2020.pdf",
    "original": 44,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 44 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-80",
    "num": 80,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Septiembre 2020 · Problemas E1"
  },
  {
    "year": 2021,
    "conv": "Junio",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir según los valores del parámetro $\\lambda$ el sistema de ecuaciones lineales siguiente:\n$$\\begin{cases} x - y + z = 0 \\\\ 2x + y - z = 0 \\\\ x + y + \\lambda z = 0 \\end{cases}$$",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "Resolverlo para $\\lambda = -1$.",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & -1 & 1\\\\2 & 1 & -1\\\\1 & 1 & \\lambda\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & -1 & 1 & 0\\\\2 & 1 & -1 & 0\\\\1 & 1 & \\lambda & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=3 \\left(\\lambda + 1\\right)$.",
          "Para $\\lambda\\notin \\left\\{-1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $\\lambda=-1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{1}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(2)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & -1 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(0,z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & -1 & 1\\\\2 & 1 & -1\\\\1 & 1 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & -1 & 1 & 0\\\\2 & 1 & -1 & 0\\\\1 & 1 & -1 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{1}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(2)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & -1 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(0,z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_ebau_junio_2021.pdf",
    "original": 45,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 45 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-81",
    "num": 81,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2021 · Problemas E1"
  },
  {
    "year": 2021,
    "conv": "Julio",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir según los valores del parámetro $\\lambda$ el sistema de ecuaciones lineales siguiente:\n$$\\begin{cases} x + y + z = 0 \\\\ x - \\lambda y = 1 \\\\ 2x + \\lambda z = 1 \\end{cases}$$",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "Resolverlo para $\\lambda = 1$.",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & - \\lambda & 0\\\\2 & 0 & \\lambda\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 0\\\\1 & - \\lambda & 0 & 1\\\\2 & 0 & \\lambda & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- \\lambda \\left(\\lambda - 1\\right)$.",
          "Para $\\lambda\\notin \\left\\{0, 1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $\\lambda=0$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-2)F_{2}$; $F_{3}\\leftarrow -1F_{3}$; $F_{1}\\leftarrow F_{1}-(1)F_{3}$; $F_{2}\\leftarrow F_{2}-(-1)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & 1 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $\\lambda=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-2)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & \\frac{1}{2} & \\frac{1}{2}\\\\0 & 1 & \\frac{1}{2} & - \\frac{1}{2}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- \\frac{z - 1}{2},- \\frac{z + 1}{2},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & -1 & 0\\\\2 & 0 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 0\\\\1 & -1 & 0 & 1\\\\2 & 0 & 1 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-2)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & \\frac{1}{2} & \\frac{1}{2}\\\\0 & 1 & \\frac{1}{2} & - \\frac{1}{2}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(- \\frac{z - 1}{2},- \\frac{z + 1}{2},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ebau_julio_2021.pdf",
    "original": 46,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 46 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-82",
    "num": 82,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2021 · Problemas E1"
  },
  {
    "year": 2022,
    "conv": "Junio",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "Dado el sistema $\\begin{cases} 2x + 2my - z = 0 \\\\ x + 2y + mz = 0 \\\\ x - my + mz = 0 \\end{cases}$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discuta el sistema el sistema según los distintos valores de $m$.",
        "puntos": "1 punto"
      },
      {
        "letra": "b",
        "texto": "Resuelva el sistema si $m = -2$.",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}2 & 2 m & -1\\\\1 & 2 & m\\\\1 & - m & m\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}2 & 2 m & -1 & 0\\\\1 & 2 & m & 0\\\\1 & - m & m & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(m + 2\\right) \\left(2 m + 1\\right)$.",
          "Para $m\\notin \\left\\{-2, - \\frac{1}{2}\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $m=-2$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{1}{4}F_{2}$; $F_{1}\\leftarrow F_{1}-(-2)F_{2}$; $F_{3}\\leftarrow F_{3}-(4)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & - \\frac{5}{4} & 0\\\\0 & 1 & - \\frac{3}{8} & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(\\frac{5 z}{4},\\frac{3 z}{8},z)$. Las variables libres $z$ recorren $\\mathbb R$.",
          "Si $m=- \\frac{1}{2}$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{2}{5}F_{2}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{2})F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & - \\frac{1}{2} & 0\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(\\frac{z}{2},0,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}2 & -4 & -1\\\\1 & 2 & -2\\\\1 & 2 & -2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}2 & -4 & -1 & 0\\\\1 & 2 & -2 & 0\\\\1 & 2 & -2 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow \\frac{1}{4}F_{2}$; $F_{1}\\leftarrow F_{1}-(-2)F_{2}$; $F_{3}\\leftarrow F_{3}-(4)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & - \\frac{5}{4} & 0\\\\0 & 1 & - \\frac{3}{8} & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(\\frac{5 z}{4},\\frac{3 z}{8},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ebau_junio_2022.pdf",
    "original": 47,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 47 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-83",
    "num": 83,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2022 · Problemas E1"
  },
  {
    "year": 2022,
    "conv": "Julio",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Discuta según los valores del parámetro $m$ el sistema de ecuaciones lineales:\n$$\\begin{cases} x + y + mz = 4 \\\\ 2x - y + 2z = 3 \\\\ x - 2y + z = 0 \\end{cases}$$",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "Resuélvalo para $m = 2$.",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & m\\\\2 & -1 & 2\\\\1 & -2 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & m & 4\\\\2 & -1 & 2 & 3\\\\1 & -2 & 1 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- 3 \\left(m - 1\\right)$.",
          "Para $m\\notin \\left\\{1\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $m=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-3)F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{7}{3})F_{3}$; $F_{2}\\leftarrow F_{2}-(\\frac{5}{3})F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 1 & 0\\\\0 & 1 & 0 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 2\\\\2 & -1 & 2\\\\1 & -2 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 2 & 4\\\\2 & -1 & 2 & 3\\\\1 & -2 & 1 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-3)F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{4}{3})F_{3}$; $F_{2}\\leftarrow F_{2}-(\\frac{2}{3})F_{3}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & 1\\\\0 & 1 & 0 & 1\\\\0 & 0 & 1 & 1\\end{matrix}\\right)$$.",
          "$(x,y,z)=(1,1,1)$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ebau_julio_2022.pdf",
    "original": 48,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 48 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-84",
    "num": 84,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2022 · Problemas E1"
  },
  {
    "year": 2023,
    "conv": "Junio",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "Calcular $\\lambda$ y $\\mu$ para que el sistema de ecuaciones lineales $\\begin{cases} x + 2y + z = \\mu \\\\ \\lambda x + y = 1 \\\\ y + \\lambda z = -1 \\end{cases}$ tenga infinitas soluciones.",
    "partes": [],
    "solucion": [
      {
        "letra": "",
        "pasos": [
          "$\\det A=-2\\lambda(\\lambda-1)$. Solo puede haber infinitas soluciones para $\\lambda=0$ o $\\lambda=1$.",
          "Si $\\lambda=0$, las dos últimas ecuaciones exigen a la vez $y=1$ e $y=-1$: SI para todo $\\mu$.",
          "Si $\\lambda=1$, las ecuaciones son $x+2y+z=\\mu$, $x+y=1$, $y+z=-1$. La primera es suma de las otras dos solo cuando $\\mu=0$.",
          "Para $\\lambda=1,\\mu=0$, ambos rangos son 2: SCI. Soluciones $(x,y,z)=(1-t,t,-1-t)$, $t\\in\\mathbb R$."
        ],
        "resultado": "$\\lambda=1,\\quad\\mu=0$"
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_ebau_junio_2023.pdf",
    "original": 49,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 49 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-85",
    "num": 85,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2023 · Problemas E1"
  },
  {
    "year": 2023,
    "conv": "Julio",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Obtener todas las soluciones del sistema $\\begin{cases} x + y + z = 1 \\\\ x + 2y - z = 3 \\end{cases}$",
        "puntos": "1 punto"
      },
      {
        "letra": "b",
        "texto": "Determinar todos los $a, b \\in \\mathbb{R}$ para que $x = 5$, $y = -2$, $z = -2$ sea solución del sistema $\\begin{cases} x + y + z = 1 \\\\ x + 2y - z = 3 \\\\ ax + 2ay + bz = b \\end{cases}$. ¿Para cuáles de esos valores la solución del sistema es única?",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & 1\\\\1 & 2 & -1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & 1 & 1\\\\1 & 2 & -1 & 3\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 3 & -1\\\\0 & 1 & -2 & 2\\end{matrix}\\right)$$.",
          "$(x,y,z)=(- 3 z - 1,2 \\left(z + 1\\right),z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Sustituir $(5,-2,-2)$ en la tercera ecuación da $5a-4a-2b=b$, es decir, $a=3b$. Las dos primeras ya se cumplen.",
          "El determinante de la matriz ampliada de coeficientes del sistema $3\\times3$ es $b-a$. Bajo la condición $a=3b$, vale $-2b$.",
          "La solución es única si $b\\ne0$ y $a=3b$. Para $a=b=0$, la tercera ecuación es $0=0$ y hay infinitas soluciones."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ebau_julio_2023.pdf",
    "original": 50,
    "nota": null,
    "tags": [],
    "referenciaDosier": "Ejercicio 50 de las fotografías",
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-86",
    "num": 86,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2023 · Problemas E1"
  },
  {
    "year": 2024,
    "conv": "Junio (fase general)",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema de ecuaciones lineales según los valores del parámetro $a \\in \\mathbb{R}$:\n$$\\begin{cases} x + \\dfrac{y}{2} + z = 0 \\\\ 2ax + y = 0 \\\\ 2x + y + az = 0 \\end{cases}.$$",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "Resolverlo para $a = 1$.",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & \\frac{1}{2} & 1\\\\2 a & 1 & 0\\\\2 & 1 & a\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & \\frac{1}{2} & 1 & 0\\\\2 a & 1 & 0 & 0\\\\2 & 1 & a & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=- \\left(a - 2\\right) \\left(a - 1\\right)$.",
          "Para $a\\notin \\left\\{1, 2\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $a=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & \\frac{1}{2} & 0 & 0\\\\0 & 0 & 1 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- \\frac{y}{2},y,0)$. Las variables libres $y$ recorren $\\mathbb R$.",
          "Si $a=2$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(4)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{1}{2})F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & 4 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(z,- 4 z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & \\frac{1}{2} & 1\\\\2 & 1 & 0\\\\2 & 1 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & \\frac{1}{2} & 1 & 0\\\\2 & 1 & 0 & 0\\\\2 & 1 & 1 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(2)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(-1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & \\frac{1}{2} & 0 & 0\\\\0 & 0 & 1 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(- \\frac{y}{2},y,0)$. Las variables libres $y$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_fase_general_ebau_junio_2024.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-87",
    "num": 87,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio (fase general) 2024 · Problemas E1"
  },
  {
    "year": 2024,
    "conv": "Junio (mejora de nota)",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "Dado el sistema $\\begin{cases} 3x + 2y - z = 1 \\\\ x - y + 2z = 3 \\\\ mx + 5y - 4z = -1 \\end{cases}$",
    "partes": [
      {
        "letra": "a",
        "texto": "Estudiar el sistema en función del parámetro $m \\in \\mathbb{R}$.",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "Resolverlo cuando sea compatible indeterminado.",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}3 & 2 & -1\\\\1 & -1 & 2\\\\m & 5 & -4\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}3 & 2 & -1 & 1\\\\1 & -1 & 2 & 3\\\\m & 5 & -4 & -1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=3 \\left(m - 5\\right)$.",
          "Para $m\\notin \\left\\{5\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $m=5$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{3}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(5)F_{1}$; $F_{2}\\leftarrow - \\frac{3}{5}F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{2}{3})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{5}{3})F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & \\frac{3}{5} & \\frac{7}{5}\\\\0 & 1 & - \\frac{7}{5} & - \\frac{8}{5}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- \\frac{3 z - 7}{5},\\frac{7 z - 8}{5},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}3 & 2 & -1\\\\1 & -1 & 2\\\\5 & 5 & -4\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}3 & 2 & -1 & 1\\\\1 & -1 & 2 & 3\\\\5 & 5 & -4 & -1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{3}F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{3}\\leftarrow F_{3}-(5)F_{1}$; $F_{2}\\leftarrow - \\frac{3}{5}F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{2}{3})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{5}{3})F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & \\frac{3}{5} & \\frac{7}{5}\\\\0 & 1 & - \\frac{7}{5} & - \\frac{8}{5}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(- \\frac{3 z - 7}{5},\\frac{7 z - 8}{5},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_fase_mejora_nota_ebau_junio_2024.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-88",
    "num": 88,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio (mejora de nota) 2024 · Problemas E1"
  },
  {
    "year": 2024,
    "conv": "Julio (fase general)",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir según los valores del parámetro $\\lambda$ el siguiente sistema: $\\begin{cases} \\lambda x + y - z = 1 \\\\ -x + y + 2z = 0 \\\\ 2y + \\lambda z = 1 \\end{cases}$",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "Resolverlo para $\\lambda = 1$.",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}\\lambda & 1 & -1\\\\-1 & 1 & 2\\\\0 & 2 & \\lambda\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}\\lambda & 1 & -1 & 1\\\\-1 & 1 & 2 & 0\\\\0 & 2 & \\lambda & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(\\lambda - 2\\right) \\left(\\lambda - 1\\right)$.",
          "Para $\\lambda\\notin \\left\\{1, 2\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $\\lambda=1$: Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(-1)F_{1}$; $F_{2}\\leftarrow \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(2)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & - \\frac{3}{2} & \\frac{1}{2}\\\\0 & 1 & \\frac{1}{2} & \\frac{1}{2}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(\\frac{3 z + 1}{2},- \\frac{z - 1}{2},z)$. Las variables libres $z$ recorren $\\mathbb R$.",
          "Si $\\lambda=2$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(-1)F_{1}$; $F_{2}\\leftarrow \\frac{2}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{1}{2})F_{2}$; $F_{3}\\leftarrow F_{3}-(2)F_{2}$; $F_{3}\\leftarrow 3F_{3}$; $F_{1}\\leftarrow F_{1}-(\\frac{1}{3})F_{3}$; $F_{2}\\leftarrow F_{2}-(\\frac{1}{3})F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & 1 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución)."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & 1 & -1\\\\-1 & 1 & 2\\\\0 & 2 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & 1 & -1 & 1\\\\-1 & 1 & 2 & 0\\\\0 & 2 & 1 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(-1)F_{1}$; $F_{2}\\leftarrow \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{3}\\leftarrow F_{3}-(2)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & - \\frac{3}{2} & \\frac{1}{2}\\\\0 & 1 & \\frac{1}{2} & \\frac{1}{2}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(\\frac{3 z + 1}{2},- \\frac{z - 1}{2},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_fase_general_ebau_julio_2024.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-89",
    "num": 89,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio (fase general) 2024 · Problemas E1"
  },
  {
    "year": 2024,
    "conv": "Julio (mejora de nota)",
    "code": "Problemas E1",
    "tema": "sistemas",
    "enunciado": "Dado el siguiente sistema: $\\begin{cases} ax + y + z = a \\\\ (a+1)x + y - az = 0 \\\\ x + (a+1)y = 0 \\end{cases}$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según el valor del parámetro $a$.",
        "puntos": "1,2 puntos"
      },
      {
        "letra": "b",
        "texto": "Resolver si $a = 0$.",
        "puntos": "0,8 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}a & 1 & 1\\\\a + 1 & 1 & - a\\\\1 & a + 1 & 0\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}a & 1 & 1 & a\\\\a + 1 & 1 & - a & 0\\\\1 & a + 1 & 0 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=a \\left(a + 1\\right)^{2}$.",
          "Para $a\\notin \\left\\{-1, 0\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $a=-1$: Operaciones de Gauss: $F_{1}\\leftarrow -1F_{1}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{2}$; $F_{3}\\leftarrow -1F_{3}$; $F_{1}\\leftarrow F_{1}-(1)F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & 1 & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $a=0$: Operaciones de Gauss: $F_{1}\\leftrightarrow F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & 1 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(z,- z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}0 & 1 & 1\\\\1 & 1 & 0\\\\1 & 1 & 0\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}0 & 1 & 1 & 0\\\\1 & 1 & 0 & 0\\\\1 & 1 & 0 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{1}\\leftrightarrow F_{2}$; $F_{3}\\leftarrow F_{3}-(1)F_{1}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & -1 & 0\\\\0 & 1 & 1 & 0\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(z,- z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_fase_mejora_nota_ebau_julio_2024.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-90",
    "num": 90,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio (mejora de nota) 2024 · Problemas E1"
  },
  {
    "year": 2025,
    "conv": "Junio",
    "code": "1A",
    "tema": "sistemas",
    "enunciado": "Considera el sistema, con $m\\in\\mathbb R$:\n$$\\begin{cases}mx + 2y + z = 1\\\\ 2x + my + z = m\\\\ 5x + 2y + z = 1\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema según los valores de $m$, indicando el número de soluciones en cada caso.",
        "puntos": null
      },
      {
        "letra": "b",
        "texto": "Resolver, razonadamente, el sistema para $m = 3$.",
        "puntos": null
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}m & 2 & 1\\\\2 & m & 1\\\\5 & 2 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}m & 2 & 1 & 1\\\\2 & m & 1 & m\\\\5 & 2 & 1 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(m - 5\\right) \\left(m - 2\\right)$.",
          "Para $m\\notin \\left\\{2, 5\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $m=2$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{2}F_{1}$; $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(5)F_{1}$; $F_{2}\\leftrightarrow F_{3}$; $F_{2}\\leftarrow - \\frac{1}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$; $F_{2}\\leftarrow F_{2}-(\\frac{1}{2})F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & \\frac{1}{2} & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $m=5$: Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{5}F_{1}$; $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(5)F_{1}$; $F_{2}\\leftarrow \\frac{5}{21}F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{2}{5})F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & \\frac{1}{7} & - \\frac{5}{21}\\\\0 & 1 & \\frac{1}{7} & \\frac{23}{21}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- \\frac{3 z + 5}{21},- \\frac{3 z - 23}{21},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}3 & 2 & 1\\\\2 & 3 & 1\\\\5 & 2 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}3 & 2 & 1 & 1\\\\2 & 3 & 1 & 3\\\\5 & 2 & 1 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow \\frac{1}{3}F_{1}$; $F_{2}\\leftarrow F_{2}-(2)F_{1}$; $F_{3}\\leftarrow F_{3}-(5)F_{1}$; $F_{2}\\leftarrow \\frac{3}{5}F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{2}{3})F_{2}$; $F_{3}\\leftarrow F_{3}-(- \\frac{4}{3})F_{2}$; $F_{3}\\leftarrow - \\frac{5}{2}F_{3}$; $F_{1}\\leftarrow F_{1}-(\\frac{1}{5})F_{3}$; $F_{2}\\leftarrow F_{2}-(\\frac{1}{5})F_{3}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & 0 & 2\\\\0 & 0 & 1 & -3\\end{matrix}\\right)$$.",
          "$(x,y,z)=(0,2,-3)$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_pau_junio_2025.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-91",
    "num": 91,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2025 · 1A"
  },
  {
    "year": 2025,
    "conv": "Julio",
    "code": "Apartado 1 Problema 1",
    "tema": "sistemas",
    "enunciado": "",
    "partes": [
      {
        "letra": "a",
        "texto": "Dado $k \\in \\mathbb{R}$, se considera el sistema de ecuaciones\n$$\\begin{cases} kx - y - z = 1 \\\\ x + ky + 2kz = k \\end{cases}.$$\nDiscutir el sistema según los valores del parámetro $k \\in \\mathbb{R}$ y resolverlo para $k = -1$.",
        "puntos": "1,5 puntos"
      },
      {
        "letra": "b",
        "texto": "Sea $A$ una matriz cuadrada que verifica $A^2 = I + 3A$, donde $I$ denota la matriz identidad. Demostrar que el determinante de $A$ no es cero y expresar $A^{-1}$ en función de $A$ y de $I$.",
        "puntos": "1 punto"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}k & -1 & -1\\\\1 & k & 2 k\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}k & -1 & -1 & 1\\\\1 & k & 2 k & k\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "Un menor no nulo es $$\\left(\\begin{matrix}k & -1\\\\1 & k\\end{matrix}\\right)$$, de determinante $k^{2} + 1$.",
          "Para todo $k\\in\\mathbb R$: $\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$. SCI (infinitas soluciones).",
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}-1 & -1 & -1\\\\1 & -1 & -2\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}-1 & -1 & -1 & 1\\\\1 & -1 & -2 & -1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow -1F_{1}$; $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{2}\\leftarrow - \\frac{1}{2}F_{2}$; $F_{1}\\leftarrow F_{1}-(1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & - \\frac{1}{2} & -1\\\\0 & 1 & \\frac{3}{2} & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(\\frac{z - 2}{2},- \\frac{3 z}{2},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "$A^2-3A=I$, es decir, $A(A-3I)=(A-3I)A=I$.",
          "Por tanto, $A$ tiene inversa, $\\det A\\ne0$ y $A^{-1}=A-3I$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_ii_pau_julio_2025.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-92",
    "num": 92,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2025 · Apartado 1 Problema 1"
  },
  {
    "year": 2026,
    "conv": "Junio",
    "code": "1A",
    "tema": "sistemas",
    "enunciado": "Considerar el siguiente sistema de ecuaciones, donde $m\\in\\mathbb R$:\n$$\\begin{cases}(m-10)x - 2y - z = -1\\\\ 7x + (m+2)y + 2z = m+1\\\\ 5x + 2y + z = 1\\end{cases}$$",
    "partes": [
      {
        "letra": "a",
        "texto": "Discutir el sistema de ecuaciones según los valores del parámetro $m$.",
        "puntos": "1,5"
      },
      {
        "letra": "b",
        "texto": "Resolver, razonadamente, el sistema de ecuaciones para $m = 3$.",
        "puntos": "1"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}m - 10 & -2 & -1\\\\7 & m + 2 & 2\\\\5 & 2 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}m - 10 & -2 & -1 & -1\\\\7 & m + 2 & 2 & m + 1\\\\5 & 2 & 1 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\det A=\\left(m - 5\\right) \\left(m - 2\\right)$.",
          "Para $m\\notin \\left\\{2, 5\\right\\}$: $\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$. SCD (una solución).",
          "Si $m=2$: Operaciones de Gauss: $F_{1}\\leftarrow - \\frac{1}{8}F_{1}$; $F_{2}\\leftarrow F_{2}-(7)F_{1}$; $F_{3}\\leftarrow F_{3}-(5)F_{1}$; $F_{2}\\leftarrow \\frac{4}{9}F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{1}{4})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{3}{4})F_{2}$; $F_{3}\\leftarrow -3F_{3}$; $F_{1}\\leftarrow F_{1}-(- \\frac{1}{9})F_{3}$; $F_{2}\\leftarrow F_{2}-(\\frac{17}{18})F_{3}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & \\frac{1}{2} & 0\\\\0 & 0 & 0 & 1\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=3$: SI (sin solución).",
          "Si $m=5$: Operaciones de Gauss: $F_{1}\\leftarrow - \\frac{1}{5}F_{1}$; $F_{2}\\leftarrow F_{2}-(7)F_{1}$; $F_{3}\\leftarrow F_{3}-(5)F_{1}$; $F_{2}\\leftarrow \\frac{5}{21}F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{2}{5})F_{2}$.",
          "La reducida de la ampliada es $$\\left(\\begin{matrix}1 & 0 & \\frac{1}{7} & - \\frac{5}{21}\\\\0 & 1 & \\frac{1}{7} & \\frac{23}{21}\\\\0 & 0 & 0 & 0\\end{matrix}\\right)$$.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$: SCI (infinitas soluciones).",
          "$(x,y,z)=(- \\frac{3 z + 5}{21},- \\frac{3 z - 23}{21},z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}-7 & -2 & -1\\\\7 & 5 & 2\\\\5 & 2 & 1\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}-7 & -2 & -1 & -1\\\\7 & 5 & 2 & 4\\\\5 & 2 & 1 & 1\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=3,\\quad\\operatorname{rg}A^*=3$.",
          "Operaciones de Gauss: $F_{1}\\leftarrow - \\frac{1}{7}F_{1}$; $F_{2}\\leftarrow F_{2}-(7)F_{1}$; $F_{3}\\leftarrow F_{3}-(5)F_{1}$; $F_{2}\\leftarrow \\frac{1}{3}F_{2}$; $F_{1}\\leftarrow F_{1}-(\\frac{2}{7})F_{2}$; $F_{3}\\leftarrow F_{3}-(\\frac{4}{7})F_{2}$; $F_{3}\\leftarrow \\frac{21}{2}F_{3}$; $F_{1}\\leftarrow F_{1}-(\\frac{1}{21})F_{3}$; $F_{2}\\leftarrow F_{2}-(\\frac{1}{3})F_{3}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & 0 & 0\\\\0 & 1 & 0 & 2\\\\0 & 0 & 1 & -3\\end{matrix}\\right)$$.",
          "$(x,y,z)=(0,2,-3)$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_pau_junio_2026_0.pdf",
    "original": null,
    "nota": null,
    "tags": [],
    "idea": "Separar los valores excepcionales del parámetro y aplicar Rouché-Frobenius a la matriz de coeficientes y a la ampliada.",
    "debiles": [
      "Confundir el parámetro del enunciado con los parámetros libres de la solución.",
      "Decidir SCI o SI solo a partir de un determinante nulo.",
      "Olvidar comparar el rango con el número de incógnitas."
    ],
    "id": "alg-93",
    "num": 93,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Junio 2026 · 1A"
  },
  {
    "year": 2018,
    "conv": "Julio",
    "code": "Opción A E1",
    "tema": "modelizacion",
    "enunciado": "Tres números $x, y, z$ cumplen lo siguiente:\n- El primero de ellos, $x$, es la suma de los otros dos.\n- El segundo, $y$, es la mitad del primero más el triple del tercero.",
    "partes": [
      {
        "letra": "a",
        "texto": "Demostrar que hay infinitos números que cumplen estas condiciones, encontrando una expresión general de la solución.",
        "puntos": "1,5 puntos"
      },
      {
        "letra": "b",
        "texto": "Encontrar tres números concretos que cumplan estas condiciones.",
        "puntos": "0,5 puntos"
      }
    ],
    "solucion": [
      {
        "letra": "a",
        "pasos": [
          "Las condiciones dan $x-y-z=0$ y $x-2y+6z=0$.",
          "Escribimos la matriz de coeficientes y la ampliada: $$A=\\left(\\begin{matrix}1 & -1 & -1\\\\1 & -2 & 6\\end{matrix}\\right)$$, $$A^*=\\left(\\begin{matrix}1 & -1 & -1 & 0\\\\1 & -2 & 6 & 0\\end{matrix}\\right)$$.",
          "Por Rouché-Frobenius: si los rangos difieren, SI; si coinciden y valen el número de incógnitas, SCD; si coinciden y son menores, SCI.",
          "$\\operatorname{rg}A=2,\\quad\\operatorname{rg}A^*=2$.",
          "Operaciones de Gauss: $F_{2}\\leftarrow F_{2}-(1)F_{1}$; $F_{2}\\leftarrow -1F_{2}$; $F_{1}\\leftarrow F_{1}-(-1)F_{2}$.",
          "$$\\operatorname{rref}(A^*)=\\left(\\begin{matrix}1 & 0 & -8 & 0\\\\0 & 1 & -7 & 0\\end{matrix}\\right)$$.",
          "$(x,y,z)=(8 z,7 z,z)$. Las variables libres $z$ recorren $\\mathbb R$."
        ],
        "resultado": null
      },
      {
        "letra": "b",
        "pasos": [
          "Tomando $z=1$ se obtiene $(x,y,z)=(8,7,1)$. Comprobación: $8=7+1$ y $7=8/2+3$."
        ],
        "resultado": null
      }
    ],
    "url": "https://usal.es/files/acceso/matematicas_julio_2018.pdf",
    "original": 40,
    "nota": "La convocatoria extraordinaria de 2018 fue en julio; en la fotografía figura septiembre.",
    "tags": [],
    "referenciaDosier": "Ejercicio 40 de las fotografías",
    "idea": "Traducir cada condición a una ecuación lineal y comprobar la solución en el enunciado.",
    "debiles": [
      "Comprobar las dimensiones y los signos.",
      "Justificar las propiedades utilizadas y verificar el resultado."
    ],
    "id": "alg-94",
    "num": 94,
    "serie": "alg",
    "bloque": "algebra",
    "fuente": "Julio 2018 · Opción A E1"
  }
]);
})();

# Servidor y panel del profesor de la Práctica

La sección **Práctica** de la web (40 ejercicios de límites con L'Hôpital, derivadas compuestas, puntos críticos y puntos de inflexión) guarda cada intento de cada alumno en un **repositorio privado de GitHub**. Tú los consultas en el **panel del profesor** de la propia web: `…/MatematicasII-PAU/#/profesor`.

```
Web pública (GitHub Pages)  ──►  Cloudflare Worker (guarda la clave)  ──►  Repositorio PRIVADO de GitHub
alumno: código anónimo           comprueba códigos y tu contraseña         alumnos.json
profesor: usuario + contraseña                                              resultados/<CÓDIGO>.json
```

¿Por qué un intermediario? Para escribir en GitHub hace falta una clave (token). Si estuviera en la web pública, cualquiera podría leerla y modificar o borrar tus repositorios. El Worker la guarda en secreto, igual que tu contraseña de profesor.

- En la web pública **no hay nombres ni DNI**: cada alumno entra con un código anónimo de 4 caracteres.
- La lista código → nombre y primer apellido está solo en el repositorio privado y en tu carpeta `privado/`, que no se sube.

## Puesta en marcha (una sola vez, unos 20 minutos)

### 1. Repositorio privado para los datos

1. En GitHub: **New repository** → nombre `practica-mates2-datos` → marca **Private** → *Create repository*.
2. *Add file → Upload files* → sube `privado/alumnos.json` (está en tu copia local de la web) → *Commit changes*.

### 2. Clave de GitHub solo para ese repositorio

1. En GitHub: tu foto → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Nombre: `practica-mates2`. Caducidad: la que quieras (por ejemplo, hasta final de curso; apúntate la fecha).
3. *Repository access*: **Only select repositories** → `practica-mates2-datos`.
4. *Permissions → Repository permissions → Contents*: **Read and write**. Nada más.
5. *Generate token* y **copia la clave** (solo se muestra una vez).

### 3. Cloudflare Worker (gratuito)

1. Crea una cuenta en [dash.cloudflare.com](https://dash.cloudflare.com) si no la tienes.
2. **Workers & Pages → Create → Create Worker** → nombre `practica-mates2` → *Deploy*.
3. *Edit code*: borra todo, pega el contenido de [`worker.js`](worker.js) y pulsa *Deploy*.
4. En el Worker: **Settings → Variables and Secrets → Add**. Crea estas seis:

   | Nombre | Tipo | Valor |
   |---|---|---|
   | `REPO` | Text | `josejmaruce/practica-mates2-datos` |
   | `ORIGENES` | Text | `https://josejmaruce.github.io` |
   | `GITHUB_TOKEN` | Secret | la clave del paso 2 |
   | `PROF_USUARIO` | Secret | `josej.maruce` |
   | `PROF_PASSWORD` | Secret | tu contraseña del panel |
   | `TOKEN_SECRET` | Secret | una cadena larga al azar (40 caracteres o más, de un generador de contraseñas) |

5. *Deploy* otra vez y copia la dirección del Worker: `https://practica-mates2.<tu-subdominio>.workers.dev`.

### 4. Conectar la web

1. En `data/config.js`, pega esa dirección en `practicaURL`.
2. Sube en `index.html` el número `?v=…` de `config.js` (como indica el README).
3. Sube el cambio a GitHub (rama `main`).

### 5. Probar

1. Entra en `…/#/practica` con tu código de pruebas (fila *José Jacinto Martínez* de `privado/codigos-alumnos.csv`) y resuelve un par de ejercicios.
2. Entra en `…/#/profesor` con tu usuario y contraseña: deberías verte en la tabla.
3. En el repositorio privado aparecerá `resultados/<tu código>.json`.

## El panel del profesor

- **Toda la clase:** una tabla con cada alumno (nombre y primer apellido):
  - última actividad y número de conexiones;
  - ejercicios terminados, con una barra de colores;
  - bien al 1.er intento, bien al 2.º y fallados;
  - % de acierto y el tema con más fallos.

  Debajo tienes el avance de la clase por temas y los 10 ejercicios que más cuestan. El botón **Descargar CSV** baja todos los intentos para abrirlos en Excel.
- **Un alumno** (pulsando su nombre):
  - sus estadísticas, el avance por temas y la evolución por días;
  - todas sus conexiones y los intentos de cada día;
  - **ejercicio a ejercicio**: el enunciado concreto que le tocó, cada intento con fecha y hora, lo que escribió (tal cual y cómo se interpretó), la respuesta correcta, la pista y la resolución. Puedes filtrar por fallados, bien al 2.º intento, pendientes…

La sesión del profesor dura 8 horas y se cierra al cerrar la pestaña.

## Ejercicios distintos para cada alumno

Cada uno de los 40 ejercicios es una plantilla con al menos 24 versiones (mismos pasos y dificultad, otros números). A cada alumno le corresponde la versión según su **posición en `alumnos.json`**. Con 24 alumnos o menos, nunca coinciden dos en el mismo ejercicio. Por eso:

- **Para dar de alta a un alumno**, añádelo **al final** de `alumnos.json`, con un código nuevo de 4 caracteres (letras y números, sin O, I, L, 0 ni 1).
- **No borres ni reordenes filas**: cambiaría la versión de los alumnos que van detrás. Para quitar el acceso a alguien, cambia su código por otro que nadie conozca (por ejemplo `BAJA1`).
- **Para que un alumno empiece de cero**, borra `resultados/<SU CÓDIGO>.json` en el repositorio privado.

## Seguridad y límites

- **Contraseña del panel:** una contraseña de 4 cifras es fácil de adivinar. El Worker bloquea una dirección tras 20 intentos fallidos en 10 minutos, pero es mejor una contraseña larga. Puedes cambiarla cuando quieras en el secreto `PROF_PASSWORD`.
- **Caducidad de la clave:** si la clave de GitHub caduca, dejarán de guardarse resultados. Crea otra (paso 2) y actualiza `GITHUB_TOKEN`.
- **Historial completo:** cada respuesta queda como un *commit* en el repositorio privado.
- **Capacidad:** el plan gratuito de Cloudflare (100 000 peticiones al día) y el límite de GitHub (5000 operaciones por hora) sobran para una clase.
- **Soluciones visibles en el código:** las soluciones se calculan en el navegador, así que un alumno con conocimientos podría verlas en el código de la web. Sirve para practicar, no para un examen.

## Comprobar los ejercicios tras un cambio

Los ejercicios están en `data/practica/ejercicios.js`. Tras cualquier cambio, ejecuta:

```bash
node scripts/probar-practica.js
```

Comprueba numéricamente todas las versiones de las 40 plantillas, que el corrector acepta la solución y rechaza respuestas erróneas, y que no se repiten versiones entre alumnos. Una vez que el alumnado ha empezado, no cambies los parámetros ni el orden de una plantilla: cambiaría lo que tiene asignado cada uno.

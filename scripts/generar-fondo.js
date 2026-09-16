// Genera assets/img/fondo.svg: una superficie curva de puntos vista en perspectiva.
// Al ser vectorial se ve nítida en cualquier pantalla.
// Uso: node scripts/generar-fondo.js
const fs = require('fs');
const path = require('path');

const W = 1600, H = 1000;
const horizonte = 470;     // altura en pantalla de las filas más lejanas
const F = 900;             // distancia focal
const altura = 2.2;        // altura de la cámara sobre la superficie
const curvatura = 0.035;    // cuánto suben los bordes de la superficie

const r2 = n => Math.round(n * 10) / 10;
const puntos = [];

// Filas de lejos (z grande) a cerca (z pequeño); separación creciente hacia delante.
const filas = [];
for (let z = 13; z > 1.6; z -= 0.55 * Math.pow(z / 13, 0.9)) filas.push(z);

filas.forEach((z, i) => {
  const cercania = i / (filas.length - 1);                  // 0 lejos, 1 cerca
  const radio = 2.5 - 1.2 * cercania;                        // más gruesos al fondo
  const opacidad = 0.78 - 0.62 * Math.pow(cercania, 1.2);   // se desvanecen hacia delante
  for (let x = -8; x <= 8.0001; x += 0.16) {
    const y = curvatura * x * x;
    const sx = W / 2 + (F * x) / z;
    const sy = horizonte + (F * (altura - y)) / z - (F * altura) / 13;
    if (sx < -10 || sx > W + 10 || sy < horizonte - 140 || sy > H + 10) continue;
    puntos.push(`<circle cx="${r2(sx)}" cy="${r2(sy)}" r="${r2(radio)}" fill-opacity="${Math.round(opacidad * 100) / 100}"/>`);
  }
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="luz" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFFFFF"/>
    <stop offset="0.3" stop-color="#F7F7F7"/>
    <stop offset="0.46" stop-color="#DDDDDD"/>
    <stop offset="0.62" stop-color="#F2F2F2"/>
    <stop offset="1" stop-color="#FFFFFF"/>
  </linearGradient>
  <radialGradient id="brillo" cx="0.5" cy="0.12" r="0.55">
    <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.9"/>
    <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
  </radialGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#luz)"/>
<rect width="${W}" height="${H}" fill="url(#brillo)"/>
<g fill="#3C3C3C">${puntos.join('')}</g>
</svg>
`;

const salida = path.join(__dirname, '..', 'assets', 'img', 'fondo.svg');
fs.writeFileSync(salida, svg);
console.log(`fondo.svg: ${puntos.length} puntos, ${Math.round(svg.length / 1024)} KB`);

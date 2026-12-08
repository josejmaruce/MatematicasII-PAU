// Comprueba las 40 plantillas de la Práctica en TODAS sus variantes:
//  - la solución que da cada variante es correcta (se calcula numéricamente a partir de la función);
//  - el corrector acepta la solución oficial y rechaza respuestas equivocadas;
//  - dos alumnos (variantes 0…23) nunca tienen el mismo ejercicio.
// Uso: node scripts/probar-practica.js
const path = require('path');
global.window = global;
require(path.join(__dirname, '..', 'data', 'practica', 'ejercicios.js'));
const M = require(path.join(__dirname, '..', 'assets', 'js', 'practica-math.js'));
const PR = window.M2.practica;

let fallos = 0, comprobaciones = 0;
const fallo = msg => { fallos++; if (fallos <= 40) console.log('✗ ' + msg); };
const cerca = (a, b, tol) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
function evalTexto(s) { return M.evaluar(M.parse(s), 0); }
const fn = s => { const ast = M.parse(s); return x => M.evaluar(ast, x); };
const d1 = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const d2 = (f, x, h = 1e-4) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);

// Cambios de signo de g en [a, b] (cada uno localizado por bisección).
function cambios(g, a, b, n = 6000) {
  const out = [];
  let x0 = a + (b - a) * 0.3183 / n, g0 = g(x0);
  for (let i = 1; i <= n; i++) {
    const x1 = a + (b - a) * (i + 0.3183) / n, g1 = g(x1);  // malla desplazada: no cae en raíces enteras
    if (Number.isFinite(g0) && Number.isFinite(g1) && g0 * g1 < 0 && Math.abs(g0) + Math.abs(g1) < 1e6) {
      let lo = x0, hi = x1, glo = g0;
      for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2, gm = g(mid); if (gm * glo <= 0) hi = mid; else { lo = mid; glo = gm; } }
      out.push({ x: (lo + hi) / 2, sube: g0 < 0 });
    }
    x0 = x1; g0 = g1;
  }
  return out;
}
const mismaLista = (a, b) => a.length === b.length && a.slice().sort((p, q) => p - q).every((v, i) => cerca(v, b.slice().sort((p, q) => p - q)[i], 1e-4));

function verificar(ej) {
  const v = ej.verif;
  const f = fn(v.f);
  const campo = rol => ej.campos.find(c => c.rol === rol);
  const nums = c => c.sol.map(evalTexto);
  if (v.tipo === 'limite') {
    const sol = evalTexto(ej.campos[0].sol);
    const pts = v.a === 'inf' ? [1e6, 1e7] : [v.a - 1e-5, v.a + 1e-5];
    pts.forEach(x => { if (!cerca(f(x), sol, 2e-3)) fallo(`${ej.id} ${JSON.stringify(ej.params)}: f(${x}) = ${f(x)}, la solución dice ${sol}`); });
  } else if (v.tipo === 'derivada') {
    const c = ej.campos[0];
    const s = fn(c.sol);
    const [a, b] = v.dominio || c.dominio;
    for (let k = 0; k <= 10; k++) {
      const x = a + (b - a) * (k + 0.37) / 11;
      if (!cerca(s(x), d1(f, x), 1e-5)) { fallo(`${ej.id} ${JSON.stringify(ej.params)}: f'(${x.toFixed(3)}) numérica ${d1(f, x)} ≠ ${s(x)}`); break; }
    }
  } else if (v.tipo === 'criticos') {
    const ch = cambios(x => d1(f, x), v.rango[0], v.rango[1]);
    const maxN = ch.filter(c => !c.sube).map(c => c.x), minN = ch.filter(c => c.sube).map(c => c.x);
    if (!mismaLista(nums(campo('max')), maxN)) fallo(`${ej.id} ${JSON.stringify(ej.params)}: máximos ${campo('max').sol} ≠ numéricos ${maxN.map(x => x.toFixed(4))}`);
    if (!mismaLista(nums(campo('min')), minN)) fallo(`${ej.id} ${JSON.stringify(ej.params)}: mínimos ${campo('min').sol} ≠ numéricos ${minN.map(x => x.toFixed(4))}`);
    if (campo('criticos')) nums(campo('criticos')).forEach(x => { if (Math.abs(d1(f, x)) > 1e-6) fallo(`${ej.id}: f'(${x}) no es 0`); });
    if (campo('fmin')) { const x = nums(campo('min'))[0]; if (!cerca(f(x), evalTexto(campo('fmin').sol), 1e-6)) fallo(`${ej.id}: f(mín) = ${f(x)} ≠ ${campo('fmin').sol}`); }
  } else if (v.tipo === 'inflexion') {
    const ch = cambios(x => d2(f, x), v.rango[0], v.rango[1]).map(c => c.x);
    if (!mismaLista(nums(campo('inflexion')), ch)) fallo(`${ej.id} ${JSON.stringify(ej.params)}: inflexión ${campo('inflexion').sol} ≠ numéricos ${ch.map(x => x.toFixed(4))}`);
    if (campo('ordenada')) { const x = Math.max(...nums(campo('inflexion'))); if (!cerca(f(x), evalTexto(campo('ordenada').sol), 1e-6)) fallo(`${ej.id}: ordenada ${f(x)} ≠ ${campo('ordenada').sol}`); }
  }
}

// Respuestas equivocadas que el corrector debe rechazar.
function erroneas(c) {
  if (c.tipo === 'valor') return [`(${c.sol})+1`, `2(${c.sol})`];
  if (c.tipo === 'expresion') return [`2(${c.sol})`, `(${c.sol})+x`];
  if (!c.sol.length) return ['0'];
  return [c.sol.slice(1).concat(['100']).join(';'), c.sol.concat(['100']).join(';')];
}

PR.plantillas.forEach(pl => {
  if (pl.params.length < 24) fallo(`${pl.id}: solo ${pl.params.length} variantes (hacen falta al menos 24)`);
  pl.params.forEach(params => {
    const ej = { id: pl.id, params, ...pl.gen(params) };
    comprobaciones++;
    try { verificar(ej); } catch (e) { fallo(`${ej.id} ${JSON.stringify(params)}: ${e.message}`); }
    ej.campos.forEach((c, k) => {
      const buena = c.tipo === 'lista' ? (c.sol.length ? c.sol.join('; ') : 'ninguno') : c.sol;
      const r = M.comprobarCampo(c, buena);
      if (r.estado !== 'ok') fallo(`${ej.id} ${JSON.stringify(params)} campo ${k}: la solución «${buena}» da ${r.estado} ${r.mensaje || ''}`);
      erroneas(c).forEach(mal => {
        const r2 = M.comprobarCampo(c, mal);
        if (r2.estado === 'ok') fallo(`${ej.id} ${JSON.stringify(params)} campo ${k}: acepta la respuesta errónea «${mal}»`);
      });
    });
  });
});

// Resoluciones detalladas de puntos críticos e inflexión: cada cuenta que se escribe se comprueba.
const ARGS = { P01: 1, P02: 1, P03: 1, P04: 1, P05: 1, P06: 1, P07: 1, P08: 1, I01: 1, I02: 1, I03: 1, I04: 1, I05: 1, I06: 1 };
PR.plantillas.filter(pl => ARGS[pl.id]).forEach(pl => pl.params.forEach(params => {
  const ej = { id: pl.id, ...pl.gen(params) };
  const { info } = PR.resolver[pl.id](...params);
  const g = fn(ej.verif.f);
  const [lo, hi] = ej.verif.rango;
  const donde = `${pl.id} ${JSON.stringify(params)}`;
  for (let k = 1; k < 12; k++) {
    const x = lo + (hi - lo) * (k + 0.37) / 12.5;
    if (!cerca(info.f(x), g(x), 1e-9)) { fallo(`${donde}: f de la resolución ≠ f del enunciado en x=${x}`); break; }
    if (!cerca(info.fp(x), d1(g, x), 1e-5)) { fallo(`${donde}: f' escrita ≠ f' numérica en x=${x}`); break; }
    if (!cerca(info.f2(x), d2(g, x), 1e-3)) { fallo(`${donde}: f'' escrita ≠ f'' numérica en x=${x}`); break; }
  }
  (info.puntos || []).forEach(p => {
    if (Math.abs(info.fp(p.x)) > 1e-9) fallo(`${donde}: f'(${p.x}) no es 0`);
    if (!cerca(p.y, info.f(p.x), 1e-9)) fallo(`${donde}: ordenada ${p.y} ≠ f(${p.x})=${info.f(p.x)}`);
    if (!cerca(p.d2, info.f2(p.x), 1e-9)) fallo(`${donde}: f''(${p.x}) escrita ${p.d2} ≠ ${info.f2(p.x)}`);
  });
  (info.inflexion || []).forEach(p => {
    if (Math.abs(info.f2(p.x)) > 1e-9) fallo(`${donde}: f''(${p.x}) no es 0`);
    if (!cerca(p.y, info.f(p.x), 1e-9)) fallo(`${donde}: ordenada ${p.y} ≠ f(${p.x})`);
  });
  if (/undefined|NaN|Infinity(?!\})/.test(ej.solucion.replace(/\\infty/g, ''))) fallo(`${donde}: la resolución contiene undefined/NaN`);
}));

// Formas equivalentes que escribiría un alumno (sobre la variante 0).
const v0 = PR.generar(0);
const e0 = id => v0.find(e => e.id === id);
[['L06', 'decimal', s => String(evalTexto(s)).replace('.', ',')], ['L14', 'aprox', s => evalTexto(s).toFixed(4)]].forEach(([id, , trans]) => {
  const c = e0(id).campos[0];
  const r = M.comprobarCampo(c, trans(c.sol));
  if (r.estado !== 'ok') fallo(`${id}: no acepta «${trans(c.sol)}»`);
});

// Variantes distintas para 24 alumnos.
for (const pl of PR.plantillas) {
  const vistos = new Set(Array.from({ length: 24 }, (_, v) => PR.generar(v).find(e => e.id === pl.id).enunciado));
  if (vistos.size !== 24) fallo(`${pl.id}: hay alumnos con el mismo enunciado (${vistos.size} distintos de 24)`);
}

const E = PR.generar(0);
const por = k => E.reduce((m, e) => (m[e[k]] = (m[e[k]] || 0) + 1, m), {});
console.log(`${PR.plantillas.length} plantillas · ${comprobaciones} variantes comprobadas · por tema ${JSON.stringify(por('tema'))} · por nivel ${JSON.stringify(por('nivel'))}`);
console.log(fallos ? `${fallos} comprobaciones fallidas` : 'Todas las comprobaciones correctas');
process.exitCode = fallos ? 1 : 0;

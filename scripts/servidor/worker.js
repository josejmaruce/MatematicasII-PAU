/**
 * Servidor de la Práctica (Cloudflare Worker).
 *
 * Guarda los resultados del alumnado como archivos JSON en un repositorio PRIVADO de GitHub
 * y da acceso al panel del profesor. La clave de GitHub y la contraseña del profesor viven
 * aquí, como secretos del Worker: nunca en la web pública.
 *
 * Repositorio de datos (privado):
 *   alumnos.json                → [{ "codigo": "K7PQ", "nombre": "Claudia", "apellido": "Álvarez" }, …]
 *                                 El orden importa: la posición de cada alumno decide su variante de ejercicios.
 *   resultados/<CODIGO>.json    → { codigo, conexiones: [ms…], registros: [{ id, ts, ejercicio, intento, correcto, respuesta, solucion }] }
 *
 * Variables del Worker (Settings → Variables and Secrets):
 *   REPO            (texto)   usuario/repositorio de datos, p. ej. josejmaruce/practica-mates2-datos
 *   ORIGENES        (texto)   webs que pueden usarlo, separadas por comas: https://josejmaruce.github.io
 *   GITHUB_TOKEN    (secreto) token de GitHub con permiso «Contents: Read and write» SOLO sobre REPO
 *   PROF_USUARIO    (secreto) usuario del profesor
 *   PROF_PASSWORD   (secreto) contraseña del profesor
 *   TOKEN_SECRET    (secreto) cadena larga aleatoria para firmar las sesiones del profesor
 *
 * Instrucciones completas: scripts/servidor/INSTRUCCIONES.md
 */

const SESION_PROFESOR_MS = 8 * 60 * 60 * 1000;   // 8 horas
const CACHE_ALUMNOS_MS = 60 * 1000;
const MAX_FALLOS = 20;                            // intentos fallidos por IP…
const VENTANA_FALLOS_MS = 10 * 60 * 1000;         // …cada 10 minutos
const MAX_REGISTROS = 2000;

let alumnosCache = { t: 0, lista: null };
const fallosPorIP = new Map();

export default {
  async fetch(request, env) {
    const origen = request.headers.get('Origin') || '';
    const permitidos = String(env.ORIGENES || '').split(',').map(s => s.trim()).filter(Boolean);
    const cors = {
      'Access-Control-Allow-Origin': permitidos.includes(origen) ? origen : (permitidos[0] || '*'),
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin'
    };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return json({ ok: true, servicio: 'practica-mates2' }, cors);
    if (permitidos.length && origen && !permitidos.includes(origen)) return json({ ok: false, error: 'origen' }, cors, 403);

    let d;
    try { d = await request.json(); } catch (e) { return json({ ok: false, error: 'peticion' }, cors, 400); }
    const ip = request.headers.get('CF-Connecting-IP') || 'desconocida';

    try {
      if (bloqueada(ip)) return json({ ok: false, error: 'espera' }, cors, 429);
      switch (d.accion) {
        case 'login': return json(await loginAlumno(env, d, ip), cors);
        case 'respuesta': return json(await guardarRespuestas(env, d, ip), cors);
        case 'prof-login': return json(await loginProfesor(env, d, ip), cors);
        case 'prof-datos': return json(await datosProfesor(env, d), cors);
        default: return json({ ok: false, error: 'accion' }, cors, 400);
      }
    } catch (e) {
      return json({ ok: false, error: 'servidor', detalle: String(e && e.message || e).slice(0, 200) }, cors, 500);
    }
  }
};

function json(obj, headers, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' } });
}

/* --------------------------- Límite de intentos --------------------------- */

function bloqueada(ip) {
  const f = fallosPorIP.get(ip);
  if (!f) return false;
  if (Date.now() - f.desde > VENTANA_FALLOS_MS) { fallosPorIP.delete(ip); return false; }
  return f.n >= MAX_FALLOS;
}
function anotarFallo(ip) {
  const f = fallosPorIP.get(ip);
  if (!f || Date.now() - f.desde > VENTANA_FALLOS_MS) fallosPorIP.set(ip, { n: 1, desde: Date.now() });
  else f.n++;
}

/* ------------------------------- GitHub ------------------------------- */

async function gh(env, ruta, init = {}) {
  return fetch(`https://api.github.com/repos/${env.REPO}/contents/${ruta}`, {
    ...init,
    headers: {
      'Authorization': `Bearer ${String(env.GITHUB_TOKEN || '').trim()}`,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'practica-mates2',
      ...(init.headers || {})
    }
  });
}

const aBase64 = texto => { const b = new TextEncoder().encode(texto); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return btoa(s); };
const deBase64 = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), c => c.charCodeAt(0)));

async function leerJSON(env, ruta) {
  const r = await gh(env, ruta);
  if (r.status === 404) return { datos: null, sha: null };
  if (!r.ok) throw new Error(`GitHub ${r.status} al leer ${ruta}`);
  const j = await r.json();
  return { datos: JSON.parse(deBase64(j.content)), sha: j.sha };
}

// Lee, modifica y guarda; si otro cambio se cruza (409/422), vuelve a intentarlo.
async function actualizarJSON(env, ruta, cambiar, mensaje) {
  for (let intento = 0; intento < 5; intento++) {
    const { datos, sha } = await leerJSON(env, ruta);
    const nuevo = cambiar(datos);
    const body = { message: mensaje, content: aBase64(JSON.stringify(nuevo, null, 1)) };
    if (sha) body.sha = sha;
    const r = await gh(env, ruta, { method: 'PUT', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
    if (r.ok) return nuevo;
    if (r.status !== 409 && r.status !== 422) throw new Error(`GitHub ${r.status} al guardar ${ruta}`);
    await new Promise(res => setTimeout(res, 150 + Math.random() * 300));
  }
  throw new Error('No se pudo guardar tras varios intentos');
}

const limpiar = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);

async function alumnos(env) {
  if (alumnosCache.lista && Date.now() - alumnosCache.t < CACHE_ALUMNOS_MS) return alumnosCache.lista;
  const { datos } = await leerJSON(env, 'alumnos.json');
  const lista = (Array.isArray(datos) ? datos : []).map(a => ({ codigo: limpiar(a.codigo), nombre: String(a.nombre || ''), apellido: String(a.apellido || '') }));
  alumnosCache = { t: Date.now(), lista };
  return lista;
}

async function buscarAlumno(env, codigo) {
  const lista = await alumnos(env);
  const c = limpiar(codigo);
  const i = lista.findIndex(a => a.codigo === c);
  return i < 0 ? null : { ...lista[i], variante: i };
}

const vacio = codigo => ({ codigo, conexiones: [], registros: [] });

/* ------------------------------- Alumnado ------------------------------- */

async function loginAlumno(env, d, ip) {
  const a = await buscarAlumno(env, d.codigo);
  if (!a) { anotarFallo(ip); return { ok: false, error: 'codigo' }; }
  const datos = await actualizarJSON(env, `resultados/${a.codigo}.json`, prev => {
    const x = prev || vacio(a.codigo);
    x.conexiones = (x.conexiones || []).concat([Date.now()]).slice(-500);
    return x;
  }, `Conexión ${a.codigo}`);
  return { ok: true, nombre: a.nombre, variante: a.variante, historial: datos.registros || [] };
}

const texto = (s, max) => String(s == null ? '' : s).slice(0, max);

async function guardarRespuestas(env, d, ip) {
  const a = await buscarAlumno(env, d.codigo);
  if (!a) { anotarFallo(ip); return { ok: false, error: 'codigo' }; }
  const lote = (Array.isArray(d.respuestas) ? d.respuestas : []).slice(0, 100).map(r => ({
    id: texto(r.id, 80),
    ts: Number(r.ts) || Date.now(),
    ejercicio: texto(r.ejercicio, 8),
    intento: Number(r.intento) === 2 ? 2 : 1,
    correcto: !!r.correcto,
    respuesta: texto(r.respuesta, 400),
    solucion: texto(r.solucion, 300)
  })).filter(r => r.id && /^[A-Z]\d\d$/.test(r.ejercicio));
  if (!lote.length) return { ok: true, guardadas: [] };
  await actualizarJSON(env, `resultados/${a.codigo}.json`, prev => {
    const x = prev || vacio(a.codigo);
    const ids = new Set((x.registros || []).map(r => r.id));
    const nuevos = lote.filter(r => !ids.has(r.id) && ids.add(r.id));   // sin repetidos, tampoco dentro del lote
    x.registros = (x.registros || []).concat(nuevos).slice(-MAX_REGISTROS);
    return x;
  }, `Respuestas ${a.codigo}`);
  return { ok: true, guardadas: lote.map(r => r.id) };
}

/* ------------------------------- Profesor ------------------------------- */

async function igual(a, b) {
  const ea = new TextEncoder().encode(String(a)), eb = new TextEncoder().encode(String(b));
  const ha = await crypto.subtle.digest('SHA-256', ea), hb = await crypto.subtle.digest('SHA-256', eb);
  return crypto.subtle.timingSafeEqual(ha, hb);
}

async function firma(env, texto) {
  const clave = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(env.TOKEN_SECRET).trim()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const s = await crypto.subtle.sign('HMAC', clave, new TextEncoder().encode(texto));
  return btoa(String.fromCharCode(...new Uint8Array(s))).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
}

async function loginProfesor(env, d, ip) {
  if (!env.PROF_USUARIO || !env.PROF_PASSWORD || !env.TOKEN_SECRET) return { ok: false, error: 'configuracion' };
  const okU = await igual(String(d.usuario || '').trim().toLowerCase(), String(env.PROF_USUARIO).trim().toLowerCase());
  const okP = await igual(String(d.password || ''), String(env.PROF_PASSWORD).trim());
  if (!okU || !okP) { anotarFallo(ip); return { ok: false, error: 'credenciales' }; }
  const exp = Date.now() + SESION_PROFESOR_MS;
  return { ok: true, token: `${exp}.${await firma(env, 'prof:' + exp)}`, exp };
}

async function tokenValido(env, token) {
  const [exp, f] = String(token || '').split('.');
  if (!exp || !f || Number(exp) < Date.now()) return false;
  return igual(f, await firma(env, 'prof:' + exp));
}

async function datosProfesor(env, d) {
  if (!(await tokenValido(env, d.token))) return { ok: false, error: 'sesion' };
  alumnosCache.t = 0;   // el profesor siempre ve la lista actualizada
  const lista = await alumnos(env);
  const res = await Promise.all(lista.map(a => leerJSON(env, `resultados/${a.codigo}.json`).then(r => r.datos)));
  return {
    ok: true,
    alumnos: lista.map((a, i) => ({
      ...a,
      variante: i,
      conexiones: (res[i] && res[i].conexiones) || [],
      registros: (res[i] && res[i].registros) || []
    }))
  };
}

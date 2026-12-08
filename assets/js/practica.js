// Práctica con acceso por código: límites con L'Hôpital, derivadas compuestas,
// puntos críticos y de inflexión. Corrección automática, dos intentos por ejercicio,
// gráfica de progreso y envío de cada intento al servidor (scripts/servidor/worker.js), que lo
// guarda en un repositorio privado de GitHub. Cada alumno tiene su propia variante de los ejercicios.
(function () {
  'use strict';

  const D = window.M2;
  const P = D.practica;
  const MX = D.practicaMath;
  const URL_PANEL = (D.config && D.config.practicaURL) || '';

  const SES = 'mates2:practica:sesion';
  const datosKey = c => 'mates2:practica:datos:' + c;
  const leer = (k, def) => { try { const v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } };
  const borrar = k => { try { localStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ } };

  const tema = id => P.temas.find(t => t.id === id);
  const nivel = id => P.niveles.find(n => n.id === id);
  // Los ejercicios del alumno: su variante (posición en la lista del profesor) decide los números.
  const lista = () => P.generar((sesion() || {}).variante || 0);
  const ejercicio = id => lista().find(e => e.id === id);

  let sesionComprobada = false;   // se avisa al panel una vez por visita
  let enviando = null;

  /* ---------------------------- Datos locales --------------------------- */

  function sesion() { return leer(SES, null); }
  function datos(codigo) { return leer(datosKey(codigo), { registros: [], cola: [] }); }
  function guardarDatos(codigo, d) { guardar(datosKey(codigo), d); }

  // Estado de un ejercicio a partir de sus intentos.
  function estado(registros, id) {
    const r = registros.filter(x => x.ejercicio === id).sort((a, b) => a.intento - b.intento);
    if (r.some(x => x.correcto && x.intento === 1)) return { e: 'ok1', r };
    if (r.some(x => x.correcto)) return { e: 'ok2', r };
    if (r.length >= 2) return { e: 'fallado', r };
    if (r.length === 1) return { e: 'reintento', r };
    return { e: 'pendiente', r };
  }
  const terminado = e => e === 'ok1' || e === 'ok2' || e === 'fallado';
  const ESTADOS = {
    ok1: { txt: 'Bien al primer intento', corto: 'Bien al 1.º', cls: 'ok' },
    ok2: { txt: 'Bien al segundo intento', corto: 'Bien al 2.º', cls: 'ok2' },
    fallado: { txt: 'Fallado en los dos intentos', corto: 'Fallado', cls: 'ko' },
    reintento: { txt: 'Falló el primer intento; le queda otro', corto: 'Falló el 1.º', cls: 'warn' },
    pendiente: { txt: 'Sin hacer', corto: 'Sin hacer', cls: 'pend' }
  };

  /* ------------------------------ Servidor ------------------------------ */

  async function api(cuerpo) {
    // Sin cabeceras propias: petición «simple», sin consulta CORS previa.
    const r = await fetch(URL_PANEL, { method: 'POST', body: JSON.stringify(cuerpo) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }

  // Une el historial del servidor con lo que haya en este navegador sin enviar.
  function fusionar(codigo, historial) {
    const d = datos(codigo);
    const porId = new Map();
    // El servidor manda; se añade lo que aún está en la cola sin enviar.
    const normal = r => ({ id: r.id, ts: r.ts, ejercicio: String(r.ejercicio).split(' ')[0], intento: r.intento, correcto: !!r.correcto, respuesta: r.respuesta });
    (historial || []).forEach(r => porId.set(r.id, normal(r)));
    d.cola.forEach(r => porId.set(r.id, normal(r)));
    d.registros = Array.from(porId.values()).sort((a, b) => a.ts - b.ts);
    guardarDatos(codigo, d);
  }

  async function enviarCola(codigo) {
    if (!URL_PANEL || enviando) return enviando;
    enviando = (async () => {
      const d = datos(codigo);
      if (!d.cola.length) return;
      try {
        const res = await api({ accion: 'respuesta', codigo, respuestas: d.cola });
        if (res && res.ok) {
          const enviados = new Set(res.guardadas || d.cola.map(r => r.id));
          const d2 = datos(codigo);
          d2.cola = d2.cola.filter(r => !enviados.has(r.id));
          guardarDatos(codigo, d2);
        }
      } catch (e) { /* sin conexión: se reintenta más tarde */ }
    })();
    try { await enviando; } finally { enviando = null; }
    pintarAvisoCola();
  }

  function pintarAvisoCola() {
    const s = sesion();
    const box = document.querySelector('[data-cola]');
    if (!s || !box) return;
    const n = datos(s.codigo).cola.length;
    box.hidden = !n;
    box.textContent = n ? `${n === 1 ? 'Hay 1 respuesta' : `Hay ${n} respuestas`} sin enviar al profesor. Se enviarán en cuanto haya conexión.` : '';
  }

  window.addEventListener('online', () => { const s = sesion(); if (s) enviarCola(s.codigo); });

  /* ------------------------------- Vistas ------------------------------- */

  function vista(el, ctx, idEjercicio) {
    const s = sesion();
    if (!URL_PANEL) { el.innerHTML = noConfigurada(ctx); return; }
    if (!s) { vistaAcceso(el, ctx); return; }
    if (!sesionComprobada) {
      sesionComprobada = true;
      api({ accion: 'login', codigo: s.codigo }).then(res => {
        if (res && res.ok) {
          const cambia = (res.variante || 0) !== (s.variante || 0);
          guardar(SES, { codigo: s.codigo, nombre: res.nombre || s.nombre || '', variante: res.variante || 0 });
          fusionar(s.codigo, res.historial);
          enviarCola(s.codigo);
          if (el.isConnected && (!idEjercicio || cambia)) vista(el, ctx, idEjercicio);
        } else if (res && res.error === 'codigo') {
          // El profesor ha retirado el código: se cierra la sesión.
          borrar(SES);
          if (el.isConnected) vistaAcceso(el, ctx, 'Tu código ya no es válido. Pide uno nuevo a tu profesor.');
        }
      }).catch(() => { /* sin conexión: se trabaja con lo guardado y se envía después */ });
    }
    if (idEjercicio) vistaEjercicio(el, ctx, idEjercicio);
    else vistaLista(el, ctx);
  }

  function noConfigurada(ctx) {
    return `
      <header class="page-head"><h1>Práctica</h1></header>
      <div class="empty"><p>La práctica todavía no está activada. Falta indicar la dirección del panel del profesor en <code>data/config.js</code> (<code>practicaURL</code>).</p>
      <p style="margin-top:12px"><a class="btn" href="#/">Volver al inicio</a></p></div>`;
  }

  function vistaAcceso(el, ctx, aviso) {
    el.innerHTML = `
      <div class="pr-acceso">
        <header class="page-head">
          <h1>Práctica: límites y derivadas</h1>
          <p>40 ejercicios de límites con L'Hôpital, derivadas compuestas, puntos críticos y puntos de inflexión, en tres niveles. Escribes la respuesta, se corrige al momento y tienes una segunda oportunidad si fallas.</p>
        </header>
        <form class="card pr-login" novalidate>
          <label for="pr-codigo"><strong>Tu código de acceso</strong></label>
          <p class="small muted">Te lo ha dado tu profesor. Son cuatro caracteres.</p>
          <div class="row" style="margin-top:10px">
            <input id="pr-codigo" class="num-input pr-codigo" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="8" placeholder="Ej.: K7PQ" required>
            <button class="btn btn-primary" type="submit">Entrar</button>
          </div>
          <p class="error-text" role="alert" ${aviso ? '' : 'hidden'}>${ctx.esc(aviso || '')}</p>
        </form>
        <p class="small muted" style="margin-top:12px">Tus respuestas, tus aciertos y tus fallos se envían a tu profesor. No se pide ningún dato personal.</p>
        <a class="resume prof-acceso" href="#/profesor">
          ${ctx.icon('eye')}<span><strong>¿Eres profesor?</strong> Consulta el progreso de toda la clase</span><span class="resume-go">Panel del profesor</span>
        </a>
      </div>`;
    const form = el.querySelector('form');
    const input = el.querySelector('#pr-codigo');
    const err = el.querySelector('.error-text');
    const btn = form.querySelector('button');
    input.focus();
    input.addEventListener('input', () => { input.value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); err.hidden = true; });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const codigo = input.value.trim().toUpperCase();
      const mostrar = msg => { err.textContent = msg; err.hidden = false; };
      if (codigo.length < 4) return mostrar('Escribe tu código de cuatro caracteres.');
      btn.disabled = true; btn.textContent = 'Comprobando…';
      try {
        const res = await api({ accion: 'login', codigo });
        if (res && res.ok) {
          guardar(SES, { codigo, nombre: res.nombre || '', variante: res.variante || 0 });
          sesionComprobada = true;
          fusionar(codigo, res.historial);
          enviarCola(codigo);
          vistaLista(el, ctx);
          window.scrollTo(0, 0);
          return;
        }
        mostrar(res && res.error === 'espera'
          ? 'Ha habido demasiados intentos con códigos incorrectos. Espera unos minutos y vuelve a probar.'
          : 'Ese código no es válido. Revísalo o pídeselo a tu profesor.');
      } catch (e2) {
        mostrar('No se ha podido conectar. Comprueba tu conexión a internet y vuelve a intentarlo.');
      }
      btn.disabled = false; btn.textContent = 'Entrar';
    });
  }

  /* --------------------------- Lista y progreso -------------------------- */

  let filtro = leer('mates2:practica:filtro', { tema: 'todos', nivel: 'todos' });

  function vistaLista(el, ctx) {
    const s = sesion();
    const d = datos(s.codigo);
    const EJ = lista();
    const est = EJ.map(e => ({ ej: e, ...estado(d.registros, e.id) }));
    const cuenta = k => est.filter(x => x.e === k).length;
    const hechos = est.filter(x => terminado(x.e)).length;

    const visibles = est.filter(x => (filtro.tema === 'todos' || x.ej.tema === filtro.tema) && (filtro.nivel === 'todos' || x.ej.nivel === filtro.nivel));
    const siguiente = est.find(x => !terminado(x.e));

    const chip = (grupo, valor, texto) =>
      `<button class="chip" data-filtro="${grupo}:${valor}" aria-pressed="${filtro[grupo] === valor}">${texto}</button>`;

    el.innerHTML = `
      <header class="page-head pr-head">
        <div>
          <h1>Práctica: límites y derivadas</h1>
          <p>${s.nombre ? `Hola, ${ctx.esc(s.nombre)}. ` : ''}Dos intentos por ejercicio. Si fallas el segundo, verás la resolución.</p>
        </div>
        <button class="btn" data-salir>Salir</button>
      </header>
      <p class="small pr-cola" data-cola hidden></p>

      <div class="grid-4 pr-stats">
        <div class="stat"><div class="stat-value">${hechos}<span class="muted"> / ${EJ.length}</span></div><div class="stat-label">Ejercicios terminados</div></div>
        <div class="stat"><div class="stat-value">${cuenta('ok1')}</div><div class="stat-label">Bien al primer intento</div></div>
        <div class="stat"><div class="stat-value">${cuenta('ok2')}</div><div class="stat-label">Bien al segundo intento</div></div>
        <div class="stat"><div class="stat-value">${cuenta('fallado')}</div><div class="stat-label">Fallados</div></div>
      </div>

      ${siguiente ? `<p style="margin-top:18px"><a class="btn btn-primary" href="#/practica/${siguiente.ej.id}">${hechos ? 'Seguir' : 'Empezar'}: ejercicio ${siguiente.ej.id} ${ctx.icon('arrowRight')}</a></p>`
        : `<p class="feedback ok" style="margin-top:18px"><span class="feedback-title">Has terminado los ${EJ.length} ejercicios.</span></p>`}

      <section class="section card pr-progreso" aria-label="Tu progreso">
        <div class="section-head"><h2>Tu progreso</h2></div>
        <div class="pr-leyenda small">
          <span><i class="sw ok"></i>Bien al 1.er intento</span><span><i class="sw ok2"></i>Bien al 2.º</span>
          <span><i class="sw ko"></i>Fallado</span><span><i class="sw warn"></i>Te queda un intento</span><span><i class="sw pend"></i>Pendiente</span>
        </div>
        <div class="pr-barras">${P.temas.map(t => barra(t.nombre, est.filter(x => x.ej.tema === t.id))).join('')}</div>
        <h3 class="pr-sub">Evolución</h3>
        <div class="chart" id="pr-evolucion"></div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Ejercicios</h2></div>
        <div class="pr-filtros">
          <div class="chips" role="group" aria-label="Tema">${chip('tema', 'todos', 'Todos los temas')}${P.temas.map(t => chip('tema', t.id, t.nombre)).join('')}</div>
          <div class="chips" role="group" aria-label="Nivel">${chip('nivel', 'todos', 'Todos los niveles')}${P.niveles.map(n => chip('nivel', n.id, n.nombre)).join('')}</div>
        </div>
        ${P.temas.map(t => {
          const xs = visibles.filter(x => x.ej.tema === t.id);
          if (!xs.length) return '';
          return `<h3 class="pr-tema">${ctx.esc(t.nombre)}</h3>
            <div class="list">${xs.map(x => `
              <a class="list-item pr-item" href="#/practica/${x.ej.id}">
                <span class="pr-id">${x.ej.id}</span>
                <span class="grow"><span class="pr-enun">${x.ej.enunciado}</span><span class="small muted" style="display:block">${nivel(x.ej.nivel).nombre}</span></span>
                <span class="pr-estado ${ESTADOS[x.e].cls}">${ESTADOS[x.e].corto}</span>
                ${ctx.icon('chevron', 'chev')}
              </a>`).join('')}</div>`;
        }).join('') || '<div class="empty">No hay ejercicios con estos filtros.</div>'}
      </section>
      <a class="resume prof-acceso" href="#/profesor">
        ${ctx.icon('eye')}<span><strong>Profesorado:</strong> progreso de toda la clase</span><span class="resume-go">Panel del profesor</span>
      </a>`;

    ctx.typeset(el);
    pintarAvisoCola();
    dibujarEvolucion(el.querySelector('#pr-evolucion'), d.registros, ctx);

    el.querySelector('[data-salir]').addEventListener('click', () => {
      const n = datos(s.codigo).cola.length;
      if (n && !confirm(`Tienes ${n} respuestas sin enviar todavía. Si sales ahora desde este dispositivo, se enviarán cuando vuelvas a entrar. ¿Salir?`)) return;
      borrar(SES);
      sesionComprobada = false;
      vistaAcceso(el, ctx);
    });
    el.querySelectorAll('[data-filtro]').forEach(b => b.addEventListener('click', () => {
      const [g, v] = b.dataset.filtro.split(':');
      filtro[g] = v;
      guardar('mates2:practica:filtro', filtro);
      vistaLista(el, ctx);
      el.querySelector(`[data-filtro="${g}:${v}"]`)?.focus();
    }));
  }

  function barra(nombre, xs) {
    const total = xs.length;
    const orden = ['ok1', 'ok2', 'fallado', 'reintento', 'pendiente'];
    const n = k => xs.filter(x => x.e === k).length;
    const hechos = xs.filter(x => terminado(x.e)).length;
    return `
      <div class="pr-barra">
        <div class="pr-barra-txt"><span>${nombre}</span><span class="muted small">${hechos} de ${total}</span></div>
        <div class="pr-barra-pista" role="img" aria-label="${nombre}: ${n('ok1')} bien al primer intento, ${n('ok2')} bien al segundo, ${n('fallado')} fallados, ${n('pendiente') + n('reintento')} sin terminar">
          ${orden.map(k => n(k) ? `<span class="${ESTADOS[k].cls}" style="width:${n(k) / total * 100}%" title="${ESTADOS[k].txt}: ${n(k)}"></span>` : '').join('')}
        </div>
      </div>`;
  }

  // Ejercicios bien resueltos (acumulado) por día de trabajo.
  function dibujarEvolucion(box, registros, ctx) {
    if (!box) return;
    const dia = ts => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    const dias = Array.from(new Set(registros.map(r => dia(r.ts)))).sort();
    if (!dias.length) { box.innerHTML = '<div class="chart-empty">Cuando resuelvas tu primer ejercicio verás aquí cómo avanzas día a día.</div>'; return; }
    const serie = dias.map(dd => {
      const hasta = registros.filter(r => dia(r.ts) <= dd);
      const bien = new Set(hasta.filter(r => r.correcto).map(r => r.ejercicio)).size;
      const hechos = new Set(hasta.filter(r => r.correcto || hasta.filter(q => q.ejercicio === r.ejercicio).length >= 2).map(r => r.ejercicio)).size;
      return { dd, bien, hechos };
    });
    // Escala: de 10 en 10 hasta lo hecho, para que el avance se vea desde el primer día.
    const tope = Math.min(P.plantillas.length, Math.max(10, Math.ceil(Math.max.apply(null, serie.map(p => p.hechos)) / 10) * 10));
    const W = Math.max(260, box.clientWidth || 600), H = 200;
    const m = { t: 12, r: 14, b: 28, l: 40 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const x = i => m.l + (serie.length === 1 ? iw / 2 : i / (serie.length - 1) * iw);
    const y = v => m.t + ih - v / tope * ih;
    const linea = k => serie.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p[k]).toFixed(1)}`).join('');
    const fecha = s => new Date(s + 'T12:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
    box.innerHTML = `
      <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ejercicios terminados y bien resueltos por día">
        ${[0, tope / 2, tope].map(v => `<line class="c-grid" x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}"/><text class="c-axis" x="${m.l - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
        <text class="c-axis" x="${x(0)}" y="${H - 6}" text-anchor="${serie.length === 1 ? 'middle' : 'start'}">${fecha(serie[0].dd)}</text>
        ${serie.length > 1 ? `<text class="c-axis" x="${W - m.r}" y="${H - 6}" text-anchor="end">${fecha(serie[serie.length - 1].dd)}</text>` : ''}
        ${serie.length > 1 ? `<path class="pr-linea-hechos" d="${linea('hechos')}"/><path class="c-line" d="${linea('bien')}"/>` : ''}
        ${serie.map((p, i) => `<circle class="pr-punto-hechos" cx="${x(i)}" cy="${y(p.hechos)}" r="3"><title>${fecha(p.dd)}: ${p.hechos} terminados</title></circle><circle class="c-dot" cx="${x(i)}" cy="${y(p.bien)}" r="4"><title>${fecha(p.dd)}: ${p.bien} bien resueltos</title></circle>`).join('')}
      </svg>
      <p class="small muted pr-leyenda-linea"><span><i class="ln bien"></i>Bien resueltos</span><span><i class="ln hechos"></i>Terminados (bien o fallados)</span></p>`;
  }

  /* ------------------------------ Ejercicio ----------------------------- */

  function vistaEjercicio(el, ctx, id) {
    const ej = ejercicio(id);
    if (!ej) { el.innerHTML = `<div class="empty"><p>Este ejercicio no existe.</p><p style="margin-top:12px"><a class="btn" href="#/practica">Volver a la práctica</a></p></div>`; return; }
    const s = sesion();
    const EJ = lista();
    const idx = EJ.findIndex(e => e.id === id);
    let valores = ej.campos.map(() => '');
    let avisos = ej.campos.map(() => '');
    let marcas = null;               // resultado por campo del último intento
    let modo = leer('mates2:practica:modo', 'ggb');   // 'ggb': editor de GeoGebra · 'texto': casilla de texto
    let editores = [];               // API del editor de GeoGebra de cada campo
    const borradorKey = 'mates2:practica:borrador:' + s.codigo + ':' + id;
    const borrador = leer(borradorKey, null);
    if (borrador && borrador.length === valores.length) valores = borrador;

    function render() {
      const d = datos(s.codigo);
      const st = estado(d.registros, id);
      const fin = terminado(st.e);
      const ultimo = st.r[st.r.length - 1];
      // Se recupera lo último que escribió (para corregirlo o para verlo una vez terminado).
      if (ultimo && ultimo.respuesta && valores.every(v => !v)) valores = String(ultimo.respuesta).split(' | ').slice(0, valores.length);
      const intento = Math.min(st.r.length + 1, 2);
      const sig = EJ.slice(idx + 1).concat(EJ.slice(0, idx)).find(e => !terminado(estado(d.registros, e.id).e));
      // Color de cada casilla según el último intento: verde si ese campo estaba bien, rojo si no.
      const marcasUlt = ultimo ? (ultimo.correcto ? ej.campos.map(() => true)
        : ej.campos.map((c, k) => MX.comprobarCampo(c, String(ultimo.respuesta || '').split(' | ')[k] || '').estado === 'ok')) : null;
      const marcaVista = marcas || marcasUlt;

      el.innerHTML = `
        <div class="quiz pr-ejercicio">
          ${ctx.back('#/practica', 'Práctica')}
          <div class="quiz-top">
            <span><span class="quiz-title">Ejercicio ${ej.id}</span><span class="quiz-sub">${ctx.esc(tema(ej.tema).nombre)} · nivel ${nivel(ej.nivel).nombre.toLowerCase()}</span></span>
            <span class="quiz-count">${fin ? ESTADOS[st.e].txt : `Intento ${intento} de 2`}</span>
          </div>
          <p class="small pr-cola" data-cola hidden></p>
          <div class="question">${ej.enunciado}</div>

          ${fin ? '' : `
          <div class="pr-modo small" role="group" aria-label="Forma de escribir la respuesta">
            <span class="muted">Escribir con:</span>
            <button type="button" class="chip" data-modo="ggb" aria-pressed="${modo === 'ggb'}">Teclado de GeoGebra</button>
            <button type="button" class="chip" data-modo="texto" aria-pressed="${modo === 'texto'}">Texto</button>
          </div>`}
          <form class="pr-campos" novalidate>
            ${ej.campos.map((c, k) => `
              <div class="pr-campo ${marcaVista ? (marcaVista[k] ? 'ok' : 'ko') : ''}">
                <label for="pr-c${k}">${c.etiqueta}</label>
                ${!fin && modo === 'ggb'
                  ? `<div class="pr-ggb" id="pr-ggb-${id}-${k}" data-k="${k}"><p class="ggb-msg small muted">Cargando el editor de GeoGebra…</p></div>`
                  : `<input id="pr-c${k}" data-k="${k}" class="pr-input" autocomplete="off" autocapitalize="off" spellcheck="false"
                  placeholder="${c.tipo === 'lista' ? 'Ej.: -1; 2   o   ninguno' : c.tipo === 'valor' ? 'Ej.: 1/2, e^2, inf' : 'Ej.: 2x·cos(x^2)'}"
                  value="${ctx.esc(valores[k])}" ${fin ? 'disabled' : ''}>`}
                <div class="pr-vista small" data-vista="${k}" aria-live="polite"></div>
                ${avisos[k] ? `<p class="error-text">${ctx.esc(avisos[k])}</p>` : ''}
                ${fin && st.e === 'fallado' ? `<p class="small pr-sol">Solución: ${c.ver}</p>` : ''}
              </div>`).join('')}
            ${fin ? '' : `<div class="quiz-actions"><button class="btn btn-primary" type="submit">Comprobar</button></div>`}
          </form>

          ${st.e === 'reintento' ? `
            <div class="feedback ko" role="status">
              <div class="feedback-title">No es correcto. Tienes un segundo intento.</div>
              <div><strong>Pista:</strong> ${ej.pista}</div>
            </div>` : ''}
          ${fin ? `
            <div class="feedback ${st.e === 'fallado' ? 'ko' : 'ok'}" role="status">
              <div class="feedback-title">${st.e === 'ok1' ? 'Correcto' : st.e === 'ok2' ? 'Correcto en el segundo intento' : 'No es correcto. Revisa la resolución.'}</div>
              <div><strong>Resolución:</strong> ${ej.solucion}</div>
            </div>
            <div class="row" style="margin-top:18px">
              ${sig ? `<a class="btn btn-primary" href="#/practica/${sig.id}">Siguiente: ${sig.id} ${ctx.icon('arrowRight')}</a>` : ''}
              <a class="btn" href="#/practica">Ver mi progreso</a>
            </div>` : ''}

          <details class="fold pr-ayuda">
            <summary>Cómo escribir las respuestas</summary>
            <div class="fold-body small">
              <ul>
                <li><strong>Teclado de GeoGebra:</strong> usa sus botones (potencia, raíz, fracción, $e$, $\pi$) y la pestaña <strong>f(x)</strong> para sen, cos, ln… Con el teclado del ordenador también vale: <code>/</code> abre una fracción, <code>^</code> una potencia y la flecha → te saca de ellas. Para listas, separa con <code>;</code>.</li>
                <li><strong>Texto:</strong> potencias con <code>^</code>: <code>x^2</code>, <code>e^(2x)</code>, <code>(x^2+1)^5</code>. La multiplicación puede ir con <code>*</code> o sin signo: <code>2x</code>, <code>3(x+1)</code>.</li>
                <li>Funciones: <code>sen(x)</code> o <code>sin(x)</code>, <code>cos(x)</code>, <code>tg(x)</code>, <code>ln(x)</code>, <code>sqrt(x)</code> para la raíz, <code>e</code> y <code>pi</code>. Usa paréntesis: <code>sen(2x)^2</code> es $\sin^2(2x)$.</li>
                <li>Números: <code>1/2</code>, <code>0,5</code> o <code>0.5</code>. Infinito: <code>inf</code> o <code>-inf</code>. Si no existe: <code>no existe</code>.</li>
                <li>Varios valores, separados por punto y coma: <code>-1; 1</code> (o <code>±1</code>). Si no hay ninguno: <code>ninguno</code>.</li>
                <li>Debajo de la casilla verás cómo se ha entendido lo que escribes antes de comprobarlo.</li>
              </ul>
            </div>
          </details>
        </div>`;

      ctx.typeset(el);
      pintarAvisoCola();
      el.querySelectorAll('[data-modo]').forEach(b => b.addEventListener('click', () => {
        leerEditores();
        modo = b.dataset.modo;
        guardar('mates2:practica:modo', modo);
        render();
      }));
      editores = [];
      if (!fin && modo === 'ggb') { montarEditores(); ej.campos.forEach((c, k) => pintarVista(k)); }
      el.querySelectorAll('.pr-input').forEach(inp => {
        const k = Number(inp.dataset.k);
        pintarVista(k);
        inp.addEventListener('input', () => {
          inp.parentElement.classList.remove('ok', 'ko');   // al corregir, la casilla deja de estar marcada
          valores[k] = inp.value;
          guardar(borradorKey, valores);
          if (avisos[k]) { avisos[k] = ''; inp.parentElement.querySelector('.error-text')?.remove(); }
          pintarVista(k);
        });
      });
      const primero = el.querySelector('.pr-input:not([disabled])');
      if (primero && !marcas) primero.focus();
      el.querySelector('form').addEventListener('submit', e => { e.preventDefault(); comprobar(); });
    }

    // Editor de fórmulas de GeoGebra («evaluator»), uno por campo. Su contenido llega en sintaxis
    // de GeoGebra (sqrt(x^(2)+3), ((ln(x))/(x)), sin(2x)^(2)…), que el corrector ya entiende.
    const contenido = api => { try { const st = api.getEditorState(); return ((typeof st === 'string' ? JSON.parse(st) : st) || {}).content || ''; } catch (e) { return ''; } };
    function leerEditores() { editores.forEach((api, k) => { if (api) valores[k] = contenido(api); }); }

    function montarEditores() {
      const css = getComputedStyle(document.documentElement);
      const fondo = css.getPropertyValue('--papel').trim() || '#FFFFFF';
      const tinta = css.getPropertyValue('--tinta').trim() || '#1A1A1A';
      // Mismos tonos que las casillas de texto: 20 % del color de acierto/fallo sobre el fondo.
      const rgb = h => { const m = /^#?([0-9a-f]{6})$/i.exec(String(h).trim()); return m ? [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16)) : null; };
      const mezcla = (a, b, p) => { const A = rgb(a), B = rgb(b); return A && B ? '#' + A.map((v, i) => Math.round(v * p + B[i] * (1 - p)).toString(16).padStart(2, '0')).join('') : b; };
      const okBg = mezcla(css.getPropertyValue('--ok'), fondo, 0.2);
      const koBg = mezcla(css.getPropertyValue('--ko'), fondo, 0.2);
      cargarGeoGebra().then(() => {
        el.querySelectorAll('.pr-ggb').forEach(box => {
          if (!box.isConnected) return;
          const k = Number(box.dataset.k);
          const campo = box.parentElement.classList;
          const fondoCampo = campo.contains('ok') ? okBg : campo.contains('ko') ? koBg : fondo;
          const ancho = Math.min(560, Math.max(240, Math.round(box.clientWidth)));
          new window.GGBApplet({
            appName: 'evaluator', width: ancho, height: 68, language: 'es', fontSize: 20,
            editorBackgroundColor: fondoCampo, editorForegroundColor: tinta, borderColor: fondoCampo,
            appletOnLoad(api) {
              // Recupera lo escrito (tras un fallo o al volver al ejercicio). Justo al cargar, GeoGebra
              // a veces ignora el contenido, así que se reintenta hasta que lo acepta.
              const previo = valores[k];
              // Hasta terminar, «Comprobar» usa lo guardado y no el editor (aún vacío).
              const restaurar = (veces) => {
                if (!box.isConnected) return;
                if (!previo) { editores[k] = api; return; }
                try { api.setEditorState(JSON.stringify({ content: previo })); } catch (e) { /* contenido no válido para GeoGebra */ }
                if (contenido(api) || veces <= 0) { editores[k] = api; return; }
                setTimeout(() => restaurar(veces - 1), 250);
              };
              setTimeout(() => restaurar(8), 0);
              api.registerClientListener(ev => {
                const tipo = Array.isArray(ev) ? ev[0] : ev && ev.type;
                if (tipo !== 'editorKeyTyped' && tipo !== 'editorStop') return;
                valores[k] = contenido(api);
                guardar(borradorKey, valores);
                if (avisos[k]) { avisos[k] = ''; box.parentElement.querySelector('.error-text')?.remove(); }
                pintarVista(k);
              });
            }
          }, true).inject(box.id);
        });
      }).catch(() => {
        el.querySelectorAll('.pr-ggb').forEach(box => { box.innerHTML = '<p class="ggb-msg small">No se ha podido cargar GeoGebra. Pulsa «Texto» para escribir la respuesta.</p>'; });
      });
    }

    function pintarVista(k) {
      const box = el.querySelector(`[data-vista="${k}"]`);
      if (!box) return;
      const v = MX.vistaPrevia(ej.campos[k], valores[k]);
      if (v.vacio) { box.innerHTML = ''; return; }
      if (v.error) { box.innerHTML = `<span class="muted">${ctx.esc(v.error)}</span>`; return; }
      box.innerHTML = `<span class="muted">Se entiende:</span> ${ctx.katex(ej.campos[k].tipo === 'expresion' ? "f'(x)=" + v.tex : v.tex)}`;
    }

    function comprobar() {
      leerEditores();
      const res = ej.campos.map((c, k) => MX.comprobarCampo(c, valores[k]));
      let bloqueado = false;
      res.forEach((r, k) => {
        avisos[k] = r.estado === 'vacio' || r.estado === 'error' ? r.mensaje : '';
        if (avisos[k]) bloqueado = true;
      });
      if (bloqueado) { marcas = null; render(); return; }   // no gasta intento

      const d = datos(s.codigo);
      const st = estado(d.registros, id);
      if (terminado(st.e)) return;
      const correcto = res.every(r => r.estado === 'ok');
      const reg = {
        id: `${s.codigo}-${id}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        ts: Date.now(),
        ejercicio: id,
        intento: st.r.length + 1,
        correcto,
        respuesta: valores.join(' | ')
      };
      d.registros.push(reg);
      d.cola.push({ ...reg, solucion: solucionTexto(ej) });
      guardarDatos(s.codigo, d);
      borrar(borradorKey);
      marcas = res.map(r => r.estado === 'ok');
      if (!correcto && reg.intento === 1) valores = valores.slice();   // se conserva lo escrito para corregirlo
      render();
      el.querySelector('.feedback')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      enviarCola(s.codigo);
    }

    render();
  }

  let ggbCarga = null;
  function cargarGeoGebra() {
    if (window.GGBApplet) return Promise.resolve();
    if (!ggbCarga) {
      ggbCarga = new Promise((resolve, reject) => {
        const sc = document.createElement('script');
        sc.src = 'https://www.geogebra.org/apps/deployggb.js';
        sc.onload = resolve;
        sc.onerror = () => { ggbCarga = null; reject(); };
        document.head.appendChild(sc);
      });
    }
    return ggbCarga;
  }

  const solucionTexto = ej => ej.campos.map(c => (c.tipo === 'lista' ? (c.sol.length ? c.sol.join('; ') : 'ninguno') : c.sol)).join(' | ');

  D.vistaPractica = function (el, ctx, partes) { vista(el, ctx, partes[1]); };
  // Lo comparte el panel del profesor (assets/js/profesor.js).
  D.practicaComun = { estado, terminado, ESTADOS, barra, dibujarEvolucion, solucionTexto, api: URL_PANEL ? api : null };
})();

// Panel del profesor de la Práctica (#/profesor). El usuario y la contraseña se comprueban en el
// servidor (scripts/servidor/worker.js); aquí solo se guarda la sesión firmada que devuelve, y solo
// mientras dure la pestaña (sessionStorage).
(function () {
  'use strict';

  const D = window.M2;
  const P = D.practica;
  const MX = D.practicaMath;
  const C = D.practicaComun;
  const SES = 'mates2:profesor:sesion';

  const leerSes = () => { try { const s = JSON.parse(sessionStorage.getItem(SES)); return s && s.exp > Date.now() ? s : null; } catch (e) { return null; } };
  const guardarSes = s => { try { sessionStorage.setItem(SES, JSON.stringify(s)); } catch (e) { /* sin almacenamiento */ } };
  const borrarSes = () => { try { sessionStorage.removeItem(SES); } catch (e) { /* sin almacenamiento */ } };

  const tema = id => P.temas.find(t => t.id === id);
  const nivel = id => P.niveles.find(n => n.id === id);
  const fechaHora = ts => new Date(ts).toLocaleString('es-ES', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
  const fechaCorta = ts => new Date(ts).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  const pct = (a, b) => (b ? Math.round(a / b * 100) + ' %' : '—');

  let cache = null;          // { t, alumnos }
  let filtroEj = 'todos';

  async function cargar(forzar) {
    if (cache && !forzar && Date.now() - cache.t < 60000) return cache;
    const s = leerSes();
    if (!s) throw Object.assign(new Error('sesion'), { sesion: true });
    const res = await C.api({ accion: 'prof-datos', token: s.token });
    if (!res || !res.ok) {
      if (res && res.error === 'sesion') { borrarSes(); throw Object.assign(new Error('sesion'), { sesion: true }); }
      throw new Error(res && res.error || 'servidor');
    }
    cache = { t: Date.now(), alumnos: res.alumnos.map(resumir) };
    return cache;
  }

  // Estado de los 40 ejercicios de un alumno y sus totales.
  function resumir(a) {
    const ej = P.generar(a.variante);
    const registros = (a.registros || []).slice().sort((x, y) => x.ts - y.ts);
    const est = ej.map(e => ({ ej: e, ...C.estado(registros, e.id) }));
    const n = k => est.filter(x => x.e === k).length;
    const terminados = est.filter(x => C.terminado(x.e)).length;
    const conexiones = (a.conexiones || []).slice().sort((x, y) => x - y);
    const fallosTema = {};
    registros.filter(r => !r.correcto).forEach(r => { const e = ej.find(x => x.id === r.ejercicio); if (e) fallosTema[e.tema] = (fallosTema[e.tema] || 0) + 1; });
    const peorTema = Object.keys(fallosTema).sort((x, y) => fallosTema[y] - fallosTema[x])[0];
    return {
      ...a, ej, registros, est, conexiones, terminados,
      ok1: n('ok1'), ok2: n('ok2'), fallados: n('fallado'),
      ultima: Math.max(conexiones[conexiones.length - 1] || 0, registros.length ? registros[registros.length - 1].ts : 0) || null,
      peorTema: peorTema ? `${tema(peorTema).nombre} (${fallosTema[peorTema]})` : ''
    };
  }

  /* ------------------------------- Vistas ------------------------------- */

  function vista(el, ctx, codigo) {
    if (!C || !C.api) {
      el.innerHTML = `<header class="page-head"><h1>Panel del profesor</h1></header>
        <div class="empty"><p>La Práctica todavía no está activada: falta la dirección del servidor en <code>data/config.js</code> (<code>practicaURL</code>).</p></div>`;
      return;
    }
    if (!leerSes()) { vistaAcceso(el, ctx, codigo); return; }
    el.innerHTML = '<p class="muted" style="padding:24px 0">Cargando los resultados…</p>';
    cargar(false).then(() => {
      if (!el.isConnected) return;
      if (codigo) vistaAlumno(el, ctx, codigo); else vistaClase(el, ctx);
    }).catch(e => {
      if (!el.isConnected) return;
      if (e.sesion) vistaAcceso(el, ctx, codigo, 'Tu sesión ha caducado. Vuelve a entrar.');
      else el.innerHTML = `<div class="empty"><p>No se han podido cargar los resultados (${ctx.esc(e.message)}). Comprueba la conexión y vuelve a intentarlo.</p>
        <p style="margin-top:12px"><button class="btn" data-reintentar>Reintentar</button></p></div>`;
      el.querySelector('[data-reintentar]')?.addEventListener('click', () => vista(el, ctx, codigo));
    });
  }

  function vistaAcceso(el, ctx, codigo, aviso) {
    el.innerHTML = `
      <div class="pr-acceso">
        <header class="page-head"><h1>Panel del profesor</h1><p>Resultados de la Práctica de límites y derivadas.</p></header>
        <form class="card pf-login" novalidate>
          <label for="pf-u"><strong>Usuario</strong></label>
          <input id="pf-u" class="pr-input" autocomplete="username" autocapitalize="off" spellcheck="false" required>
          <label for="pf-p" style="margin-top:12px"><strong>Contraseña</strong></label>
          <input id="pf-p" class="pr-input" type="password" autocomplete="current-password" required>
          <div class="quiz-actions"><button class="btn btn-primary" type="submit">Entrar</button></div>
          <p class="error-text" role="alert" ${aviso ? '' : 'hidden'}>${ctx.esc(aviso || '')}</p>
        </form>
      </div>`;
    const form = el.querySelector('form');
    const err = el.querySelector('.error-text');
    const btn = form.querySelector('button');
    el.querySelector('#pf-u').focus();
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const usuario = el.querySelector('#pf-u').value.trim();
      const password = el.querySelector('#pf-p').value;
      const mostrar = m => { err.textContent = m; err.hidden = false; };
      if (!usuario || !password) return mostrar('Escribe el usuario y la contraseña.');
      btn.disabled = true; btn.textContent = 'Comprobando…';
      try {
        const res = await C.api({ accion: 'prof-login', usuario, password });
        if (res && res.ok) { guardarSes({ token: res.token, exp: res.exp }); cache = null; vista(el, ctx, codigo); return; }
        mostrar(res && res.error === 'espera' ? 'Demasiados intentos fallidos. Espera unos minutos.'
          : res && res.error === 'configuracion' ? 'El servidor no tiene configurados el usuario y la contraseña del profesor.'
          : 'Usuario o contraseña incorrectos.');
      } catch (e2) { mostrar('No se ha podido conectar con el servidor.'); }
      btn.disabled = false; btn.textContent = 'Entrar';
    });
  }

  function cabecera(ctx, titulo, sub, volver) {
    return `
      ${volver ? ctx.back('#/profesor', 'Toda la clase') : ''}
      <header class="page-head pr-head">
        <div><h1>${titulo}</h1><p>${sub}</p></div>
        <div class="row">
          <button class="btn btn-sm" data-actualizar>${ctx.icon('refresh')} Actualizar</button>
          ${volver ? '' : `<button class="btn btn-sm" data-csv>${ctx.icon('download')} Descargar CSV</button>`}
          <button class="btn btn-sm" data-salir>Salir</button>
        </div>
      </header>`;
  }

  function acciones(el, ctx, codigo) {
    el.querySelector('[data-actualizar]').addEventListener('click', () => { cache = null; vista(el, ctx, codigo); });
    el.querySelector('[data-salir]').addEventListener('click', () => { borrarSes(); cache = null; vistaAcceso(el, ctx); });
    el.querySelector('[data-csv]')?.addEventListener('click', descargarCSV);
  }

  /* ------------------------------ Toda la clase ------------------------------ */

  function mini(a) {
    const total = a.est.length;
    const n = k => a.est.filter(x => x.e === k).length;
    return `<div class="pr-barra-pista pf-mini" title="${a.terminados} de ${total} terminados">${['ok1', 'ok2', 'fallado', 'reintento'].map(k => n(k) ? `<span class="${C.ESTADOS[k].cls}" style="width:${n(k) / total * 100}%"></span>` : '').join('')}</div>`;
  }

  function vistaClase(el, ctx) {
    const al = cache.alumnos;
    const activos = al.filter(a => a.conexiones.length || a.registros.length);
    const term = al.reduce((s, a) => s + a.terminados, 0);
    const bien = al.reduce((s, a) => s + a.ok1 + a.ok2, 0);
    const intentos = al.reduce((s, a) => s + a.registros.length, 0);

    // Dificultad de cada plantilla en la clase.
    const porEj = P.plantillas.map(pl => {
      const xs = al.map(a => a.est.find(x => x.ej.id === pl.id)).filter(x => C.terminado(x.e));
      const malos = xs.filter(x => x.e === 'fallado').length, segundo = xs.filter(x => x.e === 'ok2').length;
      return { pl, n: xs.length, malos, segundo, peso: xs.length ? (malos + segundo / 2) / xs.length : 0 };
    }).filter(x => x.n).sort((a, b) => b.peso - a.peso).slice(0, 10);

    el.innerHTML = `
      ${cabecera(ctx, 'Panel del profesor', `Práctica de límites y derivadas · datos de las ${new Date(cache.t).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`)}
      <div class="grid-4 pr-stats">
        <div class="stat"><div class="stat-value">${activos.length}<span class="muted"> / ${al.length}</span></div><div class="stat-label">Alumnos que han entrado</div></div>
        <div class="stat"><div class="stat-value">${al.length ? (term / al.length).toFixed(1).replace('.', ',') : 0}</div><div class="stat-label">Ejercicios terminados por alumno (media)</div></div>
        <div class="stat"><div class="stat-value">${pct(bien, term)}</div><div class="stat-label">Acierto en los terminados</div></div>
        <div class="stat"><div class="stat-value">${intentos}</div><div class="stat-label">Intentos registrados</div></div>
      </div>

      <section class="section">
        <div class="section-head"><h2>Alumnos</h2><span class="small muted">Pulsa un nombre para ver todo su detalle</span></div>
        <div class="pf-tabla-wrap">
          <table class="pf-tabla">
            <thead><tr><th>Alumno</th><th>Última actividad</th><th class="num">Conex.</th><th>Terminados</th><th class="num">Correctos</th><th class="num" title="Bien al primer intento">1.er int.</th><th class="num" title="Bien al segundo intento">2.º int.</th><th class="num" title="Fallados en los dos intentos">Fallados</th><th class="num">Acierto</th><th>Más fallos</th></tr></thead>
            <tbody>${al.map(a => `
              <tr>
                <td><a href="#/profesor/${a.codigo}">${ctx.esc(a.nombre)} ${ctx.esc(a.apellido)}</a></td>
                <td>${a.ultima ? fechaHora(a.ultima) : '<span class="muted">Sin entrar</span>'}</td>
                <td class="num">${a.conexiones.length}</td>
                <td><div class="pf-term"><span>${a.terminados}/40</span>${mini(a)}</div></td>
                <td class="num"><strong>${a.ok1 + a.ok2}</strong></td><td class="num">${a.ok1}</td><td class="num">${a.ok2}</td><td class="num">${a.fallados}</td>
                <td class="num">${pct(a.ok1 + a.ok2, a.terminados)}</td>
                <td class="small">${ctx.esc(a.peorTema)}</td>
              </tr>`).join('')}</tbody>
          </table>
        </div>
      </section>

      <section class="section card">
        <div class="section-head"><h2>La clase por temas</h2></div>
        <div class="pr-leyenda small">
          <span><i class="sw ok"></i>Bien al 1.er intento</span><span><i class="sw ok2"></i>Bien al 2.º</span>
          <span><i class="sw ko"></i>Fallado</span><span><i class="sw warn"></i>Con un intento</span><span><i class="sw pend"></i>Pendiente</span>
        </div>
        <div class="pr-barras">${P.temas.map(t => C.barra(t.nombre, al.flatMap(a => a.est.filter(x => x.ej.tema === t.id)))).join('')}</div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Ejercicios que más cuestan</h2></div>
        ${porEj.length ? `<div class="list">${porEj.map(x => `
          <div class="pf-dif">
            <span class="pr-id">${x.pl.id}</span>
            <span class="grow"><span>${ctx.esc(tema(x.pl.tema).nombre)} · ${nivel(x.pl.nivel).nombre.toLowerCase()}</span>
              <span class="small muted" style="display:block">${x.malos} fallado${x.malos === 1 ? '' : 's'} y ${x.segundo} al segundo intento, de ${x.n} que lo han terminado</span></span>
            <div class="pr-barra-pista pf-mini" style="width:160px"><span class="ko" style="width:${x.malos / x.n * 100}%"></span><span class="ok2" style="width:${x.segundo / x.n * 100}%"></span></div>
          </div>`).join('')}</div>` : '<div class="empty">Todavía no hay ejercicios terminados.</div>'}
      </section>`;
    acciones(el, ctx);
  }

  /* ------------------------------- Un alumno ------------------------------- */

  function respuestaHTML(ctx, ej, texto) {
    const partes = String(texto || '').split(' | ');
    return ej.campos.map((c, k) => {
      const t = partes[k] == null ? '' : partes[k];
      const v = MX.vistaPrevia(c, t);
      const vis = v.tex ? ctx.katex(v.tex) : '';
      return `<span class="pf-resp"><span class="small muted">${c.etiqueta}</span> <code>${ctx.esc(t) || '—'}</code>${vis ? ` <span class="muted">→</span> ${vis}` : ''}</span>`;
    }).join('');
  }

  function vistaAlumno(el, ctx, codigo) {
    const a = cache.alumnos.find(x => x.codigo === codigo);
    if (!a) { el.innerHTML = `${ctx.back('#/profesor', 'Toda la clase')}<div class="empty">No hay ningún alumno con ese código.</div>`; return; }
    // Filtros: cada uno dice exactamente qué ejercicios muestra.
    const filtros = {
      todos: ['Todos', () => true],
      correctos: ['Correctos', x => x.e === 'ok1' || x.e === 'ok2'],
      ok1: ['Bien al 1.er intento', x => x.e === 'ok1'],
      ok2: ['Bien al 2.º intento', x => x.e === 'ok2'],
      fallado: ['Fallados en los dos intentos', x => x.e === 'fallado'],
      reintento: ['Fallado el 1.º, sin terminar', x => x.e === 'reintento'],
      pendiente: ['Sin hacer', x => x.e === 'pendiente']
    };
    if (!filtros[filtroEj]) filtroEj = 'todos';
    const visibles = a.est.filter(filtros[filtroEj][1]);
    const nRe = a.est.filter(x => x.e === 'reintento').length, nPen = a.est.filter(x => x.e === 'pendiente').length;
    const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
    const dias = {};
    a.registros.forEach(r => { const k = new Date(r.ts).toDateString(); dias[k] = (dias[k] || 0) + 1; });

    el.innerHTML = `
      ${cabecera(ctx, `${ctx.esc(a.nombre)} ${ctx.esc(a.apellido)}`, `Código ${a.codigo} · variante ${a.variante + 1} de los ejercicios · ${plural(a.conexiones.length, 'conexión', 'conexiones')}`, true)}
      <div class="grid-4 pr-stats">
        <div class="stat"><div class="stat-value">${a.ok1 + a.ok2}<span class="muted"> / 40</span></div><div class="stat-label">Correctos (${a.ok1} al 1.er intento, ${a.ok2} al 2.º)</div></div>
        <div class="stat"><div class="stat-value">${a.fallados}</div><div class="stat-label">Fallados en los dos intentos</div></div>
        <div class="stat"><div class="stat-value">${a.terminados}<span class="muted"> / 40</span></div><div class="stat-label">Terminados (bien o fallados)</div></div>
        <div class="stat"><div class="stat-value">${pct(a.ok1 + a.ok2, a.terminados)}</div><div class="stat-label">Acierto en los terminados</div></div>
      </div>

      <div class="pf-dos">
        <section class="section card">
          <div class="section-head"><h2>Por temas</h2></div>
          <div class="pr-barras">${P.temas.map(t => C.barra(t.nombre, a.est.filter(x => x.ej.tema === t.id))).join('')}</div>
          <h3 class="pr-sub">Evolución</h3>
          <div class="chart" id="pf-evolucion"></div>
        </section>
        <section class="section card">
          <div class="section-head"><h2>Conexiones</h2></div>
          ${a.conexiones.length ? `
            <p class="small muted">Primera: ${fechaHora(a.conexiones[0])} · última: ${fechaHora(a.conexiones[a.conexiones.length - 1])}</p>
            <ul class="pf-conex small">${a.conexiones.slice(-15).reverse().map(c => `<li>${fechaHora(c)}</li>`).join('')}</ul>
            ${a.conexiones.length > 15 ? `<p class="small muted">… y ${a.conexiones.length - 15} anteriores.</p>` : ''}
            <h3 class="pr-sub">Intentos por día</h3>
            <ul class="pf-conex small">${Object.keys(dias).map(k => `<li>${fechaCorta(new Date(k).getTime())}: ${dias[k]} intento${dias[k] === 1 ? '' : 's'}</li>`).join('')}</ul>`
            : '<p class="muted">Todavía no ha entrado.</p>'}
        </section>
      </div>

      <section class="section">
        <div class="section-head"><h2>Ejercicio a ejercicio</h2></div>
        <p class="pf-resumen">
          Ha resuelto bien <strong>${plural(a.ok1 + a.ok2, 'ejercicio', 'ejercicios')}</strong>
          (${a.ok1} al primer intento y ${a.ok2} al segundo)${a.fallados ? `, ha fallado <strong>${a.fallados}</strong> en los dos intentos` : ''}${nRe ? `, tiene ${plural(nRe, 'ejercicio', 'ejercicios')} con el primer intento fallado y sin terminar` : ''}
          y le ${nPen === 1 ? 'queda' : 'quedan'} <strong>${plural(nPen, 'ejercicio', 'ejercicios')} sin hacer</strong>.
        </p>
        <div class="chips" role="group" aria-label="Filtrar ejercicios" style="margin-bottom:12px">
          ${Object.keys(filtros).map(k => `<button class="chip" data-f="${k}" aria-pressed="${filtroEj === k}">${filtros[k][0]} (${a.est.filter(filtros[k][1]).length})</button>`).join('')}
        </div>
        ${visibles.length ? visibles.map(x => `
          <details class="fold pf-ej" ${x.e === 'fallado' && filtroEj !== 'todos' ? 'open' : ''}>
            <summary>
              <span class="pr-id">${x.ej.id}</span>
              <span class="grow">${ctx.esc(tema(x.ej.tema).nombre)} · ${nivel(x.ej.nivel).nombre.toLowerCase()}</span>
              <span class="pr-estado ${C.ESTADOS[x.e].cls}">${C.ESTADOS[x.e].corto}</span>
            </summary>
            <div class="fold-body">
              <div class="pf-enun">${x.ej.enunciado}</div>
              ${x.r.length ? x.r.map(r => `
                <div class="pf-intento ${r.correcto ? 'ok' : 'ko'}">
                  <div class="small"><strong>${r.correcto ? '✓' : '✗'} Intento ${r.intento}</strong> <span class="muted">· ${fechaHora(r.ts)}</span></div>
                  ${respuestaHTML(ctx, x.ej, r.respuesta)}
                </div>`).join('') : '<p class="small muted">Sin intentos.</p>'}
              <div class="pf-correcta small"><strong>Respuesta correcta:</strong> ${x.ej.campos.map(c => `<span class="pf-resp"><span class="muted">${c.etiqueta}</span> ${c.ver}</span>`).join('')}</div>
              <details class="fold"><summary class="small">Pista y resolución</summary><div class="fold-body small"><p><strong>Pista:</strong> ${x.ej.pista}</p><div><strong>Resolución:</strong> ${x.ej.solucion}</div></div></details>
            </div>
          </details>`).join('') : '<div class="empty">No hay ejercicios en este grupo.</div>'}
      </section>`;

    ctx.typeset(el);
    C.dibujarEvolucion(el.querySelector('#pf-evolucion'), a.registros, ctx);
    acciones(el, ctx, codigo);
    el.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { filtroEj = b.dataset.f; vistaAlumno(el, ctx, codigo); el.querySelector(`[data-f="${filtroEj}"]`)?.focus(); }));
  }

  /* --------------------------------- CSV --------------------------------- */

  function descargarCSV() {
    const q = v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const filas = [['Nombre', 'Apellido', 'Código', 'Fecha', 'Ejercicio', 'Tema', 'Nivel', 'Intento', 'Resultado', 'Respuesta del alumno', 'Respuesta correcta']];
    cache.alumnos.forEach(a => a.registros.forEach(r => {
      const e = a.ej.find(x => x.id === r.ejercicio);
      filas.push([a.nombre, a.apellido, a.codigo, fechaHora(r.ts), r.ejercicio, e ? tema(e.tema).nombre : '', e ? nivel(e.nivel).nombre : '',
        r.intento, r.correcto ? 'Correcto' : 'Incorrecto', r.respuesta, r.solucion || (e ? C.solucionTexto(e) : '')]);
    }));
    const csv = '﻿' + filas.map(f => f.map(q).join(';')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = Object.assign(document.createElement('a'), { href: url, download: `practica-resultados-${new Date().toISOString().slice(0, 10)}.csv` });
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  D.vistaProfesor = function (el, ctx, partes) { vista(el, ctx, partes[1]); };
})();

(function () {
  'use strict';

  const D = window.M2;
  const main = document.getElementById('main');

  /* ------------------------------------------------------------------ */
  /* Utilidades                                                          */
  /* ------------------------------------------------------------------ */

  const PFX = 'mates2:';
  const store = {
    get(k, def) {
      try { const v = localStorage.getItem(PFX + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; }
    },
    set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } },
    del(k) { try { localStorage.removeItem(PFX + k); } catch (e) { /* sin almacenamiento */ } },
    clearAll() {
      try { Object.keys(localStorage).filter(k => k.startsWith(PFX)).forEach(k => localStorage.removeItem(k)); } catch (e) { /* sin almacenamiento */ }
    }
  };

  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fmtDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;

  // Notación española de las funciones trigonométricas, como en los exámenes de Castilla y León.
  const KATEX_MACROS = { '\\sin': '\\operatorname{sen}', '\\tan': '\\operatorname{tg}', '\\arcsin': '\\operatorname{arcsen}', '\\arctan': '\\operatorname{arctg}' };

  function typeset(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        macros: KATEX_MACROS,
        throwOnError: false
      });
    }
  }

  // Fórmula suelta a HTML (vista previa de lo que escribe el alumno en la Práctica).
  function texKatex(tex) {
    if (!window.katex) return `<code>${esc(tex)}</code>`;
    return window.katex.renderToString(tex, { throwOnError: false, macros: KATEX_MACROS });
  }

  function toast(msg) {
    const n = document.createElement('div');
    n.className = 'toast';
    n.setAttribute('role', 'status');
    n.textContent = msg;
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 2200);
  }

  const bloque = id => D.bloques.find(b => b.id === id);
  // Los simulacros usan problemas de los dos bancos: el listado de Análisis y el resto de bloques.
  const problema = id => D.listado.find(p => p.id === id) || D.problemas.find(p => p.id === id);

  /* ------------------------------------------------------------------ */
  /* Iconos (trazos simples, heredan el color)                           */
  /* ------------------------------------------------------------------ */

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9v11h13V9"/>',
    test: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3.5 6 1.5 1.5L8 4.5"/><path d="m3.5 12 1.5 1.5L8 10.5"/><path d="m3.5 18 1.5 1.5L8 16.5"/>',
    book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    alert: '<path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    chart: '<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    matrix: '<path d="M8 4H5v16h3M16 4h3v16h-3"/><path d="M9.5 9h.01M14.5 9h.01M9.5 15h.01M14.5 15h.01"/>',
    analysis: '<path d="M3 3v18h18"/><path d="M6 16c2.5-7 5-7 7-3s4 3 7-5"/>',
    cube: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01M12 12h.01"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    printer: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 20h14"/>'
  };
  const icon = (name, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  const blockIcon = b => icon({ matrix: 'matrix', chart: 'analysis', cube: 'cube', dice: 'dice' }[b.icono]);

  /* ------------------------------------------------------------------ */
  /* Navegación                                                          */
  /* ------------------------------------------------------------------ */

  const NAV = [
    { href: '#/', key: '', label: 'Inicio', icon: 'home' },
    { href: '#/tests', key: 'tests', label: 'Tests', icon: 'test' },
    { href: '#/problemas', key: 'problemas', label: 'Problemas', icon: 'book' },
    { href: '#/simulacros', key: 'simulacros', label: 'Simulacros', icon: 'clock' },
    { href: '#/practica', key: 'practica', label: 'Práctica', icon: 'bolt' },
    { href: '#/progreso', key: 'progreso', label: 'Progreso', icon: 'chart' }
  ];
  const SECTION_OF = { test: 'tests', 'test-rapido': 'tests', problema: 'problemas', simulacro: 'simulacros', examen: 'simulacros' };

  function renderNav(section) {
    const cur = SECTION_OF[section] || section;
    document.querySelector('.nav').innerHTML = NAV.map(n =>
      `<a href="${n.href}" ${n.key === cur ? 'aria-current="page"' : ''}>${n.label}</a>`).join('');
    document.querySelector('.tabbar').innerHTML = NAV.filter(n => !n.desktopOnly).map(n =>
      `<a href="${n.href}" ${n.key === cur ? 'aria-current="page"' : ''}>${icon(n.icon)}<span>${n.label}</span></a>`).join('');
    // Acceso del profesor: botón fijo en la barra superior, visible también en el móvil.
    const prof = document.getElementById('prof-link');
    if (prof) {
      prof.innerHTML = `${icon('eye')}<span>Profesor</span>`;
      if (cur === 'profesor') prof.setAttribute('aria-current', 'page'); else prof.removeAttribute('aria-current');
    }
  }

  let cleanups = [];
  function onCleanup(fn) { cleanups.push(fn); }

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [path, qs] = raw.split('?');
    const parts = path.split('/').filter(Boolean).map(decodeURIComponent);
    const query = Object.fromEntries(new URLSearchParams(qs || ''));
    return { parts, query };
  }

  function router() {
    cleanups.forEach(fn => fn());
    cleanups = [];
    const { parts, query } = parseHash();
    const section = parts[0] || '';
    renderNav(section);

    const view = document.createElement('div');
    view.className = 'view';
    main.replaceChildren(view);

    switch (section) {
      case '': viewHome(view); break;
      case 'tests': viewTests(view, query); break;
      case 'test': viewTest(view, parts[1]); break;
      case 'test-rapido': viewQuickTest(view); break;
      case 'problemas': viewProblemas(view, query); break;
      case 'problema': viewProblema(view, parts[1]); break;
      case 'simulacros': viewSimulacros(view); break;
      case 'simulacro': viewSimulacro(view, parts[1]); break;
      case 'examen': viewExamenPAU(view, parts[1]); break;
      case 'errores': viewErrores(view, query); break;
      case 'progreso': viewProgreso(view); break;
      case 'practica':
        if (D.vistaPractica) D.vistaPractica(view, { esc, icon, back, typeset, katex: texKatex }, parts);
        else view.innerHTML = notFound();
        break;
      case 'profesor':
        if (D.vistaProfesor) D.vistaProfesor(view, { esc, icon, back, typeset, katex: texKatex }, parts);
        else view.innerHTML = notFound();
        break;
      default: view.innerHTML = notFound();
    }
    typeset(view);
    window.scrollTo(0, 0);
  }

  const notFound = () => `<div class="empty"><p>Esta página no existe.</p><p style="margin-top:12px"><a class="btn" href="#/">Volver al inicio</a></p></div>`;
  const back = (href, label) => `<a class="back" href="${href}">${icon('arrowLeft')} ${label}</a>`;

  /* ------------------------------------------------------------------ */
  /* Inicio                                                              */
  /* ------------------------------------------------------------------ */

  function blockProgress(bid) {
    const tests = D.tests.filter(t => t.bloque === bid);
    const probs = D.listado.filter(p => p.bloque === bid);
    const tr = store.get('tests', {});
    const pr = store.get('problemas', {});
    const done = tests.filter(t => tr[t.id]).length + probs.filter(p => pr[p.id] === 'domino').length;
    const total = tests.length + probs.length;
    return total ? Math.round((done / total) * 100) : 0;
  }

  function simState(id) { return store.get('sim:' + id, { estado: 'intro' }); }

  function viewHome(el) {
    const enCurso = D.simulacros.find(s => simState(s.id).estado === 'examen');
    const caminos = [
      { href: '#/tests', nombre: 'Tests', texto: 'Teoría y práctica con corrección al momento.', n: plural(D.tests.length, 'test', 'tests') },
      { href: '#/problemas', nombre: 'Problemas', texto: 'Ejercicios de la PAU resueltos paso a paso.', n: plural(D.listado.length, 'problema', 'problemas') },
      { href: '#/simulacros', nombre: 'Simulacros', texto: 'Exámenes completos con revisión guiada.', n: plural((D.examenesPAU || D.simulacros).length, 'examen', 'exámenes') }
    ];

    el.classList.add('home-view');
    el.innerHTML = `
      <section class="home-hero">
        <h1 class="display">Matemáticas II</h1>
        <div class="home-copy">
          <p class="lede">Practica para los exámenes del curso y la PAU de Castilla y León, a tu ritmo.</p>
          <div class="row" style="margin-top:28px">
            <a class="btn btn-primary" href="#/tests">Hacer un test</a>
            <a class="btn" href="#/problemas">Ver problemas</a>
          </div>
        </div>
        <figure class="plot">
          <svg id="plot" viewBox="0 0 600 340" role="img" aria-label="Gráfica de la función f(x) = 2x por e elevado a menos 2x cuadrado, con su recta tangente">
            <defs><clipPath id="plot-clip"><rect x="0" y="0" width="600" height="340" rx="0"/></clipPath></defs>
            <g class="plot-grid"></g>
            <g clip-path="url(#plot-clip)">
              <path class="plot-curve" pathLength="1"/>
              <line class="plot-tangent"/>
              <circle class="plot-point" r="5"/>
            </g>
          </svg>
          <figcaption>
            <span>$f(x) = 2x\\,e^{-2x^2}$</span>
            <span class="plot-slope" aria-live="off"></span>
          </figcaption>
        </figure>
      </section>

      <a class="resume prof-acceso" href="#/profesor">
        ${icon('eye')}<span><strong>Profesorado:</strong> progreso, aciertos y fallos de cada alumno en la Práctica</span><span class="resume-go">Panel del profesor</span>
      </a>

      ${enCurso ? `
      <a class="resume" href="#/simulacro/${enCurso.id}">
        ${icon('clock')}<span>Tienes a medias el <strong>${esc(enCurso.titulo)}</strong></span><span class="resume-go">Continuar</span>
      </a>` : ''}

      <nav class="paths" aria-label="Qué quieres hacer">
        ${caminos.map(c => `
          <a class="path" href="${c.href}">
            <span class="path-name">${c.nombre}</span>
            <span class="path-text">${c.texto}</span>
            <span class="path-meta">${c.n}</span>
          </a>`).join('')}
      </nav>

      <section class="home-blocks">
        <h2>Por bloques</h2>
        <div class="blocks">
          ${D.bloques.map(b => {
            const pct = blockProgress(b.id);
            return `<a class="block-row b-${b.id}" href="#/problemas?b=${b.id}">
              <span class="block-swatch" aria-hidden="true"></span>
              <span class="block-body">
                <span class="block-name">${b.nombre}</span>
                <span class="block-topics">${b.temas.join(', ')}</span>
                <span class="block-line" aria-label="Progreso ${pct} %"><span style="width:${pct}%"></span></span>
              </span>
              ${icon('chevron', 'chev')}
            </a>`;
          }).join('')}
        </div>
      </section>`;

    mountPlot(el.querySelector('#plot'), el.querySelector('.plot-slope'));
  }

  // Gráfica del inicio: f(x) = 2x·e^(−2x²) (PAU junio 2025) con la tangente que sigue al puntero.
  function mountPlot(svg, slopeEl) {
    const W = 600, H = 340, PAD = 24;
    const X0 = -2.5, X1 = 2.5, Y0 = -0.8, Y1 = 0.8;
    const px = x => PAD + ((x - X0) / (X1 - X0)) * (W - 2 * PAD);
    const py = y => H / 2 - (y / Y1) * (H / 2 - PAD);
    const f = x => 2 * x * Math.exp(-2 * x * x);
    const df = x => (2 - 8 * x * x) * Math.exp(-2 * x * x);
    const ns = 'http://www.w3.org/2000/svg';

    const grid = svg.querySelector('.plot-grid');
    const line = (x1, y1, x2, y2, cls) => {
      const l = document.createElementNS(ns, 'line');
      l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2);
      l.setAttribute('class', cls);
      grid.appendChild(l);
    };
    for (let x = X0; x <= X1 + 1e-9; x += 0.25) line(px(x), 0, px(x), H, Math.abs(x % 1) < 1e-9 ? 'grid-major' : 'grid-minor');
    for (let y = Y0; y <= Y1 + 1e-9; y += 0.1) line(0, py(y), W, py(y), Math.abs(Math.round(y * 10) % 5) === 0 ? 'grid-major' : 'grid-minor');
    line(0, py(0), W, py(0), 'grid-axis');
    line(px(0), 0, px(0), H, 'grid-axis');

    let d = '';
    for (let k = 0; k <= 240; k++) {
      const x = X0 + ((X1 - X0) * k) / 240;
      d += `${k ? 'L' : 'M'}${px(x).toFixed(1)} ${py(f(x)).toFixed(1)}`;
    }
    svg.querySelector('.plot-curve').setAttribute('d', d);

    const tangent = svg.querySelector('.plot-tangent');
    const point = svg.querySelector('.plot-point');
    const fmt = n => (Math.abs(n) < 0.005 ? 0 : n).toFixed(2).replace('.', ',');

    function place(x) {
      x = Math.max(X0, Math.min(X1, x));
      const cx = px(x), cy = py(f(x));
      const vx = (W - 2 * PAD) / (X1 - X0);
      const vy = -df(x) * (H / 2 - PAD) / Y1;
      const len = Math.hypot(vx, vy);
      const L = 120;
      tangent.setAttribute('x1', cx - (vx / len) * L); tangent.setAttribute('y1', cy - (vy / len) * L);
      tangent.setAttribute('x2', cx + (vx / len) * L); tangent.setAttribute('y2', cy + (vy / len) * L);
      point.setAttribute('cx', cx); point.setAttribute('cy', cy);
      slopeEl.textContent = `pendiente en x = ${fmt(x)}: ${fmt(df(x))}`;
    }

    function fromPointer(e) {
      const r = svg.getBoundingClientRect();
      const sx = ((e.clientX - r.left) / r.width) * W;
      place(X0 + ((sx - PAD) / (W - 2 * PAD)) * (X1 - X0));
    }

    svg.addEventListener('pointermove', fromPointer);
    svg.addEventListener('pointerdown', fromPointer);
    place(0.5);
  }

  const stat = (label, value) => `<div class="stat"><div class="stat-label">${label}</div><div class="stat-value">${value}</div></div>`;

  /* ------------------------------------------------------------------ */
  /* Tests                                                               */
  /* ------------------------------------------------------------------ */

  function chips(options, current, attr) {
    return `<div class="chips" role="group">${options.map(o =>
      `<button class="chip" data-${attr}="${o.id}" aria-pressed="${o.id === current}">${o.dot ? `<span class="dot b-${o.id}"></span>` : ''}${o.label}</button>`).join('')}</div>`;
  }
  const bloqueChips = (withGeneral) => [{ id: 'todos', label: 'Todos' }]
    .concat(withGeneral ? [{ id: 'general', label: 'General' }] : [])
    .concat(D.bloques.map(b => ({ id: b.id, label: b.nombre, dot: true })));

  const NIVELES = [{ id: 'facil', label: 'Fácil' }, { id: 'medio', label: 'Medio' }, { id: 'dificil', label: 'Difícil' }];
  const TIPOS = [{ id: 'teoria', label: 'Teoría' }, { id: 'practica', label: 'Práctica' }];
  const nivelLabel = id => NIVELES.find(n => n.id === id).label;
  const testTitle = t => `${t.tipo === 'teoria' ? 'Teoría de ' + bloque(t.bloque).nombre.toLowerCase() : t.tema}`;
  const testSubtitle = t => `${bloque(t.bloque).nombre}, ${t.tipo === 'teoria' ? 'teoría' : 'práctica'}, nivel ${nivelLabel(t.nivel).toLowerCase()}`;

  function segmented(name, options, current, cls = '') {
    return `<div class="seg ${cls}" role="radiogroup" aria-label="${name}">${options.map(o =>
      `<button role="radio" data-pick="${name}:${o.id}" aria-checked="${o.id === current}" aria-pressed="${o.id === current}" ${o.disabled ? 'data-empty="true"' : ''}>
        ${o.dot ? `<span class="dot b-${o.id}" aria-hidden="true"></span>` : ''}${o.label}</button>`).join('')}</div>`;
  }

  function recordAttempt(entry) {
    const h = store.get('historial', []);
    h.push({ ...entry, fecha: Date.now() });
    store.set('historial', h.slice(-200));
  }

  function viewTests(el, query) {
    const saved = store.get('tests-filtro', {});
    const pick = {
      bloque: query.b || saved.bloque || 'algebra',
      tipo: saved.tipo || 'practica',
      nivel: saved.nivel || 'medio',
      grafica: saved.grafica || 'todos'
    };
    let ro = null;

    function renderPicker() {
      const tr = store.get('tests', {});
      const delTipo = D.tests.filter(t => t.bloque === pick.bloque && t.tipo === pick.tipo);
      const list = delTipo.filter(t => t.nivel === pick.nivel);
      const nivelesConTest = new Set(delTipo.map(t => t.nivel));
      return `
        <div class="picker-row">
          <span class="picker-label">Bloque</span>
          ${segmented('bloque', D.bloques.map(b => ({ id: b.id, label: b.nombre, dot: true })), pick.bloque, 'seg-blocks')}
        </div>
        <div class="picker-pair">
          <div class="picker-row">
            <span class="picker-label">Tipo</span>
            ${segmented('tipo', TIPOS, pick.tipo)}
          </div>
          <div class="picker-row">
            <span class="picker-label">Nivel</span>
            ${segmented('nivel', NIVELES.map(n => ({ ...n, disabled: !nivelesConTest.has(n.id) })), pick.nivel)}
          </div>
        </div>
        <div class="picker-results" aria-live="polite">
          ${list.length ? list.map(t => {
            const r = tr[t.id];
            return `<a class="test-row b-${t.bloque}" href="#/test/${t.id}">
              <span class="test-row-main">
                <span class="test-row-title">${esc(testTitle(t))}</span>
                <span class="test-row-meta">${t.preguntas.length} preguntas${r ? `, último resultado ${r.aciertos} de ${r.total}` : ''}</span>
              </span>
              <span class="test-row-go">Empezar</span>
            </a>`;
          }).join('') : `
            <p class="small muted">No hay tests de ${pick.tipo === 'teoria' ? 'teoría' : 'práctica'} de nivel ${nivelLabel(pick.nivel).toLowerCase()} en ${bloque(pick.bloque).nombre}.
            Prueba con el nivel ${[...nivelesConTest].map(n => nivelLabel(n).toLowerCase()).join(' o ')}.</p>`}
        </div>`;
    }

    function historial() {
      const h = store.get('historial', []);
      return pick.grafica === 'todos' ? h : h.filter(x => x.bloque === pick.grafica);
    }

    function renderChartCard() {
      const all = store.get('historial', []);
      const data = historial().slice(-20);
      const media = data.length ? Math.round(data.slice(-5).reduce((s, x) => s + x.aciertos / x.total, 0) / Math.min(5, data.length) * 100) : 0;
      return `
        <div class="chart-head">
          <h2>Tus resultados</h2>
          ${all.length ? `<label class="chart-filter"><span class="sr-only">Filtrar por bloque</span>
            <select data-grafica>
              <option value="todos" ${pick.grafica === 'todos' ? 'selected' : ''}>Todos los bloques</option>
              ${D.bloques.map(b => `<option value="${b.id}" ${pick.grafica === b.id ? 'selected' : ''}>${b.nombre}</option>`).join('')}
            </select></label>` : ''}
        </div>
        ${data.length ? `
          <p class="chart-sub">${data.length === 1 ? 'Tu primer intento' : `Aciertos en tus últimos ${data.length} tests`}${data.length >= 2 ? `. Media de los 5 más recientes: ${media} %` : ''}</p>
          <div class="chart" id="chart"></div>
          <details class="fold chart-table">
            <summary>Ver como tabla</summary>
            <div class="fold-body">
              <table>
                <thead><tr><th>Fecha</th><th>Test</th><th>Aciertos</th></tr></thead>
                <tbody>${data.slice().reverse().map(x => `<tr><td>${new Date(x.fecha).toLocaleDateString('es-ES')}</td><td>${esc(x.nombre)}</td><td>${x.aciertos} de ${x.total}</td></tr>`).join('')}</tbody>
              </table>
            </div>
          </details>`
        : `<div class="chart-empty">${all.length ? 'Aún no has hecho tests de este bloque.' : 'Cuando termines tu primer test verás aquí cómo evolucionan tus aciertos.'}</div>`}`;
    }

    function drawChart() {
      const box = el.querySelector('#chart');
      if (!box) return;
      const data = historial().slice(-20);
      const W = Math.max(260, box.clientWidth);
      const H = 220;
      const m = { t: 14, r: 14, b: 28, l: 44 };
      const iw = W - m.l - m.r, ih = H - m.t - m.b;
      const x = i => m.l + (data.length === 1 ? iw / 2 : (i / (data.length - 1)) * iw);
      const y = v => m.t + ih - v * ih;
      const pts = data.map((d, i) => [x(i), y(d.aciertos / d.total)]);
      const path = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
      const fecha = ts => new Date(ts).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });

      box.innerHTML = `
        <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Porcentaje de aciertos en tus últimos ${data.length} tests">
          ${[0, 0.5, 1].map(v => `
            <line class="c-grid" x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}"/>
            <text class="c-axis" x="${m.l - 10}" y="${y(v) + 4}" text-anchor="end">${v * 100} %</text>`).join('')}
          <text class="c-axis" x="${m.l}" y="${H - 6}">${fecha(data[0].fecha)}</text>
          ${data.length > 1 ? `<text class="c-axis" x="${W - m.r}" y="${H - 6}" text-anchor="end">${fecha(data[data.length - 1].fecha)}</text>` : ''}
          <line class="c-cross" x1="0" x2="0" y1="${m.t}" y2="${m.t + ih}" visibility="hidden"/>
          ${data.length > 1 ? `<path class="c-line" d="${path}"/>` : ''}
          ${pts.map((p, i) => `<circle class="c-dot" data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="4"/>`).join('')}
          <rect class="c-hit" x="${m.l - 10}" y="0" width="${iw + 20}" height="${H}"/>
        </svg>
        <div class="c-tip" hidden></div>`;

      const svg = box.querySelector('svg');
      const tip = box.querySelector('.c-tip');
      const cross = box.querySelector('.c-cross');
      const dots = box.querySelectorAll('.c-dot');

      function show(i) {
        const d = data[i];
        const [px, py] = pts[i];
        cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.setAttribute('visibility', 'visible');
        dots.forEach((c, k) => c.classList.toggle('on', k === i));
        tip.innerHTML = `<strong>${d.aciertos} de ${d.total}</strong><span>${esc(d.nombre)}</span><span class="c-tip-date">${new Date(d.fecha).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}</span>`;
        tip.hidden = false;
        const tw = tip.offsetWidth;
        tip.style.left = `${Math.min(Math.max(px - tw / 2, 0), W - tw)}px`;
        tip.style.top = `${Math.max(py - tip.offsetHeight - 12, 0)}px`;
      }
      function hide() {
        tip.hidden = true;
        cross.setAttribute('visibility', 'hidden');
        dots.forEach(c => c.classList.remove('on'));
      }
      function nearest(e) {
        const r = svg.getBoundingClientRect();
        const mx = e.clientX - r.left;
        let best = 0;
        pts.forEach((p, i) => { if (Math.abs(p[0] - mx) < Math.abs(pts[best][0] - mx)) best = i; });
        return best;
      }
      svg.addEventListener('pointermove', e => show(nearest(e)));
      svg.addEventListener('pointerdown', e => show(nearest(e)));
      svg.addEventListener('pointerleave', hide);
      dots[dots.length - 1].classList.add('on');
    }

    function render() {
      el.innerHTML = `
        <header class="page-head">
          <h1>Tests</h1>
          <p>Elige bloque, tipo y nivel. Cada test tiene diez preguntas que se corrigen al momento con su explicación.</p>
        </header>
        <div class="tests-layout">
          <section class="picker" aria-label="Elegir test">${renderPicker()}</section>
          <section class="chart-card" aria-label="Tus resultados">${renderChartCard()}</section>
        </div>
        <a class="quick" href="#/test-rapido">
          <span><span class="quick-title">Test rápido</span><span class="quick-text">Diez preguntas al azar de todos los bloques</span></span>
          ${icon('chevron', 'chev')}
        </a>`;
      typeset(el);
      drawChart();
    }

    function save() { store.set('tests-filtro', pick); }

    el.addEventListener('click', e => {
      const b = e.target.closest('[data-pick]');
      if (!b) return;
      const [name, value] = b.dataset.pick.split(':');
      pick[name] = value;
      if (name !== 'nivel') {
        const niveles = D.tests.filter(t => t.bloque === pick.bloque && t.tipo === pick.tipo).map(t => t.nivel);
        if (!niveles.includes(pick.nivel)) pick.nivel = niveles.includes('medio') ? 'medio' : niveles[0];
      }
      save();
      const picker = el.querySelector('.picker');
      picker.innerHTML = renderPicker();
      typeset(picker);
      picker.querySelector(`[data-pick="${name}:${value}"]`)?.focus();
    });

    el.addEventListener('change', e => {
      if (!e.target.matches('[data-grafica]')) return;
      pick.grafica = e.target.value;
      save();
      const card = el.querySelector('.chart-card');
      card.innerHTML = renderChartCard();
      drawChart();
      card.querySelector('[data-grafica]')?.focus();
    });

    if (window.ResizeObserver) {
      let lastW = 0;
      ro = new ResizeObserver(entries => {
        const w = Math.round(entries[0].contentRect.width);
        if (w !== lastW) { lastW = w; drawChart(); }
      });
      onCleanup(() => ro.disconnect());
    }
    render();
    const card = el.querySelector('.chart-card');
    if (ro && card) ro.observe(card);
  }

  function viewTest(el, id) {
    const test = D.tests.find(t => t.id === id);
    if (!test) { el.innerHTML = notFound(); return; }
    runQuiz(el, test.preguntas, {
      titulo: testTitle(test),
      subtitulo: testSubtitle(test),
      bloqueId: test.bloque,
      onFinish(aciertos, total) {
        const tr = store.get('tests', {});
        const prev = tr[id];
        tr[id] = { aciertos, total, fecha: fmtDate(new Date()), intentos: (prev ? prev.intentos || 1 : 0) + 1 };
        store.set('tests', tr);
        recordAttempt({ id, bloque: test.bloque, nombre: `${testTitle(test)} (${nivelLabel(test.nivel).toLowerCase()})`, aciertos, total });
      }
    });
  }

  function viewQuickTest(el) {
    const pool = D.tests.flatMap(t => t.preguntas.map(q => ({ ...q, _bloque: t.bloque })));
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    runQuiz(el, pool.slice(0, 10), {
      titulo: 'Test rápido',
      subtitulo: 'Preguntas al azar de todos los bloques',
      onFinish(aciertos, total) { recordAttempt({ id: 'rapido', bloque: 'mixto', nombre: 'Test rápido', aciertos, total }); }
    });
  }

  function parseNumber(s) {
    const clean = String(s).trim().replace(/\s+/g, '').replace(/−/g, '-').replace(/,/g, '.');
    if (!clean) return NaN;
    if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(clean)) {
      const [a, b] = clean.split('/').map(Number);
      return b === 0 ? NaN : a / b;
    }
    return /^-?\d*\.?\d+$/.test(clean) ? Number(clean) : NaN;
  }

  // Baraja el orden de las opciones para que la respuesta correcta no esté siempre en la misma letra.
  function shuffleOptions(list) {
    return list.map(q => {
      if (!q.opciones) return q;
      const order = q.opciones.map((_, k) => k);
      for (let k = order.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; }
      return { ...q, opciones: order.map(k => q.opciones[k]), correcta: order.indexOf(q.correcta) };
    });
  }

  function runQuiz(el, originales, opts) {
    let questions = shuffleOptions(originales);
    let i = 0;
    let selected = null;
    let numValue = '';
    let checked = false;
    let error = '';
    const results = [];

    function isCorrect(q) {
      if (q.tipo === 'numerica') {
        const v = parseNumber(numValue);
        return Math.abs(v - q.respuesta) <= (q.tolerancia != null ? q.tolerancia : 1e-6);
      }
      return selected === q.correcta;
    }

    function render() {
      if (i >= questions.length) return renderEnd();
      const q = questions[i];
      const bid = q._bloque || opts.bloqueId;
      const ok = checked && results[i];
      el.innerHTML = `
        <div class="quiz">
          ${back('#/tests', 'Tests')}
          <div class="quiz-top">
            <span><span class="quiz-title">${esc(opts.titulo)}</span><span class="quiz-sub">${esc(opts.subtitulo || '')}</span></span>
            <span class="quiz-count">${i + 1} de ${questions.length}</span>
          </div>
          <div class="progress b-${bid}"><span style="width:${(i / questions.length) * 100}%"></span></div>
          <div class="row" style="margin-top:18px">
            ${opts.bloqueId ? '' : `<span class="tag b-${bid}"><span class="dot"></span>${bloque(bid).nombre}</span>`}
            ${q.fuente ? `<span class="badge">PAU ${esc(q.fuente)}</span>` : ''}
          </div>
          <div class="question">${esc(q.enunciado)}</div>
          ${q.tipo === 'numerica' ? `
            <label class="small muted" for="num">Tu respuesta</label><br>
            <input id="num" class="num-input" inputmode="decimal" autocomplete="off" placeholder="-2, 0,5 o 1/3" value="${esc(numValue)}" ${checked ? 'disabled' : ''}>
            ${checked && !ok ? `<p class="small muted" style="margin-top:8px">Respuesta correcta: <strong>${formatNum(q.respuesta)}</strong></p>` : ''}
          ` : `
            <div class="options" role="group" aria-label="Opciones">
              ${q.opciones.map((o, k) => {
                let cls = '';
                if (checked && k === q.correcta) cls = 'correct';
                else if (checked && k === selected) cls = 'wrong';
                return `<button class="option ${cls}" data-opt="${k}" aria-pressed="${selected === k}" ${checked ? 'disabled' : ''}>
                  <span class="letter">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`;
              }).join('')}
            </div>`}
          ${error ? `<p class="error-text" role="alert">${error}</p>` : ''}
          ${checked ? `
            <div class="feedback ${ok ? 'ok' : 'ko'}" role="status">
              <div class="feedback-title">${ok ? 'Correcto' : 'No es correcto'}</div>
              <div>${esc(q.explicacion)}</div>
            </div>` : ''}
          <div class="quiz-actions">
            ${checked
              ? `<button class="btn btn-primary" data-next>${i + 1 < questions.length ? 'Siguiente' : 'Ver resumen'} ${icon('arrowRight')}</button>`
              : `<button class="btn btn-primary" data-check>Comprobar</button>`}
          </div>
        </div>`;
      typeset(el);
      const input = el.querySelector('#num');
      if (input && !checked) {
        input.focus();
        input.addEventListener('input', () => { numValue = input.value; if (error) { error = ''; el.querySelector('.error-text')?.remove(); } });
      }
    }

    function check() {
      const q = questions[i];
      if (q.tipo === 'numerica') {
        if (Number.isNaN(parseNumber(numValue))) { error = 'Escribe un número. Puedes usar decimales con coma o fracciones como 1/3.'; return render(); }
      } else if (selected == null) { error = 'Elige una respuesta.'; return render(); }
      error = '';
      checked = true;
      results[i] = isCorrect(q);
      render();
      el.querySelector('[data-next]')?.focus();
    }

    function next() { i++; selected = null; numValue = ''; checked = false; render(); }

    function renderEnd() {
      const aciertos = results.filter(Boolean).length;
      const total = questions.length;
      if (opts.onFinish) opts.onFinish(aciertos, total);
      const pct = aciertos / total;
      const msg = pct === 1 ? 'Perfecto. Lo tienes dominado.' : pct >= 0.7 ? 'Muy bien. Repasa las que has fallado.' : pct >= 0.4 ? 'Vas por buen camino. Revisa las explicaciones y repite.' : 'Buen momento para repasar la teoría y volver a intentarlo.';
      const fallos = questions.map((q, k) => ({ q, k })).filter(x => !results[x.k]);
      el.innerHTML = `
        <div class="quiz">
          ${back('#/tests', 'Tests')}
          <div class="result">
            <p class="result-num"><span>${aciertos}</span> de ${total}</p>
            <h2>${esc(opts.titulo)}</h2>
            <p class="muted" style="margin-top:6px">${msg}</p>
            <div class="bar" aria-hidden="true"><span style="width:${Math.round(pct * 100)}%"></span></div>
            <div class="row" style="margin-top:18px">
              <button class="btn btn-primary" data-restart>${icon('refresh')} Repetir</button>
              <a class="btn" href="#/tests">Ver mi evolución</a>
            </div>
          </div>
          ${fallos.length ? `
          <section class="section">
            <div class="section-head"><h2>Para repasar</h2></div>
            ${fallos.map(({ q }) => `
              <details class="fold">
                <summary><span>${esc(q.enunciado)}</span></summary>
                <div class="fold-body">
                  <p class="small muted" style="margin-bottom:6px">Respuesta correcta: <strong>${q.tipo === 'numerica' ? formatNum(q.respuesta) : esc(q.opciones[q.correcta])}</strong></p>
                  <p>${esc(q.explicacion)}</p>
                </div>
              </details>`).join('')}
          </section>` : ''}
        </div>`;
      typeset(el);
    }

    el.addEventListener('click', e => {
      const opt = e.target.closest('[data-opt]');
      if (opt && !checked) {
        selected = Number(opt.dataset.opt);
        error = '';
        el.querySelectorAll('[data-opt]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.opt) === selected)));
        el.querySelector('.error-text')?.remove();
      }
      if (e.target.closest('[data-check]')) check();
      if (e.target.closest('[data-next]')) next();
      if (e.target.closest('[data-restart]')) { questions = shuffleOptions(originales); i = 0; results.length = 0; selected = null; numValue = ''; checked = false; render(); }
    });

    const onKey = e => {
      if (i >= questions.length) return;
      const q = questions[i];
      if (e.key === 'Enter') { e.preventDefault(); checked ? next() : check(); return; }
      if (!checked && !q.tipo && /^[1-4a-dA-D]$/.test(e.key) && document.activeElement?.tagName !== 'INPUT') {
        const k = /\d/.test(e.key) ? Number(e.key) - 1 : 'abcd'.indexOf(e.key.toLowerCase());
        if (k < q.opciones.length) { selected = k; error = ''; render(); }
      }
    };
    document.addEventListener('keydown', onKey);
    onCleanup(() => document.removeEventListener('keydown', onKey));

    render();
  }

  function formatNum(n) {
    if (Number.isInteger(n)) return String(n);
    return (Math.round(n * 1000) / 1000).toString().replace('.', ',');
  }

  /* ------------------------------------------------------------------ */
  /* Problemas                                                           */
  /* ------------------------------------------------------------------ */

  const ORDEN_SERIE = { cd: 0, int: 1, alg: 2 };
  const temasBloque = id => id === "algebra" ? D.temasAlgebra : D.temasAnalisis;
  const temaNombre = id => ([...D.temasAnalisis, ...(D.temasAlgebra || [])].find(x => x.id === id) || { nombre: id }).nombre;
  const refTitulo = p => `Ejercicio ${p.num}`;
  const ordenListado = (a, b) => a.num - b.num || ORDEN_SERIE[a.serie] - ORDEN_SERIE[b.serie];
  const PDFS_ANALISIS = [
    { href: 'descargas/problemas-funciones.pdf', nombre: 'Funciones - Matemáticas II.pdf', texto: 'PDF Funciones' },
    { href: 'descargas/problemas-integrales.pdf', nombre: 'Integrales - Matemáticas II.pdf', texto: 'PDF Integrales' }
  ];

  function snippet(p) {
    const text = p.enunciado || (p.partes[0] && p.partes[0].texto) || '';
    return esc(text.replace(/\$\$/g, '$').replace(/\\displaystyle/g, ''));
  }

  function viewProblemas(el, query) {
    const saved = store.get('problemas-filtro', {});
    const state = {
      bloque: query.b || saved.bloque || 'analisis',
      q: ''
    };
    const abiertos = new Set(store.get('problemas-abiertos', []));
    let timer = null;

    function filtrados() {
      const needle = state.q.trim().toLowerCase();
      return D.listado.filter(p => p.bloque === state.bloque &&
        (!needle || [refTitulo(p), p.fuente, p.enunciado, ...p.partes.map(x => x.texto), String(p.num)].join(' ').toLowerCase().includes(needle)));
    }

    function renderLista() {
      const pr = store.get('problemas', {});
      const list = filtrados();
      const buscando = state.q.trim() !== '';
      return `
        <p class="small muted" style="margin:4px 0 12px">${plural(list.length, 'problema', 'problemas')}</p>
        ${list.length ? `<div class="temas">${temasBloque(state.bloque).map(tm => {
          const items = list.filter(p => p.tema === tm.id).sort(ordenListado);
          if (!items.length) return '';
          const open = buscando || abiertos.has(tm.id);
          return `<details class="tema" data-tema="${tm.id}" ${open ? 'open' : ''}>
            <summary><span class="tema-name">${tm.nombre}</span><span class="tema-count">${items.length}</span></summary>
            <div class="prob-list">${items.map(p => `
              <a class="prob-row" href="#/problema/${p.id}">
                <span class="prob-ref">${p.num}</span>
                <span class="prob-main">
                  <span class="prob-snippet">${snippet(p)}</span>
                  <span class="prob-meta">${esc(p.fuente)}</span>
                </span>
                ${statusBadge(pr[p.id])}
              </a>`).join('')}</div>
          </details>`;
        }).join('')}</div>` : `<div class="empty">No hay problemas que coincidan con la búsqueda.</div>`}`;
    }

    function render() {
      const disponible = ['analisis', 'algebra'].includes(state.bloque);
      const pdfs = state.bloque === 'algebra' ? [{ href: 'descargas/problemas-algebra.pdf', nombre: 'Álgebra - Matemáticas II.pdf', texto: 'PDF Álgebra' }] : PDFS_ANALISIS;
      el.innerHTML = `
        <header class="page-head">
          <h1>Problemas</h1>
          <p>Ejercicios de la PAU de Castilla y León ordenados por temas. Cada uno tiene la idea clave, la resolución y los puntos donde más se suele fallar.</p>
        </header>
        <div class="prob-toolbar">
          ${segmented('bloque', D.bloques.map(b => ({ id: b.id, label: b.nombre, dot: true })), state.bloque, 'seg-blocks')}
        </div>
        ${disponible ? `
          <div class="prob-filters">
            <div class="search-wrap">${icon('search')}<input class="search" type="search" placeholder="Buscar por número, año o palabra" value="${esc(state.q)}" aria-label="Buscar problemas"></div>
            ${pdfs.map(pdf => `<a class="btn" href="${pdf.href}" download="${pdf.nombre}">${icon('download')} ${pdf.texto}</a>`).join('')}
          </div>
          <div id="lista">${renderLista()}</div>`
        : `<div class="empty" style="margin-top:8px">Los problemas de ${bloque(state.bloque).nombre} se añadirán más adelante.</div>`}`;
      typeset(el);
    }

    function refreshLista() {
      const box = el.querySelector('#lista');
      if (!box) return;
      box.innerHTML = renderLista();
      typeset(box);
    }

    const save = () => store.set('problemas-filtro', { bloque: state.bloque });

    el.addEventListener('click', e => {
      const b = e.target.closest('[data-pick]');
      if (b) { state.bloque = b.dataset.pick.split(':')[1]; save(); render(); el.querySelector(`[data-pick="${b.dataset.pick}"]`)?.focus(); }
    });
    el.addEventListener('input', e => {
      if (!e.target.matches('.search')) return;
      state.q = e.target.value;
      clearTimeout(timer);
      timer = setTimeout(refreshLista, 180);
    });
    el.addEventListener('toggle', e => {
      const d = e.target;
      if (!d.matches || !d.matches('details.tema') || state.q.trim()) return;
      d.open ? abiertos.add(d.dataset.tema) : abiertos.delete(d.dataset.tema);
      store.set('problemas-abiertos', [...abiertos]);
    }, true);
    onCleanup(() => clearTimeout(timer));
    render();
  }

  const statusBadge = s => s === 'domino' ? `<span class="badge ok">Dominado</span>` : s === 'repasar' ? `<span class="badge warn">A repasar</span>` : '';

  function renderStatement(p) {
    return `<div class="statement">
      ${p.enunciado ? `<p>${esc(p.enunciado)}</p>` : ''}
      ${p.partes.length ? `<ul class="parts">${p.partes.map(x => `
        <li><span class="pl">${x.letra ? esc(x.letra) + ")" : ""}</span><span>${esc(x.texto)}</span>${x.puntos ? `<span class="pts">(${x.puntos} p.)</span>` : ''}</li>`).join('')}</ul>` : ''}
    </div>`;
  }

  function renderSolution(p, open) {
    return p.solucion.map(s => `
      <details class="fold" ${open ? 'open' : ''}>
        <summary>${s.letra ? `Apartado ${s.letra})` : 'Resolución'}</summary>
        <div class="fold-body">
          <ol class="steps">${s.pasos.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
          ${s.resultado ? `<div class="result-box"><span class="xs muted">Resultado</span><div>${esc(s.resultado)}</div></div>` : ''}
        </div>
      </details>`).join('');
  }

  const renderClaves = p => p.claves && p.claves.length ? `
    <div class="lens look">
      <h3>${icon('eye')} Lo que mira el corrector</h3>
      <ul>${p.claves.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
    </div>` : '';

  const renderDebiles = p => p.debiles && p.debiles.length ? `
    <div class="lens warn">
      <h3>${icon('alert')} Dónde se suele fallar</h3>
      <ul>${p.debiles.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
    </div>` : '';

  const renderErroresBloque = bid => `
    <details class="fold">
      <summary>${icon('alert')} Errores frecuentes en ${bloque(bid).nombre}</summary>
      <div class="fold-body b-${bid}">${D.errores[bid].map(e => `<div class="error-card"><div class="title">${esc(e.titulo)}</div><div class="small">${esc(e.texto)}</div></div>`).join('')}</div>
    </details>`;

  /* ---------- GeoGebra ---------- */

  let ggbCarga = null;
  function cargarGeoGebra() {
    if (window.GGBApplet) return Promise.resolve();
    if (!ggbCarga) {
      ggbCarga = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://www.geogebra.org/apps/deployggb.js';
        s.onload = resolve;
        s.onerror = () => { ggbCarga = null; reject(); };
        document.head.appendChild(s);
      });
    }
    return ggbCarga;
  }

  function montarGrafica(box, g) {
    const ancho = Math.max(280, Math.round(box.clientWidth));
    const alto = Math.round(Math.min(440, Math.max(260, ancho * 0.66)));
    box.style.height = `${alto}px`;
    box.innerHTML = '<p class="ggb-msg">Cargando la gráfica…</p>';
    cargarGeoGebra().then(() => {
      const [xmin, xmax, ymin, ymax] = g.ventana;
      const applet = new window.GGBApplet({
        appName: 'classic', perspective: 'G', width: ancho, height: alto, language: 'es',
        showToolBar: false, showAlgebraInput: false, showMenuBar: false, showResetIcon: true,
        enableRightClick: false, enableLabelDrags: false, enableShiftDragZoom: true, showZoomButtons: true,
        borderColor: '#FFFFFF',
        appletOnLoad(api) {
          const fijar = n => { try { api.setFixed(n, true, false); } catch (e) { /* objeto sin fijar */ } };
          g.f.forEach((cmd, i) => {
            const nombre = cmd.split('(')[0].trim();
            api.evalCommand(cmd);
            const tono = i === 0 ? 26 : 107;
            api.setColor(nombre, tono, tono, tono);
            api.setLineThickness(nombre, i === 0 ? 7 : 5);
            api.setLabelVisible(nombre, false);
            fijar(nombre);
          });
          (g.asintotas || []).forEach((eq, i) => {
            const nombre = `asintota${i + 1}`;
            api.evalCommand(`${nombre}: ${eq}`);
            api.setColor(nombre, 107, 107, 107);
            api.setLineStyle(nombre, 1);
            api.setLineThickness(nombre, 4);
            api.setLabelVisible(nombre, false);
            fijar(nombre);
          });
          // recinto: un comando o una lista; cada elemento puede ser [comando, opacidad del sombreado].
          [].concat(g.recinto || []).forEach((r, i) => {
            const [cmd, relleno] = Array.isArray(r) ? r : [r, 0.3];
            const nombre = `recinto${i + 1}`;
            api.evalCommand(`${nombre} = ${cmd}`);
            api.setColor(nombre, 90, 90, 90);
            api.setFilling(nombre, relleno);
            api.setLabelVisible(nombre, false);
            fijar(nombre);
          });
          (g.puntos || []).forEach((pt, i) => {
            const nombre = `P_{${i + 1}}`;
            api.evalCommand(`${nombre} = ${pt}`);
            api.setColor(nombre, 26, 26, 26);
            api.setPointSize(nombre, 5);
            api.setLabelVisible(nombre, false);
            fijar(nombre);
          });
          api.setCoordSystem(xmin, xmax, ymin, ymax);
        }
      }, true);
      applet.inject(box.id);
    }).catch(() => {
      box.innerHTML = '<p class="ggb-msg">No se ha podido cargar GeoGebra. Comprueba la conexión a internet.</p>';
    });
  }

  function viewProblema(el, id) {
    const p = D.listado.find(x => x.id === id);
    if (!p) { el.innerHTML = notFound(); return; }
    const vecinos = D.listado.filter(x => x.bloque === p.bloque && x.tema === p.tema).sort(ordenListado);
    const pos = vecinos.indexOf(p);
    const anterior = vecinos[pos - 1];
    const siguiente = vecinos[pos + 1];
    const grafica = (D.graficas || {})[id];
    let showIdea = false;
    let showSol = false;

    const estado = () => store.get('problemas', {})[id];

    el.innerHTML = `
      <div class="sheet">
        ${back('#/problemas?b=' + p.bloque, 'Problemas')}
        <article class="problem">
          <aside class="gutter" aria-label="Datos del ejercicio">
            <span class="g-num">${p.num}</span>
            <span class="g-tema">${temaNombre(p.tema)}</span>
            <span class="g-src">${esc(p.fuente)}</span>
            <span class="g-state" id="g-state">${statusBadge(estado())}</span>
          </aside>
          <div class="col">
            <h1 class="sr-only">${esc(refTitulo(p))}</h1>
            <div class="statement-block">${renderStatement(p)}</div>
            ${p.nota ? `<p class="note">${esc(p.nota)}</p>` : ''}
            ${p.referenciaDosier ? `<p class="xs muted">${esc(p.referenciaDosier)}</p>` : ''}
            ${p.url ? `<p class="xs"><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Consultar examen original</a></p>` : ''}

            <div class="actions">
              <button class="btn" data-idea aria-expanded="false" aria-controls="idea-box">Ver la idea</button>
              <button class="btn" data-sol aria-expanded="false" aria-controls="sol-box">Ver resolución</button>
            </div>

            <div id="idea-box"></div>
            <div id="sol-box"></div>

            <div class="status" id="status"></div>

            <nav class="prob-nav" aria-label="Otros ejercicios del tema">
              ${anterior ? `<a href="#/problema/${anterior.id}"><span class="xs muted">Anterior</span>${esc(refTitulo(anterior))}</a>` : '<span></span>'}
              ${siguiente ? `<a href="#/problema/${siguiente.id}" class="next"><span class="xs muted">Siguiente</span>${esc(refTitulo(siguiente))}</a>` : '<span></span>'}
            </nav>
          </div>
        </article>
      </div>`;
    typeset(el);

    const ideaBox = el.querySelector('#idea-box');
    const solBox = el.querySelector('#sol-box');

    function renderEstado() {
      const st = estado();
      el.querySelector('#g-state').innerHTML = statusBadge(st);
      el.querySelector('#status').innerHTML = `
        <span class="small muted">¿Cómo lo llevas?</span>
        <button class="btn btn-sm" data-status="domino" aria-pressed="${st === 'domino'}">Lo domino</button>
        <button class="btn btn-sm" data-status="repasar" aria-pressed="${st === 'repasar'}">A repasar</button>`;
    }

    function renderIdea() {
      el.querySelector('[data-idea]').textContent = showIdea ? 'Ocultar la idea' : 'Ver la idea';
      el.querySelector('[data-idea]').setAttribute('aria-expanded', String(showIdea));
      ideaBox.innerHTML = showIdea ? `<div class="idea reveal"><span class="idea-title">Idea</span> ${esc(p.idea)}</div>` : '';
      typeset(ideaBox);
    }

    function renderSol() {
      el.querySelector('[data-sol]').textContent = showSol ? 'Ocultar resolución' : 'Ver resolución';
      el.querySelector('[data-sol]').setAttribute('aria-expanded', String(showSol));
      solBox.innerHTML = showSol ? `
        <div class="reveal">
          <h2 class="sol-title">Resolución</h2>
          ${renderSolution(p, true)}
          ${grafica ? `
            <figure class="ggb">
              <div class="ggb-box" id="ggb-${p.id}"></div>
              <figcaption>${grafica.recinto ? 'Resolución gráfica con GeoGebra: el área pedida aparece sombreada.' : 'Gráfica con GeoGebra.'} Puedes desplazarla y ampliarla.</figcaption>
            </figure>` : ''}
          ${renderDebiles(p)}
        </div>` : '';
      typeset(solBox);
      if (showSol && grafica) montarGrafica(solBox.querySelector('.ggb-box'), grafica);
    }

    el.addEventListener('click', e => {
      if (e.target.closest('[data-idea]')) { showIdea = !showIdea; renderIdea(); }
      if (e.target.closest('[data-sol]')) { showSol = !showSol; renderSol(); }
      const s = e.target.closest('[data-status]');
      if (s) {
        const pr = store.get('problemas', {});
        pr[id] = pr[id] === s.dataset.status ? undefined : s.dataset.status;
        if (!pr[id]) delete pr[id];
        store.set('problemas', pr);
        toast(pr[id] === 'domino' ? 'Marcado como dominado' : pr[id] === 'repasar' ? 'Añadido a «A repasar»' : 'Estado borrado');
        renderEstado();
      }
    });
    renderEstado();
  }

  /* ------------------------------------------------------------------ */
  /* Simulacros                                                          */
  /* ------------------------------------------------------------------ */

  const ESTADOS = { intro: 'Sin empezar', examen: 'En curso', revision: 'En revisión', hecho: 'Revisado' };

  function viewSimulacros(el) {
    const examenes = D.examenesPAU || [];
    const hechos = store.get('pau-hechos', {});
    const anios = [...new Set(examenes.map(x => x.anio))].sort((a, b) => b - a);

    el.innerHTML = `
      <header class="page-head">
        <h1>Simulacros</h1>
        <p>Exámenes completos con el formato real y cronómetro. Resuélvelos en papel y después revisa tu trabajo. No hay nota: el objetivo es detectar qué reforzar.</p>
      </header>

      <section>
        <div class="section-head"><h2>Con revisión guiada</h2></div>
        <p class="section-lede">Al terminar verás la resolución de cada problema, lo que miran los correctores y los errores más frecuentes.</p>
        <div class="grid">
          ${D.simulacros.map(s => {
            const st = simState(s.id);
            return `<a class="card" href="#/simulacro/${s.id}">
              <div class="row between"><span class="block-icon" style="--c:var(--text);--cbg:var(--surface-2)">${icon('clock')}</span>
                <span class="badge ${st.estado === 'hecho' ? 'ok' : st.estado === 'examen' || st.estado === 'revision' ? 'warn' : ''}">${ESTADOS[st.estado]}</span></div>
              <div class="card-title" style="margin-top:14px">${esc(s.titulo)}</div>
              <div class="card-meta">${esc(s.subtitulo)}</div>
              <div class="row" style="margin-top:12px"><span class="xs muted">${s.duracion} min · ${s.apartados.length} apartados</span></div>
            </a>`;
          }).join('')}
        </div>
      </section>

      ${examenes.length ? `
      <section class="section">
        <div class="section-head"><h2>Exámenes de la PAU ${anios[anios.length - 1]}–${anios[0]}</h2></div>
        <p class="section-lede">Todas las convocatorias de Matemáticas II en Castilla y León: enunciados oficiales, sin resolver, con enlace a los criterios de corrección.</p>
        ${anios.map(anio => `
          <h3 class="pau-anio-title">${anio}</h3>
          <div class="grid">
            ${examenes.filter(x => x.anio === anio).map(x => {
              const st = x.simulacro ? simState(x.simulacro).estado : hechos[x.id] ? 'hecho' : store.get('pau-reloj:' + x.id, {}).inicio ? 'examen' : 'intro';
              const href = x.simulacro ? `#/simulacro/${x.simulacro}` : `#/examen/${x.id}`;
              const sim = x.simulacro && D.simulacros.find(s => s.id === x.simulacro);
              const formato = sim ? `${sim.apartados.length} apartados`
                : /^Opción/.test(x.bloques[0].nombre) ? `${x.bloques.length} opciones`
                : x.bloques.length > 1 ? `${x.bloques.length} apartados`
                : `${x.bloques[0].ej.length} problemas`;
              return `<a class="card" href="${href}">
                <div class="row between"><span class="block-icon" style="--c:var(--text);--cbg:var(--surface-2)">${icon('clock')}</span>
                  <span class="badge ${st === 'hecho' ? 'ok' : st === 'examen' || st === 'revision' ? 'warn' : ''}">${ESTADOS[st]}</span></div>
                <div class="card-title" style="margin-top:14px">PAU ${esc(x.conv)} ${x.anio}</div>
                <div class="card-meta">${x.fase ? esc(x.fase) : 'Propuesta oficial'} · Castilla y León</div>
                <div class="row" style="margin-top:12px"><span class="xs muted">90 min · ${formato}${sim ? ' · con revisión guiada' : ''}</span></div>
              </a>`;
            }).join('')}
          </div>`).join('')}
      </section>` : ''}`;
  }

  /* ---------- Exámenes oficiales de la PAU (solo enunciados) ---------- */

  const USAL = 'https://usal.es/files/acceso/';

  // Formato ligero de los enunciados: **negrita**, listas con «- » y párrafos separados por una línea en blanco.
  function textoExamen(s) {
    return String(s).split(/\n\s*\n/).map(bloqueTexto => {
      const html = [];
      let lista = [];
      let parrafo = [];
      const cerrarLista = () => { if (lista.length) { html.push(`<ul class="pau-lista">${lista.map(l => `<li>${l}</li>`).join('')}</ul>`); lista = []; } };
      const cerrarParrafo = () => { if (parrafo.length) { html.push(`<p>${parrafo.join('\n')}</p>`); parrafo = []; } };
      bloqueTexto.split('\n').forEach(linea => {
        const fmt = esc(linea).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        if (/^- /.test(linea)) { cerrarParrafo(); lista.push(fmt.slice(2)); }
        else { cerrarLista(); parrafo.push(fmt); }
      });
      cerrarParrafo();
      cerrarLista();
      return html.join('');
    }).join('');
  }

  function ejercicioExamen(x) {
    return `<article class="pau-ej">
      <div class="pau-ej-head">
        <span class="pau-ej-num">${esc(x.n)}</span>
        ${x.b ? `<span class="pau-ej-tema">${esc(x.b)}</span>` : ''}
        ${x.nota ? `<span class="pau-ej-tema">${esc(x.nota)}</span>` : ''}
        ${x.pt ? `<span class="pts">(${esc(x.pt)})</span>` : ''}
      </div>
      <div class="statement">
        ${x.e ? textoExamen(x.e) : ''}
        ${x.p ? `<ul class="parts">${x.p.map(([letra, texto, puntos, antes]) => `
          ${antes ? `<li class="pau-antes">${textoExamen(antes)}</li>` : ''}
          <li><span class="pl">${letra})</span><span>${textoExamen(texto)}</span>${puntos ? `<span class="pts">(${esc(puntos)})</span>` : ''}</li>`).join('')}</ul>` : ''}
      </div>
    </article>`;
  }

  // Tabla de la N(0,1) con cuatro decimales, como la que acompaña al examen.
  function tablaNormal() {
    const erf = x => {
      const t = 1 / (1 + 0.5 * Math.abs(x));
      const y = 1 - t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
      return x >= 0 ? y : -y;
    };
    const F = z => 0.5 * (1 + erf(z / Math.SQRT2));
    const coma = (n, d) => n.toFixed(d).replace('.', ',');
    const cols = Array.from({ length: 10 }, (_, j) => j / 100);
    const filas = Array.from({ length: 37 }, (_, i) => i / 10);
    return `<div class="tabla-normal-wrap"><table class="tabla-normal">
      <thead><tr><th scope="col">z</th>${cols.map(c => `<th scope="col">${coma(c, 2)}</th>`).join('')}</tr></thead>
      <tbody>${filas.map(f => `<tr><th scope="row">${coma(f, 1)}</th>${cols.map(c => `<td>${coma(F(f + c), 4)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  }

  function viewExamenPAU(el, id) {
    const ex = (D.examenesPAU || []).find(x => x.id === id);
    if (!ex) { el.innerHTML = notFound(); return; }
    if (ex.simulacro) { location.replace(`#/simulacro/${ex.simulacro}`); return; }
    const DURACION = 90 * 60000;
    const key = 'pau-reloj:' + id;

    el.innerHTML = `
      <div class="sheet pau-examen">
        ${back('#/simulacros', 'Simulacros')}
        <header class="page-head">
          <p class="kicker">PAU Castilla y León · Matemáticas II${ex.fase ? ` · ${esc(ex.fase)}` : ''}</p>
          <h1>${esc(ex.conv)} ${ex.anio}</h1>
          <p>${esc(ex.propuesta)} · 90 minutos</p>
        </header>

        <div class="exam-bar pau-bar">
          <div><div class="xs muted">Cronómetro</div><div class="timer" id="timer">90:00</div></div>
          <div class="row" style="margin-left:auto;gap:6px;flex-wrap:wrap">
            <button class="btn btn-sm" data-reloj></button>
            <button class="btn btn-sm" data-reiniciar>${icon('refresh')} Reiniciar</button>
          </div>
        </div>

        <details class="fold pau-indicaciones">
          <summary>Indicaciones del examen</summary>
          <div class="fold-body"><ol>${ex.indicaciones.map(i => `<li>${textoExamen(i)}</li>`).join('')}</ol></div>
        </details>

        ${ex.bloques.map(b => `
          <section class="pau-bloque">
            <h2 class="pau-bloque-title">${esc(b.nombre)}${b.eleccion ? ` <span class="pau-eleccion">${esc(b.eleccion)}</span>` : ''}</h2>
            ${b.ej.map(ejercicioExamen).join('')}
          </section>`).join('')}

        ${ex.tablaNormal ? `
          <details class="fold pau-tabla">
            <summary>Tabla de la distribución normal N(0, 1)</summary>
            <div class="fold-body">${tablaNormal()}</div>
          </details>` : ''}

        <div class="pau-fin no-print">
          <p class="small muted">Este examen no está resuelto en la web. Revisa tu trabajo con los criterios oficiales de corrección.</p>
          <div class="actions">
            ${ex.criterios ? `<a class="btn" href="${USAL}${ex.criterios}" target="_blank" rel="noopener">${icon('eye')} Criterios de corrección</a>` : ''}
            <a class="btn" href="${USAL}${ex.examen}" target="_blank" rel="noopener">${icon('download')} Examen original (PDF)</a>
            <button class="btn" data-print>${icon('printer')} Imprimir</button>
            <button class="btn" data-hecho></button>
          </div>
        </div>
      </div>`;
    typeset(el);

    const reloj = () => store.get(key, { inicio: null, pausado: 0, pausaDesde: null });
    function pintarReloj() {
      const st = reloj();
      const btn = el.querySelector('[data-reloj]');
      const t = el.querySelector('#timer');
      if (!btn || !t) return;
      btn.innerHTML = !st.inicio ? `${icon('play')} Empezar` : st.pausaDesde ? `${icon('play')} Seguir` : `${icon('pause')} Pausa`;
      const rem = st.inicio ? DURACION - elapsed(st) : DURACION;
      t.textContent = fmtTime(rem);
      t.classList.toggle('low', !!st.inicio && rem < 10 * 60000);
    }
    function pintarHecho() {
      const hecho = !!store.get('pau-hechos', {})[id];
      const b = el.querySelector('[data-hecho]');
      b.innerHTML = hecho ? `${icon('check')} Hecho` : 'Marcar como hecho';
      b.setAttribute('aria-pressed', String(hecho));
    }
    const timer = setInterval(pintarReloj, 1000);
    onCleanup(() => clearInterval(timer));
    pintarReloj();
    pintarHecho();

    el.addEventListener('click', e => {
      if (e.target.closest('[data-reloj]')) {
        const st = reloj();
        if (!st.inicio) st.inicio = Date.now();
        else if (st.pausaDesde) { st.pausado += Date.now() - st.pausaDesde; st.pausaDesde = null; }
        else st.pausaDesde = Date.now();
        store.set(key, st);
        pintarReloj();
      }
      if (e.target.closest('[data-reiniciar]')) { store.del(key); pintarReloj(); }
      if (e.target.closest('[data-hecho]')) {
        const h = store.get('pau-hechos', {});
        if (h[id]) delete h[id]; else h[id] = true;
        store.set('pau-hechos', h);
        pintarHecho();
      }
      if (e.target.closest('[data-print]')) {
        el.querySelectorAll('details').forEach(d => { d.open = true; });
        window.print();
      }
    });
  }

  function viewSimulacro(el, id) {
    const sim = D.simulacros.find(s => s.id === id);
    if (!sim) { el.innerHTML = notFound(); return; }
    const key = 'sim:' + id;
    const load = () => store.get(key, { estado: 'intro' });
    const save = st => store.set(key, st);

    const st0 = load();
    if (st0.estado === 'examen') return simExam(el, sim, load, save);
    if (st0.estado === 'revision' || st0.estado === 'hecho') return simReview(el, sim, load, save);
    simIntro(el, sim, save);
  }

  function simIntro(el, sim, save) {
    el.innerHTML = `
      <div style="max-width:760px;margin:0 auto">
        ${back('#/simulacros', 'Simulacros')}
        <div class="card hero-main">
          <p class="kicker">${esc(sim.subtitulo)}</p>
          <h1 style="margin-top:6px">${esc(sim.titulo)}</h1>
          <div class="row" style="margin-top:12px">
            <span class="badge">${icon('clock')} ${sim.duracion} minutos</span>
            <span class="badge">${sim.apartados.length} apartados</span>
          </div>
          <h3 style="margin-top:22px">Indicaciones</h3>
          <ul style="margin:8px 0 0;padding-left:18px;color:var(--text-2)" class="stack small" >
            ${sim.indicaciones.map(x => `<li style="margin:0">${esc(x)}</li>`).join('')}
          </ul>
          <div class="tip" style="margin-top:20px;border-color:var(--text-3);background:var(--surface-2)">
            <div class="tip-title" style="color:var(--text-2)">Cómo funciona</div>
            Resuelve en papel, como en el examen real. Al terminar verás la resolución de cada problema elegido y una lista para revisar tu hoja. No hay nota: el objetivo es detectar qué reforzar.
          </div>
          <div class="row" style="margin-top:22px">
            <button class="btn btn-primary" data-start>${icon('play')} Empezar simulacro</button>
            <button class="btn" data-print>${icon('printer')} Imprimir enunciado</button>
          </div>
        </div>
        <div class="print-only section" style="display:none">${printableExam(sim)}</div>
      </div>`;

    el.addEventListener('click', e => {
      if (e.target.closest('[data-start]')) {
        save({ estado: 'examen', inicio: Date.now(), pausado: 0, pausaDesde: null, elegidos: {}, checks: {} });
        router();
      }
      if (e.target.closest('[data-print]')) {
        const box = el.querySelector('.print-only');
        box.style.display = 'block';
        document.body.classList.add('printing-exam');
        typeset(box);
        const hide = () => { box.style.display = 'none'; document.body.classList.remove('printing-exam'); window.removeEventListener('afterprint', hide); };
        window.addEventListener('afterprint', hide);
        window.print();
      }
    });
  }

  function printableExam(sim) {
    return `<h2>${esc(sim.titulo)}</h2>` + sim.apartados.map(a => `
      <h3 style="margin-top:18px">${esc(a.nombre)} ${a.obligatorio ? '(obligatorio)' : '(elegir UN problema)'}</h3>
      ${a.problemas.map(x => `<div style="margin-top:10px"><strong>Problema ${x.etiqueta}.</strong>${renderStatement(problema(x.ref))}</div>`).join('')}`).join('');
  }

  function fmtTime(ms) {
    const neg = ms < 0;
    const s = Math.floor(Math.abs(ms) / 1000);
    const m = Math.floor(s / 60);
    return `${neg ? '+' : ''}${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function elapsed(st, now = Date.now()) {
    const paused = (st.pausado || 0) + (st.pausaDesde ? now - st.pausaDesde : 0);
    return (st.fin || now) - st.inicio - paused;
  }

  function simExam(el, sim, load, save) {
    let st = load();
    let avisado = false;

    function render() {
      st = load();
      el.innerHTML = `
        <div style="max-width:820px;margin:0 auto">
          <div class="exam-bar">
            <div>
              <div class="xs muted">${esc(sim.titulo)}</div>
              <div class="timer" id="timer">--:--</div>
            </div>
            <div class="row" style="margin-left:auto;gap:6px">
              <button class="btn btn-sm" data-pause>${st.pausaDesde ? icon('play') + ' Seguir' : icon('pause') + ' Pausa'}</button>
              <button class="btn btn-sm btn-primary" data-finish>${icon('flag')} Terminar</button>
            </div>
          </div>
          ${st.pausaDesde ? `<div class="empty" style="margin-bottom:20px">Simulacro en pausa. El cronómetro está detenido.</div>` : ''}
          <div class="stack" style="${st.pausaDesde ? 'filter:blur(6px);pointer-events:none;user-select:none' : ''}">
            ${sim.apartados.map((a, ai) => {
              const sel = st.elegidos[ai] != null ? st.elegidos[ai] : 0;
              const item = a.problemas[sel];
              const p = problema(item.ref);
              return `<section class="card">
                <div class="apartado-head">
                  <div>
                    <div class="kicker">${esc(a.nombre)}</div>
                    <div class="small muted">${a.obligatorio ? 'Obligatorio' : 'Elige un problema'}</div>
                  </div>
                  ${a.problemas.length > 1 ? `<div class="seg" role="group" aria-label="Elegir problema">${a.problemas.map((x, k) =>
                    `<button data-choose="${ai}:${k}" aria-pressed="${k === sel}">${x.etiqueta}</button>`).join('')}</div>` : ''}
                </div>
                <div class="row b-${p.bloque}" style="margin-bottom:10px"><span class="tag"><span class="dot"></span>${bloque(p.bloque).nombre}</span><strong>Problema ${item.etiqueta}</strong></div>
                ${renderStatement(p)}
              </section>`;
            }).join('')}
          </div>
          <p class="small muted section">El problema marcado en cada apartado es el que se revisará al terminar. Puedes cambiarlo en cualquier momento.</p>
        </div>`;
      typeset(el);
      tick();
    }

    function tick() {
      const t = el.querySelector('#timer');
      if (!t) return;
      const rem = sim.duracion * 60000 - elapsed(st);
      t.textContent = fmtTime(rem);
      t.classList.toggle('low', rem < 10 * 60000);
      if (rem <= 0 && !avisado) { avisado = true; toast('Se ha cumplido el tiempo del examen'); }
    }

    const timer = setInterval(tick, 1000);
    onCleanup(() => clearInterval(timer));

    el.addEventListener('click', e => {
      const ch = e.target.closest('[data-choose]');
      if (ch) {
        const [ai, k] = ch.dataset.choose.split(':').map(Number);
        st = load(); st.elegidos[ai] = k; save(st); render();
      }
      if (e.target.closest('[data-pause]')) {
        st = load();
        if (st.pausaDesde) { st.pausado += Date.now() - st.pausaDesde; st.pausaDesde = null; }
        else st.pausaDesde = Date.now();
        save(st); render();
      }
      if (e.target.closest('[data-finish]')) {
        if (!window.confirm('¿Terminar el simulacro y pasar a la revisión?')) return;
        st = load();
        if (st.pausaDesde) { st.pausado += Date.now() - st.pausaDesde; st.pausaDesde = null; }
        sim.apartados.forEach((a, ai) => { if (st.elegidos[ai] == null) st.elegidos[ai] = 0; });
        st.fin = Date.now();
        st.estado = 'revision';
        save(st);
        router();
      }
    });
    render();
  }

  function checklistFor(p) { return (p.claves || []).concat(D.revisionGeneral); }

  function simReview(el, sim, load, save) {
    const vista = {};

    function reforzar(st) {
      const items = [];
      const generales = new Set();
      sim.apartados.forEach((a, ai) => {
        const item = a.problemas[st.elegidos[ai] || 0];
        const p = problema(item.ref);
        const checks = st.checks[item.ref] || [];
        const nClaves = (p.claves || []).length;
        checklistFor(p).forEach((c, k) => {
          if (checks[k]) return;
          if (k < nClaves) items.push({ etiqueta: item.etiqueta, texto: c, bloque: p.bloque });
          else generales.add(c);
        });
      });
      // Los puntos generales se muestran una sola vez aunque falten en varios problemas.
      generales.forEach(c => items.push({ etiqueta: 'General', texto: c, bloque: null }));
      return items;
    }

    function renderReforzar(st) {
      const items = reforzar(st);
      return items.length ? `
        <p class="small muted" style="margin-bottom:10px">Lo que aún no has marcado en tu revisión. Son los puntos en los que merece la pena fijarse en el próximo examen.</p>
        <ul style="margin:0;padding-left:0;list-style:none" class="stack">
          ${items.map(x => `<li class="row ${x.bloque ? 'b-' + x.bloque : ''}" style="gap:10px;flex-wrap:nowrap;align-items:flex-start"><span class="${x.bloque ? 'tag' : 'badge'}" style="flex:none">${x.etiqueta}</span><span class="small">${esc(x.texto)}</span></li>`).join('')}
        </ul>` : `<p class="small" style="color:var(--ok)">${icon('check')} Has revisado todos los puntos. ¡Buen trabajo!</p>`;
    }

    function render() {
      const st = load();
      el.innerHTML = `
        <div style="max-width:820px;margin:0 auto">
          ${back('#/simulacros', 'Simulacros')}
          <header class="page-head">
            <p class="kicker">Revisión guiada</p>
            <h1 style="margin-top:6px">${esc(sim.titulo)}</h1>
            <p>Compara tu hoja con la resolución y marca cada punto que hayas hecho bien. Aquí no hay nota: se trata de ver qué te falta pulir.</p>
            <div class="row" style="margin-top:12px">
              <span class="badge">${icon('clock')} Tiempo empleado: ${fmtTime(elapsed(st)).replace('+', '')}</span>
              ${st.estado === 'hecho' ? `<span class="badge ok">${icon('check')} Revisado</span>` : ''}
            </div>
          </header>

          <div class="stack">
          ${sim.apartados.map((a, ai) => {
            const elegido = st.elegidos[ai] || 0;
            const k = vista[ai] != null ? vista[ai] : elegido;
            const item = a.problemas[k];
            const p = problema(item.ref);
            const checks = st.checks[item.ref] || [];
            const esElegido = k === elegido;
            return `<section class="card">
              <div class="apartado-head">
                <div><div class="kicker">${esc(a.nombre)}</div>
                  <div class="row b-${p.bloque}" style="margin-top:4px"><strong>Problema ${item.etiqueta}</strong><span class="tag"><span class="dot"></span>${bloque(p.bloque).nombre}</span>${esElegido ? '<span class="badge">Tu elección</span>' : ''}</div>
                </div>
                ${a.problemas.length > 1 ? `<div class="seg" role="group" aria-label="Ver problema">${a.problemas.map((x, j) =>
                  `<button data-view="${ai}:${j}" aria-pressed="${j === k}">${x.etiqueta}</button>`).join('')}</div>` : ''}
              </div>
              <details class="fold"><summary>Enunciado</summary><div class="fold-body">${renderStatement(p)}</div></details>
              <div style="margin-top:8px">${renderSolution(p, false)}</div>
              ${esElegido ? `
              <div style="margin-top:14px">
                <h3 style="margin-bottom:4px">Revisa tu hoja</h3>
                <p class="small muted" style="margin-bottom:10px">Lo que miran los correctores en este problema. Marca lo que tengas bien.</p>
                ${checklistFor(p).map((c, j) => `
                  <label class="check"><input type="checkbox" data-check="${item.ref}:${j}" ${checks[j] ? 'checked' : ''}><span class="small">${esc(c)}</span></label>`).join('')}
              </div>` : `<div style="margin-top:12px">${renderClaves(p)}</div><p class="small muted" style="margin-top:12px">Este no es el problema que elegiste. Puedes consultar su resolución igualmente.</p>`}
              <div style="margin-top:12px">${renderErroresBloque(p.bloque)}</div>
            </section>`;
          }).join('')}
          </div>

          <section class="card section" id="reforzar">
            <h2 style="margin-bottom:10px">Puntos a reforzar</h2>
            <div id="reforzar-body">${renderReforzar(st)}</div>
          </section>

          <div class="row section" style="justify-content:center">
            ${st.estado !== 'hecho' ? `<button class="btn btn-primary" data-done>${icon('check')} Marcar como revisado</button>` : ''}
            <button class="btn" data-reset>${icon('refresh')} Repetir simulacro</button>
          </div>
        </div>`;
      typeset(el);
    }

    el.addEventListener('change', e => {
      const c = e.target.closest('[data-check]');
      if (!c) return;
      const [ref, j] = c.dataset.check.split(':');
      const st = load();
      st.checks[ref] = st.checks[ref] || [];
      st.checks[ref][Number(j)] = c.checked;
      save(st);
      const body = el.querySelector('#reforzar-body');
      body.innerHTML = renderReforzar(st);
      typeset(body);
    });

    el.addEventListener('click', e => {
      const v = e.target.closest('[data-view]');
      if (v) { const [ai, j] = v.dataset.view.split(':').map(Number); vista[ai] = j; render(); }
      if (e.target.closest('[data-done]')) { const st = load(); st.estado = 'hecho'; save(st); toast('Simulacro revisado'); render(); }
      if (e.target.closest('[data-reset]')) {
        if (!window.confirm('Se borrará tu revisión de este simulacro. ¿Continuar?')) return;
        save({ estado: 'intro' }); router();
      }
    });
    render();
  }

  /* ------------------------------------------------------------------ */
  /* Errores típicos                                                     */
  /* ------------------------------------------------------------------ */

  function viewErrores(el, query) {
    let fb = query.b || 'todos';
    function render() {
      const groups = [['general', 'General'], ...D.bloques.map(b => [b.id, b.nombre])].filter(([id]) => fb === 'todos' || fb === id);
      el.innerHTML = `
        <header class="page-head">
          <h1>Errores típicos</h1>
          <p>Lo que más penalizan los tribunales de Castilla y León según sus informes de corrección de años anteriores. Léelo antes de cada examen.</p>
        </header>
        <div style="margin-bottom:20px">${chips(bloqueChips(true), fb, 'fb')}</div>
        <div class="stack" style="gap:28px">
          ${groups.map(([id, name]) => `
            <section class="${id === 'general' ? '' : 'b-' + id}">
              <h2 style="margin-bottom:12px" class="row">${id === 'general' ? icon('alert') : `<span class="dot"></span>`} ${name}</h2>
              ${D.errores[id].map(e => `<div class="error-card"><div class="title">${esc(e.titulo)}</div><div class="small muted">${esc(e.texto)}</div></div>`).join('')}
            </section>`).join('')}
        </div>`;
      typeset(el);
    }
    el.addEventListener('click', e => { const b = e.target.closest('[data-fb]'); if (b) { fb = b.dataset.fb; render(); } });
    render();
  }

  /* ------------------------------------------------------------------ */
  /* Progreso                                                            */
  /* ------------------------------------------------------------------ */

  function viewProgreso(el) {
    const tr = store.get('tests', {});
    const pr = store.get('problemas', {});
    const repasar = D.listado.filter(p => pr[p.id] === 'repasar');
    const hechos = D.tests.filter(t => tr[t.id]);

    el.innerHTML = `
      <header class="page-head">
        <h1>Tu progreso</h1>
        <p>Se guarda solo en este navegador y en este dispositivo. Nadie más puede verlo.</p>
      </header>

      <div class="grid-4" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">
        ${stat('Tests hechos', `${hechos.length}/${D.tests.length}`)}
        ${stat('Problemas dominados', `${Object.values(pr).filter(v => v === 'domino').length}/${D.listado.length}`)}
      </div>

      <section class="section">
        <div class="section-head"><h2>Por bloques</h2></div>
        <div class="card stack">
          ${D.bloques.map(b => { const pct = blockProgress(b.id); return `
            <div class="b-${b.id}">
              <div class="row between small"><span class="row" style="gap:8px"><span class="dot"></span>${b.nombre}</span><span class="muted">${pct}%</span></div>
              <div class="progress" style="margin-top:6px"><span style="width:${pct}%"></span></div>
            </div>`; }).join('')}
          <p class="xs muted">Cuenta los tests completados y los problemas marcados como dominados.</p>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Problemas a repasar</h2><a href="#/problemas">Ir al banco</a></div>
        ${repasar.length ? `<div class="list">${repasar.map(p => `
          <a class="list-item b-${p.bloque}" href="#/problema/${p.id}"><span class="dot"></span><span class="grow"><span class="title">${esc(p.tema)}</span> <span class="small muted">· ${esc(p.fuente)}</span></span>${icon('chevron', 'chev')}</a>`).join('')}</div>`
        : `<div class="empty small">Cuando marques un problema como «A repasar» aparecerá aquí.</div>`}
      </section>

      <section class="section">
        <div class="section-head"><h2>Tests</h2><a href="#/tests">Ver tests</a></div>
        ${hechos.length ? `<div class="list">${hechos.map(t => `
          <a class="list-item b-${t.bloque}" href="#/test/${t.id}"><span class="dot"></span><span class="grow"><span class="title">${esc(testTitle(t))}</span> <span class="small muted">(${nivelLabel(t.nivel).toLowerCase()})</span><span class="small muted" style="display:block">Último intento: ${tr[t.id].fecha.split('-').reverse().join('/')}</span></span>
          <span class="badge ${tr[t.id].aciertos === tr[t.id].total ? 'ok' : ''}">${tr[t.id].aciertos}/${tr[t.id].total}</span></a>`).join('')}</div>`
        : `<div class="empty small">Aún no has hecho ningún test.</div>`}
      </section>

      <section class="section">
        <div class="section-head"><h2>Simulacros</h2><a href="#/simulacros">Ver simulacros</a></div>
        <div class="list">${D.simulacros.map(s => { const st = simState(s.id); return `
          <a class="list-item" href="#/simulacro/${s.id}"><span class="grow"><span class="title">${esc(s.titulo)}</span></span>
          <span class="badge ${st.estado === 'hecho' ? 'ok' : st.estado === 'intro' ? '' : 'warn'}">${ESTADOS[st.estado]}</span>${icon('chevron', 'chev')}</a>`; }).join('')}</div>
      </section>

      <section class="section no-print">
        <button class="btn btn-ghost small" data-wipe style="color:var(--ko)">Borrar todo mi progreso</button>
      </section>`;

    el.addEventListener('click', e => {
      if (e.target.closest('[data-wipe]') && window.confirm('Se borrarán tus tests, problemas y simulacros de este navegador. ¿Continuar?')) {
        const theme = store.get('theme', null);
        store.clearAll();
        if (theme) store.set('theme', theme);
        toast('Progreso borrado');
        router();
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Tema claro / oscuro                                                 */
  /* ------------------------------------------------------------------ */

  const themeBtn = document.getElementById('theme-toggle');
  const prefersDark = () => window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  function applyTheme() {
    const t = store.get('theme', null);
    if (t) document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
    const dark = t ? t === 'dark' : prefersDark();
    themeBtn.innerHTML = icon(dark ? 'sun' : 'moon');
    themeBtn.setAttribute('aria-label', dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
  }
  themeBtn.addEventListener('click', () => {
    const t = store.get('theme', null);
    const dark = t ? t === 'dark' : prefersDark();
    store.set('theme', dark ? 'light' : 'dark');
    applyTheme();
  });

  applyTheme();
  window.addEventListener('hashchange', router);
  router();
})();

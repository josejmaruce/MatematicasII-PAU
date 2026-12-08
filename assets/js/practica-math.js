// Intérprete de expresiones y corrector de la Práctica.
// Entiende lo que escribe el alumnado: 2x, sen(3x), e^(x^2), ln(x), sqrt(x), 1/2, 0,5, pi, inf…
// Sin dependencias: se usa en el navegador (M2.practicaMath) y en Node (module.exports) para las pruebas.
(function (root) {
  'use strict';

  const FUNCIONES = {
    arcsen: Math.asin, arcsin: Math.asin, asin: Math.asin,
    arccos: Math.acos, acos: Math.acos,
    arctg: Math.atan, arctan: Math.atan, atan: Math.atan,
    sqrt: Math.sqrt, raiz: Math.sqrt,
    sen: Math.sin, sin: Math.sin, cos: Math.cos, tg: Math.tan, tan: Math.tan,
    ln: Math.log, log: Math.log10, lg: Math.log10, exp: Math.exp, abs: Math.abs
  };
  const CONSTANTES = { pi: Math.PI, e: Math.E };
  // Nombres reconocidos, del más largo al más corto, para separar «senx» en «sen» + «x».
  const NOMBRES = Object.keys(FUNCIONES).concat(Object.keys(CONSTANTES), ['x']).sort((a, b) => b.length - a.length);

  class ErrorExpr extends Error {}

  function normalizar(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .replace(/[−–—]/g, '-')
      .replace(/[·×∙⋅]/g, '*')
      .replace(/÷/g, '/')
      .replace(/\*\*/g, '^')
      .replace(/√/g, 'sqrt')
      .replace(/π/g, 'pi')
      .replace(/ℯ/g, 'e')
      .replace(/[\u00a0\u200b]/g, ' ')
      .replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/á/g, 'a').replace(/í/g, 'i')
      .replace(/(\d),(\d)/g, '$1.$2')
      .trim();
  }

  /* -------------------------- Análisis léxico -------------------------- */

  function tokens(src) {
    const out = [];
    let i = 0;
    while (i < src.length) {
      const c = src[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) {
        const m = /^(\d+\.?\d*|\.\d+)/.exec(src.slice(i));
        if (!m) throw new ErrorExpr(`No entiendo el número que empieza en «${c}».`);
        out.push({ t: 'num', v: Number(m[0]) });
        i += m[0].length;
        continue;
      }
      if (/[a-z]/.test(c)) {
        const run = /^[a-z]+/.exec(src.slice(i))[0];
        let k = 0;
        while (k < run.length) {
          const nombre = NOMBRES.find(n => run.startsWith(n, k));
          if (!nombre) throw new ErrorExpr(`No entiendo «${run.slice(k)}». Usa x, e, pi, sen, cos, tg, ln, sqrt…`);
          if (FUNCIONES[nombre]) out.push({ t: 'fn', v: nombre });
          else if (nombre === 'x') out.push({ t: 'x' });
          else out.push({ t: 'const', v: nombre });
          k += nombre.length;
        }
        i += run.length;
        continue;
      }
      if ('+-*/^'.includes(c)) { out.push({ t: 'op', v: c }); i++; continue; }
      if ('([{'.includes(c)) { out.push({ t: '(' }); i++; continue; }
      if (')]}'.includes(c)) { out.push({ t: ')' }); i++; continue; }
      throw new ErrorExpr(`No entiendo el símbolo «${c}».`);
    }
    // Multiplicación implícita: 2x, 3(x+1), x sen(x), (x+1)(x-1), 2pi…
    const res = [];
    out.forEach((tk, k) => {
      const prev = res[res.length - 1];
      const acaba = prev && (prev.t === 'num' || prev.t === 'x' || prev.t === 'const' || prev.t === ')');
      const empieza = tk.t === 'num' || tk.t === 'x' || tk.t === 'const' || tk.t === 'fn' || tk.t === '(';
      if (acaba && empieza) res.push({ t: 'op', v: '*', implicito: true });
      res.push(tk);
    });
    return res;
  }

  /* ------------------------- Análisis sintáctico ------------------------ */

  function parse(texto) {
    const src = normalizar(texto);
    if (!src) throw new ErrorExpr('Escribe una respuesta.');
    const tk = tokens(src);
    let p = 0;
    const peek = () => tk[p];
    const isOp = v => peek() && peek().t === 'op' && peek().v === v;

    function expr() {
      let a = term();
      while (isOp('+') || isOp('-')) {
        const op = tk[p++].v;
        a = { k: 'bin', op, a, b: term() };
      }
      return a;
    }
    function term() {
      let a = unary();
      while (isOp('*') || isOp('/')) {
        const op = tk[p++].v;
        a = { k: 'bin', op, a, b: unary() };
      }
      return a;
    }
    function unary() {
      if (isOp('-')) { p++; return { k: 'neg', a: unary() }; }
      if (isOp('+')) { p++; return unary(); }
      return power();
    }
    function power() {
      const base = primary();
      if (isOp('^')) { p++; return { k: 'bin', op: '^', a: base, b: unary() }; }
      return base;
    }
    function primary() {
      const tok = peek();
      if (!tok) throw new ErrorExpr('La expresión está incompleta.');
      if (tok.t === 'num') { p++; return { k: 'num', v: tok.v }; }
      if (tok.t === 'x') { p++; return { k: 'x' }; }
      if (tok.t === 'const') { p++; return { k: 'const', v: tok.v }; }
      if (tok.t === '(') {
        p++;
        const e = expr();
        if (!peek() || peek().t !== ')') throw new ErrorExpr('Falta cerrar un paréntesis.');
        p++;
        return { k: 'par', a: e };
      }
      if (tok.t === 'fn') {
        p++;
        // sen^2(x) significa (sen x)^2
        let exponente = null;
        if (isOp('^')) { p++; exponente = primary(); }
        if (isOp('*') && tk[p].implicito) p++;
        // sen(2x)^2 es (sen 2x)^2: con paréntesis, el argumento es solo el paréntesis.
        // Sin paréntesis, «sen x^2» se lee sen(x^2).
        let arg;
        if (peek() && peek().t === '(') arg = primary();
        else {
          // «cos 4x» es cos(4x); «sen x cos x» es sen(x)·cos(x).
          arg = power();
          while (isOp('*') && tk[p].implicito && tk[p + 1] && tk[p + 1].t !== 'fn') { p++; arg = { k: 'bin', op: '*', a: arg, b: power() }; }
        }
        const call = { k: 'fn', f: tok.v, a: arg };
        return exponente ? { k: 'bin', op: '^', a: call, b: exponente } : call;
      }
      if (tok.t === ')') throw new ErrorExpr('Sobra un paréntesis de cierre.');
      throw new ErrorExpr(`Falta algo antes de «${tok.v}».`);
    }

    const ast = expr();
    if (p < tk.length) throw new ErrorExpr(tk[p].t === ')' ? 'Sobra un paréntesis de cierre.' : 'No entiendo la expresión completa. Revisa los operadores.');
    return ast;
  }

  function evaluar(n, x) {
    switch (n.k) {
      case 'num': return n.v;
      case 'x': return x;
      case 'const': return CONSTANTES[n.v];
      case 'par': return evaluar(n.a, x);
      case 'neg': return -evaluar(n.a, x);
      case 'fn': return FUNCIONES[n.f](evaluar(n.a, x));
      case 'bin': {
        const a = evaluar(n.a, x), b = evaluar(n.b, x);
        if (n.op === '+') return a + b;
        if (n.op === '-') return a - b;
        if (n.op === '*') return a * b;
        if (n.op === '/') return a / b;
        return Math.pow(a, b);
      }
    }
    return NaN;
  }

  const usaX = n => n.k === 'x' || (n.a && usaX(n.a)) || (n.b && usaX(n.b)) || false;

  /* ------------------------ Escritura en LaTeX ------------------------- */
  // Para mostrar al alumno cómo se ha entendido lo que ha escrito.

  const TEX_FN = { sen: '\\sin', sin: '\\sin', cos: '\\cos', tg: '\\tan', tan: '\\tan', ln: '\\ln', log: '\\log', lg: '\\log', exp: '\\exp',
    arcsen: '\\arcsin', arcsin: '\\arcsin', asin: '\\arcsin', arccos: '\\arccos', acos: '\\arccos', arctg: '\\arctan', arctan: '\\arctan', atan: '\\arctan' };

  function fmtNum(v) { return String(v).replace('.', '{,}'); }

  function tex(n) {
    switch (n.k) {
      case 'num': return fmtNum(n.v);
      case 'x': return 'x';
      case 'const': return n.v === 'pi' ? '\\pi' : 'e';
      case 'par': return `\\left(${tex(n.a)}\\right)`;
      case 'neg': return `-${tex(n.a)}`;
      case 'fn': {
        if (n.f === 'sqrt' || n.f === 'raiz') return `\\sqrt{${tex(sinPar(n.a))}}`;
        if (n.f === 'abs') return `\\left|${tex(sinPar(n.a))}\\right|`;
        return `${TEX_FN[n.f]}\\left(${tex(sinPar(n.a))}\\right)`;
      }
      case 'bin': {
        if (n.op === '/') return `\\dfrac{${tex(sinPar(n.a))}}{${tex(sinPar(n.b))}}`;
        if (n.op === '^') {
          const base = n.a.k === 'fn' || n.a.k === 'bin' || n.a.k === 'neg' ? `\\left(${tex(n.a)}\\right)` : tex(n.a);
          return `${base}^{${tex(sinPar(n.b))}}`;
        }
        if (n.op === '*') {
          const izq = n.a.k === 'bin' && (n.a.op === '+' || n.a.op === '-') ? `\\left(${tex(n.a)}\\right)` : tex(n.a);
          const der = n.b.k === 'bin' && (n.b.op === '+' || n.b.op === '-') ? `\\left(${tex(n.b)}\\right)` : tex(n.b);
          const punto = n.b.k === 'num' || (n.b.k === 'neg') || (n.a.k !== 'num' && n.b.k === 'bin' && n.b.op === '/');
          return `${izq}${punto ? '\\cdot ' : '\\,'}${der}`;
        }
        return `${tex(n.a)}${n.op}${tex(n.b)}`;
      }
    }
    return '';
  }
  const sinPar = n => (n.k === 'par' ? n.a : n);

  /* ----------------------------- Respuestas ---------------------------- */

  const RE_INF = /^\+?(inf|infinito|oo|∞)$/;
  const RE_MINF = /^-(inf|infinito|oo|∞)$/;
  const RE_NE = /^(no existe|noexiste|ne|∄|no)$/;
  const RE_NINGUNO = /^(ninguno|ninguna|no hay|nohay|no tiene|notiene|∅|vacio|-)$/;

  // Un valor: número, expresión sin x, ±∞ o «no existe».
  function leerValor(texto) {
    const s = normalizar(texto).replace(/^(l|lim|limite|f\([^)]*\)|y)\s*=\s*/, '').replace(/\s+/g, ' ');
    if (!s) return { vacio: true };
    if (RE_INF.test(s.replace(/\s/g, ''))) return { valor: Infinity, tex: '+\\infty' };
    if (RE_MINF.test(s.replace(/\s/g, ''))) return { valor: -Infinity, tex: '-\\infty' };
    if (RE_NE.test(s)) return { valor: 'NE', tex: '\\text{no existe}' };
    const ast = parse(s);
    if (usaX(ast)) throw new ErrorExpr('El resultado es un número: no debe aparecer la x.');
    const v = evaluar(ast, 0);
    if (!Number.isFinite(v)) throw new ErrorExpr('Esa expresión no da un número (¿divides entre cero?).');
    return { valor: v, tex: tex(ast) };
  }

  // Varios valores: «-1; 1», «x=0 y x=2», «±1», «ninguno».
  function leerLista(texto) {
    let s = normalizar(texto);
    if (!s) return { vacio: true };
    if (RE_NINGUNO.test(s)) return { valores: [], tex: '\\text{ninguno}' };
    s = s.replace(/x\s*=\s*/g, '');
    const partes = s.split(/;|,|\s+y\s+/).map(p => p.trim()).filter(Boolean);
    const valores = [], texs = [];
    partes.forEach(p => {
      const pm = /^(\+-|±)/.exec(p);
      const resto = pm ? p.slice(pm[0].length) : p;
      const ast = parse(resto);
      if (usaX(ast)) throw new ErrorExpr('Escribe solo los valores de x, separados por punto y coma.');
      const v = evaluar(ast, 0);
      if (!Number.isFinite(v)) throw new ErrorExpr(`«${p}» no es un número válido.`);
      if (pm) { valores.push(-v, v); texs.push(`\\pm ${tex(ast)}`); } else { valores.push(v); texs.push(tex(ast)); }
    });
    return { valores, tex: texs.join(';\\ ') };
  }

  // Una función de x (para las derivadas).
  function leerExpresion(texto) {
    const s = normalizar(texto).replace(/^(f'?\s*\(x\)|f'|y'|y)\s*=\s*/, '');
    if (!s) return { vacio: true };
    const ast = parse(s);
    return { ast, tex: tex(ast) };
  }

  const cerca = (a, b, tol) => a === b || Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));

  function valorSolucion(sol) {
    const r = leerValor(sol);
    return r.valor;
  }

  // Corrige un campo. Devuelve { estado: 'vacio' | 'error' | 'ok' | 'mal', mensaje, tex }.
  function comprobarCampo(campo, texto) {
    try {
      if (campo.tipo === 'valor') {
        const r = leerValor(texto);
        if (r.vacio) return { estado: 'vacio', mensaje: 'Escribe un valor.' };
        const sol = valorSolucion(campo.sol);
        let ok;
        if (sol === 'NE' || r.valor === 'NE') ok = sol === r.valor;
        else if (!Number.isFinite(sol) || !Number.isFinite(r.valor)) ok = sol === r.valor;
        else ok = cerca(r.valor, sol, 1e-3);
        return { estado: ok ? 'ok' : 'mal', tex: r.tex };
      }
      if (campo.tipo === 'lista') {
        const r = leerLista(texto);
        if (r.vacio) return { estado: 'vacio', mensaje: 'Escribe los valores separados por punto y coma, o «ninguno».' };
        const sol = campo.sol.map(valorSolucion).sort((a, b) => a - b);
        const al = r.valores.slice().sort((a, b) => a - b);
        // Se admiten valores repetidos (por ejemplo, «1; 1») como uno solo.
        const unicos = al.filter((v, k) => k === 0 || !cerca(v, al[k - 1], 1e-9));
        const ok = unicos.length === sol.length && unicos.every((v, k) => cerca(v, sol[k], 1e-3));
        return { estado: ok ? 'ok' : 'mal', tex: r.tex };
      }
      if (campo.tipo === 'expresion') {
        const r = leerExpresion(texto);
        if (r.vacio) return { estado: 'vacio', mensaje: 'Escribe la derivada.' };
        const sol = parse(campo.sol);
        const [a, b] = campo.dominio || [-2, 2];
        const N = 14;
        let comparados = 0, ok = true;
        for (let k = 0; k < N; k++) {
          const x = a + (b - a) * (k + 0.5) / N * 0.98731 + (b - a) * 0.0061;
          const vs = evaluar(sol, x);
          if (!Number.isFinite(vs) || Math.abs(vs) > 1e8) continue;
          const va = evaluar(r.ast, x);
          comparados++;
          if (!Number.isFinite(va) || !cerca(va, vs, 1e-6)) { ok = false; break; }
        }
        if (comparados < 6) ok = false;
        return { estado: ok ? 'ok' : 'mal', tex: r.tex };
      }
      return { estado: 'error', mensaje: 'Tipo de respuesta desconocido.' };
    } catch (e) {
      if (e instanceof ErrorExpr) return { estado: 'error', mensaje: e.message };
      throw e;
    }
  }

  // Vista previa: cómo se ha entendido lo escrito, sin corregir.
  function vistaPrevia(campo, texto) {
    try {
      const r = campo.tipo === 'valor' ? leerValor(texto) : campo.tipo === 'lista' ? leerLista(texto) : leerExpresion(texto);
      if (r.vacio) return { vacio: true };
      return { tex: r.tex };
    } catch (e) {
      if (e instanceof ErrorExpr) return { error: e.message };
      throw e;
    }
  }

  const api = { parse, evaluar, comprobarCampo, vistaPrevia, normalizar };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.M2 = root.M2 || {}; root.M2.practicaMath = api; }
})(typeof window !== 'undefined' ? window : globalThis);

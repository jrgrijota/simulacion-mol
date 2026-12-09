// «El mol»: contar pesando, un mol de cada y gases. Modelo, gestos y columna «La cuenta».
(function () {
  'use strict';
  const D = window.D, LAB = window.LAB, { W, H, APOYO, PLATO, el, txt } = D;
  const $ = s => document.querySelector(s);
  const svg = $('#svg'), banco = $('#banco'), col = $('#col'), mandos = $('#mandos'), mandosGas = $('#mandos-gas');
  const NA = 6.02214076e23, R = 0.082057, BCX = 300, BY = 166;
  const MOV_REDUCIDO = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  D.instalar(svg);

  // ---------- Datos ----------
  // M: masa molar con dos decimales; Mr: redondeada como en muchos libros. rho: densidad del sólido (g/cm³).
  const SUS = {
    C: { nom: 'Carbono', corto: 'Carbono', de: 'carbono', f: 'C', M: 12.01, Mr: 12, tex: 'C', rho: 2.26, banda: '#1e2226', part: [['átomos', 1]], modelo: D.MODELOS.C, pie: '<b>Átomos de carbono</b> (una capa de grafito) · ampliado 50 millones de veces' },
    Al: { nom: 'Aluminio', corto: 'Aluminio', de: 'aluminio', f: 'Al', M: 26.98, Mr: 27, tex: 'Al', rho: 2.70, banda: '#8d99a3', part: [['átomos', 1]], modelo: D.MODELOS.metal('Al'), pie: '<b>Átomos de aluminio</b> · un punto del montón, ampliado 50 millones de veces' },
    S: { nom: 'Azufre', corto: 'Azufre', de: 'azufre', f: 'S', M: 32.06, Mr: 32, tex: 'S', rho: 2.07, banda: '#c9a91a', part: [['átomos', 1]], modelo: D.MODELOS.S, pie: '<b>Átomos de azufre</b> unidos en anillos de 8 · ampliado 50 millones de veces' },
    Fe: { nom: 'Hierro', corto: 'Hierro', de: 'hierro', f: 'Fe', M: 55.85, Mr: 55.8, tex: 'Fe', rho: 7.87, banda: '#33393f', part: [['átomos', 1]], modelo: D.MODELOS.metal('Fe'), pie: '<b>Átomos de hierro</b> · un punto del montón, ampliado 50 millones de veces' },
    Cu: { nom: 'Cobre', corto: 'Cobre', de: 'cobre', f: 'Cu', M: 63.55, Mr: 63.5, tex: 'Cu', rho: 8.96, banda: '#a85c33', part: [['átomos', 1]], modelo: D.MODELOS.metal('Cu'), pie: '<b>Átomos de cobre</b> · un punto del montón, ampliado 50 millones de veces' },
    NaCl: { nom: 'Sal común', corto: 'Sal común', de: 'sal común', f: 'NaCl', M: 58.44, Mr: 58.5, tex: 'NaCl', rho: 2.16, banda: '#8d99a3', part: [['unidades fórmula', 1], ['iones en total', 2], ['iones Na⁺', 1], ['iones Cl⁻', 1]], modelo: D.MODELOS.NaCl, pie: '<b>Iones Na⁺ y Cl⁻</b> alternados: no hay moléculas · ampliado 50 millones de veces' },
    agua: { nom: 'Agua', corto: 'Agua', de: 'agua', f: 'H₂O', M: 18.02, Mr: 18, tex: 'agua', rho: 1, banda: '#2a74b5', part: [['moléculas', 1], ['átomos en total', 3], ['átomos de H', 2], ['átomos de O', 1]], modelo: D.MODELOS.agua, pie: '<b>Moléculas de agua</b> · un punto del agua, ampliado 50 millones de veces' },
    CaCO3: { nom: 'Carbonato de calcio', corto: 'CaCO₃', de: 'carbonato de calcio', f: 'CaCO₃', M: 100.09, Mr: 100, tex: 'CaCO3', rho: 2.71, banda: '#6f7a83', part: [['unidades fórmula', 1], ['iones Ca²⁺', 1], ['átomos de O', 3]], modelo: D.MODELOS.CaCO3, pie: '<b>Iones Ca²⁺ y CO₃²⁻</b> · ampliado 50 millones de veces' }
  };
  const ORDEN = ['C', 'Al', 'S', 'Fe', 'Cu', 'NaCl', 'agua', 'CaCO3'];
  const LEG = {
    lenteja: { nom: 'Lentejas', pl: 'lentejas', corto: 'lentejas', fem: true, mu: .062, bulk: .8, et: ['Lentejas', 'pardinas'], banda: '#7b5f35', primero: 500, rango: [400, 650], nivel: .62 },
    garbanzo: { nom: 'Garbanzos', pl: 'garbanzos', corto: 'garbanzos', fem: false, mu: .52, bulk: .75, et: ['Garbanzos'], banda: '#b08a3e', primero: 100, rango: [70, 120], nivel: .7 },
    arroz: { nom: 'Arroz', pl: 'granos de arroz', corto: 'granos', fem: false, mu: .02, bulk: .85, et: ['Arroz'], banda: '#8d99a3', primero: 2000, rango: [1500, 2600], nivel: .66 }
  };
  const ORDEN_LEG = ['lenteja', 'garbanzo', 'arroz'];
  const GAS = {
    H2: { nom: 'Hidrógeno', f: 'H₂', M: 2.02, Mr: 2, part: 'moléculas' },
    He: { nom: 'Helio', f: 'He', M: 4.00, Mr: 4, part: 'átomos' },
    N2: { nom: 'Nitrógeno', f: 'N₂', M: 28.01, Mr: 28, part: 'moléculas' },
    O2: { nom: 'Oxígeno', f: 'O₂', M: 32.00, Mr: 32, part: 'moléculas' },
    CO2: { nom: 'Dióxido de carbono', f: 'CO₂', M: 44.01, Mr: 44, part: 'moléculas' }
  };
  const ORDEN_GAS = ['H2', 'He', 'N2', 'O2', 'CO2'];
  const COND = { cn: { t: 0, p: 1, txt: '0 °C · 1 atm' }, bar: { t: 0, p: 0.986923, txt: '0 °C · 1 bar' }, amb: { t: 25, p: 1, txt: '25 °C · 1 atm' } };
  const COMPARA = [
    'Si repartieras las partículas de un mol entre los <b>8000 millones</b> de personas del mundo, a cada una le tocarían <b>75 billones</b>.',
    'Contando una por segundo, sin parar, tardarías <b>19 000 billones de años</b>: más de un millón de veces la edad del universo.',
    'Un mol de granos de arena de medio milímetro cubriría <b>toda España</b> con una capa de más de 100 m de alto.',
    'Y, sin embargo, un mol de moléculas de agua cabe en un sorbo: <b>18 mL</b>. Así de pequeñas son.'
  ];
  const PIENSA = [
    ['Un mol de hierro y un mol de azufre: ¿cuál tiene más masa? ¿Y cuál ocupa más? Míralos en el estante.', 'Tiene más masa el hierro (55,85 g frente a 32,06 g), pero ocupa más el azufre. En los dos viales hay el mismo número de átomos.'],
    ['¿Dónde hay más átomos: en 10 g de carbono o en 10 g de cobre? Pésalos y mira la cuenta.', 'En el carbono: 10 g son 0,83 mol; de cobre, solo 0,16 mol. Cada átomo de cobre tiene más de cinco veces la masa de uno de carbono.'],
    ['En un mol de agua, ¿cuántos moles de átomos de hidrógeno hay?', 'Dos: cada molécula H₂O lleva 2 átomos de H. Con el agua en la balanza, cámbialo en «número de…».']
  ];

  // ---------- Estado ----------
  const ESTANTE0 = () => ({ C: true, Al: true, S: true, Fe: true });
  const st = {
    modo: 'mol', sus: 'Cu', leg: 'lenteja', gas: 'O2', redondeo: false, fijo: false,
    m: 0, part: 0, estante: ESTANTE0(), pasos: false, pide: null, comp: 0, piensa: 0, verResp: false,
    c: { fase: 'contar', n: 0, ap: null, N: 0, mP: 0, veces: 0, resp: null, valor: '' },
    t: 0, p: 1, n: 1, cond: 'cn', lidY: null,
    anim: null
  };
  const L = {};          // capas del banco
  let cg = null;         // piezas móviles de la caja de gas
  let mols = [];         // moléculas del modelo de gas
  const her = { fase: 0, activo: false, mant: false, dir: 1, dirCiclo: 1, g: null, carga: null };
  let particulas = [], cacheLect = null, selloG = null, chipT = 0;

  // ---------- Utilidades ----------
  const fmt = (x, d) => { let s = (+x).toFixed(d); if (/^-0[.,]?0*$/.test(s)) s = s.slice(1); return s.replace('.', ','); };
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function fmtSci(x) { if (!(x > 0)) return '0'; let e = Math.floor(Math.log10(x)), s = (x / Math.pow(10, e)).toFixed(2); if (s === '10.00') { s = '1.00'; e++; } return s.replace('.', ',') + ' · 10' + String(e).split('').map(c => SUP[c]).join(''); }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const suave = u => u * u * (3 - 2 * u);
  function masaMolar(k) { const s = st.modo === 'gases' ? GAS[k || st.gas] : SUS[k || st.sus]; return st.redondeo ? s.Mr : s.M; }
  function fmtM(k) { const M = masaMolar(k); return st.redondeo ? (Number.isInteger(M) ? String(M) : fmt(M, 1)) : fmt(M, 2); }
  function volumen(k, m) { const s = SUS[k]; return k === 'agua' ? m : m / (s.rho * .65); }       // cm³ aparentes
  const altoVial = (k, m) => volumen(k, m) / 12.566 * 20;                                         // px en un vial de Ø 40 mm
  function dimsMonton(V) { if (V <= 0) return null; let r = Math.cbrt(V / .712) * 20, h = .68 * r; if (r > 78) { r = 78; h = Math.min(105, 3 * V / (Math.PI * 3.9 * 3.9) * 20); } return { r, h }; }
  const mVis = () => st.anim ? st.anim.m : st.m;
  const esUnMol = () => Math.abs(st.m / masaMolar() - 1) < .005;
  function anunciar(t) { const v = $('#vivo'); v.textContent = ''; setTimeout(() => { v.textContent = t; }, 30); }
  function chip(html, tipo, ms, x, y) { const c = $('#chip'); clearTimeout(chipT); if (!html) { c.hidden = true; return; } c.innerHTML = html; c.className = 'estado' + (tipo === 'aviso' ? ' aviso' : ''); c.style.left = x + 'px'; c.style.top = y + 'px'; c.hidden = false; if (ms) chipT = setTimeout(() => { c.hidden = true; }, ms); }
  function pista(html) { const p = $('#pista'); p.hidden = !html; p.innerHTML = html || ''; $('#pista2').innerHTML = html || ''; p.style.maxWidth = st.modo === 'gases' ? '' : '372px'; }
  function tocable(g, accion, rotulo) { g.setAttribute('data-toca', accion); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', rotulo); return g; }

  // =====================================================================
  //  Construcción del banco
  // =====================================================================
  function construir(transicion) {
    svg.querySelectorAll('.escena').forEach(n => n.remove()); D.limpiarDefs();
    const raiz = el('g', { 'class': 'escena' + (transicion === 'aleja' && !MOV_REDUCIDO ? ' aleja' : '') }, svg);
    ['fondo', 'pared', 'detras', 'vialBanco', 'bal', 'plato', 'frente', 'lupa', 'fx', 'herr', 'sello'].forEach(k => { L[k] = el('g', {}, raiz); });
    cacheLect = null; selloG = null; particulas = []; her.g = null; her.fase = 0; her.activo = false; her.mant = false; cg = null; mols = [];
    $('#pie-modelo').hidden = true; chip(null); mandosGas.hidden = true; mandos.innerHTML = '';
    if (st.modo === 'mol') escenaMol(); else if (st.modo === 'contar') escenaContar(); else escenaGases();
    pintarCabecera(); pintarCol(); actPista();
  }

  // ---------- Un mol de cada ----------
  function escenaMol() {
    const s = SUS[st.sus], agua = st.sus === 'agua';
    const otros = []; for (let i = 1; otros.length < 3; i++) otros.push(ORDEN[(ORDEN.indexOf(st.sus) + i) % ORDEN.length]);
    const placas = [{ x: 66, texto: s.corto }, { x: BCX, texto: 'Balanza · división 0,01 g' }, { x: 780, texto: 'Otras sustancias' }];
    if (!agua) placas.push({ x: 540, texto: 'Vial' });
    LAB.fondoDisolucion(L.fondo, { placas });
    $('#svg-desc').textContent = 'Banco de laboratorio con un tarro de ' + s.de + ', una balanza de 0,01 g, un vial, un estante con un mol de cada sustancia y un modelo de partículas ampliado';
    txt(L.pared, 22, 34, 'UN MOL DE CADA', { 'font-size': 17, 'font-weight': 700, 'letter-spacing': 1.6, fill: '#14202b' });
    txt(L.pared, 218, 34, 'el mismo número en cada vial: 6,022 · 10²³', { 'font-size': 15, fill: '#3a4855' });
    D.balda(L.pared, 10, BY, 696);
    ORDEN.forEach((k, i) => {
      const cx = 57 + i * 86, q = SUS[k], g = tocable(el('g', {}, L.pared), 'sus:' + k, q.nom + (st.estante[k] ? ': un mol guardado, ' + fmtM(k) + ' gramos' : ': vial vacío'));
      if (st.estante[k]) D.vial(g, cx, BY, { tipo: q.tex, alto: altoVial(k, masaMolar(k)), tapa: true, sombra: 'balda' }); else D.vial(g, cx, BY, { vacio: true });
      D.tarjeta(g, cx, BY + 24, q.corto, st.estante[k] ? fmtM(k) + ' g' : '¿? g', k === st.sus);
    });
    // sustancia activa: tarro abierto (o vaso de agua con cuentagotas)
    const ga = tocable(el('g', {}, L.frente), 'echar', 'Echar ' + s.de + ' en la balanza');
    if (agua) { LAB.vasoDisolucion(ga, { x: 66, y: APOYO, agua: 85, varilla: false }); }
    else D.tarro(ga, 66, APOYO, { w: 100, h: 140, tipo: s.tex, nivel: .5, et: [s.corto === 'CaCO₃' ? 'Carbonato' : s.nom, s.corto === 'CaCO₃' ? 'de calcio' : s.f, fmtM() + ' g/mol'], banda: s.banda });
    otros.forEach((k, i) => { const q = SUS[k], g = tocable(el('g', {}, L.detras), 'sus:' + k, 'Cambiar a ' + q.de);
      D.tarro(g, 680 + i * 100, APOYO, { w: 88, h: 124, tipo: q.tex, nivel: k === 'agua' ? .6 : [.55, .4, .6][i], tapa: true, et: [q.corto === 'Sal común' ? 'Sal' : q.corto === 'CaCO₃' ? 'Carbonato' : q.corto, q.f], banda: q.banda }); });
    // modelo de partículas
    D.modelo(L.pared, 816, 150, 98, 'MODELO · NO ES UNA FOTO', s.modelo);
    const pm = $('#pie-modelo'); pm.innerHTML = s.pie + '. Los colores son un código'; pm.style.left = '704px'; pm.style.width = '224px'; pm.style.top = '256px'; pm.hidden = false;
    const pz = agua ? 'gota' : 'pizca';
    mandos.innerHTML = `<button class="bot" data-m="menos" aria-label="Quitar una ${pz}">− ${pz}</button><button class="bot" data-m="quitar">Quitar</button><button class="bot lleno" data-m="echar">Echar <small>(mantén)</small></button><button class="bot" data-m="mas" aria-label="Echar una ${pz}">＋ ${pz}</button>`;
    cablearMandos();
    dibVialBanco(0); dibBalanza(); dibPlato(); dibHerr(); dibSello();
  }
  function dibVialBanco(alto) {
    L.vialBanco.textContent = ''; if (st.modo !== 'mol' || st.sus === 'agua') return;
    const g = tocable(el('g', {}, L.vialBanco), 'guardar', 'Guardar el mol en el vial');
    D.vial(g, 540, APOYO, { tipo: SUS[st.sus].tex, alto: alto || 0 });
  }
  function dibBalanza() {
    const m = st.modo === 'contar' ? masaContar() : mVis(), clave = m.toFixed(2);
    if (clave === cacheLect) return; cacheLect = clave;
    L.bal.textContent = ''; LAB.balanzaDisolucion(L.bal, { x: BCX, y: APOYO, lectura: +clave });
  }
  function dibPlato() {
    L.plato.textContent = '';
    if (st.modo === 'mol') {
      const s = SUS[st.sus], m = mVis();
      if (st.sus === 'agua') { if (!(st.anim && st.anim.fase === 'vuela')) D.vial(L.plato, BCX, PLATO - 1, { tipo: 'agua', alto: altoVial('agua', m), sombra: false }); return; }
      LAB.vidrioRelojDisolucion(L.plato, { x: BCX, y: PLATO, soluto: 0 });
      const d = dimsMonton(volumen(st.sus, m));
      if (d) { D.monton(L.plato, s.tex, BCX, PLATO - 5, d.r, d.h); D.guia(L.plato, BCX + d.r * .35, PLATO - 5 - d.h * .55, 738, 211); }
    } else if (st.modo === 'contar') {
      const c = st.c, g = LEG[st.leg];
      LAB.vidrioRelojDisolucion(L.plato, { x: BCX, y: PLATO, soluto: 0 });
      if (c.fase === 'contar') granos(L.plato, st.leg, c.n, BCX, PLATO);
      else { const d = dimsMonton(c.N * g.mu / g.bulk); D.monton(L.plato, st.leg, BCX, PLATO - 5, d.r, d.h); }
    }
  }
  function granos(p, tipo, n, cx, base) {
    const gordo = tipo === 'garbanzo', porFila = gordo ? 8 : 12, sp = gordo ? 17 : 11.5;
    for (let i = 0; i < n; i++) { const f = Math.floor(i / porFila), enFila = Math.min(porFila, n - f * porFila), c = i % porFila, dx = (c - (enFila - 1) / 2) * sp + (f % 2 ? sp * .3 : 0);
      D.suelto(p, tipo, +(cx + dx).toFixed(1), +(base - (gordo ? 11 : 7) - f * (gordo ? 10 : 4.6) - Math.pow(dx / 75, 2) * 3).toFixed(1), 100 + i * 13); }
  }
  function dibSello() {
    const toca = st.modo === 'mol' && !st.anim && esUnMol();
    if (toca && !selloG) { const s = SUS[st.sus], frase = '6,022 · 10²³ ' + s.part[0][0] + ' de ' + (st.sus === 'CaCO3' ? 'CaCO₃' : s.de), w = Math.max(159, frase.length * 8.6 + 36); const dm = st.sus === 'agua' ? null : dimsMonton(volumen(st.sus, st.m)); selloG = D.sello(L.sello, Math.min(520, 684 - w / 2), clamp(PLATO - (dm ? dm.h : 0) - 62, 282, 330), '¡1 MOL!', frase); anunciar('¡Un mol! ' + fmt(st.m, 2) + ' gramos de ' + s.de + '.'); }
    else if (!toca && selloG) { selloG.remove(); selloG = null; }
  }
  // Espátula (o cuentagotas) que va y viene entre el tarro y el plato
  function poseHerr(sv) {
    if (st.sus === 'agua') return { x: lerp(66, BCX, sv), y: lerp(APOYO - 134, PLATO - 219, sv) - 30 * Math.sin(Math.PI * sv), a: 0 };
    const d = dimsMonton(volumen(st.sus, mVis())), h = d ? d.h : 0;
    return { x: lerp(94.6, BCX + 38, sv), y: lerp(393.5, PLATO - 32 - h, sv) - 26 * Math.sin(Math.PI * sv), a: lerp(-52, -18, sv) };
  }
  function dibHerr() {
    if (st.modo !== 'mol') return;
    if (!her.g) {
      her.g = el('g', { 'pointer-events': 'none' }, L.herr);
      if (st.sus === 'agua') { LAB.goteroDisolucion(her.g, { x: 0, y: 0 }); her.carga = null; }
      else { LAB.espatulaDisolucion(her.g, { x: 0, y: 0 });
        her.carga = el('g', {}, her.g); el('ellipse', { cx: -24, cy: -3.5, rx: 11.5, ry: 5.5, fill: D.patron(SUS[st.sus].tex) }, her.carga); el('ellipse', { cx: -24, cy: -3.5, rx: 11.5, ry: 5.5, fill: 'url(#gVolM)' }, her.carga); }
    }
    const f = her.fase, sv = .5 - .5 * her.dirCiclo * Math.sin(2 * Math.PI * f), p = poseHerr(sv);
    her.g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.a.toFixed(1)})`);
    if (her.carga) her.carga.setAttribute('display', her.activo && f > .25 && f < .75 ? 'inline' : 'none');
  }
  function soltar(dir) { // granos o gotas que caen al plato (o se van con la espátula)
    if (MOV_REDUCIDO || dir < 0) return;
    const agua = st.sus === 'agua', p = poseHerr(1), x0 = agua ? BCX : p.x - 38, y0 = agua ? p.y + 106 : p.y + 10, d = dimsMonton(volumen(st.sus, st.m)), yf = agua ? PLATO - 8 - altoVial('agua', st.m) : PLATO - 6 - (d ? d.h : 0);
    for (let i = 0; i < (agua ? 3 : 7); i++) { const g = el('g', {}, L.fx);
      if (agua) el('path', { d: 'M0 -4 Q3 1 0 3 Q-3 1 0 -4 Z', fill: '#8fc4e6', stroke: '#5f9cc4', 'stroke-width': .6 }, g); else D.suelto(g, SUS[st.sus].tex, 0, 0, 50 + i * 7);
      particulas.push({ g, x: x0 + (Math.random() - .5) * (agua ? 2 : 16), y: y0 - i * (agua ? 12 : 3), vy: 40 + Math.random() * 40, yf }); }
  }
  function depositar(dir) {
    const M = masaMolar(), d = M / 12 * (.85 + .3 * Math.random());
    cambiarMasa(dir > 0 ? st.m + d : st.m - d); soltar(dir);
  }
  function pizca(dir) { const M = masaMolar(); cambiarMasa(st.m + dir * M * .006 * (.8 + .4 * Math.random())); if (dir > 0) soltar(1); }
  function cambiarMasa(m) {
    if (st.anim) return;
    if (m > 200) { m = 200; chip('La balanza no pasa de 200 g', 'aviso', 2500, 300, 246); }
    st.m = m < .005 ? 0 : m; trasMasa();
  }
  function trasMasa() { dibBalanza(); dibPlato(); dibSello(); pintarCuenta(); actPista(); }
  function guardar() {
    if (st.modo !== 'mol' || st.anim) return;
    const s = SUS[st.sus];
    if (st.estante[st.sus]) { chip('Ya tienes el vial de ' + s.de + ' en el estante', 'aviso', 2600, 300, 246); return; }
    if (!esUnMol()) { chip(st.m > 0 ? 'Aún no es 1,00 mol: mira la cuenta' : 'Primero pesa un mol de ' + s.de, 'aviso', 2600, 300, 246); return; }
    st.anim = { t: 0, m: st.m, m0: st.m, fase: st.sus === 'agua' ? 'vuela' : 'llena', g: null }; if (st.sus === 'agua') st.anim.t = .45;
    dibSello();
  }
  function pasoGuardar(dt) {
    const a = st.anim, s = SUS[st.sus], agua = st.sus === 'agua'; a.t += dt / (MOV_REDUCIDO ? .05 : 1.5);
    const full = altoVial(st.sus, a.m0);
    if (a.t < .45) { const u = suave(a.t / .45); a.m = a.m0 * (1 - u); dibVialBanco(full * u); dibBalanza(); dibPlato(); pintarCuenta(); return; }
    if (a.fase !== 'vuela' || a.m !== 0) { a.fase = 'vuela'; a.m = 0; dibBalanza(); dibPlato(); pintarCuenta(); L.vialBanco.textContent = ''; }
    const u = suave(clamp((a.t - .45) / .55, 0, 1)), i = ORDEN.indexOf(st.sus), x0 = agua ? BCX : 540, y0 = agua ? PLATO - 1 : APOYO;
    if (a.g) a.g.remove(); a.g = el('g', {}, L.fx);
    D.vial(a.g, lerp(x0, 57 + i * 86, u), lerp(y0, BY, u) - 40 * Math.sin(Math.PI * u), { tipo: s.tex, alto: full, tapa: u > .15, sombra: false });
    if (a.t >= 1) {
      st.estante[st.sus] = true; st.anim = null; st.m = 0; construir();
      const todos = ORDEN.every(k => st.estante[k]);
      chip(todos ? '✓ Estante completo: 8 sustancias, el mismo número de partículas' : '✓ Un mol de ' + s.de + ' guardado: ' + fmtM() + ' g', 'ok', 5000, 250, 246);
      anunciar('Un mol de ' + s.de + ' guardado en el estante.');
    }
  }

  // ---------- Contar pesando ----------
  function masaContada(n) { const g = LEG[st.leg]; if (!n) return 0; const ruido = n % 10 ? .05 * (((n * 7919) % 13) / 13 - .5) / Math.sqrt(n) : 0; return Math.round(g.mu * n * (1 + ruido) * 100) / 100; }
  function masaContar() { const c = st.c; return c.fase === 'contar' ? masaContada(c.n) : c.mP; }
  function escenaContar() {
    const g = LEG[st.leg], c = st.c, otros = ORDEN_LEG.filter(k => k !== st.leg);
    LAB.fondoDisolucion(L.fondo, { placas: [{ x: 70, texto: g.nom }, { x: BCX, texto: 'Balanza · división 0,01 g' }, { x: 560, texto: c.ap ? c.ap.n + ' contadas' : 'Las contadas' }, { x: 718, texto: LEG[otros[0]].nom }, { x: 860, texto: LEG[otros[1]].nom }] });
    $('#svg-desc').textContent = 'Banco de laboratorio con tarros de lentejas, garbanzos y arroz, una balanza de 0,01 g y una tabla de pared con paquetes para contar: par, docena, centena, resma y mol';
    D.tablaPared(L.pared, 640, 22, 'PAQUETES PARA CONTAR', 'cuántas unidades lleva cada uno', [['Par', '2'], ['Docena', '12'], ['Centena', '100'], ['Resma de folios', '500'], ['Mol', '6,022 · 10²³', 1]], '1 mol = 6,022 · 10²³ partículas');
    D.tarro(tocable(el('g', {}, L.frente), 'punado', 'Echar un puñado de ' + g.nom.toLowerCase() + ' en la balanza'), 70, APOYO, { w: 112, h: 176, tipo: st.leg, nivel: g.nivel, et: g.et, banda: g.banda });
    otros.forEach((k, i) => D.tarro(tocable(el('g', {}, L.detras), 'leg:' + k, 'Cambiar a ' + LEG[k].nom.toLowerCase()), 718 + i * 142, APOYO, { w: 112, h: 176, tipo: k, nivel: LEG[k].nivel, tapa: true, et: LEG[k].et, banda: LEG[k].banda }));
    LAB.vidrioRelojDisolucion(L.detras, { x: 560, y: APOYO, soluto: 0 });
    if (c.ap) { granos(L.detras, st.leg, c.ap.n, 560, APOYO); D.nota(L.detras, 560, APOYO - (st.leg === 'garbanzo' ? 96 : 66), c.ap.n + ' ' + g.corto, fmt(c.ap.m, 2) + ' g'); }
    dibBalanza(); dibPlato();
    if (c.fase === 'punado') {
      const d = dimsMonton(c.N * g.mu / g.bulk), lx = 300, ly = 150, lr = 104, yv = PLATO - 5 - d.h * .55;
      el('rect', { x: BCX - 22, y: yv - 15, width: 44, height: 30, rx: 3, fill: 'none', stroke: '#14202b', 'stroke-width': 1.3 }, L.lupa);
      el('line', { x1: BCX - 22, y1: yv - 15, x2: lx - lr * .72, y2: ly + lr * .7, stroke: '#14202b', 'stroke-width': .9 }, L.lupa);
      el('line', { x1: BCX + 22, y1: yv - 15, x2: lx + lr * .72, y2: ly + lr * .7, stroke: '#14202b', 'stroke-width': .9 }, L.lupa);
      LAB.lupaHooke(L.lupa, { x: lx, y: ly, radio: lr, flecha: false, contenido: (gi, cx, cy, r) => {
        const z = el('g', { transform: `translate(${cx} ${cy}) scale(5) translate(${-BCX} ${-yv})` }, gi);
        el('rect', { x: BCX - 30, y: yv - 30, width: 60, height: 60, fill: D.patron(st.leg) }, z);
        el('rect', { x: cx - r, y: cy - r, width: 2 * r, height: 2 * r, fill: 'url(#gVolM)', opacity: .5 }, gi); } });
      chip('✓ Puñado pesado: ' + fmt(c.mP, 2) + ' g', 'ok', 0, 424, 300);
      mandos.innerHTML = '<button class="bot lleno" data-c="punado">Otro puñado</button><button class="bot" data-c="recontar">Volver a contar</button>';
    } else {
      mandos.innerHTML = `<button class="bot" data-c="mas1">＋1</button><button class="bot" data-c="mas10">＋10</button><button class="bot" data-c="quitar"${c.n ? '' : ' disabled'}>Quitar todas</button><button class="bot lleno" data-c="punado"${c.n >= 10 ? '' : ' disabled'}>Echar un puñado</button>`;
    }
    mandos.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => accionContar(b.dataset.c); });
  }
  function accionContar(a) {
    const c = st.c, g = LEG[st.leg];
    if (a === 'mas1' || a === 'mas10') { if (c.fase !== 'contar') return; const n = Math.min(40, c.n + (a === 'mas1' ? 1 : 10)); if (n === c.n) { chip('Con 40 ya tienes de sobra', 'aviso', 2200, 424, 300); return; } c.n = n; }
    else if (a === 'quitar') c.n = 0;
    else if (a === 'recontar') { c.fase = 'contar'; c.n = 0; c.ap = null; c.resp = null; c.valor = ''; }
    else if (a === 'punado') {
      if (c.fase === 'contar') { if (c.n < 10) { chip('Antes cuenta al menos 10 y pésalas', 'aviso', 2600, 424, 300); return; } c.ap = { n: c.n, m: masaContada(c.n) }; c.fase = 'punado'; }
      const primero = c.veces === 0; c.veces++;
      c.N = primero ? g.primero : Math.round(lerp(g.rango[0], g.rango[1], Math.random()));
      c.mP = Math.round(c.N * g.mu * (primero ? 1 : 1 + (Math.random() - .5) * .008) * 100) / 100; c.resp = null; c.valor = '';
      anunciar('Puñado en la balanza: ' + fmt(c.mP, 2) + ' gramos.');
    }
    construir();
  }
  function reiniciarContar() { st.c = { fase: 'contar', n: 0, ap: null, N: 0, mP: 0, veces: 0, resp: null, valor: '' }; }

  // ---------- Gases ----------
  const volGas = (n, t, p) => n * R * (t + 273.15) / p;
  const yTapa = V => D.CAJA.yb - V * 1000 / (28.2 * 28.2) * 10;
  function escenaGases() {
    $('#svg-desc').textContent = 'Caja transparente con tapa libre que marca el volumen de un gas, junto a un balón de 7 litros, una botella de litro y medio y dos viales con un mol de agua y un mol de hierro; arriba, un modelo de las moléculas del gas';
    D.fondoGases(L.fondo); cg = D.cajaGas(L.detras); D.balon(L.detras, 452); D.botella(L.detras, 626);
    [['agua', 762, 'agua'], ['Fe', 834, 'Fe']].forEach(([t, x, k]) => { const g2 = el('g', { transform: `translate(${x} ${APOYO}) scale(.5) translate(${-x} ${-APOYO})` }, L.detras); D.vial(g2, x, APOYO, { tipo: t, alto: altoVial(k, SUS[k].M), sombra: false }); D.sombra(L.detras, x, 44, .2); });
    txt(L.detras, 798, APOYO - 98, '1 mol de agua líquida', { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 600, fill: '#14202b' });
    txt(L.detras, 798, APOYO - 80, 'y 1 mol de hierro', { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 600, fill: '#14202b' });
    el('path', { d: `M774 ${APOYO - 72} L764 ${APOYO - 64} M822 ${APOYO - 72} L832 ${APOYO - 64}`, stroke: '#14202b', 'stroke-width': 1, fill: 'none' }, L.detras);
    const gi = D.modelo(L.pared, 816, 150, 98, 'MODELO · NO ES UNA FOTO', () => {});
    molCapa = gi; crearMoleculas(); D.escalaNm(el('g', {}, gi.parentNode), 816, 232);
    cg.guia = el('line', { x1: 251, y1: 300, x2: 816 - 98 * .86, y2: 150 + 98 * .5, stroke: '#14202b', 'stroke-width': .9, 'stroke-dasharray': '2 3' }, L.fx); cg.ojo = el('circle', { cx: 251, cy: 300, r: 5, fill: 'none', stroke: '#14202b', 'stroke-width': 1.3 }, L.fx);
    const pm = $('#pie-modelo'); pm.style.left = '704px'; pm.style.width = '224px'; pm.style.top = '256px'; pm.hidden = false;
    mandosGas.hidden = false;
    mandosGas.innerHTML = `<div class="seg" role="group" aria-label="Condiciones">${Object.keys(COND).map(k => `<button data-k="${k}">${COND[k].txt}</button>`).join('')}</div>
      <label><span>Temperatura</span><input type="range" id="r-t" min="-20" max="100" step="1"><b id="v-t"></b></label>
      <label><span>Presión</span><input type="range" id="r-p" min="0.8" max="1.5" step="0.01"><b id="v-p"></b></label>
      <label><span>Cantidad</span><input type="range" id="r-n" min="0.1" max="1.25" step="0.05"><b id="v-n"></b></label>`;
    mandosGas.querySelectorAll('.seg button').forEach(b => { b.onclick = () => { const c = COND[b.dataset.k]; if (volGas(st.n, c.t, c.p) > 33) { topeCaja(); return; } st.cond = b.dataset.k; st.t = c.t; st.p = c.p; actGas(); }; });
    [['t', v => volGas(st.n, v, st.p)], ['p', v => volGas(st.n, st.t, v)], ['n', v => volGas(v, st.t, st.p)]].forEach(([k, V]) => { const r = $('#r-' + k);
      r.oninput = () => { const v = +r.value; if (V(v) > 33) { r.value = k === 'p' && st.cond === 'bar' ? .99 : st[k]; topeCaja(); return; } st[k] = v; if (k !== 'n') st.cond = Object.keys(COND).find(c => COND[c].t === st.t && Math.abs(COND[c].p - st.p) < .004 && c !== 'bar') || null; actGas(); }; });
    st.lidY = yTapa(volGas(st.n, st.t, st.p)); actGas();
  }
  // Modelo del gas: lo que se vería por un tubo de 6 nm de ancho y 15 nm de fondo, ampliado 30 millones
  // de veces. A 0 °C y 1 atm caben unas 12 moléculas (2,69 · 10²⁵ por m³). No chocan con nada: el recorrido
  // libre medio (unos 70 nm) es mucho mayor que la ventana, así que cruzan en línea recta y entran otras.
  let molCapa = null;
  const R_VENTANA = 104, FONDO = 450;
  const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());
  function ejeAzar() { const z = 2 * Math.random() - 1, a = 6.2832 * Math.random(), r = Math.sqrt(1 - z * z); return [r * Math.cos(a), r * Math.sin(a), z]; }
  function crearMoleculas() {
    molCapa.textContent = ''; mols = [];
    for (let k = 0; k < 34; k++) { const a = Math.random() * 6.2832, rr = Math.sqrt(Math.random()) * R_VENTANA, u = ejeAzar(); let e = ejeAzar();
      const d = e[0] * u[0] + e[1] * u[1] + e[2] * u[2]; e = e.map((v, i) => v - d * u[i]); const n = Math.hypot(e[0], e[1], e[2]) || 1;
      mols.push({ x: rr * Math.cos(a), y: rr * Math.sin(a), z: Math.random(), v: [gauss(), gauss(), gauss()], u, e: e.map(v => v / n), w: 1.2 + 2.2 * Math.random(), M: null }); }
    mols.sort((p, q) => p.z - q.z); mols.forEach(m => { m.M = D.moleculaGas(molCapa, st.gas); });
    mols.hecho = false;
  }
  function topeCaja() { chip('La caja no da para más de 33 L', 'aviso', 2600, 348, 228); }
  function actGas() {
    const g = GAS[st.gas], oc = st.pide && !st.pide.visto;
    $('#r-t').value = st.t; $('#r-p').value = st.cond === 'bar' ? .99 : st.p; $('#r-n').value = st.n;
    $('#v-t').textContent = fmt(st.t, 0) + ' °C'; $('#v-p').textContent = st.cond === 'bar' ? '1,00 bar' : fmt(st.p, 2) + ' atm'; $('#v-n').textContent = oc ? '? mol' : fmt(st.n, 2) + ' mol';
    mandosGas.querySelectorAll('.seg button').forEach(b => b.classList.toggle('on', b.dataset.k === st.cond));
    cg.rot.textContent = (oc ? '?' : fmt(st.n, 2)) + ' mol de ' + g.f;
    const vm = R * (st.t + 273.15) / st.p, dens = 22.414 / vm, vis = clamp(Math.round(12.2 * dens), 1, mols.length);
    mols.forEach((m, i) => m.M.g.setAttribute('display', (i * 7) % mols.length < vis ? 'inline' : 'none'));
    $('#pie-modelo').innerHTML = `<b>${g.part === 'átomos' ? 'Átomos' : 'Moléculas'} de ${g.f}</b> · 30 millones de veces mayor y a cámara muy lenta. Entre ${g.part === 'átomos' ? 'ellos' : 'ellas'} no hay nada: vacío`;
    pintarCol(); actPista();
  }
  function pasoGases(dt) {
    if (!cg) return;
    const obj = yTapa(volGas(st.n, st.t, st.p)); st.lidY = MOV_REDUCIDO ? obj : obj + (st.lidY - obj) * Math.exp(-dt * 9); if (Math.abs(st.lidY - obj) < .05) st.lidY = obj;
    cg.tapa.setAttribute('transform', `translate(0 ${st.lidY.toFixed(1)})`);
    cg.gas.setAttribute('y', st.lidY.toFixed(1)); cg.gas.setAttribute('height', Math.max(0, D.CAJA.yb - st.lidY).toFixed(1));
    const yo = Math.min(st.lidY + 40, D.CAJA.yb - 10); cg.guia.setAttribute('y1', yo.toFixed(1)); cg.ojo.setAttribute('cy', yo.toFixed(1));
    cg.pildora.setAttribute('transform', D.CAJA.yb - st.lidY < 48 ? 'translate(0 -56)' : '');
    cg.lect.textContent = fmt((D.CAJA.yb - st.lidY) / 10 * 28.2 * 28.2 / 1000, 1) + ' L';
    if (MOV_REDUCIDO && mols.hecho) return; mols.hecho = true;
    const sig = (MOV_REDUCIDO ? 0 : 19) * Math.sqrt((st.t + 273.15) / 273.15) * Math.sqrt(32 / GAS[st.gas].M), giro = Math.sqrt((st.t + 273.15) / 273.15);
    mols.forEach(m => {
      m.x += m.v[0] * sig * dt; m.y += m.v[1] * sig * dt; m.z += m.v[2] * sig * dt / FONDO;
      if (m.z > 1 || m.z < 0) m.z -= Math.floor(m.z);
      if (m.x * m.x + m.y * m.y > R_VENTANA * R_VENTANA) { // sale de la ventana: entra otra por otro punto del borde
        for (let i = 0; i < 12; i++) { const a = Math.random() * 6.2832, nx = Math.cos(a), ny = Math.sin(a); if (m.v[0] * nx + m.v[1] * ny < 0 || i === 11) { m.x = nx * R_VENTANA * .999; m.y = ny * R_VENTANA * .999; break; } }
        m.z = Math.random(); }
      // voltereta: el eje u gira alrededor de e (perpendicular a u)
      const a = m.w * giro * dt * (MOV_REDUCIDO ? 0 : 1), c = Math.cos(a), s2 = Math.sin(a), u = m.u, e = m.e, cr = [e[1] * u[2] - e[2] * u[1], e[2] * u[0] - e[0] * u[2], e[0] * u[1] - e[1] * u[0]];
      m.u = [u[0] * c + cr[0] * s2, u[1] * c + cr[1] * s2, u[2] * c + cr[2] * s2];
      D.ponerMolecula(m.M, 816 + m.x, 150 + m.y, m.z, m.u); });
  }

  // =====================================================================
  //  Cabecera, pista y columna
  // =====================================================================
  function pintarCabecera() {
    document.querySelectorAll('#modo button').forEach(b => { const on = b.dataset.v === st.modo; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('#curso').textContent = { contar: '3.º ESO', mol: '4.º ESO', gases: '1.º Bach' }[st.modo];
    const sel = $('#sus'), ops = st.modo === 'contar' ? ORDEN_LEG.map(k => [k, LEG[k].nom]) : st.modo === 'mol' ? ORDEN.map(k => [k, SUS[k].nom + ' · ' + SUS[k].f]) : ORDEN_GAS.map(k => [k, GAS[k].nom + ' · ' + GAS[k].f]);
    $('#sus-rotulo').textContent = st.modo === 'contar' ? 'Qué se cuenta' : st.modo === 'mol' ? 'Sustancia' : 'Gas';
    sel.innerHTML = ops.map(([v, t]) => `<option value="${v}">${t}</option>`).join(''); sel.value = st.modo === 'contar' ? st.leg : st.modo === 'mol' ? st.sus : st.gas;
  }
  function actPista() {
    let t = '';
    if (st.modo === 'mol') { const s = SUS[st.sus], todos = ORDEN.every(k => st.estante[k]);
      if (st.pide && !st.pide.visto) t = '✋ Pesa lo que te piden y pulsa «Comprobar»';
      else if (esUnMol() && !st.estante[st.sus]) t = '✋ Toca el vial para guardar tu mol de ' + s.de;
      else if (todos) t = 'Mismo número de partículas, distinta masa y distinto volumen';
      else if (st.estante[st.sus]) t = '✋ Elige otra sustancia para completar el estante';
      else t = '✋ Mantén pulsado «Echar» hasta tener 1,00 mol de ' + s.de;
    } else if (st.modo === 'contar') { const c = st.c, g = LEG[st.leg];
      t = c.fase === 'punado' ? '✋ Toca el tarro para echar otro puñado' : c.n >= 10 ? '✋ Toca el tarro para echar un puñado' : '✋ Cuenta al menos 10 ' + g.corto + ' con ＋1 y ＋10';
    } else t = st.pide && !st.pide.visto ? '✋ Mueve «Cantidad» y pulsa «Comprobar»' : '✋ Cambia de gas arriba: la tapa no se mueve';
    pista(t);
  }
  const hoja = (id, html, extra) => `<div class="hoja${extra || ''}" id="${id}">${html}</div>`;
  const cadena = filas => '<div class="cadena">' + filas.map(f => f.paso ? `<div class="paso"><span>↓ ${f.baja}</span><b>${f.paso}</b><span>${f.sube} ↑</span></div>` : `<div class="mag ${f.cls || ''}${f.u ? '' : ' sinu'}"><div><i>${f.sim}</i><span>${f.nom}</span></div><b${f.oculto ? ' class="oculto"' : ''}>${f.oculto ? '?' : f.val}</b><em>${f.u}</em></div>`).join('') + '</div>';
  const frac = (a, b) => `<span class="frac"><u>${a}</u><s>${b}</s></span>`;

  function htmlPide() {
    const p = st.pide; if (!p) return '';
    let v = '';
    if (p.visto) {
      if (st.modo === 'gases') { const d = st.n - p.n, g = GAS[st.gas];
        v = Math.abs(d) < .026 ? `<br><b>✓ Justo:</b> ${fmt(p.n * masaMolar(), 2)} g de ${g.f} son ${fmt(p.n, 2)} mol y ocupan ${fmt(volGas(st.n, st.t, st.p), 1)} L.` : `<br>Hay ${fmt(st.n, 2)} mol (${fmt(st.n * masaMolar(), 2)} g): ${d < 0 ? 'falta' : 'sobra'} gas.`;
      } else { const M = masaMolar(), dm = st.m - p.n * M, s = SUS[st.sus];
        v = Math.abs(dm) <= Math.max(.03, .01 * p.n * M) ? `<br><b>✓ Justo:</b> ${fmt(p.n, 2)} mol de ${s.de} son ${fmt(p.n * M, 2)} g.` : `<br>Tienes ${fmt(st.m / M, 2)} mol: te ${dm < 0 ? 'faltan' : 'sobran'} ${fmt(Math.abs(dm), 2)} g.`; }
    }
    return `<div class="pide"><b>Te piden:</b> ${p.txt}${v}<div class="botones">${p.visto ? '<button class="bot chico" data-a="pide">Otra</button><button class="bot chico" data-a="pide-fin">Cerrar</button>' : '<button class="bot chico lleno" data-a="pide-ver">Comprobar</button><button class="bot chico" data-a="pide-fin">Dejarlo</button>'}</div></div>`;
  }
  function nuevaPeticion() {
    const M = masaMolar(); let p;
    if (st.modo === 'gases') { const ops = [.25, .5, .75, 1.25].filter(n => Math.abs(n - st.n) > .01 && volGas(n, st.t, st.p) <= 33), n = ops[Math.floor(Math.random() * ops.length)] || .5;
      p = { n, txt: `mete <b>${fmt(n * M, 2)} g de ${GAS[st.gas].f}</b> en la caja. ¿Qué cantidad de sustancia es? ¿Hasta dónde subirá la tapa?` }; }
    else { const s = SUS[st.sus], ops = [.25, .5, .75, 1.5, 2].filter(n => n * M <= 190 && (!st.pide || st.pide.n !== n)), n = ops[Math.floor(Math.random() * ops.length)];
      p = { n, txt: (Math.random() < .5 ? `<b>${fmt(n, 2)} mol de ${s.de}</b>.` : `<b>${fmtSci(n * NA)} ${s.part[0][0]} de ${s.de}</b>.`) + ' Calcula cuántos gramos son y pésalos.' }; }
    p.visto = false; st.pide = p; st.pasos = false;
  }
  function htmlCuenta() {
    const oc = !!(st.pide && !st.pide.visto);
    const cab = `<div class="cab"><h2>La cuenta</h2>${st.pide ? '' : '<button class="bot chico" data-a="pide">Pide una cantidad</button>'}</div>` + htmlPide();
    if (st.modo === 'gases') { const g = GAS[st.gas], M = masaMolar(), vm = R * (st.t + 273.15) / st.p, V = st.n * vm;
      return cab + cadena([
        { sim: 'V', nom: 'volumen · lo marca la caja', val: fmt(V, 1), u: 'L' },
        { paso: `V<sub>m</sub> = R · T / P = ${fmt(vm, 1)} L/mol`, baja: '/ V<sub>m</sub>', sube: '· V<sub>m</sub>' },
        { sim: 'n', nom: 'cantidad de sustancia', val: fmt(st.n, 2), u: 'mol', cls: 'on', oculto: oc },
        { paso: `M(${g.f}) = ${fmtM()} g/mol`, baja: '· M', sube: '/ M' },
        { sim: 'm', nom: 'masa', val: fmt(st.n * M, 2), u: 'g', oculto: oc }]) + '<div style="height:8px"></div>'; }
    const s = SUS[st.sus], M = masaMolar(), m = mVis(), n = m / M, pi = s.part[st.part] ? st.part : 0, part = s.part[pi], N = n * NA * part[1];
    const selPart = s.part.length > 1 ? `<select data-a="part" aria-label="Qué partículas se cuentan">${s.part.map((q, i) => `<option value="${i}"${i === pi ? ' selected' : ''}>${q[0]}</option>`).join('')}</select>` : part[0];
    let h = cab + cadena([
      { sim: 'm', nom: 'masa · la da la balanza', val: fmt(m, 2), u: 'g' },
      { paso: `M(${s.f}) = ${fmtM()} g/mol`, baja: '/ M', sube: '· M' },
      { sim: 'n', nom: 'cantidad de sustancia', val: fmt(n, 2), u: 'mol', cls: 'on', oculto: oc },
      { paso: 'N<sub>A</sub> = 6,022 · 10²³ mol⁻¹', baja: '· N<sub>A</sub>', sube: '/ N<sub>A</sub>' },
      { sim: 'N', nom: 'número de ' + selPart, val: fmtSci(N), u: '', oculto: oc }]);
    if (oc) return h + '<div style="height:8px"></div>';
    if (st.pasos) { const veces = part[1] > 1 ? `${part[1]} · ` : '';
      h += `<div class="pie" style="padding-bottom:6px"><span class="nota">Con factores de conversión</span><button class="bot chico" data-a="pasos">Cerrar</button></div><div class="pasos">
        <p class="factor">${fmt(m, 2)} <span class="tach">g</span> · ${frac('1 mol', fmtM() + ' <span class="tach">g</span>')} = <b>${fmt(n, 2)} mol</b></p>
        <p class="factor">${fmt(n, 2)} <span class="tach">mol</span> · ${frac(veces + '6,022 · 10²³ ' + part[0].replace(' en total', ''), '1 <span class="tach">mol</span>')} = <b>${fmtSci(N)}</b></p>
        <p class="nota">Arriba y abajo de cada factor hay lo mismo dicho de dos maneras: la unidad repetida se va.</p></div>`; }
    else h += `<div class="pie"><span class="factor">${fmt(m, 2)} g · ${frac('1 mol', fmtM() + ' g')} = ${fmt(n, 2)} mol</span><button class="bot" data-a="pasos">Paso a paso</button></div>`;
    return h;
  }
  function pintarCuenta() { const h = $('#h-cuenta'); if (h) { if (h.contains(document.activeElement) && document.activeElement.tagName === 'SELECT') return; h.innerHTML = htmlCuenta(); } }
  function htmlContar() {
    const c = st.c, g = LEG[st.leg], F = g.fem, as = F ? 'as' : 'os', una = F ? 'una' : 'uno';
    const cont = c.ap || (c.n >= 10 ? { n: c.n, m: masaContada(c.n) } : null), mu = cont ? cont.m / cont.n : 0, fu = v => fmt(v, v >= .1 ? 2 : 3);
    const paso = !cont ? 1 : c.fase === 'contar' ? 2 : 3;
    let li = '';
    li += cont ? `<li class="hecho"><i>✓</i><span>Cuenta ${cont.n} ${g.pl} y pésal${as}: <b>${fmt(cont.m, 2)} g</b></span></li>`
      : `<li class="ahora"><i>1</i><div><b>Cuenta 10 ${g.pl} y pésal${as}</b><span>${F ? 'Una sola' : 'Uno solo'} tiene tan poca masa que la balanza casi no l${F ? 'a' : 'o'} nota${c.n ? ': llevas ' + c.n + ' (' + fmt(masaContada(c.n), 2) + ' g)' : ''}.</span></div></li>`;
    li += !cont ? `<li><i>2</i><span>Divide para saber la masa de ${una}</span></li>`
      : paso === 2 ? `<li class="ahora"><i>2</i><div><b>Masa de ${una}: ${fmt(cont.m, 2)} g / ${cont.n} = ${fu(mu)} g</b><span>Ya no hace falta contar más. Toca el tarro y echa un puñado.</span></div></li>`
        : `<li class="hecho"><i>✓</i><span>Masa de ${una}: ${fmt(cont.m, 2)} g / ${cont.n} = <b>${fu(mu)} g</b></span></li>`;
    if (paso < 3) li += `<li><i>3</i><span>Pesa el puñado y divide</span></li>`;
    else if (c.resp === 'ok' || c.resp === 'visto') li += `<li class="hecho"><i>✓</i><span>Pesa el puñado y divide: <b>${fmt(c.mP, 2)} g</b></span></li>`;
    else li += `<li class="ahora"><i>3</i><div><b>Pesa el puñado y divide</b><span>${c.resp === 'mal' ? 'No cuadra. Divide la masa del puñado entre la masa de ' + una + '.' : 'Si la masa de cada ' + una + ' es ' + fu(mu) + ' g, la balanza te dice cuánt' + as + ' hay.'}</span>
        <span class="resp"><label for="resp-n">¿Cuánt${as}?</label><input class="caja" id="resp-n" inputmode="numeric" autocomplete="off" value="${c.valor}"><button class="bot chico lleno" data-a="comprobar">Comprobar</button>${c.resp === 'mal' ? '<button class="bot chico" data-a="ver">Ver</button>' : ''}</span></div></li>`;
    let res = '';
    if (paso === 3 && (c.resp === 'ok' || c.resp === 'visto')) { const est = Math.round(c.mP / mu);
      res = `<div class="res">${fmt(c.mP, 2)} g / ${fu(mu)} g = <b>${est} ${g.corto}</b><small>${c.resp === 'ok' ? '✓ Bien calculado. ' : ''}Contad${as} de ${una} en ${una} salen ${c.N}${est === c.N ? '' : ': pesar no es exacto, pero es rapidísimo'}.</small></div>`; }
    return `<div class="cab"><h2>Contar sin contar</h2><span class="nota">Paso ${paso} de 3</span></div>
      <div class="obj"><b>Pregunta:</b> ¿cuánt${as} ${g.pl} hay en un puñado? Nadie quiere contarl${as} de ${una} en ${una}.</div>
      <ol class="proc">${li}</ol>${res}<div style="height:${res ? 8 : 2}px"></div>`;
  }
  function pintarCol() {
    if (st.modo === 'mol') {
      const lleno = st.pasos || st.pide;
      col.innerHTML = hoja('h-cuenta', htmlCuenta()) +
        hoja('h-comp', `<div class="cab"><h2>¿Cuánto es 6,022 · 10²³?</h2><button class="bot chico" data-a="comp" aria-label="Otra comparación">${st.comp + 1} de 4 ›</button></div><div class="fia" style="margin:10px 14px">${COMPARA[st.comp]}</div>`) +
        (lleno ? '' : hoja('h-piensa', `<div class="cab"><h2>Piensa y comprueba</h2><button class="bot chico" data-a="${st.verResp ? 'piensa' : 'resp'}">${st.verResp ? 'Otra pregunta ›' : 'Ver respuesta'}</button></div><div class="obj" style="padding-bottom:10px">${st.verResp ? '<b>' + PIENSA[st.piensa][1] + '</b>' : PIENSA[st.piensa][0]}</div>`));
    } else if (st.modo === 'contar') {
      const f = [['arroz', '10,0 g', '0,32'], ['lenteja', '31,0 g', '1'], ['garbanzo', '260 g', '8,4']];
      col.innerHTML = hoja('h-contar', htmlContar()) +
        hoja('h-tabla', `<div class="cab"><h2>Mismo número, distinta masa</h2></div>
          <table class="t3"><tr><th>500 unidades de…</th><th>masa</th><th>una, frente<small>a la lenteja</small></th></tr>${f.map(([k, m, r]) => `<tr data-v="${k}"${k === st.leg ? ' class="calc"' : ''}><td>${LEG[k].nom}</td><td>${m}</td><td>${r}</td></tr>`).join('')}</table>
          <div class="barras">${f.map(([k], i) => `<i style="width:${[3.8, 12, 100][i]}%"${k === st.leg ? ' class="on"' : ''}></i>`).join('')}</div>
          <div class="fia" style="margin-bottom:8px"><b>Masa relativa:</b> sin saber la masa de un garbanzo, sabes que es 8,4 veces la de una lenteja. Así compararon los químicos los átomos.</div>`) +
        hoja('h-sigue', `<div class="guion-cerrado"><span><b>¿Y con átomos?</b> Igual, pero el paquete es el mol.</span><button class="bot" data-a="ir-mol">Un mol de cada →</button></div>`);
    } else {
      const vm = R * (st.t + 273.15) / st.p;
      col.innerHTML = hoja('h-cuenta', htmlCuenta()) +
        hoja('h-gases', `<div class="cab"><h2>Un mol de cada gas</h2><span class="nota">${fmt(st.t, 0)} °C · ${st.cond === 'bar' ? '1 bar' : fmt(st.p, 2).replace(/,00$/, '') + ' atm'}</span></div>
          <table class="t3"><tr><th>Gas</th><th>masa</th><th>volumen</th><th>partículas</th></tr>${ORDEN_GAS.map(k => `<tr data-v="${k}"${k === st.gas ? ' class="calc"' : ''}><td>${GAS[k].f}</td><td>${fmtM(k)} g</td><td>${fmt(vm, 1)} L</td><td>6,02 · 10²³</td></tr>`).join('')}</table>
          ${st.pide ? '' : '<p class="tecnico">Solo vale para gases (modelo de gas ideal). Un mol de agua líquida ocupa 18 mL; como vapor a 100 °C, 30,6 L.</p>'}`);
    }
  }
  col.addEventListener('click', e => {
    const b = e.target.closest('[data-a],[data-v]'); if (!b) return; const a = b.dataset.a;
    if (b.dataset.v && !a) { if (st.modo === 'contar') cambiarSus(b.dataset.v); else if (st.modo === 'gases') cambiarSus(b.dataset.v); return; }
    if (a === 'pasos') { st.pasos = !st.pasos; pintarCol(); }
    else if (a === 'pide') { nuevaPeticion(); if (st.modo === 'gases') actGas(); else { pintarCol(); actPista(); } }
    else if (a === 'pide-ver') { st.pide.visto = true; if (st.modo === 'gases') actGas(); else { pintarCol(); actPista(); } }
    else if (a === 'pide-fin') { st.pide = null; if (st.modo === 'gases') actGas(); else { pintarCol(); actPista(); } }
    else if (a === 'comp') { st.comp = (st.comp + 1) % COMPARA.length; pintarCol(); $('#h-comp [data-a]').focus(); }
    else if (a === 'resp') { st.verResp = true; pintarCol(); $('#h-piensa [data-a]').focus(); }
    else if (a === 'piensa') { st.verResp = false; st.piensa = (st.piensa + 1) % PIENSA.length; pintarCol(); $('#h-piensa [data-a]').focus(); }
    else if (a === 'ir-mol') cambiarModo('mol');
    else if (a === 'comprobar' || a === 'ver') responderContar(a === 'ver');
  });
  col.addEventListener('change', e => { if (e.target.dataset.a === 'part') { st.part = +e.target.value; e.target.blur(); pintarCol(); } });
  col.addEventListener('input', e => { if (e.target.id === 'resp-n') st.c.valor = e.target.value; });
  col.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'resp-n') responderContar(false); });
  function responderContar(ver) {
    const c = st.c, cont = c.ap, est = Math.round(c.mP / (cont.m / cont.n)), x = parseFloat(String(c.valor).replace(/\s/g, '').replace(',', '.'));
    if (ver) c.resp = 'visto'; else if (!isFinite(x)) { const i = $('#resp-n'); if (i) i.focus(); return; }
    else c.resp = Math.abs(x - est) <= Math.max(2, .015 * est) || Math.abs(x - c.N) <= Math.max(2, .015 * c.N) ? 'ok' : 'mal';
    pintarCol(); if (c.resp === 'mal') { const i = $('#resp-n'); if (i) { i.focus(); i.select(); } }
    anunciar(c.resp === 'mal' ? 'No cuadra. Divide la masa del puñado entre la masa de una.' : 'Hay unas ' + est + '.');
  }

  // =====================================================================
  //  Gestos
  // =====================================================================
  function empezarEchar(dir) { if (st.modo !== 'mol' || st.anim) return; her.mant = true; her.dir = dir; if (!her.activo) { her.activo = true; her.fase = 0; her.dirCiclo = dir; } }
  function pararEchar() { her.mant = false; }
  function mantener(elm, alEmpezar, alParar) {
    let repite = 0;
    const ini = e => { if (e.type === 'pointerdown') { if (e.button) return; e.preventDefault(); try { elm.setPointerCapture(e.pointerId); } catch (x) { } } elm.classList.add('pulsado'); alEmpezar(); };
    const fin = () => { elm.classList.remove('pulsado'); clearInterval(repite); alParar && alParar(); };
    elm.addEventListener('pointerdown', ini); elm.addEventListener('pointerup', fin); elm.addEventListener('pointercancel', fin); elm.addEventListener('lostpointercapture', fin);
    elm.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); ini(e); } });
    elm.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') fin(); });
    elm.addEventListener('blur', fin);
    return { repetir(f, ms) { clearInterval(repite); repite = setInterval(f, ms); } };
  }
  function cablearMandos() {
    mandos.querySelectorAll('[data-m]').forEach(b => { const m = b.dataset.m;
      if (m === 'echar') mantener(b, () => empezarEchar(1), pararEchar);
      else if (m === 'quitar') mantener(b, () => empezarEchar(-1), pararEchar);
      else { const dir = m === 'mas' ? 1 : -1, h = mantener(b, () => { pizca(dir); h.repetir(() => pizca(dir), 170); }); } });
  }
  // el tarro, los viales y los otros tarros del banco
  svg.addEventListener('pointerdown', e => { const g = e.target.closest('[data-toca]'); if (!g || e.button) return;
    if (g.dataset.toca === 'echar') { e.preventDefault(); empezarEchar(1); const fin = () => { pararEchar(); window.removeEventListener('pointerup', fin); window.removeEventListener('pointercancel', fin); }; window.addEventListener('pointerup', fin); window.addEventListener('pointercancel', fin); } });
  function tocar(a) {
    if (a === 'guardar') guardar();
    else if (a === 'punado') accionContar('punado');
    else if (a.startsWith('sus:')) cambiarSus(a.slice(4));
    else if (a.startsWith('leg:')) cambiarSus(a.slice(4));
  }
  svg.addEventListener('click', e => { const g = e.target.closest('[data-toca]'); if (g) tocar(g.dataset.toca); });
  svg.addEventListener('keydown', e => { const g = e.target.closest('[data-toca]'); if (!g || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault();
    if (g.dataset.toca === 'echar') { if (!e.repeat) { empezarEchar(1); pararEchar(); } } else tocar(g.dataset.toca); });

  function cambiarSus(k) {
    if (st.anim) return;
    if (st.modo === 'contar') { if (!LEG[k] || k === st.leg) return; st.leg = k; reiniciarContar(); construir(); }
    else if (st.modo === 'mol') { if (!SUS[k] || k === st.sus) return; st.sus = k; st.m = 0; st.part = 0; st.pide = null; construir(); }
    else { if (!GAS[k] || k === st.gas) return; st.gas = k; if (st.pide) st.pide = null; mols.forEach(m => { m.M.g.remove(); m.M = D.moleculaGas(molCapa, k); }); mols.hecho = false; pintarCabecera(); actGas(); }
  }
  function cambiarModo(m) { if (m === st.modo || st.anim) return; const antes = st.modo; st.modo = m; st.pide = null; st.pasos = false; construir(m === 'gases' || antes === 'gases' ? 'aleja' : ''); if (document.body.classList.contains('movil')) centrarBanco(); }

  // =====================================================================
  //  Bucle
  // =====================================================================
  let tPrev = 0;
  function bucle(t) {
    const dt = Math.min(.05, (t - tPrev) / 1000 || 0); tPrev = t;
    if (st.modo === 'mol') {
      if (her.activo) { const f0 = her.fase; her.fase += dt / (MOV_REDUCIDO ? .12 : .5);
        if (f0 < .75 && her.fase >= .75) depositar(her.dirCiclo);
        if (her.fase >= 1) { her.fase = 0; her.dirCiclo = her.dir; if (!her.mant || st.anim || (her.dir < 0 && st.m <= 0) || (her.dir > 0 && st.m >= 200)) her.activo = false; }
        dibHerr(); }
      if (st.anim) pasoGuardar(dt);
      if (particulas.length) { particulas = particulas.filter(p => { p.vy += 900 * dt; p.y += p.vy * dt; if (p.y >= p.yf) { p.g.remove(); return false; } p.g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`); return true; }); }
    } else if (st.modo === 'gases') pasoGases(dt);
    requestAnimationFrame(bucle);
  }

  // =====================================================================
  //  Ventana, cabecera y enlace para clase
  // =====================================================================
  const app = $('#app'), marco = $('#marco'), marcoIn = $('#marco-in'), MQ_MOVIL = window.matchMedia('(max-width: 899px)');
  function ajustar() {
    const movil = MQ_MOVIL.matches; document.body.classList.toggle('movil', movil);
    if (!movil) { const vw = document.documentElement.clientWidth, vh = window.innerHeight, k = Math.min(vw / 1366, vh / 768); app.style.width = (vw / k) + 'px'; app.style.height = (vh / k) + 'px'; app.style.transform = `scale(${k})`; banco.style.transform = ''; marcoIn.style.width = marcoIn.style.height = ''; }
    else { const k = .8; app.style.width = app.style.height = app.style.transform = ''; banco.style.transform = `scale(${k})`; marcoIn.style.width = (W * k) + 'px'; marcoIn.style.height = (H * k) + 'px'; }
  }
  function centrarBanco() { marco.scrollLeft = Math.max(0, (st.modo === 'gases' ? 170 : BCX) * .8 - marco.clientWidth / 2); }
  function enlace() {
    const u = new URL(location.href.split('?')[0].split('#')[0]), p = u.searchParams;
    p.set('modo', st.modo); p.set('sus', st.modo === 'contar' ? st.leg : st.modo === 'mol' ? st.sus : st.gas);
    if (st.modo === 'gases') { p.set('t', st.t); p.set('p', st.cond === 'bar' ? 'bar' : st.p); p.set('n', st.n); }
    if (st.redondeo) p.set('masas', 'redondeadas'); if ($('#c-fijo').checked) p.set('fijo', '1');
    return u.toString();
  }
  function leerParametros() {
    const p = new URLSearchParams(location.search), m = p.get('modo'), s = p.get('sus');
    if (['contar', 'mol', 'gases'].includes(m)) st.modo = m;
    if (s) { if (st.modo === 'contar' && LEG[s]) st.leg = s; else if (st.modo === 'mol' && SUS[s]) st.sus = s; else if (st.modo === 'gases' && GAS[s]) st.gas = s; }
    if (st.modo === 'gases') { const t = parseFloat(p.get('t')), pr = p.get('p'), n = parseFloat(p.get('n'));
      if (isFinite(t)) st.t = clamp(Math.round(t), -20, 100); if (pr === 'bar') { st.p = COND.bar.p; st.cond = 'bar'; } else if (isFinite(parseFloat(pr))) st.p = clamp(parseFloat(pr), .8, 1.5);
      if (isFinite(n)) st.n = clamp(Math.round(n * 20) / 20, .1, 1.25);
      while (volGas(st.n, st.t, st.p) > 33 && st.n > .1) st.n = Math.round((st.n - .05) * 100) / 100;
      if (st.cond !== 'bar') st.cond = Object.keys(COND).find(c => c !== 'bar' && COND[c].t === st.t && COND[c].p === st.p) || null; }
    if (p.get('masas') === 'redondeadas') { st.redondeo = true; document.querySelector('input[name=masas][value=redondeadas]').checked = true; }
    if (p.get('fijo') === '1') { st.fijo = true; document.body.classList.add('fijo'); }
  }
  function cerrarPops(salvo) { document.querySelectorAll('.pop').forEach(p => { if (p !== salvo) { p.hidden = true; const b = p.parentNode.querySelector('.ico'); if (b) b.setAttribute('aria-expanded', 'false'); } }); }
  function pop(boton, panel, alAbrir) { boton.onclick = e => { e.stopPropagation(); cerrarPops(panel); panel.hidden = !panel.hidden; boton.setAttribute('aria-expanded', !panel.hidden); if (!panel.hidden && alAbrir) alAbrir(); }; panel.onclick = e => e.stopPropagation(); }
  pop($('#b-enlace'), $('#pop-enlace'), () => { $('#enlace-clase').value = enlace(); });
  pop($('#b-ajustes'), $('#pop-ajustes'));
  document.addEventListener('click', () => cerrarPops());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { cerrarPops(); cerrarAyuda(); } });
  $('#c-fijo').onchange = () => { $('#enlace-clase').value = enlace(); };
  $('#b-copiar').onclick = function () { const i = $('#enlace-clase'); i.select(); try { navigator.clipboard.writeText(i.value); } catch (e) { document.execCommand('copy'); } this.textContent = 'Copiado'; const b = this; setTimeout(() => { b.textContent = 'Copiar enlace'; }, 1500); };
  document.querySelectorAll('input[name=masas]').forEach(r => { r.onchange = () => { if (st.anim) return; st.redondeo = r.value === 'redondeadas' && r.checked; st.pide = null; construir(); }; });
  document.querySelectorAll('#modo button').forEach(b => { b.onclick = () => cambiarModo(b.dataset.v); });
  $('#sus').onchange = function () { cambiarSus(this.value); };
  $('#b-reiniciar').onclick = () => { if (st.anim) return; st.pide = null; st.pasos = false; st.verResp = false;
    if (st.modo === 'mol') { st.m = 0; st.estante = ESTANTE0(); } else if (st.modo === 'contar') reiniciarContar(); else { st.t = 0; st.p = 1; st.n = 1; st.cond = 'cn'; }
    construir(); anunciar('Empiezas de nuevo.'); };
  $('#b-pantalla').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); };
  const velo = $('#velo');
  function cerrarAyuda() { if (velo.hidden) return; velo.hidden = true; $('#b-ayuda').setAttribute('aria-expanded', 'false'); $('#b-ayuda').focus(); }
  $('#b-ayuda').onclick = () => { velo.hidden = false; $('#b-ayuda').setAttribute('aria-expanded', 'true'); $('#b-cerrar-ayuda').focus(); };
  $('#b-cerrar-ayuda').onclick = cerrarAyuda; velo.onclick = e => { if (e.target === velo) cerrarAyuda(); };
  $('#ayuda-cuerpo').innerHTML = `
    <p>Los átomos son demasiado pequeños para contarlos de uno en uno. Los químicos los cuentan <b>pesando</b>, por paquetes: el paquete se llama <b>mol</b> y lleva 6,022 · 10²³ partículas.</p>
    <h3>Contar pesando</h3>
    <ul><li>Cuenta 10 lentejas con <b>＋1</b> y <b>＋10</b> y mira su masa en la balanza.</li><li>Toca el tarro para echar un puñado: con la balanza y una división sabes cuántas hay.</li><li>Cambia a garbanzos o arroz tocando su tarro.</li></ul>
    <h3>Un mol de cada</h3>
    <ul><li>Mantén pulsado <b>Echar</b> (o el tarro) para llevar sustancia a la balanza. Afina con <b>＋ pizca</b> y <b>− pizca</b>.</li><li>Cuando la cuenta marque 1,00 mol aparece el sello: toca el vial para guardarlo en el estante.</li><li>Todos los viales del estante llevan el mismo número de partículas; ni tienen la misma masa ni ocupan lo mismo.</li><li><b>Pide una cantidad</b> te propone una cantidad en moles o en partículas para que la peses.</li></ul>
    <h3>Gases</h3>
    <ul><li>La tapa de la caja sube y baja sola: marca el volumen del gas.</li><li>Cambia de gas arriba: con la misma cantidad, temperatura y presión, el volumen no cambia.</li><li>El gas no se ve: es incoloro. La tapa libre iguala la presión de dentro con la de fuera, que es la que eliges.</li><li>En el modelo las moléculas no chocan con ningún borde: cruzan la ventana y entran otras. Las más ligeras van más deprisa.</li><li>Elige unas condiciones o mueve temperatura, presión y cantidad.</li></ul>
    <h3>Teclado</h3>
    <p><kbd>Tab</kbd> recorre los mandos y los objetos del banco; <kbd>Espacio</kbd> o <kbd>Intro</kbd> los activan (mantenlo en «Echar»). Los deslizadores se mueven con las flechas. <kbd>Esc</kbd> cierra los paneles.</p>
    <p class="nota">El modelo de partículas es un dibujo a escala, no una foto: los colores son un código (un átomo suelto no tiene color ni brillo) y entre las partículas no hay aire, hay vacío. En los viales se ve el volumen del sólido en grano o en polvo, con sus huecos. Las masas de cada grano y de cada cucharada varían un poco, como en el laboratorio.</p>`;

  leerParametros(); ajustar(); construir();
  window.addEventListener('resize', ajustar);
  if (MQ_MOVIL.addEventListener) MQ_MOVIL.addEventListener('change', () => { ajustar(); if (MQ_MOVIL.matches) centrarBanco(); });
  if (document.body.classList.contains('movil')) centrarBanco();
  requestAnimationFrame(t => { tPrev = t; requestAnimationFrame(bucle); });
  window.__mol = { st, SUS, cambiarMasa, guardar, construir, masaMolar };
})();

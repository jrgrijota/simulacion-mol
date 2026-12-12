// Dibujos propios de «El mol» (SVG, 2 px = 1 mm, vista frontal, luz arriba a la izquierda).
// El material de laboratorio (fondo, balanza, vidrio de reloj, espátula, cuentagotas, vaso, lupa)
// viene de js/material/ (biblioteca común) y no se redibuja aquí.
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', FAM = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif';
  const W = 946, H = 692, APOYO = 552, PLATO = APOYO - 133;
  let svg = null, defs = null, defsEscena = null, nClip = 0;
  function el(t, a, p) { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function txt(p, x, y, s, a) { const t = el('text', Object.assign({ x, y, 'font-family': FAM }, a || {}), p); t.textContent = s; return t; }
  let semilla = 1; const rnd = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
  const elige = a => a[Math.floor(rnd() * a.length)];
  const f1 = v => (+v).toFixed(1);

  function instalar(s) {
    svg = s; defs = el('defs', {}, svg);
    defs.innerHTML = window.DEFS_BASE + `
<linearGradient id="gHaya" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd3a6"/><stop offset=".25" stop-color="#dfc08a"/><stop offset="1" stop-color="#b9935a"/></linearGradient>
<radialGradient id="gModelo" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#1b2c3b"/><stop offset="1" stop-color="#0c151d"/></radialGradient>
<linearGradient id="gAro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".5" stop-color="#9aa6b0"/><stop offset="1" stop-color="#dfe4e8"/></linearGradient>
<radialGradient id="gBalon" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#f6a45c"/><stop offset=".45" stop-color="#d9722a"/><stop offset="1" stop-color="#8d3f10"/></radialGradient>
<linearGradient id="gMeta" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7f9fb5" stop-opacity=".55"/><stop offset=".08" stop-color="#ffffff" stop-opacity=".5"/><stop offset=".2" stop-color="#dcebf3" stop-opacity=".10"/><stop offset=".8" stop-color="#dcebf3" stop-opacity=".08"/><stop offset=".93" stop-color="#ffffff" stop-opacity=".35"/><stop offset="1" stop-color="#6d8ea5" stop-opacity=".6"/></linearGradient>
<linearGradient id="gPET" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fa9c9" stop-opacity=".6"/><stop offset=".14" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".3" stop-color="#cfe4f2" stop-opacity=".25"/><stop offset=".8" stop-color="#bcd8ea" stop-opacity=".3"/><stop offset="1" stop-color="#6b97b8" stop-opacity=".65"/></linearGradient>
<linearGradient id="gVol" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
<radialGradient id="gVolM" cx=".36" cy=".2" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient>
<linearGradient id="gEtiq" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3e6e2"/><stop offset=".12" stop-color="#fdfdfb"/><stop offset=".85" stop-color="#fbfbf8"/><stop offset="1" stop-color="#d9dcd7"/></linearGradient>
<linearGradient id="gGas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4ebf5" stop-opacity=".5"/><stop offset="1" stop-color="#c2e0ee" stop-opacity=".28"/></linearGradient>
<filter id="fSello" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="2" dy="3" stdDeviation="2.5" flood-color="#3b1a10" flood-opacity=".28"/></filter>`;
    [['Cu', '#ffd2ad', '#e08a52', '#8a4420'], ['Al', '#ffffff', '#c3cbd2', '#6f7a83'], ['Fe', '#e2e6ea', '#8c97a1', '#3c454d'], ['C', '#a9b2ba', '#5a646d', '#1d2327'],
      ['S', '#fff6b0', '#ecd23a', '#9a7d0a'], ['Na', '#e3d0ff', '#9a72d8', '#4b2a86'], ['Cl', '#d6f5c8', '#62b85a', '#256b2a'], ['O', '#ffc0bb', '#e8483f', '#8f1d18'],
      ['H', '#ffffff', '#e4e9ee', '#98a5b0'], ['Ca', '#f0f3d8', '#b7c08a', '#5f6a3a'], ['N', '#c6d8ff', '#4f7fe0', '#1d3d8f'], ['He', '#d9fbff', '#6fd2e0', '#237a8a']]
      .forEach(([id, a, b, c]) => el('radialGradient', { id: 'a' + id, cx: .35, cy: .3, r: .8 }, defs).innerHTML = `<stop offset="0" stop-color="${a}"/><stop offset=".4" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>`);
    defsEscena = el('defs', {}, svg);
  }
  function limpiarDefs() { defsEscena.textContent = ''; nClip = 0; }
  function recorte(d) { const id = 'cp' + (++nClip), cp = el('clipPath', { id }, defsEscena); el('path', { d }, cp); return 'url(#' + id + ')'; }

  function sombra(p, cx, w, op) { op = op == null ? .3 : op;
    el('ellipse', { cx, cy: APOYO + 6, rx: w / 2, ry: 5, fill: '#1f2e3a', opacity: op, filter: 'url(#fS)' }, p);
    el('ellipse', { cx, cy: APOYO + 1.5, rx: w / 2 * .9, ry: 1.6, fill: '#18232c', opacity: op * 1.1, filter: 'url(#fS2)' }, p); }
  function sombraMuro(p, d, op, dx, dy) { el('path', { d, fill: '#1d2c38', opacity: op == null ? .13 : op, filter: 'url(#fMuro)', transform: `translate(${dx == null ? 10 : dx} ${dy == null ? 6 : dy})` }, p); }

  // ===== Texturas de cada sustancia: una pieza y un motivo que se repite sin costuras =====
  const TEX = {
    Cu: { base: '#a85c33', paso: 5.2, f(g, x, y) { const r = 2.6 + rnd() * 1.6; el('circle', { cx: x, cy: y, r: f1(r), fill: elige(['#c9794a', '#b9683c', '#dc915f', '#a35730', '#c27044']), stroke: '#6e3516', 'stroke-width': .5 }, g); el('circle', { cx: f1(x - r * .3), cy: f1(y - r * .35), r: f1(r * .28), fill: '#ffe0c4', opacity: .85 }, g); } },
    Al: { base: '#a2abb3', paso: 5.4, f(g, x, y) { const r = 2.6 + rnd() * 1.8; el('circle', { cx: x, cy: y, r: f1(r), fill: elige(['#d5dade', '#bcc4ca', '#e9ecee', '#9aa3ab', '#c8cfd4']), stroke: '#6f7a83', 'stroke-width': .5 }, g); el('circle', { cx: f1(x - r * .3), cy: f1(y - r * .35), r: f1(r * .3), fill: '#fff', opacity: .9 }, g); } },
    Fe: { base: '#33393f', paso: 2.6, f(g, x, y) { const l = 2.5 + rnd() * 3.5, a = rnd() * 180; el('line', { x1: f1(x - l / 2), y1: y, x2: f1(x + l / 2), y2: y, stroke: elige(['#2c3238', '#515a62', '#1b2025', '#6a747c', '#8a949c']), 'stroke-width': 1.3, 'stroke-linecap': 'round', transform: `rotate(${a.toFixed(0)} ${x} ${y})` }, g); } },
    S: { base: '#e3c62f', paso: 2.6, f(g, x, y) { el('circle', { cx: x, cy: y, r: f1(.9 + rnd() * 1.3), fill: elige(['#f4e062', '#d7b822', '#f9ec8c', '#c9a91a', '#efd748']) }, g); } },
    C: { base: '#1e2226', paso: 2.7, f(g, x, y) { el('circle', { cx: x, cy: y, r: f1(.9 + rnd() * 1.4), fill: elige(['#30363b', '#15181b', '#4a525a', '#262b30', '#5b646c']) }, g); } },
    NaCl: { base: '#e9eef1', paso: 3.2, f(g, x, y) { const k = 2.2 + rnd() * 1.8; el('rect', { x: f1(x - k / 2), y: f1(y - k / 2), width: f1(k), height: f1(k), fill: elige(['#ffffff', '#dbe4ea', '#f6f9fa', '#cfdae1']), stroke: '#a9bac6', 'stroke-width': .4, transform: `rotate(${(rnd() * 90).toFixed(0)} ${x} ${y})` }, g); } },
    CaCO3: { base: '#f1f0ea', paso: 2.4, f(g, x, y) { el('circle', { cx: x, cy: y, r: f1(.8 + rnd() * 1.2), fill: elige(['#ffffff', '#e6e4db', '#f7f6f1', '#d9d6ca', '#fbfaf6']) }, g); } },
    lenteja: { base: '#7b5f35', paso: 5.2, f(g, x, y) { const a = rnd() * 50 - 25, rx = 5 + rnd(), ry = 2 + rnd() * 1.3; el('ellipse', { cx: x, cy: y, rx: f1(rx), ry: f1(ry), fill: elige(['#9b7a45', '#7f6236', '#ad8a52', '#6e5a34', '#8c7a48', '#a58252']), stroke: '#4d3b1d', 'stroke-width': .6, transform: `rotate(${a.toFixed(0)} ${x} ${y})` }, g); el('ellipse', { cx: f1(x - 1.2), cy: f1(y - ry * .4), rx: f1(rx * .45), ry: f1(ry * .25), fill: '#fff3d6', opacity: .3, transform: `rotate(${a.toFixed(0)} ${x} ${y})` }, g); } },
    garbanzo: { base: '#c9a868', paso: 11, f(g, x, y) { const r = 7.4 + rnd() * 1.4, a = (rnd() * 180).toFixed(0); el('ellipse', { cx: x, cy: y, rx: f1(r), ry: f1(r * .9), fill: elige(['#e3c88e', '#d6b878', '#ecd6a4', '#dcc086']), stroke: '#8f733d', 'stroke-width': .7, transform: `rotate(${a} ${x} ${y})` }, g); el('path', { d: `M${f1(x + r * .15)} ${f1(y - r * .5)} q${f1(r * .35)} ${f1(r * .5)} 0 ${f1(r)}`, fill: 'none', stroke: '#a88a4e', 'stroke-width': .7, opacity: .7, transform: `rotate(${a} ${x} ${y})` }, g); el('ellipse', { cx: f1(x - r * .3), cy: f1(y - r * .35), rx: f1(r * .3), ry: f1(r * .2), fill: '#fff6de', opacity: .7 }, g); } },
    arroz: { base: '#d9d3c3', paso: 4.6, f(g, x, y) { const a = (rnd() * 180).toFixed(0), rx = 5.4 + rnd() * 1.2; el('ellipse', { cx: x, cy: y, rx: f1(rx), ry: 1.9, fill: elige(['#fbf9f2', '#efeadb', '#ffffff', '#e8e2d0']), stroke: '#a9a18a', 'stroke-width': .5, transform: `rotate(${a} ${x} ${y})` }, g); el('line', { x1: f1(x - rx * .5), y1: f1(y - .6), x2: f1(x + rx * .4), y2: f1(y - .6), stroke: '#fff', 'stroke-width': .7, opacity: .8, transform: `rotate(${a} ${x} ${y})` }, g); } }
  };
  const motivos = {};
  function patron(tipo) {
    if (motivos[tipo]) return motivos[tipo];
    const T = TEX[tipo], S = Math.round(T.paso * 13), m = T.paso * 1.9;
    const p = el('pattern', { id: 'tx-' + tipo, patternUnits: 'userSpaceOnUse', width: S, height: S }, defs);
    el('rect', { width: S, height: S, fill: T.base }, p);
    semilla = 11 + tipo.length * 7 + tipo.charCodeAt(0);
    for (let y = S; y > 0; y -= T.paso * .8) for (let x = 0; x < S; x += T.paso) {
      const px = +(x + (rnd() - .5) * T.paso).toFixed(1), py = +(y + (rnd() - .5) * T.paso * .7).toFixed(1), s0 = semilla;
      const dxs = [0], dys = [0]; if (px < m) dxs.push(S); if (px > S - m) dxs.push(-S); if (py < m) dys.push(S); if (py > S - m) dys.push(-S);
      let fin = s0; dxs.forEach(dx => dys.forEach(dy => { semilla = s0; T.f(p, px + dx, py + dy); fin = semilla; })); semilla = fin;
    }
    return (motivos[tipo] = 'url(#tx-' + tipo + ')');
  }
  function suelto(p, tipo, x, y, sem) { if (sem != null) semilla = sem; TEX[tipo].f(p, x, y); }

  // Montón de sólido sobre el vidrio de reloj (r y h en px). Crece sin que la textura se mueva.
  function dMonton(cx, base, r, h) { return `M${f1(cx - r)} ${base} Q${f1(cx - r * .55)} ${f1(base - h * .25)} ${f1(cx - r * .3)} ${f1(base - h * .78)} Q${cx} ${f1(base - h * 1.12)} ${f1(cx + r * .3)} ${f1(base - h * .78)} Q${f1(cx + r * .55)} ${f1(base - h * .25)} ${f1(cx + r)} ${base} Z`; }
  function monton(p, tipo, cx, base, r, h) {
    const g = el('g', {}, p), d = dMonton(cx, base, r, h);
    el('ellipse', { cx, cy: base + 1, rx: r * .96, ry: 2.2, fill: '#1f2e3a', opacity: .28, filter: 'url(#fS2)' }, g);
    el('path', { d, fill: patron(tipo) }, g);
    el('path', { d, fill: 'url(#gVolM)' }, g);
    el('path', { d, fill: 'none', stroke: '#000', 'stroke-width': .8, opacity: .25 }, g);
    // granos sueltos al pie, más cuanto mayor es el montón
    semilla = 3 + tipo.length; const n = Math.min(6, Math.floor(r / 12));
    for (let i = 0; i < n; i++) { const lado = i % 2 ? 1 : -1; suelto(g, tipo, +(cx + lado * (r + 4 + rnd() * 9)).toFixed(1), +(base - 2 - rnd() * 2.5).toFixed(1)); }
    return g;
  }

  // ===== Tarro de vidrio de boca ancha con etiqueta =====
  function tarro(p, cx, base, o) {
    const bw = o.w || 92, bh = o.h || 128, ty = base - bh, g = el('g', {}, p), bq = bw / 2 - 10;
    sombra(g, cx, bw + 8, .26);
    const cuerpo = `M${cx - bw / 2 + 8} ${base} Q${cx - bw / 2} ${base} ${cx - bw / 2} ${base - 8} L${cx - bw / 2} ${ty + 14} Q${cx - bw / 2} ${ty + 4} ${cx - bq} ${ty + 2} L${cx - bq} ${ty - 6} L${cx + bq} ${ty - 6} L${cx + bq} ${ty + 2} Q${cx + bw / 2} ${ty + 4} ${cx + bw / 2} ${ty + 14} L${cx + bw / 2} ${base - 8} Q${cx + bw / 2} ${base} ${cx + bw / 2 - 8} ${base} Z`;
    el('path', { d: cuerpo, fill: '#f4f8fa', opacity: .35 }, g);
    const gi = el('g', { 'clip-path': recorte(cuerpo) }, g), yn = base - bh * o.nivel, x1 = cx - bw / 2, x2 = cx + bw / 2;
    if (o.tipo === 'agua') { el('rect', { x: x1, y: yn, width: bw, height: bh, fill: '#cfe6f4' }, gi); el('rect', { x: x1, y: yn, width: bw, height: bh, fill: 'url(#gAgua)' }, gi); }
    else {
      // superficie irregular del sólido
      semilla = 17 + bw; let d = `M${x1} ${base} L${x1} ${f1(yn + 2)}`; const n = 9;
      for (let i = 1; i <= n; i++) d += ` Q${f1(x1 + (i - .5) * bw / n)} ${f1(yn - 4 + rnd() * 7)} ${f1(x1 + i * bw / n)} ${f1(yn + rnd() * 4)}`;
      d += ` L${x2} ${base} Z`;
      el('path', { d, fill: patron(o.tipo) }, gi); el('path', { d, fill: 'url(#gVol)', opacity: .55 }, gi);
      el('rect', { x: x1, y: base - 14, width: bw, height: 14, fill: '#000', opacity: .16 }, gi);
    }
    el('path', { d: cuerpo, fill: 'url(#gVidrio)', opacity: .85 }, g);
    el('path', { d: cuerpo, fill: 'none', stroke: '#5f7d92', 'stroke-width': 1.3 }, g);
    el('path', { d: `M${x1 + 9} ${base - 4.5} L${x2 - 9} ${base - 4.5}`, stroke: '#fff', 'stroke-width': 1.6, opacity: .55, 'stroke-linecap': 'round' }, g);
    if (o.tapa) {
      el('rect', { x: cx - bq - 4, y: ty - 18, width: 2 * bq + 8, height: 16, rx: 3, fill: 'url(#gNegro)', stroke: '#0c1013', 'stroke-width': .8 }, g);
      for (let i = 0; i < Math.floor((2 * bq + 4) / 5); i++) el('line', { x1: cx - bq + i * 5, y1: ty - 16, x2: cx - bq + i * 5, y2: ty - 4, stroke: '#4d565e', 'stroke-width': .9 }, g);
      el('rect', { x: cx - bq - 3, y: ty - 17, width: 2 * bq + 6, height: 3, rx: 1.5, fill: '#8a949c', opacity: .6 }, g);
    } else {
      el('rect', { x: cx - bq - 2, y: ty - 14, width: 2 * bq + 4, height: 10, rx: 2, fill: '#eaf2f6', 'fill-opacity': .5, stroke: '#7f9db2', 'stroke-width': 1.2 }, g);
      for (let i = 0; i < 5; i++) el('line', { x1: cx - bq, y1: ty - 12 + i * 2, x2: cx + bq, y2: ty - 12 + i * 2 + 1, stroke: '#9db3c3', 'stroke-width': .7 }, g);
      el('rect', { x: cx - bq, y: ty - 13, width: 2 * bq, height: 2, rx: 1, fill: '#fff', opacity: .8 }, g);
    }
    const ew = bw - 14, eh = 12 + o.et.length * 18, ey = base - eh - 16;
    el('rect', { x: cx - ew / 2 + 1, y: ey + 2, width: ew, height: eh, rx: 2, fill: '#1f2e3a', opacity: .18 }, g);
    el('rect', { x: cx - ew / 2, y: ey, width: ew, height: eh, rx: 2, fill: 'url(#gEtiq)', stroke: '#c9d0d5' }, g);
    el('rect', { x: cx - ew / 2, y: ey, width: ew, height: 7, fill: o.banda || '#14305c' }, g);
    o.et.forEach((s, i) => { const a = { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': i === 0 ? 700 : 500, fill: '#14202b' };
      if (s.length * 7.9 > ew - 4) { a.textLength = ew - 8; a.lengthAdjust = 'spacingAndGlyphs'; }
      txt(g, cx, ey + 24 + i * 18, s, a); });
    el('rect', { x: x1 + 6, y: ty + 16, width: 5, height: bh - 34, rx: 2.5, fill: '#fff', opacity: .55 }, g);
    el('rect', { x: x2 - 9, y: ty + 20, width: 2.5, height: bh - 44, rx: 1.2, fill: '#fff', opacity: .35 }, g);
    return g;
  }

  // ===== Vial de vidrio (Ø 40 mm) para guardar un mol de cada =====
  const VIAL_W = 80, VIAL_H = 110;
  function vial(p, cx, base, o) {
    const w = VIAL_W, h = VIAL_H, g = el('g', {}, p), x0 = cx - w / 2, y0 = base - h;
    if (o.sombra === 'balda') el('ellipse', { cx, cy: base + 2, rx: w / 2, ry: 3, fill: '#3a2a12', opacity: .3, filter: 'url(#fS2)' }, g);
    else if (o.sombra !== false) sombra(g, cx, w + 4, .22);
    const forma = `M${x0} ${y0} L${x0} ${base - 7} Q${x0} ${base} ${x0 + 7} ${base} L${x0 + w - 7} ${base} Q${x0 + w} ${base} ${x0 + w} ${base - 7} L${x0 + w} ${y0} Z`;
    if (o.vacio) {
      el('path', { d: forma, fill: '#fff', opacity: .25, stroke: '#5f7d92', 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }, g);
      txt(g, cx, base - h / 2 + 9, '?', { 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: '#5f7d92' }); return g;
    }
    el('path', { d: forma, fill: '#f4f8fa', opacity: .4 }, g);
    const gi = el('g', { 'clip-path': recorte(`M${x0 + 3} ${y0} L${x0 + 3} ${base - 4} L${x0 + w - 3} ${base - 4} L${x0 + w - 3} ${y0} Z`) }, g), yt = base - 4 - (o.alto || 0);
    if (o.alto > 0) {
      if (o.tipo === 'agua') {
        el('rect', { x: x0, y: yt, width: w, height: o.alto, fill: '#cfe6f4' }, gi); el('rect', { x: x0, y: yt, width: w, height: o.alto, fill: 'url(#gAgua)' }, gi);
        el('path', { d: `M${x0 + 3} ${yt - 2} Q${cx} ${yt + 3} ${x0 + w - 3} ${yt - 2} L${x0 + w - 3} ${yt + 1.5} Q${cx} ${yt + 5} ${x0 + 3} ${yt + 1.5} Z`, fill: '#fff', opacity: .8 }, gi);
      } else {
        semilla = 23 + Math.round(o.alto); let d = `M${x0} ${base} L${x0} ${f1(yt + 1)}`; const n = 7;
        for (let i = 1; i <= n; i++) d += ` Q${f1(x0 + (i - .5) * w / n)} ${f1(yt - 3 + rnd() * 5)} ${f1(x0 + i * w / n)} ${f1(yt + rnd() * 3)}`;
        d += ` L${x0 + w} ${base} Z`;
        el('path', { d, fill: patron(o.tipo) }, gi); el('path', { d, fill: 'url(#gVol)', opacity: .55 }, gi);
      }
    }
    el('path', { d: forma, fill: 'url(#gVidrio)', opacity: .8 }, g);
    el('path', { d: forma, fill: 'none', stroke: '#5f7d92', 'stroke-width': 1.3 }, g);
    el('path', { d: `M${x0 + 8} ${base - 3.5} L${x0 + w - 8} ${base - 3.5}`, stroke: '#fff', 'stroke-width': 1.4, opacity: .6, 'stroke-linecap': 'round' }, g);
    el('rect', { x: x0 - 2, y: y0 - 3, width: w + 4, height: 5, rx: 2.5, fill: '#e8f0f5', stroke: '#7f9db2', 'stroke-width': 1 }, g);
    el('rect', { x: x0 + 7, y: y0 + 8, width: 4, height: h - 22, rx: 2, fill: '#fff', opacity: .6 }, g);
    el('rect', { x: x0 + w - 10, y: y0 + 12, width: 2, height: h - 30, rx: 1, fill: '#fff', opacity: .35 }, g);
    if (o.tapa) {
      el('rect', { x: x0 - 3, y: y0 - 12, width: w + 6, height: 12, rx: 3, fill: 'url(#gPE)', stroke: '#8d9aa5', 'stroke-width': .9 }, g);
      el('rect', { x: x0, y: y0 - 10.5, width: w, height: 2, rx: 1, fill: '#fff', opacity: .9 }, g);
      el('line', { x1: x0 - 2, y1: y0 - 3.5, x2: x0 + w + 2, y2: y0 - 3.5, stroke: '#8d9aa5', 'stroke-width': .6, opacity: .7 }, g);
    }
    return g;
  }

  // ===== Círculo del modelo (pantalla oscura con aro, como en las escenas) =====
  function modelo(p, cx, cy, r, titulo, contenido) {
    sombraMuro(p, `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`, .2, 8, 8);
    const g = el('g', {}, p), id = 'cmod' + (++nClip), cp = el('clipPath', { id }, defsEscena); el('circle', { cx, cy, r: r - 5 }, cp);
    el('circle', { cx, cy, r, fill: 'url(#gAro)', stroke: '#6f7c87', 'stroke-width': 1 }, g);
    el('circle', { cx, cy, r: r - 1.5, fill: 'none', stroke: '#fff', 'stroke-width': 1, opacity: .7 }, g);
    el('circle', { cx, cy, r: r - 5, fill: 'url(#gModelo)', stroke: '#0a1016', 'stroke-width': 1.5 }, g);
    const gi = el('g', { 'clip-path': `url(#${id})` }, g); contenido(gi, cx, cy, r - 5);
    el('path', { d: `M${cx - r * .72} ${cy - r * .45} A${r * .85} ${r * .85} 0 0 1 ${cx - r * .2} ${cy - r * .82}`, fill: 'none', stroke: '#fff', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .16 }, g);
    txt(p, cx, cy - r - 12, titulo, { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, 'letter-spacing': 1.4, fill: '#14202b' });
    return gi;
  }
  const at = (g, x, y, r, id) => el('circle', { cx: f1(x), cy: f1(y), r, fill: `url(#a${id})` }, g);
  // Lo que se ve dentro del modelo de cada sustancia (sólidos y agua)
  const MODELOS = {
    metal(id) { return (g, cx, cy) => { const d = 27; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) at(g, cx + i * d + (j % 2 ? d / 2 : 0), cy + j * d * .866, d / 2 - .6, id); }; },
    C(g, cx, cy) { // una capa de grafito: red de hexágonos
      const a = 24, pts = [];
      for (let j = -5; j <= 5; j++) for (let i = -4; i <= 4; i++) { const x = cx + i * a * 1.732 + (j % 2 ? a * .866 : 0), y = cy + j * a * 1.5; pts.push([x, y - a / 2, 1], [x, y + a / 2, 0]); }
      pts.forEach(([x, y, arriba]) => { if (!arriba) { el('line', { x1: x, y1: y, x2: x, y2: y - a, stroke: '#8a959e', 'stroke-width': 4 }, g); } else { el('line', { x1: x, y1: y, x2: x - a * .866, y2: y - a / 2, stroke: '#8a959e', 'stroke-width': 4 }, g); el('line', { x1: x, y1: y, x2: x + a * .866, y2: y - a / 2, stroke: '#8a959e', 'stroke-width': 4 }, g); } });
      pts.forEach(([x, y]) => at(g, x, y, 8.5, 'C'));
    },
    S(g, cx, cy) { // anillos de 8 átomos
      semilla = 5;
      for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const x = cx + i * 66 + (j % 2 ? 33 : 0), y = cy + j * 58, a0 = rnd() * 45;
        for (let k = 0; k < 8; k++) { const a = (a0 + k * 45) * Math.PI / 180, rr = k % 2 ? 23 : 20; at(g, x + rr * Math.cos(a), y + rr * Math.sin(a), 9.2, 'S'); } }
    },
    NaCl(g, cx, cy) { const d = 26; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const cl = (i + j) % 2 === 0; at(g, cx + i * d, cy + j * d, cl ? 15.5 : 8.5, cl ? 'Cl' : 'Na'); } },
    agua(g, cx, cy) { semilla = 9;
      for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const x = cx + i * 27 + (j % 2 ? 13 : 0) + (rnd() - .5) * 9, y = cy + j * 25 + (rnd() - .5) * 9, a = rnd() * 6.28;
        [-.91, .91].forEach(s => at(g, x + 9.5 * Math.cos(a + s), y + 9.5 * Math.sin(a + s), 5.2, 'H')); at(g, x, y, 9, 'O'); } },
    CaCO3(g, cx, cy) { semilla = 13; const d = 34;
      for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const x = cx + i * d, y = cy + j * d;
        if ((i + j) % 2 === 0) at(g, x, y, 11.5, 'Ca');
        else { const a0 = rnd() * 2.1; for (let k = 0; k < 3; k++) at(g, x + 10 * Math.cos(a0 + k * 2.094), y + 10 * Math.sin(a0 + k * 2.094), 7, 'O'); at(g, x, y, 5.5, 'C'); } } }
  };
  // Moléculas de gas a escala (×30 millones: 1 nm = 30 px). Posiciones a lo largo del eje y radios
  // de Van der Waals en nm; se dibujan como esferas solapadas y se proyectan según su orientación.
  const NM = 30;
  const GEOM = {
    H2: [['H', -.037, .12], ['H', .037, .12]], He: [['He', 0, .14]], N2: [['N', -.055, .155], ['N', .055, .155]],
    O2: [['O', -.0605, .152], ['O', .0605, .152]], CO2: [['O', -.116, .152], ['C', 0, .17], ['O', .116, .152]]
  };
  function moleculaGas(g, gas) {
    const m = el('g', {}, g), at = GEOM[gas].map(([e, p, r]) => ({ p: p * NM, r: r * NM, c: el('circle', { r: r * NM, fill: `url(#a${e})`, stroke: '#05090c', 'stroke-opacity': .55, 'stroke-width': .5 }, m) }));
    return { g: m, at, orden: 0 };
  }
  // Coloca una molécula: centro (x, y), profundidad z (0 lejos, 1 cerca) y eje u (vector unitario 3D)
  function ponerMolecula(M, x, y, z, u) {
    const k = .68 + .64 * z, n = M.at.length;
    if (n > 1) { const orden = u[2] >= 0 ? 1 : -1; if (orden !== M.orden) { M.orden = orden; const l = orden > 0 ? M.at : M.at.slice().reverse(); l.forEach(a => M.g.appendChild(a.c)); } }
    for (let i = 0; i < n; i++) { const a = M.at[i]; a.c.setAttribute('cx', (x + a.p * u[0] * k).toFixed(1)); a.c.setAttribute('cy', (y + a.p * u[1] * k).toFixed(1)); a.c.setAttribute('r', (a.r * k * (1 + .1 * a.p * u[2] / (a.r || 1))).toFixed(2)); }
    M.g.setAttribute('opacity', (.6 + .4 * z).toFixed(2));
  }
  function escalaNm(g, cx, cy) { // barra de 1 nm dentro del modelo
    el('path', { d: `M${cx - 15} ${cy} h${NM} M${cx - 15} ${cy - 4} v8 M${cx + 15} ${cy - 4} v8`, stroke: '#e8eef2', 'stroke-width': 1.4, fill: 'none', opacity: .9 }, g);
    txt(g, cx, cy - 8, '1 nm', { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 600, fill: '#e8eef2' });
  }
  function guia(p, x1, y1, x2, y2) { el('line', { x1, y1, x2, y2, stroke: '#14202b', 'stroke-width': .9, 'stroke-dasharray': '2 3' }, p); el('circle', { cx: x1, cy: y1, r: 5, fill: 'none', stroke: '#14202b', 'stroke-width': 1.3 }, p); }

  function sello(p, x, y, titulo, frase, giro) {
    const g = el('g', { transform: `translate(${x} ${y}) rotate(${giro == null ? -4 : giro})` }, p), s = el('g', { 'class': 'sello-mol', filter: 'url(#fSello)' }, g), w = Math.max(titulo.length * 17 + 40, frase.length * 8.6 + 36);
    el('rect', { x: -w / 2, y: -38, width: w, height: 76, rx: 8, fill: '#fff6d6', stroke: '#a5281b', 'stroke-width': 3 }, s);
    el('rect', { x: -w / 2 + 6, y: -32, width: w - 12, height: 64, rx: 5, fill: 'none', stroke: '#a5281b', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, s);
    txt(s, 0, -4, titulo, { 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 800, 'letter-spacing': 1.5, fill: '#a5281b' });
    txt(s, 0, 22, frase, { 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 600, fill: '#5c1810' });
    return g;
  }
  function balda(p, x, y, w) { // tabla de haya con escuadras de acero
    sombraMuro(p, `M${x} ${y} h${w} v14 h${-w} Z`, .22, 6, 10);
    [x + 40, x + w / 2, x + w - 40].forEach(bx => {
      el('path', { d: `M${bx - 4} ${y + 14} L${bx + 4} ${y + 14} L${bx + 4} ${y + 50} L${bx - 4} ${y + 50} Z`, fill: 'url(#gAcero)', stroke: '#7d8a95', 'stroke-width': .8 }, p);
      el('circle', { cx: bx, cy: y + 26, r: 2.2, fill: '#6b7883' }, p); el('circle', { cx: bx, cy: y + 42, r: 2.2, fill: '#6b7883' }, p);
    });
    el('rect', { x, y, width: w, height: 14, rx: 2, fill: 'url(#gHaya)', stroke: '#8d6d3c', 'stroke-width': 1 }, p);
    for (let i = 0; i < 9; i++) el('path', { d: `M${x + 12 + i * w / 9} ${y + 4 + (i % 3) * 3} q${w / 22} ${i % 2 ? 2 : -2} ${w / 11} 0`, fill: 'none', stroke: '#a8854f', 'stroke-width': .7, opacity: .7 }, p);
    el('rect', { x: x + 1, y: y + 1, width: w - 2, height: 2, fill: '#fff', opacity: .45 }, p);
    el('rect', { x: x + 1, y: y + 11, width: w - 2, height: 2.5, fill: '#6f5226', opacity: .35 }, p);
  }
  function tarjeta(p, cx, y, l1, l2, res) {
    const w = 80, g = el('g', {}, p);
    el('rect', { x: cx - w / 2, y, width: w, height: 44, rx: 3, fill: res ? '#fff2c2' : '#fdfdfb', stroke: res ? '#d9b54a' : '#c9d0d5', filter: 'url(#fHoja)' }, g);
    el('rect', { x: cx - 9, y: y - 5, width: 18, height: 9, fill: '#e9e2c3', opacity: .9, stroke: '#cfc6a0', 'stroke-width': .5 }, g);
    txt(g, cx, y + 19, l1, { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#14202b' });
    txt(g, cx, y + 37, l2, { 'text-anchor': 'middle', 'font-size': 15, fill: '#1e2b36' });
    return g;
  }
  function nota(p, cx, cy, l1, l2, giro) { // tarjeta amarilla manuscrita junto a una muestra
    const g = el('g', { transform: `rotate(${giro || -3} ${cx} ${cy})` }, p), w = Math.max(120, l1.length * 9 + 24);
    el('rect', { x: cx - w / 2, y: cy - 24, width: w, height: 48, rx: 3, fill: '#fff9df', stroke: '#d9c98a', filter: 'url(#fHoja)' }, g);
    txt(g, cx, cy - 4, l1, { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#14202b' });
    txt(g, cx, cy + 15, l2, { 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 650, fill: '#14305c' });
    return g;
  }
  function tablaPared(p, x, y, titulo, sub, filas, pie) {
    const w = 284, h = 96 + filas.length * 30 + 4, g = el('g', {}, p);
    sombraMuro(p, `M${x} ${y} h${w} v${h} h${-w} Z`, .16, 6, 6);
    el('rect', { x, y, width: w, height: h, rx: 5, fill: '#fdfdfb', stroke: '#c9d0d5' }, g);
    el('path', { d: `M${x + w - 70} ${y + 2} L${x + w - 2} ${y + 2} L${x + w - 2} ${y + 60} Z`, fill: '#fff', opacity: .55 }, g);
    [[x + 10, y + 10], [x + w - 10, y + 10], [x + 10, y + h - 10], [x + w - 10, y + h - 10]].forEach(([cx, cy]) => { el('circle', { cx, cy, r: 4, fill: 'url(#gAcero)', stroke: '#7d8a95', 'stroke-width': .8 }, g); el('line', { x1: cx - 2.6, y1: cy, x2: cx + 2.6, y2: cy, stroke: '#6b7883', 'stroke-width': 1 }, g); });
    txt(g, x + 22, y + 36, titulo, { 'font-size': 15, 'font-weight': 700, 'letter-spacing': 1.2, fill: '#14202b' });
    txt(g, x + 22, y + 56, sub, { 'font-size': 15, fill: '#3a4855' });
    el('line', { x1: x + 16, y1: y + 66, x2: x + w - 16, y2: y + 66, stroke: '#14202b', 'stroke-width': 1.4 }, g);
    filas.forEach(([n, v, res], i) => { const yy = y + 94 + i * 30;
      el('rect', { x: x + 10, y: yy - 20, width: w - 20, height: 28, fill: res ? '#fff2c2' : (i % 2 ? '#fff' : '#f1f4f5') }, g);
      txt(g, x + 22, yy, n, { 'font-size': 16, fill: '#1e2b36', 'font-weight': res ? 700 : 400 });
      txt(g, x + w - 20, yy, v, { 'font-size': 16, 'text-anchor': 'end', 'font-weight': 650, fill: '#1e2b36' }); });
    txt(g, x + 22, y + h - 14, pie, { 'font-size': 15, fill: '#3a4855' });
    return g;
  }

  // ===== Modo Gases: la vista se aleja (1 px = 1 mm) =====
  const CAJA = { cx: 170, L: 282, alto: 420, yb: APOYO - 8 };
  function fondoGases(p) {
    el('rect', { x: 0, y: 0, width: W, height: H, fill: '#e9eef1' }, p);
    window.LAB.fondoDisolucion(p, { x: 0, y: 0, escala: .5, ancho: 1892 });
    window.LAB.fondoDisolucion(p, { x: 0, y: 276, escala: .5, ancho: 1892 });
    el('rect', { x: 0, y: 574, width: W, height: 102, fill: '#ccd4da' }, p); el('rect', { x: 0, y: 672, width: W, height: 20, fill: '#4d5963' }, p);
    [236, 473, 709].forEach(x => { el('line', { x1: x, y1: 574, x2: x, y2: 672, stroke: '#aab4bc', 'stroke-width': 1 }, p); el('rect', { x: x - 22, y: 590, width: 12, height: 3, rx: 1.5, fill: '#9aa5ae' }, p); });
    el('path', { d: 'M24 648 h100 M24 642 v12 M124 642 v12', stroke: '#14202b', 'stroke-width': 1.6, fill: 'none' }, p);
    txt(p, 74, 636, '10 cm', { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 600, fill: '#14202b' });
  }
  // Caja de metacrilato de 28,2 cm de lado; devuelve los grupos que se mueven
  function cajaGas(p) {
    const { cx, L, alto, yb } = CAJA, x0 = cx - L / 2;
    sombra(p, cx, L + 30, .3);
    el('rect', { x: x0 - 8, y: yb, width: L + 16, height: 8, rx: 2, fill: '#dfe6eb', stroke: '#7f95a5', 'stroke-width': 1 }, p);
    el('rect', { x: x0 - 6, y: yb + 1, width: L + 12, height: 2, fill: '#fff', opacity: .7 }, p);
    const gas = el('rect', { x: x0, y: yb - 100, width: L, height: 100, fill: 'none' }, p);
    el('rect', { x: x0 - 6, y: yb - alto, width: L + 12, height: alto, fill: 'url(#gMeta)', stroke: '#6d8ea5', 'stroke-width': 1.4 }, p);
    el('rect', { x: x0, y: yb - alto, width: L, height: alto, fill: 'none', stroke: '#9db6c6', 'stroke-width': .8 }, p);
    el('rect', { x: x0 + 8, y: yb - alto + 10, width: 5, height: alto - 30, rx: 2.5, fill: '#fff', opacity: .45 }, p);
    [[x0, yb - alto + 6], [x0 + L, yb - alto + 6], [x0, yb - 8], [x0 + L, yb - 8]].forEach(([x, y]) => { el('circle', { cx: x, cy: y, r: 3, fill: 'url(#gAcero)', stroke: '#7d8a95', 'stroke-width': .7 }, p); });
    // tope de arriba
    el('rect', { x: x0 - 8, y: yb - alto - 5, width: L + 16, height: 6, rx: 2, fill: '#dfe6eb', stroke: '#7f95a5', 'stroke-width': 1 }, p);
    for (let v = 5; v <= 30; v += 5) { const y = yb - v * 1000 / (28.2 * 28.2) * 10;
      el('line', { x1: x0 + L - (v % 10 ? 14 : 22), y1: y, x2: x0 + L, y2: y, stroke: '#14305c', 'stroke-width': 1.3 }, p);
      txt(p, x0 + L - 26, y + 5, v + ' L', { 'text-anchor': 'end', 'font-size': 15, 'font-weight': 600, fill: '#14305c' }); }
    for (let v = 1; v <= 33; v++) if (v % 5) { const y = yb - v * 1000 / (28.2 * 28.2) * 10; el('line', { x1: x0 + L - 7, y1: y, x2: x0 + L, y2: y, stroke: '#14305c', 'stroke-width': .8, opacity: .7 }, p); }
    // tapa (émbolo libre) con su asa: se dibuja en y = 0 y se traslada
    const tapa = el('g', {}, p);
    el('rect', { x: x0 + 1, y: -12, width: L - 2, height: 12, rx: 2, fill: 'url(#gAlu)', stroke: '#66737d', 'stroke-width': 1 }, tapa);
    el('rect', { x: x0 + 3, y: -11, width: L - 6, height: 2, rx: 1, fill: '#fff', opacity: .8 }, tapa);
    el('rect', { x: x0 + 1, y: -3, width: L - 2, height: 3, fill: '#2b343c', opacity: .55 }, tapa);
    el('rect', { x: cx - 5, y: -70, width: 10, height: 58, fill: 'url(#gAcero)', stroke: '#7d8a95', 'stroke-width': .8 }, tapa);
    el('rect', { x: cx - 26, y: -78, width: 52, height: 10, rx: 5, fill: 'url(#gNegro)' }, tapa);
    el('rect', { x: cx - 22, y: -76.5, width: 44, height: 2, rx: 1, fill: '#fff', opacity: .3 }, tapa);
    const pildora = el('g', {}, tapa);
    el('rect', { x: x0 + 12, y: 10, width: 92, height: 30, rx: 15, fill: '#fff6d6', stroke: '#a5281b', 'stroke-width': 1.5 }, pildora);
    const lect = txt(pildora, x0 + 58, 31, '', { 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: '#a5281b' });
    const et = el('g', {}, p);
    el('rect', { x: cx - 74, y: yb + 38, width: 148, height: 40, rx: 3, fill: '#fdfdfb', stroke: '#c9d0d5', filter: 'url(#fHoja)' }, et); el('rect', { x: cx - 74, y: yb + 38, width: 148, height: 7, fill: '#c0352b' }, et);
    const rot = txt(et, cx, yb + 66, '', { 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: '#14202b' });
    return { tapa, gas, lect, rot, pildora };
  }
  function balon(p, bx) {
    const br = 120; sombra(p, bx, 190, .3);
    el('circle', { cx: bx, cy: APOYO - br, r: br, fill: 'url(#gBalon)', stroke: '#5e2a0b', 'stroke-width': 1.5 }, p);
    // granulado del cuero
    const gi = el('g', { 'clip-path': recorte(`M${bx - br} ${APOYO - br} a${br} ${br} 0 1 0 ${2 * br} 0 a${br} ${br} 0 1 0 ${-2 * br} 0`), opacity: .22 }, p); semilla = 77;
    for (let i = 0; i < 520; i++) el('circle', { cx: f1(bx + (rnd() * 2 - 1) * br), cy: f1(APOYO - br + (rnd() * 2 - 1) * br), r: .9, fill: i % 2 ? '#5e2a0b' : '#ffd0a0' }, gi);
    el('path', { d: `M${bx - br} ${APOYO - br} h${2 * br} M${bx} ${APOYO - 2 * br} v${2 * br} M${bx - br * .8} ${APOYO - br * 1.6} Q${bx - br * .25} ${APOYO - br} ${bx - br * .8} ${APOYO - br * .4} M${bx + br * .8} ${APOYO - br * 1.6} Q${bx + br * .25} ${APOYO - br} ${bx + br * .8} ${APOYO - br * .4}`, fill: 'none', stroke: '#3a1a07', 'stroke-width': 3, opacity: .85 }, p);
    el('ellipse', { cx: bx - 42, cy: APOYO - br - 52, rx: 30, ry: 18, fill: '#fff', opacity: .2, transform: `rotate(-30 ${bx - 42} ${APOYO - br - 52})` }, p);
    txt(p, bx, APOYO - 2 * br - 12, i18n.t("Balón: 7 L"), { 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 600, fill: '#14202b' });
  }
  function botella(p, px) {
    sombra(p, px, 96, .26);
    const bot = `M${px - 12} ${APOYO - 318} L${px - 12} ${APOYO - 296} Q${px - 44} ${APOYO - 262} ${px - 44} ${APOYO - 222} L${px - 44} ${APOYO - 10} Q${px - 44} ${APOYO} ${px - 34} ${APOYO} L${px + 34} ${APOYO} Q${px + 44} ${APOYO} ${px + 44} ${APOYO - 10} L${px + 44} ${APOYO - 222} Q${px + 44} ${APOYO - 262} ${px + 12} ${APOYO - 296} L${px + 12} ${APOYO - 318} Z`;
    const gb = el('g', { 'clip-path': recorte(bot) }, p);
    el('rect', { x: px - 44, y: APOYO - 262, width: 88, height: 262, fill: '#cfe6f4' }, gb); el('rect', { x: px - 44, y: APOYO - 262, width: 88, height: 262, fill: 'url(#gAgua)' }, gb);
    el('path', { d: `M${px - 44} ${APOYO - 262} Q${px} ${APOYO - 258} ${px + 44} ${APOYO - 262} v3 Q${px} ${APOYO - 255} ${px - 44} ${APOYO - 259} Z`, fill: '#fff', opacity: .8 }, gb);
    [APOYO - 100, APOYO - 84, APOYO - 68, APOYO - 30].forEach(y => { el('line', { x1: px - 44, y1: y, x2: px + 44, y2: y, stroke: '#5f86a5', 'stroke-width': 1, opacity: .45 }, gb); el('line', { x1: px - 44, y1: y + 1.5, x2: px + 44, y2: y + 1.5, stroke: '#fff', 'stroke-width': 1, opacity: .6 }, gb); });
    el('path', { d: bot, fill: 'url(#gPET)', stroke: '#5f86a5', 'stroke-width': 1.3 }, p);
    el('rect', { x: px - 15, y: APOYO - 334, width: 30, height: 18, rx: 3, fill: 'url(#gTapon)' }, p);
    for (let i = 0; i < 7; i++) el('line', { x1: px - 12 + i * 4, y1: APOYO - 332, x2: px - 12 + i * 4, y2: APOYO - 318, stroke: '#123f69', 'stroke-width': .8, opacity: .6 }, p);
    el('rect', { x: px - 13, y: APOYO - 316, width: 26, height: 4, rx: 2, fill: '#dbe9f3', stroke: '#5f86a5', 'stroke-width': .7 }, p);
    el('rect', { x: px - 44, y: APOYO - 190, width: 88, height: 70, fill: '#2a74b5', opacity: .92 }, p);
    el('rect', { x: px - 44, y: APOYO - 190, width: 88, height: 70, fill: 'url(#gVol)', opacity: .5 }, p);
    el('path', { d: `M${px - 30} ${APOYO - 172} q14 -12 30 0 t30 0`, fill: 'none', stroke: '#bfe0f7', 'stroke-width': 2, opacity: .8 }, p);
    txt(p, px, APOYO - 140, '1,5 L', { 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: '#fff' });
  }

  window.D = { W, H, APOYO, PLATO, VIAL_W, VIAL_H, CAJA, el, txt, instalar, limpiarDefs, recorte, sombra, sombraMuro, patron, suelto, monton, tarro, vial, modelo, MODELOS, moleculaGas, ponerMolecula, escalaNm, guia, sello, balda, tarjeta, nota, tablaPared, fondoGases, cajaGas, balon, botella, TEX, setSemilla(s) { semilla = s; }, rnd };
})();

// ZMD Mobility · componentes y movimiento de los pitches HTML.
// Los mapas y gráficos se dibujan desde shared/data.js (run 6018e0f3, main@94a4e1d).
// En impresión (?print-pdf), ?static o con movimiento reducido, todo se muestra en su estado final.
(() => {
  const RUN = window.ZMD_RUN;
  const NS = 'http://www.w3.org/2000/svg';
  const q = new URLSearchParams(location.search);
  const STATIC = q.has('print-pdf') || q.has('static') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!STATIC) document.documentElement.classList.add('motion');
  const COLORS = ['#1664ec', '#8152d9'];
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const fmt = (v, d = 0) => v.toLocaleString('es-CL', { minimumFractionDigits: d, maximumFractionDigits: d });
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (parent) parent.appendChild(n);
    return n;
  };
  const px = (node, prop) => parseFloat(node.style[prop]) || 0;
  // alive(): permite cancelar una animación al volver a entrar en la slide.
  const tween = (ms, fn, done, alive = () => true) => {
    if (STATIC) { fn(1); done && done(); return; }
    const t0 = performance.now();
    const step = () => { if (!alive()) return; const k = Math.max(0, Math.min(1, (performance.now() - t0) / ms)); fn(k); if (k < 1) requestAnimationFrame(step); else done && done(); };
    requestAnimationFrame(step);
  };

  // ---------- Mapa ----------
  function buildMap(host) {
    const o = JSON.parse(host.dataset.map || '{}');
    const VW = 1000, VH = 1000 / RUN.aspect;
    // Encuadre opcional en coordenadas normalizadas [u0, v0, u1, v1]; por defecto todo el caso con margen.
    const [u0, v0, u1, v1] = o.view || [-0.03, -0.04, 1.03, 1.04];
    const vb = [u0 * VW, v0 * VH, (u1 - u0) * VW, (v1 - v0) * VH];
    const svg = el('svg', { viewBox: vb.join(' '), preserveAspectRatio: o.fit || 'xMidYMid meet', role: 'img', 'aria-label': o.aria || 'Mapa del caso Competition en Ann Arbor, Michigan' }, host);
    const P = ([u, v]) => [u * VW, v * VH];
    const dark = !!host.closest('.night') && o.theme !== 'light';
    const id = `clip${Math.random().toString(36).slice(2, 8)}`;
    if (o.frame !== false) {
      const defs = el('defs', {}, svg);
      const cp = el('clipPath', { id }, defs);
      el('rect', { x: vb[0], y: vb[1], width: vb[2], height: vb[3], rx: o.rx ?? 18 }, cp);
      el('rect', { x: vb[0], y: vb[1], width: vb[2], height: vb[3], rx: o.rx ?? 18, class: 'map-bg' }, svg);
    }
    const root = el('g', o.frame !== false ? { 'clip-path': `url(#${id})` } : {}, svg);
    // Calles OSM (shared/streets.js) con el estilo claro del mapa de la aplicación.
    const ST = window.ZMD_STREETS;
    if (o.streets !== false && ST) {
      const widths = o.streetW || [5.5, 3.6, 2.4, 1.3];
      for (const cls of [3, 2, 1, 0]) {
        const d = ST.lines.filter((l) => l[0] === cls).map(([, pts]) => pts.map((p, k) => `${k ? 'L' : 'M'}${(p[0] * VW).toFixed(1)} ${(p[1] * VH).toFixed(1)}`).join('')).join('');
        if (d) el('path', { d, class: `street s${cls}`, 'stroke-width': widths[cls] }, root);
      }
    }
    if (o.junction) { const g = el('g', { class: 'junctions' }, root); for (const j of RUN.junction_sample) { const [x, y] = P(j); el('circle', { class: 'junction', cx: x, cy: y, r: o.junctionR || 1.7 }, g); } }
    if (o.chargers !== false) { const g = el('g', { class: 'chargers' }, root); for (const c of RUN.chargers) { const [x, y] = P(c); el('rect', { class: 'charger', x: x - 6, y: y - 6, width: 12, height: 12, rx: 3 }, g); } }
    const paths = [];
    if (o.routes) RUN.routes.forEach((r, i) => {
      if (o.only != null && o.only !== i) return;
      const d = r.points.map((p, k) => `${k ? 'L' : 'M'}${(p[0] * VW).toFixed(1)} ${(p[1] * VH).toFixed(1)}`).join('');
      const path = el('path', { class: 'route', d, stroke: COLORS[i] }, root);
      path.dataset.vi = i; paths.push(path);
    });
    const vg = el('g', { class: 'visits' }, root);
    const visitNodes = {};
    for (const v of RUN.visits) {
      const [x, y] = P(v.xy);
      const vi = RUN.routes.findIndex((r) => r.vehicle_id === v.vehicle);
      const g = el('g', { class: 'visit-g' }, vg);
      el('circle', { class: 'visit', cx: x, cy: y, r: o.r || 11, fill: o.routes ? COLORS[vi] : (o.visitColor || '#08795f') }, g);
      if (o.labels) { const t = el('text', { class: 'visit-label', x, y }, g); t.textContent = v.order; }
      visitNodes[v.id] = g;
    }
    const [bx, by] = P(RUN.base);
    const bg = el('g', { class: 'base-g' }, root);
    el('rect', { class: 'base', x: bx - 17, y: by - 17, width: 34, height: 34, rx: 9 }, bg);
    el('path', { class: 'base-icon', d: `M${bx - 7} ${by + 6}V${by - 1}L${bx} ${by - 7}L${bx + 7} ${by - 1}V${by + 6}Z` }, bg);
    host._map = { svg: root, paths, visitNodes, o };
  }

  function playMap(host) {
    const m = host._map; if (!m) return;
    const o = m.o;
    const gen = (host._gen = (host._gen || 0) + 1), alive = () => host._gen === gen;
    m.paths.forEach((p, i) => {
      const L = p.getTotalLength();
      p.style.strokeDasharray = L;
      if (o.draw && !STATIC) {
        p.style.strokeDashoffset = L;
        setTimeout(() => tween(o.drawMs || 2600, (k) => { p.style.strokeDashoffset = L * (1 - ease(k)); }, null, alive), (o.delay || 300) + i * 500);
      } else p.style.strokeDashoffset = 0;
    });
    if (o.journey != null) journey(host, o.journey, o.link ? document.getElementById(o.link) : null, alive);
  }

  // Un vehículo recorre su ruta; la tarjeta enlazada descuenta batería y suma entregas.
  function journey(host, vi, card, alive) {
    const m = host._map, r = RUN.routes[vi];
    const path = m.paths.find((p) => +p.dataset.vi === vi); if (!path) return;
    const L = path.getTotalLength();
    const totalKm = r.profile[r.profile.length - 1][0];
    if (m.car) m.car.remove();
    m.car = el('circle', { class: 'car', r: 12, stroke: COLORS[vi] }, m.svg);
    const order = r.deliveries.map((d) => d[2]);
    const setState = (k) => {
      const pt = path.getPointAtLength(L * k);
      m.car.setAttribute('cx', pt.x); m.car.setAttribute('cy', pt.y);
      path.style.strokeDashoffset = L * (1 - k);
      const km = totalKm * k;
      const done = r.deliveries.filter((d) => d[0] <= km + 1e-6).length;
      order.forEach((id, j) => { const g = m.visitNodes[id]; if (g) g.style.opacity = j < done ? 1 : 0.25; });
      const kwh = 14.4 - (14.4 - r.min_kwh) * (km / totalKm);
      if (card) {
        const s = card.querySelector('.j-soc'), b = card.querySelector('.j-bar'), d = card.querySelector('.j-del'), kmn = card.querySelector('.j-km');
        if (s) s.textContent = fmt(kwh, 1);
        if (b) b.style.width = `${(kwh / 24) * 100}%`;
        if (d) d.textContent = done;
        if (kmn) kmn.textContent = fmt(km, 1);
      }
    };
    if (STATIC) { setState(1); return; }
    setState(0);
    setTimeout(() => tween(m.o.journeyMs || 7000, (k) => setState(k), null, alive), 500);
  }

  // ---------- Batería ----------
  function buildBattery(host) {
    const W = px(host, 'width'), H = px(host, 'height');
    const dark = !!host.closest('.night');
    const vis = (host.dataset.vehicles || '0,1').split(',').map(Number);
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart', role: 'img', 'aria-label': 'Energía en batería por kilómetro recorrido, run 6018e0f3' }, host);
    const L = 70, R = W - 20, T = 40, B = H - 56;
    const X = (km) => L + (km / 60) * (R - L), Y = (e) => B - (e / 15) * (B - T);
    const mut = dark ? '#9db3aa' : '#5b6b64', grid = dark ? '#2c4339' : '#dde5df';
    el('rect', { x: L, y: Y(2.4), width: R - L, height: B - Y(2.4), fill: '#c0504d', 'fill-opacity': dark ? .3 : .14 }, svg);
    const rl = el('text', { x: L + 14, y: Y(2.4) + 22, fill: dark ? '#f2a9a7' : '#a63d3a', 'font-size': 16, 'font-weight': 700 }, svg); rl.textContent = 'Reserva 2,4 kWh · ninguna ruta la cruza';
    for (const e of [0, 3, 6, 9, 12, 15]) {
      el('line', { x1: L, x2: R, y1: Y(e), y2: Y(e), stroke: e ? grid : mut, 'stroke-width': e ? 1 : 1.4 }, svg);
      const t = el('text', { x: L - 14, y: Y(e) + 5, fill: mut, 'font-size': 15, 'text-anchor': 'end' }, svg); t.textContent = e;
    }
    for (const km of [0, 10, 20, 30, 40, 50, 60]) { const t = el('text', { x: X(km), y: B + 28, fill: mut, 'font-size': 15, 'text-anchor': 'middle' }, svg); t.textContent = km; }
    const ya = el('text', { x: L - 60, y: T - 22, fill: mut, 'font-size': 15, 'font-weight': 700 }, svg); ya.textContent = 'kWh en batería';
    const xa = el('text', { x: R, y: B + 52, fill: mut, 'font-size': 15, 'font-weight': 700, 'text-anchor': 'end' }, svg); xa.textContent = 'km recorridos';
    const lines = [];
    vis.forEach((vi) => {
      const r = RUN.routes[vi];
      const d = r.profile.map(([km, e], k) => `${k ? 'L' : 'M'}${X(km).toFixed(1)} ${Y(e).toFixed(1)}`).join('');
      const p = el('path', { d, fill: 'none', stroke: COLORS[vi], 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      const dots = r.deliveries.map(([km, e]) => el('circle', { cx: X(km), cy: Y(e), r: 7, fill: COLORS[vi], stroke: dark ? '#14251f' : '#f5f6f1', 'stroke-width': 2.5 }, svg));
      lines.push({ p, dots, r });
    });
    host._bat = { lines };
  }
  function playBattery(host) {
    const b = host._bat; if (!b) return;
    const gen = (host._gen = (host._gen || 0) + 1), alive = () => host._gen === gen;
    b.lines.forEach(({ p, dots, r }, i) => {
      const Lp = p.getTotalLength(); p.style.strokeDasharray = Lp;
      const total = r.profile[r.profile.length - 1][0];
      const run = () => tween(3200, (k) => {
        p.style.strokeDashoffset = Lp * (1 - k);
        dots.forEach((dt, j) => { dt.style.opacity = r.deliveries[j][0] / total <= k + 1e-6 ? 1 : 0; });
      }, null, alive);
      if (STATIC) { p.style.strokeDashoffset = 0; dots.forEach((d) => (d.style.opacity = 1)); } else { p.style.strokeDashoffset = Lp; dots.forEach((d) => (d.style.opacity = 0)); setTimeout(run, 350 + i * 900); }
    });
  }

  // ---------- Cifras, barras y entradas ----------
  function playCounts(sec) {
    sec.querySelectorAll('.count').forEach((n) => {
      const to = parseFloat(n.dataset.to), dec = +(n.dataset.dec || 0), from = parseFloat(n.dataset.from || 0);
      const gen = (n._gen = (n._gen || 0) + 1);
      tween(+(n.dataset.ms || 1400), (k) => { n.textContent = fmt(from + (to - from) * ease(k), dec); }, null, () => n._gen === gen);
    });
    sec.querySelectorAll('[data-grow]').forEach((n, i) => {
      const w = n.dataset.grow;
      if (STATIC) { n.style.width = w; return; }
      n.style.width = '0%';
      setTimeout(() => { n.style.transition = 'width 1.3s cubic-bezier(.22,1,.36,1)'; n.style.width = w; }, 250 + i * 160);
    });
  }
  function playRise(sec) {
    const items = [...sec.querySelectorAll('.rise, .fadein')];
    if (STATIC) { items.forEach((n) => { n.style.opacity = 1; n.style.transform = 'none'; }); return; }
    const M = window.Motion;
    items.forEach((n, i) => {
      const delay = (+(n.dataset.d || 0) || i * 0.08) + 0.05;
      const kf = n.classList.contains('fadein') ? { opacity: [0, 1] } : { opacity: [0, 1], transform: ['translateY(26px)', 'translateY(0px)'] };
      if (M && M.animate) M.animate(n, kf, { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] });
      else n.animate(Object.fromEntries(Object.entries(kf)), { duration: 900, delay: delay * 1000, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    });
  }
  function resetRise(sec) {
    if (STATIC) return;
    sec.querySelectorAll('.rise, .fadein').forEach((n) => { n.style.opacity = 0; n.style.transform = n.classList.contains('fadein') ? '' : 'translateY(26px)'; });
  }

  function play(sec) {
    if (!sec) return;
    playRise(sec); playCounts(sec);
    sec.querySelectorAll('.zmap').forEach(playMap);
    sec.querySelectorAll('.battery').forEach(playBattery);
    sec.querySelectorAll('[data-part]').forEach((n) => n._play && n._play(STATIC));
  }

  // Recorte de una captura real 1600×1000 (o data-iw×data-ih): data-crop="sx,sy,sw,sh".
  function buildZoom(host) {
    const [sx, sy, sw, sh] = host.dataset.crop.split(',').map(Number);
    const iw = +(host.dataset.iw || 1600);
    const w = px(host, 'width'), h = px(host, 'height');
    const k = Math.max(w / sw, h / sh);
    const img = document.createElement('img');
    img.src = host.dataset.src; img.alt = host.dataset.alt || '';
    Object.assign(img.style, { width: `${iw * k}px`, left: `${-sx * k}px`, top: `${-sy * k}px`, position: 'absolute' });
    host.appendChild(img);
  }

  window.ZMD = {
    init(opts = {}) {
      if (window.ZMD_PARTS) window.ZMD_PARTS.render();
      document.querySelectorAll('[data-crop]').forEach(buildZoom);
      document.querySelectorAll('.zmap').forEach(buildMap);
      document.querySelectorAll('.battery').forEach(buildBattery);
      Reveal.initialize({
        width: 1600, height: 900, margin: 0, minScale: 0.2, maxScale: 2, center: false, hash: true, controls: false,
        progress: true, slideNumber: false, transition: STATIC ? 'none' : 'fade', transitionSpeed: 'default', backgroundTransition: 'fade',
        pdfSeparateFragments: false, pdfMaxPagesPerSlide: 1, plugins: [window.RevealNotes].filter(Boolean), ...opts,
      }).then(() => {
        if (STATIC) document.querySelectorAll('.reveal .slides section').forEach(play);
        else play(Reveal.getCurrentSlide());
      });
      Reveal.on('slidechanged', (e) => { if (e.previousSlide) resetRise(e.previousSlide); play(e.currentSlide); });
    },
  };
})();

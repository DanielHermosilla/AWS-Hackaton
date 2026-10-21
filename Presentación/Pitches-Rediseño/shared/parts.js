// Piezas compartidas por A, B y C. Mantienen idénticas cifras, fuentes y límites entre los tres relatos.
// Uso: <div data-part="roles" class="abs" style="..."></div> · <section data-part="backups" data-deck="A"></section>
(() => {
  const P = {};

  // Reparto de responsabilidades: propone / construye / acota, sobre un validador.
  P.roles = (n) => {
    const dark = !!n.closest('.night');
    const cols = [
      ['Amazon Bedrock · LLM', 'Propone', 'Observa el estado de la búsqueda y elige una estrategia entre las permitidas.', 'Ej.: cambia a «window_waves» a los 4,1 s', '#d99a3d'],
      ['Heurísticas · ALNS', 'Construye', 'Arma y repara rutas rápido: asignación, orden y recargas.', 'Primera cobertura total en segundos', dark ? '#88e1bd' : '#08795f'],
      ['Método exacto · BPC + SCIP', 'Acota', 'Genera rutas por pricing y calcula la cota: cuánto podría mejorar aún.', 'Gap 0,23 % en Competition', dark ? '#88e1bd' : '#08795f'],
    ];
    n.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:56px">
        ${cols.map(([tag, verb, body, ex, c], i) => `
          <div class="rise" data-d="${0.15 + i * 0.18}" style="border-top:6px solid ${c};padding-top:22px;position:relative">
            <div class="k" style="color:${dark ? '#9db3aa' : '#5b6b64'};letter-spacing:.12em">${tag}</div>
            <div style="font-size:60px;font-weight:700;letter-spacing:-.035em;margin:10px 0 14px">${verb}</div>
            <div class="body" style="min-height:96px">${body}</div>
            <div style="margin-top:18px;font-size:18px;font-weight:700;color:${i ? c : '#b97a1f'}">${ex}</div>
            ${i < 2 ? `<div style="position:absolute;right:-46px;top:70px;font-size:36px;color:${dark ? '#9db3aa' : '#9aa8a1'}">→</div>` : ''}
          </div>`).join('')}
      </div>
      <div class="rise" data-d="0.75" style="margin-top:44px;display:flex;align-items:center;gap:34px;padding:26px 34px;border-radius:14px;background:${dark ? '#88e1bd' : '#19332c'};color:${dark ? '#14251f' : '#fff'}">
        <div style="font-size:40px;font-weight:700;letter-spacing:-.03em">Verifica</div>
        <div style="font-size:21px;line-height:1.4">Validador independiente de batería, retorno al depósito, recargas y entregas. Ninguna propuesta cambia la física ni entra al plan sin pasar aquí.</div>
      </div>`;
  };

  // Escalera de evidencia.
  P.ladder = (n) => {
    const tiers = [
      ['Demostrado en el modelo', ['20/20 entregas', 'Retorno sobre la reserva', '10,56 kWh · 24,7 % menos que la referencia'], 'background:#08795f;color:#fff', '#88e1bd'],
      ['Estimado con factores', ['≈ 1,6 kg CO₂ menos por recorrido', '≈ USD 0,60 menos por recorrido', 'Factores de Michigan, no de Chile'], 'background:#e3ece6;color:#19332c', '#08795f'],
      ['Lo mide un piloto', ['Tiempo para planificar', 'Errores evitados antes de salir', 'Adopción por operadores'], 'background:transparent;color:#19332c;border:2px dashed #9aa8a1', '#5b6b64'],
    ];
    n.innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;align-items:end;height:100%">
      ${tiers.map(([k, items, st, kc], i) => `
        <div class="rise" data-d="${0.15 + i * 0.22}" style="${st};border-radius:16px;padding:30px 32px;box-sizing:border-box;height:${100 - (2 - i) * 13}%">
          <div style="font-size:16px;font-weight:700;color:${kc};letter-spacing:.1em">0${i + 1}</div>
          <div style="font-size:31px;font-weight:700;letter-spacing:-.02em;margin:8px 0 22px;line-height:1.05">${k}</div>
          ${items.map((t) => `<div style="border-top:1px solid ${i ? '#c9d4cd' : '#3a9a80'};padding:12px 0;font-size:20px">${t}</div>`).join('')}
        </div>`).join('')}
    </div>`;
  };

  // Energía modelada, referencia greedy frente al motor (main@5d8745e).
  P.energybars = (n) => {
    const rows = [['Competition', 14.03, 10.56], ['Evaluation*', 15.30, 11.08]];
    const max = 16;
    n.innerHTML = `<div class="bars">
      <div style="display:flex;gap:26px;margin:0 0 26px 252px;font-size:16px;color:#5b6b64">
        <span><i style="display:inline-block;width:14px;height:14px;background:#b9c6bf;border-radius:3px;vertical-align:-2px"></i> Referencia greedy</span>
        <span><i style="display:inline-block;width:14px;height:14px;background:#08795f;border-radius:3px;vertical-align:-2px"></i> Motor ZMD</span></div>
      ${rows.map(([l, a, b]) => `
        <div style="margin-bottom:34px">
          <div class="row"><div class="lbl">${l}</div><div class="track"><div class="bar ref" data-grow="${(a / max) * 100}%">${a.toFixed(2).replace('.', ',')} kWh</div></div></div>
          <div class="row"><div class="lbl"></div><div class="track"><div class="bar zmd" data-grow="${(b / max) * 100}%">${b.toFixed(2).replace('.', ',')} kWh</div></div></div>
        </div>`).join('')}
    </div>`;
  };

  // Cohorte C: Δ kWh medio de AWS con portafolio frente a cada comparador.
  P.comparator = (n) => {
    const dark = !!n.closest('.night');
    const rows = [['Base estándar', 3.426, 16], ['Política fija ajustada', 2.369, 16], ['Reglas locales', -0.247, 16], ['Mejor local, elegido a posteriori', -0.619, 16]];
    const scale = 120; // px por kWh
    n.innerHTML = `<div style="position:relative">
      ${rows.map(([l, v], i) => `
        <div class="rise" data-d="${0.1 + i * 0.15}" style="display:grid;grid-template-columns:330px 1fr;align-items:center;height:78px">
          <div style="font-size:21px;font-weight:600;text-align:right;padding-right:28px">${l}</div>
          <div style="position:relative;height:44px">
            <div style="position:absolute;left:${180 + Math.min(0, v) * scale}px;width:${Math.abs(v) * scale}px;height:44px;border-radius:${v > 0 ? '0 8px 8px 0' : '8px 0 0 8px'};background:${v > 0 ? (dark ? '#88e1bd' : '#08795f') : '#c0504d'}"></div>
            <div style="position:absolute;left:${v > 0 ? 190 + v * scale : 180 + v * scale - 110}px;width:100px;text-align:${v > 0 ? 'left' : 'right'};top:8px;font-size:22px;font-weight:700;font-variant-numeric:tabular-nums">${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(2).replace('.', ',')}</div>
          </div>
        </div>`).join('')}
      <div style="position:absolute;left:${330 + 180}px;top:0;bottom:0;width:2px;background:${dark ? '#9db3aa' : '#5b6b64'}"></div>
      <div style="margin:18px 0 0 330px;display:flex;justify-content:space-between;width:${180 + 4 * scale}px;font-size:15px;color:${dark ? '#9db3aa' : '#5b6b64'}"><span>← gana el comparador</span><span>gana AWS → (kWh)</span></div>
    </div>`;
  };

  // Cobertura por demanda, familia «crossed» de la cohorte C (scalability.csv, 5d8745e).
  P.coverage = (n) => {
    const dark = !!n.closest('.night');
    const W = 860, H = 560, L = 70, R = W - 170, T = 60, B = H - 60;
    const xs = [40, 80, 120, 200];
    const X = (c) => L + ((c - 40) / 160) * (R - L), Y = (v) => B - ((v - 60) / 40) * (B - T);
    const series = [
      ['AWS con portafolio', [100, 100, 100, 100], dark ? '#88e1bd' : '#08795f', 6, ''],
      ['Fija y reglas locales', [100, 100, 100, 100], '#9aa8a1', 3, '8 6'],
      ['Base estándar', [100, 100, 91.67, 69.25], '#c0504d', 4, ''],
      ['AWS solo ajuste', [100, 95, 89.58, 66.25], '#d99a3d', 4, ''],
    ];
    const mut = dark ? '#9db3aa' : '#5b6b64', grid = dark ? '#2c4339' : '#dde5df';
    let g = '';
    for (const v of [60, 70, 80, 90, 100]) g += `<line x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${grid}"/><text x="${L - 12}" y="${Y(v) + 5}" fill="${mut}" font-size="15" text-anchor="end">${v} %</text>`;
    for (const c of xs) g += `<text x="${X(c)}" y="${B + 30}" fill="${mut}" font-size="15" text-anchor="middle">${c}</text>`;
    g += `<text x="${R}" y="${B + 54}" fill="${mut}" font-size="15" font-weight="700" text-anchor="end">clientes por instancia</text><text x="${L - 60}" y="${T - 30}" fill="${mut}" font-size="15" font-weight="700">entregas cumplidas</text>`;
    series.slice().reverse().forEach(([name, vals, c, w, dash], i) => {
      const d = vals.map((v, k) => `${k ? 'L' : 'M'}${X(xs[k])} ${Y(v) + (name.startsWith('Fija') ? 7 : 0)}`).join('');
      g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}" stroke-linecap="round" stroke-linejoin="round"/>`;
      vals.forEach((v, k) => { if (!name.startsWith('Fija')) g += `<circle cx="${X(xs[k])}" cy="${Y(v)}" r="6" fill="${c}"/>`; });
      const ly = { 'AWS con portafolio': Y(100) - 14, 'Fija y reglas locales': Y(100) + 26, 'Base estándar': Y(69.25) - 12, 'AWS solo ajuste': Y(66.25) + 26 }[name];
      g += `<text x="${R + 14}" y="${ly + 5}" fill="${c === '#9aa8a1' ? mut : c}" font-size="16" font-weight="700">${name}</text>`;
    });
    n.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" class="chart" role="img" aria-label="Cobertura de entregas según demanda y política">${g}</svg>`;
  };

  // Del grafo de servicios a los caminos no dominados. Esquema animado (no es un resultado).
  // Etiquetas de recursos configurables desde window.ZMD_PATHS (ver MATEMATICA-PITCH.md).
  P.paths = (n) => {
    const R = window.ZMD_RUN; const dark = !!n.closest('.night');
    const cfg = window.ZMD_PATHS || {};
    const ink = dark ? '#fff' : '#19332c', mut = dark ? '#9db3aa' : '#5b6b64', faint = dark ? '#2c4339' : '#d3dcd5';
    const W = 1440, H = 560;
    // Panel izquierdo: 81 servicios reales y arcos ilustrativos a los 4 vecinos más cercanos.
    const gx = 20, gy = 30, gw = 560, gh = gw / R.aspect;
    const pts = [{ t: 'b', p: R.base }, ...R.visits.map((v) => ({ t: 'v', p: v.xy, id: v.id })), ...R.chargers.map((c) => ({ t: 'c', p: c }))]
      .map((q) => ({ ...q, x: gx + q.p[0] * gw, y: gy + q.p[1] * gh }));
    let arcs = '';
    const seen = new Set();
    pts.forEach((a, i) => {
      pts.map((b, j) => [j, (a.x - b.x) ** 2 + (a.y - b.y) ** 2]).filter(([j]) => j !== i).sort((x, y) => x[1] - y[1]).slice(0, 4).forEach(([j]) => {
        const k = i < j ? `${i}-${j}` : `${j}-${i}`; if (seen.has(k)) return; seen.add(k);
        arcs += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${pts[j].x.toFixed(1)}" y2="${pts[j].y.toFixed(1)}"/>`;
      });
    });
    const nodes = pts.map((q) => q.t === 'b' ? `<rect x="${q.x - 9}" y="${q.y - 9}" width="18" height="18" rx="5" fill="${dark ? '#fff' : '#263849'}"/>`
      : q.t === 'v' ? `<circle cx="${q.x}" cy="${q.y}" r="7" fill="${dark ? '#88e1bd' : '#08795f'}" stroke="${dark ? '#14251f' : '#f5f6f1'}" stroke-width="2"/>`
      : `<rect x="${q.x - 4.5}" y="${q.y - 4.5}" width="9" height="9" rx="2" fill="${dark ? '#14251f' : '#fff'}" stroke="#62a58c" stroke-width="1.6"/>`).join('');
    // Par destacado: depósito → un cliente.
    const A = pts[0], B = pts.find((q) => q.id === (cfg.target || 'V12')) || pts[5];
    // Panel derecho: ampliación esquemática del par con caminos alternativos.
    const zx = 720, zy = 40, zw = 700, zh = 470;
    const Ax = zx + 50, Ay = zy + zh / 2, Bx = zx + zw - 50, By = Ay;
    // Recursos que deciden la dominancia en el motor: batería (gasto) y tiempo. La distancia no domina.
    const alts = cfg.alts || [
      { bend: -190, label: '1,02 kWh · 9 min', keep: false },
      { bend: -95, label: '0,88 kWh · 7 min', keep: true },
      { bend: -30, label: '0,93 kWh · 6 min', keep: true },
      { bend: 60, label: '0,98 kWh · 8 min', keep: false },
      { bend: 140, label: '1,12 kWh · 8 min', keep: false },
      { bend: 215, label: '1,24 kWh · 10 min', keep: false },
    ];

    const wig = (b, i) => { // camino tipo calle: tramos ortogonales con una curva de base
      const segs = 7; let d = `M${Ax} ${Ay}`;
      for (let k = 1; k <= segs; k++) {
        const t = k / segs, x = Ax + (Bx - Ax) * t, y = Ay + b * Math.sin(Math.PI * t) + (k < segs ? ((k + i) % 2 ? 9 : -9) : 0);
        d += ` L${x.toFixed(1)} ${(k === segs ? By : y).toFixed(1)}`;
      }
      return d;
    };
    const paths = alts.map((a, i) => {
      const lx = zx + zw / 2, ly = Ay + a.bend + (a.bend < 0 ? -14 : 26);
      return `<g class="alt ${a.keep ? 'keep' : 'drop'}" data-i="${i}">
        <path d="${wig(a.bend, i)}" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="${lx}" y="${ly}" text-anchor="middle" font-size="17" font-weight="650">${a.label}</text></g>`;
    }).join('');
    n.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" class="chart paths-fig" role="img" aria-label="Esquema: entre dos servicios hay muchos caminos viales; el preprocesamiento descarta los dominados">
      <style>
        .paths-fig .arcs line{stroke:${faint};stroke-width:1.1}
        .paths-fig .alt path{stroke:${dark ? '#88e1bd' : '#1664ec'}}
        .paths-fig .alt text{fill:${ink}}
        .paths-fig.pruned .alt.drop path{stroke:${dark ? '#4e6a60' : '#c3ccc6'};stroke-dasharray:8 9}
        .paths-fig.pruned .alt.drop text{fill:${mut};text-decoration:line-through}
        .paths-fig.pruned .alt.keep path{stroke:${dark ? '#88e1bd' : '#08795f'};stroke-width:6}
        .paths-fig .alt, .paths-fig .arcs, .paths-fig .zoomlink, .paths-fig .verdict{transition:opacity .6s ease, stroke .6s ease}
      </style>
      <g class="arcs">${arcs}</g>${nodes}
      <circle cx="${A.x}" cy="${A.y}" r="20" fill="none" stroke="#d99a3d" stroke-width="3"/>
      <circle cx="${B.x}" cy="${B.y}" r="20" fill="none" stroke="#d99a3d" stroke-width="3"/>
      <g class="zoomlink"><line x1="${B.x + 20}" y1="${B.y}" x2="${zx}" y2="${zy + 30}" stroke="#d99a3d" stroke-width="1.5" stroke-dasharray="5 6"/>
      <line x1="${A.x + 20}" y1="${A.y}" x2="${zx}" y2="${zy + zh - 30}" stroke="#d99a3d" stroke-width="1.5" stroke-dasharray="5 6"/></g>
      <rect x="${zx}" y="${zy}" width="${zw}" height="${zh}" rx="18" fill="${dark ? '#18302a' : '#fff'}" stroke="${faint}"/>
      ${paths}
      <rect x="${Ax - 14}" y="${Ay - 14}" width="28" height="28" rx="7" fill="${dark ? '#fff' : '#263849'}"/>
      <circle cx="${Bx}" cy="${By}" r="14" fill="${dark ? '#88e1bd' : '#08795f'}"/>
      <text x="${Ax}" y="${Ay + 44}" text-anchor="middle" font-size="16" fill="${mut}">${cfg.aLabel || 'Depósito'}</text>
      <text x="${Bx}" y="${By + 44}" text-anchor="middle" font-size="16" fill="${mut}">${cfg.bLabel || 'Cliente 12'}</text>
      <text class="verdict" x="${zx + zw / 2}" y="${zy + zh + 40}" text-anchor="middle" font-size="19" font-weight="700" fill="${dark ? '#88e1bd' : '#08795f'}">${cfg.verdict || 'Se descarta todo camino que gasta más batería y tarda más que otro'}</text>
    </svg>`;
    n._play = (STATIC) => {
      const svg = n.querySelector('svg'); const alts = [...svg.querySelectorAll('.alt')];
      const arcsG = svg.querySelector('.arcs'), link = svg.querySelector('.zoomlink'), verdict = svg.querySelector('.verdict');
      if (STATIC) { svg.classList.add('pruned'); return; }
      svg.classList.remove('pruned');
      [arcsG, link, verdict, ...alts].forEach((e) => (e.style.opacity = 0));
      const T = (ms, f) => setTimeout(f, ms);
      T(200, () => (arcsG.style.opacity = 1));
      T(1200, () => (link.style.opacity = 1));
      alts.forEach((a, i) => T(1700 + i * 380, () => {
        a.style.opacity = 1; const p = a.querySelector('path'); const L = p.getTotalLength();
        p.animate([{ strokeDasharray: `${L}`, strokeDashoffset: L }, { strokeDasharray: `${L}`, strokeDashoffset: 0 }], { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)' });
      }));
      T(1700 + alts.length * 380 + 1200, () => { svg.classList.add('pruned'); verdict.style.opacity = 1; });
    };
  };

  // El modelo en una slide: ecuaciones fundamentales de Branch-and-Price (KaTeX), restricciones y heurísticas.
  P.model = (n) => {
    const dark = !!n.closest('.night');
    const mut = dark ? '#9db3aa' : '#5b6b64', line = dark ? '#2c4339' : '#d6ded8', acc = dark ? '#88e1bd' : '#08795f';
    // Ecuaciones en negrita (\boldsymbol). Si KaTeX fallara, se muestra el texto normal.
    const eq = [
      ['1 · Maestro: primero entregas', [String.raw`\max \sum_{k\in K}\sum_{i\in C} z_{ki}`, String.raw`\text{s.a.}\;\; \sum_{r}\lambda_{kr}=1,\;\; \sum_{r} a_{ir}\lambda_{kr}=z_{ki},\;\; \sum_{k} z_{ki}\le 1`], 'Cada vehículo elige una ruta; cada cliente se atiende a lo más una vez.'],
      ['2 · Maestro: después energía', [String.raw`\min \sum_{k\in K}\sum_{r\in\mathcal R_k} c_r\,\lambda_{kr}`, String.raw`\text{s.a. lo anterior y}\;\; \sum_{k,i} z_{ki}=D^{*}`], 'Con las entregas fijadas en su máximo D*, minimiza la energía neta c_r de las rutas.'],
      ['3 · Pricing: rutas nuevas', [String.raw`\bar c_{kr}=c_r-\sigma_k-\sum_{i\in C}\pi_{ki}\,a_{ir}\;<\;0\;\;\Rightarrow\;\;\text{agregar ruta } r`], 'Un camino con recursos de batería busca la ruta de costo reducido negativo.'],
    ];
    const heur = ['Inserción por arrepentimiento', 'ALNS: random · related · worst · route', 'Búsqueda local 2-opt · relocate · swap', 'Algoritmo memético', 'Sub-SCIP de recombinación de rutas'];
    n.innerHTML = `<div style="display:grid;grid-template-columns:960px 1fr;gap:56px">
      <div>${eq.map(([t, tex, c], i) => `<div class="rise" data-d="${0.1 + i * 0.18}" style="padding:22px 0 24px;border-top:1px solid ${line}">
        <div style="font-size:16px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${acc}">${t}</div>
        ${[].concat(tex).map((t) => `<div class="tex" data-tex="${t.replace(/"/g, '&quot;')}" style="font-size:29px;margin:12px 0 6px;white-space:nowrap"></div>`).join('')}
        <div style="font-size:18px;color:${mut};margin-top:6px">${c}</div></div>`).join('')}</div>
      <div>
        <div class="rise" data-d=".3" style="padding:22px 0;border-top:1px solid ${line}">
          <div style="font-size:16px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${acc}">Heurísticas que encuentran rutas rápido</div>
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:16px">${heur.map((h) => `<span style="font-size:18px;padding:9px 14px;border-radius:8px;background:${dark ? '#22392f' : '#e3ece6'}">${h}</span>`).join('')}</div>
        </div>
        <div class="rise" data-d=".5" style="padding:18px 0;border-top:1px solid ${line};font-size:15px;line-height:1.5;color:${mut}">
          <b style="color:inherit">También soportado:</b> batería sobre la reserva en cada tramo, recarga parcial en cargadores compatibles, regeneración, ventanas horarias, jornada máxima, tiempos de servicio y de carga, margen de consumo y compatibilidad de conectores.
        </div>
      </div></div>`;
    if (window.katex) n.querySelectorAll('[data-tex]').forEach((e) => {
      try { window.katex.render(String.raw`\boldsymbol{${e.dataset.tex}}`, e, { throwOnError: true, displayMode: false }); }
      catch { window.katex.render(e.dataset.tex, e, { throwOnError: false, displayMode: false }); }
    });
  };

  // Branch-and-Price en una slide: el maestro elige rutas, el pricing propone rutas nuevas
  // y solo entran las de costo reducido negativo. Animación por rondas, valores ilustrativos.
  P.bpp = (n) => {
    const ink = '#19332c', mut = '#5b6b64', line = '#d6ded8', good = '#08795f', bad = '#b4413e', blue = '#1664ec';
    const nodes = { d: [380, 190], 1: [140, 90], 2: [255, 45], 3: [320, 120], 4: [500, 62], 5: [640, 95], 6: [690, 205], 7: [600, 300], 8: [420, 330], 9: [245, 285] };
    const pi = { 1: '1,8', 2: '1,6', 3: '1,7', 4: '1,2', 5: '1,3', 6: '1,1', 7: '1,4', 8: '1,5', 9: '1,3' };
    const rounds = [
      { path: ['d', 3, 2, 1, 'd'], c: '4,0', s: '5,1', rc: '−1,1', ok: true, kwh: '4,0 kWh', total: '13,8' },
      { path: ['d', 4, 5, 6, 7, 'd'], c: '5,6', s: '5,0', rc: '+0,6', ok: false },
      { path: ['d', 7, 8, 9, 'd'], c: '3,8', s: '4,2', rc: '−0,4', ok: true, kwh: '3,8 kWh', total: '13,4' },
    ];
    const d = (p) => p.map((k, i) => `${i ? 'L' : 'M'}${nodes[k][0]} ${nodes[k][1]}`).join('');
    const pill = (kwh, extra = '') => `<div class="bp-pill" ${extra} style="display:flex;align-items:center;gap:14px;height:46px;padding:0 18px;border-radius:23px;background:#fff;border:1px solid ${line};margin-bottom:10px;transition:opacity .6s, transform .6s cubic-bezier(.22,1,.36,1)">
      <span style="width:34px;height:6px;border-radius:3px;background:${blue}"></span><span style="font-size:19px;font-weight:650">${kwh}</span></div>`;
    n.innerHTML = `<div style="display:grid;grid-template-columns:380px 1fr;gap:80px;color:${ink}">
      <div>
        <div class="k">Maestro · elige rutas</div>
        <div class="tex" data-tex="\\min \\sum_r c_r\\,\\lambda_r" style="font-size:34px;margin:14px 0 4px"></div>
        <div style="font-size:16px;color:${mut};margin-bottom:22px">cada cliente, a lo más una vez</div>
        ${pill('5,1 kWh')}${pill('4,6 kWh')}${pill('5,2 kWh')}
        ${rounds.filter((r) => r.ok).map((r, j) => pill(r.kwh, `data-new="${j}"`)).join('')}
        <div style="font-size:16px;color:${mut};margin-top:18px">energía del plan</div>
        <div class="bp-total num" style="font-size:64px;color:${good}">14,9 <span style="font-size:28px">kWh</span></div>
      </div>
      <div>
        <div class="k">Pricing · propone rutas nuevas</div>
        <div style="margin-top:14px;background:#fff;border:1px solid #e0e5eb;border-radius:20px;box-shadow:0 14px 40px #172b4514;overflow:hidden">
          <svg viewBox="-20 -20 800 410" width="900" height="460" style="display:block">
            <defs>
              <pattern id="bp-dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#dfe6e1"/></pattern>
              <radialGradient id="bp-glow" cx="50%" cy="52%" r="60%"><stop offset="0" stop-color="#eaf5ef"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
            </defs>
            <rect x="-20" y="-20" width="800" height="410" fill="url(#bp-dots)"/>
            <rect x="-20" y="-20" width="800" height="410" fill="url(#bp-glow)"/>
            ${Object.entries(nodes).filter(([k]) => k !== 'd').map(([, [x, y]]) => `<line x1="${nodes.d[0]}" y1="${nodes.d[1]}" x2="${x}" y2="${y}" stroke="#e4ebe6" stroke-width="2" stroke-dasharray="3 7"/>`).join('')}
            <path class="bp-route" d="" fill="none" stroke="${blue}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            ${Object.entries(nodes).map(([k, [x, y]]) => k === 'd'
              ? `<rect x="${x - 17}" y="${y - 17}" width="34" height="34" rx="9" fill="${ink}"/><path d="M${x - 7} ${y + 6}V${y - 1}L${x} ${y - 7}L${x + 7} ${y - 1}V${y + 6}Z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>`
              : `<g class="bp-node" data-k="${k}"><circle cx="${x}" cy="${y}" r="16" fill="#fff" stroke="${good}" stroke-width="3"/>
                 <rect x="${x - 30}" y="${y - 50}" width="60" height="26" rx="13" fill="#f1f5f2" stroke="#dbe4de"/>
                 <text x="${x}" y="${y - 32}" text-anchor="middle" font-size="16" font-weight="650" fill="${mut}">π ${pi[k]}</text></g>`).join('')}
          </svg>
          <div style="display:flex;align-items:center;gap:26px;padding:16px 28px;border-top:1px solid #e0e5eb;background:#f7f9fc;min-height:44px">
            <div class="tex" data-tex="\\bar c_r = c_r - \\sum_{i\\in r}\\pi_i" style="font-size:28px"></div>
            <div class="bp-calc num" style="font-size:36px"></div>
            <div class="bp-verdict" style="font-size:20px;font-weight:700"></div>
          </div>
        </div>
      </div>
    </div>`;
    if (window.katex) n.querySelectorAll('[data-tex]').forEach((e) => {
      try { window.katex.render(String.raw`\boldsymbol{${e.dataset.tex}}`, e, { throwOnError: true }); } catch { window.katex.render(e.dataset.tex, e, { throwOnError: false }); }
    });
    const route = n.querySelector('.bp-route'), calc = n.querySelector('.bp-calc'), verdict = n.querySelector('.bp-verdict');
    const total = n.querySelector('.bp-total'), news = [...n.querySelectorAll('[data-new]')];
    const setTotal = (v) => { total.firstChild.textContent = `${v} `; };
    const show = (r, final) => {
      route.setAttribute('d', d(r.path)); route.style.stroke = final ? (r.ok ? good : bad) : blue;
      n.querySelectorAll('.bp-node circle').forEach((c) => (c.style.fill = r.path.includes(+c.parentNode.dataset.k) ? '#e3f2e9' : '#fff'));
      calc.textContent = `${r.c} − ${r.s} = ${r.rc}`; calc.style.color = final ? (r.ok ? good : bad) : ink;
      verdict.textContent = final ? (r.ok ? '✓ entra' : '✕ no mejora') : ''; verdict.style.color = r.ok ? good : bad;
    };
    n._play = (STATIC) => {
      const gen = (n._gen = (n._gen || 0) + 1), T = (ms, f) => setTimeout(() => n._gen === gen && f(), ms);
      if (STATIC) {
        show(rounds[2], true); news.forEach((e) => { e.style.opacity = 1; e.style.transform = 'none'; }); setTotal('13,4');
        calc.textContent = ''; verdict.textContent = 'Ninguna ruta nueva mejora: plan óptimo de la relajación.'; verdict.style.color = good; route.style.opacity = .35; return;
      }
      news.forEach((e) => { e.style.opacity = 0; e.style.transform = 'translateX(260px)'; });
      setTotal('14,9'); calc.textContent = ''; verdict.textContent = ''; route.setAttribute('d', ''); route.style.opacity = 1;
      let t = 600, acc = 0;
      rounds.forEach((r) => {
        T(t, () => {
          show(r, false); calc.textContent = '';
          const L = route.getTotalLength();
          route.animate([{ strokeDasharray: L, strokeDashoffset: L }, { strokeDasharray: L, strokeDashoffset: 0 }], { duration: 1100, easing: 'cubic-bezier(.22,1,.36,1)' });
        });
        T(t + 1300, () => { calc.textContent = `${r.c} − ${r.s} = ${r.rc}`; });
        T(t + 2300, () => {
          show(r, true);
          if (r.ok) { const e = news[acc++]; e.style.opacity = 1; e.style.transform = 'none'; setTotal(r.total); }
        });
        t += 3600;
      });
      T(t, () => { route.style.opacity = .35; calc.textContent = ''; verdict.textContent = 'Ninguna ruta nueva mejora: plan óptimo de la relajación.'; verdict.style.color = good; });
    };
  };

  // Pricing animado (versión anterior, ya no usada en las slides): el maestro publica precios duales, el pricing propone rutas y solo entran las de costo reducido negativo.
  // Valores ilustrativos.
  P.pricing = (n) => {
    const dark = !!n.closest('.night');
    const ink = dark ? '#fff' : '#19332c', mut = dark ? '#9db3aa' : '#5b6b64', line = dark ? '#2c4339' : '#d6ded8';
    const card = dark ? '#18302a' : '#fff', good = dark ? '#88e1bd' : '#08795f', bad = '#b4413e';
    const glyph = (seed, color, w = 80, h = 40) => {
      let s = seed; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      const pts = [[8, h / 2]]; for (let i = 0; i < 4; i++) pts.push([16 + r() * (w - 32), 8 + r() * (h - 16)]); pts.push([8, h / 2]);
      return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${pts.slice(1, -1).map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${color}"/>`).join('')}<rect x="2" y="${h / 2 - 6}" width="12" height="12" rx="3" fill="${ink}"/></svg>`;
    };
    const base = [['Ruta A', '5,1 kWh', 3], ['Ruta B', '4,6 kWh', 7], ['Ruta C', '5,2 kWh', 11]];
    const cands = [
      { seed: 21, rc: '+0,8', ok: false }, { seed: 33, rc: '−1,1', ok: true, name: 'Ruta D', kwh: '3,9 kWh' },
      { seed: 45, rc: '+0,3', ok: false }, { seed: 57, rc: '−0,4', ok: true, name: 'Ruta E', kwh: '4,2 kWh' },
    ];
    const row = (name, kwh, seed, extra = '') => `<div class="pr-row" ${extra} style="display:flex;align-items:center;gap:18px;padding:6px 16px;border-radius:12px;background:${card};border:1px solid ${line};margin-bottom:9px;transition:opacity .6s, transform .6s">${glyph(seed, dark ? '#88e1bd' : '#1664ec')}<b style="font-size:20px">${name}</b><span style="margin-left:auto;font-size:19px;color:${mut}">${kwh}</span></div>`;
    n.innerHTML = `<div class="pricing-fig" style="display:grid;grid-template-columns:520px 340px 580px;align-items:start;color:${ink}">
      <div>
        <div style="font-size:16px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${good}">Problema maestro · rutas disponibles</div>
        <div style="margin-top:16px">${base.map(([a, b, s]) => row(a, b, s)).join('')}
          ${cands.filter((c) => c.ok).map((c, j) => row(c.name, c.kwh, c.seed, `data-new="${j}" style-new`)).join('').replaceAll('style-new', '')}</div>
        <div style="margin-top:10px;font-size:18px;color:${mut}">Energía del mejor plan</div>
        <div class="pr-total num" style="font-size:54px;color:${good};margin-top:4px">14,9 kWh</div>
      </div>
      <div style="padding:120px 26px 0;text-align:center">
        <div class="pr-dual" style="font-size:18px;line-height:1.4;transition:opacity .5s">precio de cada cliente<br><b style="font-size:26px">π</b> (variable dual)<div style="font-size:40px;color:${mut}">→</div></div>
        <div class="pr-back" style="font-size:18px;line-height:1.4;margin-top:40px;transition:opacity .5s"><div style="font-size:40px;color:${good}">←</div>entran solo rutas con <b style="color:${good}">costo reducido &lt; 0</b></div>
      </div>
      <div>
        <div style="font-size:16px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${good}">Pricing · propone rutas nuevas</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:16px">${cands.map((c, i) => `
          <div class="pr-cand" data-i="${i}" data-ok="${c.ok ? 1 : 0}" style="padding:16px;border-radius:14px;background:${card};border:2px solid ${line};transition:opacity .5s, border-color .5s, transform .5s">
            ${glyph(c.seed, mut, 150, 56)}
            <div style="font-size:15px;color:${mut};margin-top:8px">costo reducido</div>
            <div class="num" style="font-size:44px">${c.rc}</div>
            <div class="pr-verdict" style="font-size:17px;font-weight:700;margin-top:6px;color:${c.ok ? good : bad};opacity:0;transition:opacity .4s">${c.ok ? '✓ entra al maestro' : '✕ no mejora'}</div>
          </div>`).join('')}</div>
      </div>
    </div>
    <div class="pr-end" style="margin-top:10px;font-size:20px;font-weight:700;color:${good};transition:opacity .6s">Nueva ronda: ninguna ruta con costo reducido negativo → la relajación es óptima. Si quedan fracciones, SCIP ramifica.</div>`;
    n._play = (STATIC) => {
      const q = (s) => [...n.querySelectorAll(s)];
      const news = q('[data-new]'), cands = q('.pr-cand'), total = n.querySelector('.pr-total');
      const dual = n.querySelector('.pr-dual'), back = n.querySelector('.pr-back'), end = n.querySelector('.pr-end');
      const finalState = () => { news.forEach((e) => { e.style.opacity = 1; e.style.transform = 'none'; }); cands.forEach((c) => { c.style.opacity = 1; c.querySelector('.pr-verdict').style.opacity = 1; c.style.borderColor = c.dataset.ok === '1' ? good : line; if (c.dataset.ok !== '1') c.style.opacity = .55; }); total.textContent = '13,4 kWh'; [dual, back, end].forEach((e) => (e.style.opacity = 1)); };
      if (STATIC) return finalState();
      news.forEach((e) => { e.style.opacity = 0; e.style.transform = 'translateX(380px)'; });
      cands.forEach((c) => { c.style.opacity = 0; c.style.transform = 'translateY(16px)'; c.style.borderColor = line; c.querySelector('.pr-verdict').style.opacity = 0; });
      [dual, back, end].forEach((e) => (e.style.opacity = 0)); total.textContent = '14,9 kWh';
      const gen = (n._gen = (n._gen || 0) + 1); const T = (ms, f) => setTimeout(() => n._gen === gen && f(), ms);
      T(500, () => (dual.style.opacity = 1));
      cands.forEach((c, i) => T(1200 + i * 450, () => { c.style.opacity = 1; c.style.transform = 'none'; }));
      cands.forEach((c, i) => T(3300 + i * 600, () => {
        c.querySelector('.pr-verdict').style.opacity = 1;
        if (c.dataset.ok === '1') { c.style.borderColor = good; } else { c.style.opacity = .55; }
      }));
      T(5900, () => (back.style.opacity = 1));
      T(6400, () => { news[0].style.opacity = 1; news[0].style.transform = 'none'; total.textContent = '13,8 kWh'; });
      T(7200, () => { news[1].style.opacity = 1; news[1].style.transform = 'none'; total.textContent = '13,4 kWh'; });
      T(8400, () => (end.style.opacity = 1));
    };
  };

  // La IA a escala: tres tamaños, A/B pareado estándar frente a Bedrock (metrics.json de Daniel).
  P.llmscale = (n) => {
    const dark = !!n.closest('.night');
    const ink = dark ? '#fff' : '#19332c', mut = dark ? '#9db3aa' : '#5b6b64', line = dark ? '#2c4339' : '#d6ded8';
    const ai = dark ? '#88e1bd' : '#08795f', std = dark ? '#4e6a60' : '#b9c6bf';
    const cols = [
      { n: 200, big: '−2 %', what: 'energía', a: [100, 'Estándar', '100'], b: [97.7, 'Con Bedrock', '97,7'], unit: 'índice de energía', h: 0.42 },
      { n: 400, big: '2×', what: 'más rápido en cubrir a todos', a: [185, 'Estándar', '185 s'], b: [99, 'Con Bedrock', '99 s'], unit: 'segundos hasta 400/400', h: 0.66 },
      { n: 800, big: '+30 %', what: 'entregas: 586 frente a 452', a: [452, 'Estándar', '452'], b: [586, 'Con Bedrock', '586'], unit: 'entregas en 600 s', h: 1 },
    ];
    n.innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:40px;align-items:end;height:100%;color:${ink}">
      ${cols.map((c, i) => {
        const max = Math.max(c.a[0], c.b[0]);
        return `<div class="rise" data-d="${0.2 + i * 0.35}" style="border-top:6px solid ${i === 2 ? ai : line};padding-top:20px">
          <div style="font-size:19px;font-weight:700;color:${mut}">${c.n} clientes</div>
          <div class="num" style="font-size:${92 + i * 26}px;color:${i === 2 ? ai : ink};margin-top:10px">${c.big}</div>
          <div style="font-size:21px;font-weight:650;margin:10px 0 20px">${c.what}</div>
          ${[c.a, c.b].map(([v, l, t], k) => `<div style="display:grid;grid-template-columns:130px 1fr;align-items:center;gap:12px;margin-bottom:10px">
            <span style="font-size:16px;${k ? `font-weight:700;color:${ai}` : `color:${mut}`}">${l}</span>
            <div style="height:30px;background:${k ? ai : std};border-radius:0 6px 6px 0;display:flex;align-items:center;justify-content:flex-end;padding-right:10px;box-sizing:border-box;font-weight:700;font-size:16px;color:${k ? (dark ? '#14251f' : '#fff') : ink}" data-grow="${(v / max) * 100}%">${t}</div></div>`).join('')}
          <div style="font-size:14px;color:${mut}">${c.unit}</div>
        </div>`;
      }).join('')}
    </div>`;
  };

  // Lista de paradas nativa (HD) con el estilo de la app: batería al llegar a cada parada del vehículo 1.
  // Datos reales del plan guardado (shared/data.js); se desplaza hacia abajo al mostrar la slide.
  P.stops = (n) => {
    const R = window.ZMD_RUN, r = R.routes[0];
    const pct = (k) => `${(k / 24 * 100).toFixed(1).replace('.', ',').replace(',0', '')} %`;
    const row = (badge, name, sub, val, home) => `<div class="st-row">
      <div class="st-badge">${home ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1664ec" stroke-width="2" stroke-linejoin="round"><path d="M4 11.5 12 5l8 6.5V20H4z"/><path d="M9.5 20v-5h5v5"/></svg>' : badge}</div>
      <div class="st-name">${name}<small>${sub}</small></div><strong>${val}</strong></div>`;
    const rows = [row('', 'Salida del depósito', 'Centro de distribución', '60 %', true)]
      .concat(r.deliveries.map(([, k, id]) => row(id.replace('V', ''), `Cliente ${id.replace('V', '')}`, 'Entrega planificada', pct(k))))
      .concat([row('', 'Regreso al depósito', 'Sobre la reserva de 10 %', pct(r.min_kwh), true)]);
    n.innerHTML = `<div class="st-card">
      <div class="st-head"><span class="st-dot"></span>Vehículo 1</div>
      <div class="st-meta">17 entregas · 57,6 km</div>
      <div class="st-view"><div class="st-list">${rows.join('')}</div></div></div>`;
    n._play = (STATIC) => {
      const list = n.querySelector('.st-list'), view = n.querySelector('.st-view');
      list.getAnimations().forEach((a) => a.cancel());
      if (STATIC) { list.style.transform = 'none'; return; }
      const dist = list.scrollHeight - view.clientHeight;
      if (dist <= 0) return;
      list.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(0)', offset: 0.12 }, { transform: `translateY(${-dist}px)`, offset: 0.92 }, { transform: `translateY(${-dist}px)` }],
        { duration: 11000, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' });
    };
  };

  // Equipo: solo nombres, sin separar roles.
  P.team = (n) => {
    const names = ['Diego Caballero', 'Daniel Hermosilla', 'Lucas Zulueta', 'Máximo Orellana'];
    n.innerHTML = `<div class="k" style="margin-bottom:10px">Equipo ZMD Mobility · Grupo 13</div>
      <div style="display:flex;gap:34px;flex-wrap:wrap;font-size:21px;font-weight:650">${names.map((x) => `<span>${x}</span>`).join('')}</div>`;
  };


  // Respaldos comunes: supuestos, ejecuciones, AWS y rúbrica.
  const table = (head, rows, widths) => `<table style="width:100%;border-collapse:collapse;font-size:19px;line-height:1.35">
    <thead><tr>${head.map((h, i) => `<th style="text-align:left;padding:12px 16px;background:#19332c;color:#fff;font-weight:650;width:${widths[i]}">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td style="padding:11px 16px;border-bottom:1px solid #d6ded8;vertical-align:top">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const backupSlide = (deck, kicker, title, inner, notes) => `<section data-background-color="#f5f6f1">
      <div class="abs k" style="left:80px;top:70px">Respaldo · ${kicker}</div>
      <h2 class="abs h2" style="left:80px;top:108px;width:1440px;font-size:46px">${title}</h2>
      <div class="abs" style="left:80px;top:220px;width:1440px">${inner}</div>
      <div class="folio">ZMD Mobility · ${deck} · respaldo</div>
      <aside class="notes">${notes}</aside></section>`;
  const RUBRIC = {
    V1: ['5–7, 9 · asistente y búsqueda en Bedrock, caminos dominados y Branch-and-Price', '1–2, 10 · la decisión de la jefa de flota y el piloto propuesto', '3–4, 8 · batería que vuelve, plan comprobado y 20/20 oficial', '9 · de 200 a 800 clientes; otra ciudad con sus datos', '3–5, 11 · plan en movimiento, aplicación real, asistente y QR'],
    V2: ['3–7 · grafo, modelo, roles y decisión real del LLM', '1, 11 · el problema de la flota y el piloto', '2, 8 · física de la batería, cota y 20/20 oficial', '9 · cobertura de 40 a 200 clientes', '6, 10 · el plan en movimiento y la aplicación real'],
  };

  P.backups = (n) => {
    const d = n.dataset.deck;
    const html = `
      <section data-background-color="#14251f" class="night"><div class="abs display" style="left:80px;top:330px;color:#fff">Respaldo</div>
        <div class="abs lead" style="left:84px;top:440px">Supuestos, ejecuciones, evidencia AWS y rúbrica.</div><aside class="notes">Separador. No se proyecta salvo preguntas.</aside></section>
      ${backupSlide(d, 'Supuestos y alcance', 'Qué es oficial, qué configuramos y qué no se mide.', table(['Elemento', 'Valor', 'Estado'], [
        ['Flota', '2 Nissan Leaf 2013, salen y vuelven al depósito', 'Oficial (CASE, diap. 5–7)'],
        ['Carga inicial', '60 % de SoC', 'Oficial'],
        ['Instancia', '1 depósito, 20 locales, 60 cargadores · Ann Arbor, Michigan', 'Oficial'],
        ['Objetivo', 'Primero entregas factibles; después energía', 'Oficial · la factibilidad no se intercambia'],
        ['Capacidad útil · reserva', '24 kWh · 2,4 kWh', 'Supuestos configurados'],
        ['Consumo', '0,2 kWh/km (plan de la aplicación) · 0,157 kWh/km por longitud (campaña)', 'Estimadores; sin pendiente, tráfico ni clima'],
        ['Energía, CO₂, USD', 'Salidas del modelo y factores de Michigan', 'No medidos en terreno'],
        ['Adopción y tiempo de planificación', '—', 'Pendiente de piloto con operadores'],
      ], ['26%', '46%', '28%']), 'Fuentes: presentación CASE (O04), MEMORIA-ESENCIAL.md, ui-94a-result-summary.json, official-kpis.csv (5d8745e).')}
      ${backupSlide(d, 'Dos ejecuciones distintas', 'La captura del producto y el benchmark no son la misma corrida.', table(['', 'Captura del producto', 'Benchmark oficial publicado'], [
        ['Qué es', 'Plan calculado y guardado desde la aplicación', 'Campaña de pruebas publicada por el equipo (16-10)'],
        ['Entregas', '20/20, dos vehículos activos', '20/20, un vehículo activo'],
        ['Energía modelada', '14,863 kWh · 74,31 km', '10,558 kWh · 67,34 km'],
        ['Consumo', '0,2 kWh/km supuesto', '0,157 kWh/km por longitud de calle'],
        ['Gap energético', '15,33 % (cierre por tiempo, 10 s)', '0,227 %'],
        ['Tiempo', 'Solver 10,2 s · petición 136 s · red en frío 273 s', 'Solver 0,054 s (mediana) · ≈31 s desde CSV'],
        ['AWS', 'No usado', 'No usado en oficiales; la cohorte C usa Bedrock'],
      ], ['22%', '39%', '39%']), 'No superponer 10,56 kWh sobre la captura de 14,9 kWh. Ambos son correctos en su ejecución.')}
      ${backupSlide(d, 'Evidencia AWS', 'AWS mejora una política fija. Frente a reglas fuertes, empata o pierde.', `<div style="display:grid;grid-template-columns:960px 1fr;gap:60px"><div data-part="comparator"></div>
        <div class="body">Mostramos el resultado completo, también donde no gana. La contribución es un controlador acotado y auditable; la ventaja frente a reglas locales todavía no está demostrada.<div class="small" style="margin-top:26px">Campaña de pruebas del 16-10: 16 instancias sintéticas de 40 a 200 clientes, 45 s, mismos clientes atendidos. Δ kWh medio; positivo favorece AWS. 16/16 corridas con cambios aceptados; 0 fallback.</div></div></div>`, 'Fuente: resultados-presentacion.md, tabla «AWS contra». Ninguna política alcanza gap 0,5 % en C. El caso de 120 clientes fue seleccionado a posteriori.')}
      ${backupSlide(d, 'Rúbrica', 'Dónde responde este pitch a cada criterio.', table(['Criterio', 'Peso', 'Dónde se demuestra'], [['Innovación técnica', '25 %'], ['Impacto social', '25 %'], ['Factibilidad y sustentabilidad', '20 %'], ['Escalabilidad', '15 %'], ['Presentación y UX', '15 %']].map((r, i) => [...r, RUBRIC[d][i]]), ['32%', '10%', '58%']) +
        '<p class="small" style="margin-top:24px">Excluyentes: prototipo funcional, GenAI sobre servicios AWS (Amazon Bedrock) y respuesta al desafío. Estos pesos no son pesos del objetivo del solver.</p>', 'Pauta: Breaking_Barriers_ProcesoEvaluacion.pptx, diap. 3–4.')}`;
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    n.replaceWith(tpl.content);
  };

  window.ZMD_PARTS = {
    render() {
      document.querySelectorAll('section[data-part="backups"]').forEach(P.backups);
      document.querySelectorAll('[data-part]').forEach((n) => { const f = P[n.dataset.part]; if (f && n.tagName !== 'SECTION') f(n); });
    },
  };
})();

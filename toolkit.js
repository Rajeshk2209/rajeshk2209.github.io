// Toolkit: tool icons wired into a live flow map (Claude hub -> assets -> Premiere/After Effects -> outputs)
(() => {
  const root = document.getElementById('flow'); if (!root) return;
  const NS = 'http://www.w3.org/2000/svg';

  const tile = (fg, txt) => `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="${fg}" stroke-width="2"/><text x="28" y="36.5" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="800" font-size="21" fill="${fg}">${txt}</text></svg>`;
  const ICON = {
    claude: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#D97757" stroke-width="2"/><g stroke="#D97757" stroke-width="3.4" stroke-linecap="round">${Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6, r1 = 5, r2 = i % 2 ? 14 : 18; return `<line x1="${28 + r1 * Math.cos(a)}" y1="${28 + r1 * Math.sin(a)}" x2="${28 + r2 * Math.cos(a)}" y2="${28 + r2 * Math.sin(a)}"/>`; }).join('')}</g></svg>`,
    pr: tile('#9999FF', 'Pr'), ae: tile('#D291FF', 'Ae'), ps: tile('#31A8FF', 'Ps'), ai: tile('#FF9A00', 'Ai'), lr: tile('#74B7FF', 'Lr'),
    figma: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#A9C1D3" stroke-width="2"/><path d="M20 12h8v10h-8a5 5 0 0 1 0-10z" fill="#F24E1E"/><path d="M28 12h8a5 5 0 0 1 0 10h-8z" fill="#FF7262"/><path d="M20 22h8v10h-8a5 5 0 0 1 0-10z" fill="#A259FF"/><circle cx="36" cy="27" r="5" fill="#1ABCFE"/><path d="M20 32h8v5a5 5 0 1 1-8-5z" fill="#0ACF83"/></svg>`,
    mj: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#E6ECEF" stroke-width="2"/><path d="M27 12 L27 36 L14 36 Z" fill="#E6ECEF"/><path d="M30 17 L30 36 L41 36 Z" fill="#E6ECEF" opacity=".7"/><path d="M12 40 Q28 46 44 40" stroke="#E6ECEF" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`,
    kling: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#3DFF8A" stroke-width="2"/><path d="M21 15v26M21 29l13-14M24 26l11 15" stroke="#3DFF8A" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M10 22h6M8 28h7M10 34h6" stroke="#3DFF8A" stroke-width="2" stroke-linecap="round" opacity=".55"/></svg>`,
    adobeai: `<svg viewBox="0 0 56 56"><defs><linearGradient id="spk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A9C1D3"/><stop offset="1" stop-color="#3DFF8A"/></linearGradient></defs><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="url(#spk)" stroke-width="2"/><path d="M28 11 Q30 26 45 28 Q30 30 28 45 Q26 30 11 28 Q26 26 28 11Z" fill="url(#spk)"/><path d="M40 12 Q40.6 15.4 44 16 Q40.6 16.6 40 20 Q39.4 16.6 36 16 Q39.4 15.4 40 12Z" fill="#E6ECEF"/></svg>`,
    artlist: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#FFD166" stroke-width="2"/><g stroke="#FFD166" stroke-width="3.2" stroke-linecap="round">${[8, 16, 24, 14, 20, 10, 18, 6].map((h, i) => `<line x1="${12 + i * 4.6}" y1="${28 - h / 2}" x2="${12 + i * 4.6}" y2="${28 + h / 2}"/>`).join('')}</g></svg>`,
    reels: `<svg viewBox="0 0 40 40"><rect x="12" y="4" width="16" height="32" rx="4" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M18 16l6 4-6 4z" fill="currentColor"/></svg>`,
    yt: `<svg viewBox="0 0 40 40"><rect x="3" y="9" width="34" height="22" rx="5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M17 15l8 5-8 5z" fill="currentColor"/></svg>`,
    ads: `<svg viewBox="0 0 40 40"><path d="M6 16v8h6l12 8V8L12 16z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M29 14q4 6 0 12" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`,
    screens: `<svg viewBox="0 0 40 40"><rect x="4" y="7" width="32" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M14 33h12M20 27v6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`
  };

  const TOOLS = {
    claude: ['Claude', 'The brain', 'Reads transcripts, logs timestamps and story beats, plans the cut, writes the prompts, and drives Premiere Pro and After Effects directly through a live connection.'],
    mj: ['Midjourney', 'AI stills', 'Metaphor shots and key visuals for ads, from prompts written with Claude.'],
    kling: ['Kling', 'AI video', 'Generated video shots that fill B-roll gaps and bring the AI-ad metaphors to life.'],
    adobeai: ['Adobe AI', 'Prompting', 'Prompt-driven AI inside Premiere Pro and After Effects: generative extend, fills and motion assists, right in the timeline.'],
    artlist: ['Artlist', 'Sound + stock', 'Licensed music, SFX and stock footage for every edit.'],
    ps: ['Photoshop', 'Statics', 'Thumbnails, ad statics, carousels and frame clean-up.'],
    ai: ['Illustrator', 'Vectors', 'Icons, vector assets and brand elements that get animated in After Effects.'],
    lr: ['Lightroom', 'Photo grade', 'Grading event photos and stills before they go into the edit.'],
    figma: ['Figma', 'Layouts', 'Carousel layouts, UI screens for product promos, and storyboards.'],
    pr: ['Premiere Pro', 'The edit', "Rough cuts land straight in the timeline from Claude's cut list. Then it's finished by hand: pacing, grade, captions, audio clean-up and exports."],
    ae: ['After Effects', 'Motion', 'Kinetic type, lower thirds, branded templates and UI loops, built from prompts and refined by hand.'],
    reels: ['Reels + Shorts', '9:16', 'Vertical cuts with captions, hooks and outros.'],
    yt: ['YouTube', '16:9 long form', 'Episodes, precaps and long-form business shows.'],
    ads: ['Ads + campaigns', 'Brand', 'Campaign films, AI ads and brand spots.'],
    screens: ['Event screens', 'Loops', 'Stall TV loops and stage screens for live events.']
  };
  const COLS = [
    ['01 · Brief + prompt', ['claude']],
    ['02 · Generate + design', ['mj', 'kling', 'adobeai', 'artlist', 'ps', 'ai', 'lr', 'figma']],
    ['03 · Edit + animate', ['pr', 'ae']],
    ['04 · Ship', ['reels', 'yt', 'ads', 'screens']]
  ];
  // [from, to, kind]  kinds: bridge (Claude <-> Adobe, live), prompt, asset, link, out
  const WIRES = [
    ['claude', 'pr', 'bridge'], ['claude', 'ae', 'bridge'],
    ['claude', 'mj', 'prompt'], ['claude', 'kling', 'prompt'], ['claude', 'adobeai', 'prompt'],
    ['mj', 'pr', 'asset'], ['kling', 'pr', 'asset'], ['artlist', 'pr', 'asset'], ['lr', 'pr', 'asset'],
    ['adobeai', 'pr', 'asset'], ['adobeai', 'ae', 'asset'], ['ps', 'ae', 'asset'], ['ai', 'ae', 'asset'], ['figma', 'ae', 'asset'],
    ['pr', 'ae', 'link'],
    ['pr', 'reels', 'out'], ['pr', 'yt', 'out'], ['pr', 'ads', 'out'], ['ae', 'ads', 'out'], ['ae', 'screens', 'out']
  ];

  // build DOM
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'wires'); svg.setAttribute('aria-hidden', 'true');
  root.appendChild(svg);
  const nodes = {};
  COLS.forEach(([label, ids], ci) => {
    const col = document.createElement('div'); col.className = `kcol c${ci}`;
    col.innerHTML = `<p class="ct mono">${label}</p>`;
    const wrap = document.createElement('div'); wrap.className = 'knodes';
    ids.forEach(id => {
      const [name, role] = TOOLS[id], out = ci === 3;
      const n = document.createElement('button');
      n.type = 'button'; n.className = `knode${out ? ' out' : ''}${id === 'claude' ? ' hub' : ''}${id === 'pr' || id === 'ae' ? ' big' : ''}`;
      n.dataset.id = id; n.setAttribute('data-cursor', '');
      n.innerHTML = `<span class="ic">${ICON[id]}</span><span class="nm"><b>${name}</b><i class="mono">${role}</i></span>`;
      wrap.appendChild(n); nodes[id] = n;
    });
    col.appendChild(wrap); root.appendChild(col);
  });
  const read = document.createElement('div'); read.className = 'kread mono'; read.setAttribute('aria-live', 'polite');
  root.parentNode.insertBefore(read, root.nextSibling);
  const idle = '<span class="dot"></span>Hover or tap a tool to see how it plugs into the pipeline.';
  read.innerHTML = idle;

  const paths = WIRES.map(([a, b, k], i) => {
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', `w ${k}`); g.dataset.a = a; g.dataset.b = b;
    const p = document.createElementNS(NS, 'path'); p.id = `kw${i}`; p.setAttribute('class', 'line');
    g.appendChild(p);
    const pulses = k === 'bridge' ? [[0, false], [0.5, true]] : k === 'asset' || k === 'prompt' ? [[i * 0.13 % 1, false]] : [[0, false]];
    pulses.forEach(([off, rev]) => {
      const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', k === 'bridge' ? 5 : 3.2); c.setAttribute('class', 'pulse');
      const m = document.createElementNS(NS, 'animateMotion');
      const dur = k === 'bridge' ? 3.2 : k === 'out' ? 2.2 : 2.8;
      m.setAttribute('dur', dur + 's'); m.setAttribute('repeatCount', 'indefinite'); m.setAttribute('begin', (-off * dur) + 's');
      if (rev) { m.setAttribute('keyPoints', '1;0'); m.setAttribute('keyTimes', '0;1'); m.setAttribute('calcMode', 'linear'); }
      const mp = document.createElementNS(NS, 'mpath'); mp.setAttribute('href', `#kw${i}`);
      m.appendChild(mp); c.appendChild(m); g.appendChild(c);
    });
    svg.appendChild(g);
    return { g, p, a, b, k };
  });

  // geometry
  const box = el => { const r = el.querySelector('.ic').getBoundingClientRect(), f = root.getBoundingClientRect(); return { l: r.left - f.left, t: r.top - f.top, w: r.width, h: r.height, cx: r.left - f.left + r.width / 2, cy: r.top - f.top + r.height / 2 }; };
  function layout() {
    const f = root.getBoundingClientRect(), vert = matchMedia('(max-width: 980px)').matches;
    svg.setAttribute('viewBox', `0 0 ${f.width} ${f.height}`); svg.setAttribute('width', f.width); svg.setAttribute('height', f.height);
    paths.forEach(({ p, a, b, k }) => {
      const A = box(nodes[a]), B = box(nodes[b]); let d;
      if (k === 'link') { // Premiere <-> After Effects dynamic link
        d = vert ? `M${A.l + A.w} ${A.cy} C${A.l + A.w + 40} ${A.cy},${B.l + B.w + 40} ${B.cy},${B.l + B.w} ${B.cy}`
                 : `M${A.cx} ${A.t + A.h} L${B.cx} ${B.t}`;
      } else if (k === 'bridge') { // big arcs over / under the asset column
        if (vert) { const x = 8; d = `M${A.l} ${A.cy} C${x} ${A.cy},${x} ${B.cy},${B.l} ${B.cy}`; }
        else { const up = b === 'pr', y = up ? 14 : f.height - 14; d = up ? `M${A.cx} ${A.t} C${A.cx} ${y},${B.cx} ${y},${B.cx} ${B.t}` : `M${A.cx} ${A.t + A.h} C${A.cx} ${y},${B.cx} ${y},${B.cx} ${B.t + B.h}`; }
      } else if (vert) {
        const y1 = A.t + A.h, y2 = B.t, dy = Math.max(30, (y2 - y1) / 2);
        d = `M${A.cx} ${y1} C${A.cx} ${y1 + dy},${B.cx} ${y2 - dy},${B.cx} ${y2}`;
      } else {
        const x1 = A.l + A.w, x2 = B.l, dx = Math.max(30, (x2 - x1) / 2);
        d = `M${x1} ${A.cy} C${x1 + dx} ${A.cy},${x2 - dx} ${B.cy},${x2} ${B.cy}`;
      }
      p.setAttribute('d', d);
    });
  }

  // focus a tool: light its wires, dim the rest, show its story
  let pinned = null;
  function focus(id) {
    root.classList.toggle('focus', !!id);
    Object.entries(nodes).forEach(([k, n]) => n.classList.toggle('on', k === id));
    const linked = new Set([id]);
    paths.forEach(w => { const hot = id && (w.a === id || w.b === id); w.g.classList.toggle('hot', !!hot); if (hot) { linked.add(w.a); linked.add(w.b); } });
    Object.entries(nodes).forEach(([k, n]) => n.classList.toggle('near', !!id && linked.has(k) && k !== id));
    if (!id) { read.innerHTML = idle; return; }
    const [name, role, txt] = TOOLS[id];
    read.innerHTML = `<span class="dot"></span><b>${name}</b><em>${role}</em>${txt}`;
  }
  Object.entries(nodes).forEach(([id, n]) => {
    n.addEventListener('pointerenter', () => { if (!pinned) focus(id); });
    n.addEventListener('focus', () => focus(id));
    n.addEventListener('click', () => { pinned = pinned === id ? null : id; focus(pinned || id); });
  });
  root.addEventListener('pointerleave', () => { if (!pinned) focus(null); });

  // magnetic nodes: lean toward the pointer, wires follow
  const fine = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mx = -9999, my = -9999, raf = 0, active = false;
  function tick() {
    let moving = false;
    Object.values(nodes).forEach(n => {
      const r = n.getBoundingClientRect(), cx = r.left + r.width / 2 - (n._x || 0), cy = r.top + r.height / 2 - (n._y || 0);
      const dx = mx - cx, dy = my - cy, dist = Math.hypot(dx, dy), pull = active ? Math.max(0, 1 - dist / 220) : 0;
      const tx = dx * pull * .14, ty = dy * pull * .14;
      n._x = (n._x || 0) + (tx - (n._x || 0)) * .18; n._y = (n._y || 0) + (ty - (n._y || 0)) * .18;
      if (Math.abs(tx - n._x) > .05 || Math.abs(ty - n._y) > .05) moving = true;
      n.style.transform = `translate(${n._x.toFixed(2)}px,${n._y.toFixed(2)}px)`;
    });
    layout();
    raf = moving || active ? requestAnimationFrame(tick) : 0;
  }
  if (fine) {
    root.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; active = true; if (!raf) raf = requestAnimationFrame(tick); });
    root.addEventListener('pointerleave', () => { active = false; if (!raf) raf = requestAnimationFrame(tick); });
  }

  // draw-on when scrolled into view
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { root.classList.add('live'); layout(); o.disconnect(); } }), { threshold: .2 }).observe(root);
  addEventListener('resize', layout);
  document.fonts && document.fonts.ready.then(layout);
  layout();
})();

// Toolkit: tool icons wired into a live flow map (Claude hub -> assets -> edit, design + 3D -> outputs)
(() => {
  const root = document.getElementById('flow'); if (!root) return;
  const NS = 'http://www.w3.org/2000/svg';

  const tile = (fg, txt) => `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="${fg}" stroke-width="2"/><text x="28" y="36.5" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="800" font-size="21" fill="${fg}">${txt}</text></svg>`;
  const ICON = {
    claude: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#D97757" stroke-width="2"/><g stroke="#D97757" stroke-width="3.4" stroke-linecap="round">${Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6, r1 = 5, r2 = i % 2 ? 14 : 18; return `<line x1="${28 + r1 * Math.cos(a)}" y1="${28 + r1 * Math.sin(a)}" x2="${28 + r2 * Math.cos(a)}" y2="${28 + r2 * Math.sin(a)}"/>`; }).join('')}</g></svg>`,
    pr: tile('#9999FF', 'Pr'), ae: tile('#D291FF', 'Ae'), ps: tile('#31A8FF', 'Ps'), ai: tile('#FF9A00', 'Ai'), lr: tile('#74B7FF', 'Lr'),
    figma: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#A9C1D3" stroke-width="2"/><path d="M20 12h8v10h-8a5 5 0 0 1 0-10z" fill="#F24E1E"/><path d="M28 12h8a5 5 0 0 1 0 10h-8z" fill="#FF7262"/><path d="M20 22h8v10h-8a5 5 0 0 1 0-10z" fill="#A259FF"/><circle cx="36" cy="27" r="5" fill="#1ABCFE"/><path d="M20 32h8v5a5 5 0 1 1-8-5z" fill="#0ACF83"/></svg>`,
    brief: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#3DFF8A" stroke-width="2"/><g fill="none" stroke="#3DFF8A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 14h22v28H17z M22 22h12 M22 28h12 M22 34h6"/></g></svg>`,
    blender: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#F5792A" stroke-width="2"/><g stroke="#F5792A" stroke-width="4.4" stroke-linecap="round" fill="none"><path d="M27 13 L41 24"/><path d="M16 22.5 H35"/><path d="M12 37.5 L28 25"/></g><ellipse cx="34" cy="32.5" rx="12.4" ry="11" fill="#F5792A"/><circle cx="34" cy="31.8" r="7.2" fill="#fff"/><circle cx="34" cy="31.8" r="4.3" fill="#265787"/></svg>`,
    mj: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#E6ECEF" stroke-width="2"/><path d="M27 12 L27 36 L14 36 Z" fill="#E6ECEF"/><path d="M30 17 L30 36 L41 36 Z" fill="#E6ECEF" opacity=".7"/><path d="M12 40 Q28 46 44 40" stroke="#E6ECEF" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`,
    kling: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#3DFF8A" stroke-width="2"/><path d="M21 15v26M21 29l13-14M24 26l11 15" stroke="#3DFF8A" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M10 22h6M8 28h7M10 34h6" stroke="#3DFF8A" stroke-width="2" stroke-linecap="round" opacity=".55"/></svg>`,
    adobeai: `<svg viewBox="0 0 56 56"><defs><linearGradient id="spk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A9C1D3"/><stop offset="1" stop-color="#3DFF8A"/></linearGradient></defs><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="url(#spk)" stroke-width="2"/><path d="M28 11 Q30 26 45 28 Q30 30 28 45 Q26 30 11 28 Q26 26 28 11Z" fill="url(#spk)"/><path d="M40 12 Q40.6 15.4 44 16 Q40.6 16.6 40 20 Q39.4 16.6 36 16 Q39.4 15.4 40 12Z" fill="#E6ECEF"/></svg>`,
    artlist: `<svg viewBox="0 0 56 56"><rect x="1.5" y="1.5" width="53" height="53" rx="13" fill="#0B1220" stroke="#FFD166" stroke-width="2"/><g stroke="#FFD166" stroke-width="3.2" stroke-linecap="round">${[8, 16, 24, 14, 20, 10, 18, 6].map((h, i) => `<line x1="${12 + i * 4.6}" y1="${28 - h / 2}" x2="${12 + i * 4.6}" y2="${28 + h / 2}"/>`).join('')}</g></svg>`,
    reels: `<svg viewBox="0 0 40 40"><rect x="12" y="4" width="16" height="32" rx="4" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M18 16l6 4-6 4z" fill="currentColor"/></svg>`,
    yt: `<svg viewBox="0 0 40 40"><rect x="3" y="9" width="34" height="22" rx="5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M17 15l8 5-8 5z" fill="currentColor"/></svg>`,
    ads: `<svg viewBox="0 0 40 40"><path d="M6 16v8h6l12 8V8L12 16z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M29 14q4 6 0 12" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`,
    creatives: `<svg viewBox="0 0 40 40"><path d="M8 32l3-10L26 7l7 7-15 15z M22 11l7 7 M8 32l6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
    films: `<svg viewBox="0 0 40 40"><path d="M5 10h30v20H5z M17 15.5l7 4.5-7 4.5z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M10 10v20 M30 10v20" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2.5 3"/></svg>`,
    teasers: `<svg viewBox="0 0 40 40"><path d="M12 4h16v32H12z M20 13l6 3.5v7L20 27l-6-3.5v-7z M14 16.5l6 3.5 6-3.5 M20 20v7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
    product: `<svg viewBox="0 0 40 40"><path d="M20 4l14 7v18l-14 7-14-7V11z M6 11l14 7 14-7 M20 18v18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
    screens: `<svg viewBox="0 0 40 40"><rect x="4" y="7" width="32" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M14 33h12M20 27v6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`
  };

  // [name, role, story, where Claude helps (optional)]
  const TOOLS = {
    brief: ['Brief', 'Idea + direction', 'Every job starts here: the idea, screenplay, storyboard and look, before any tool opens.'],
    claude: ['Claude', 'Helps when needed', 'A helping hand, not the editor: timestamps, prompt drafts, rough-cut lists and repetitive setup. The creative calls, the edit and the finish are done by hand.'],
    mj: ['Midjourney', 'AI stills', 'Metaphor shots and key visuals for ads.', 'prompt drafts'],
    kling: ['Kling', 'AI video', 'Generated video shots that fill B-roll gaps and bring the AI-ad metaphors to life.', 'prompt drafts'],
    adobeai: ['Adobe AI', 'Prompting', 'Generative extend, fills and motion assists, right in the timeline.'],
    artlist: ['Artlist', 'Sound + stock', 'Licensed music, SFX and stock footage for every edit.'],
    ps: ['Photoshop', 'Statics', 'Thumbnails, ad statics, carousels and frame clean-up.'],
    lr: ['Lightroom', 'Photo grade', 'Grading event photos and stills before they go into a creative.'],
    pr: ['Premiere Pro', 'The edit', 'Edited by hand: story, pacing, grade, captions, sound and exports.', 'rough-cut lists and captions'],
    ae: ['After Effects', 'Motion', 'Kinetic type, lower thirds, branded templates and UI loops, designed and animated by hand.', 'repetitive setup'],
    figma: ['Figma', 'Layouts', 'Brand and campaign creatives, carousels and layouts, exported straight to the finished piece.'],
    ai: ['Illustrator', 'Vectors', 'Brand identities, logos, posters and packaging artwork, exported straight to the finished piece.'],
    blender: ['Blender', '3D + CGI', '3D videos: scenes lit, animated, shot and rendered. They go out directly, or through Premiere Pro and After Effects for the final edit.', 'scene setup'],
    reels: ['Reels + Shorts', '9:16', 'Vertical cuts with captions, hooks and outros.'],
    yt: ['YouTube', '16:9 long form', 'Episodes, precaps and long-form business shows.'],
    ads: ['Ads + campaigns', 'Brand', 'Campaign films, AI ads and brand spots.'],
    screens: ['Event screens', 'Loops', 'Stall TV loops and stage screens for live events.'],
    films: ['3D videos', 'CGI films', 'Full CGI films, built and rendered in Blender.'],
    teasers: ['3D teasers', '9:16 CGI', 'Short vertical CGI teasers for social.'],
    creatives: ['Brand + creatives', 'Direct from design', 'Brand identities, logos, menus and campaign creatives, straight from Figma and Illustrator.'],
    product: ['Posters + packaging', 'Print + mockups', 'Posters, packaging artwork and product creatives, straight from Figma and Illustrator.']
  };
  // Three separate routes, each from the brief to its own output. Claude sits beside them as a helper.
  const HEADS = ['01 · Brief + idea', '02 · Generate + design', '03 · Edit + animate', '04 · Ship'];
  const GROUPS = [
    ['c', '', ['brief']],
    ['h', '', ['claude']],
    ['g1', '02 · |AI visuals + sound', ['mj', 'kling', 'adobeai', 'artlist']],
    ['v', '03 · |Videos', ['pr', 'ae']],
    ['ov', '04 · |Video output', ['reels', 'yt', 'ads', 'screens']],
    ['b', '03 · |3D', ['blender']],
    ['o3', '04 · |3D output', ['films', 'teasers']],
    ['g2', '02 · |Photo + stills', ['ps', 'lr']],
    ['d', '03 · |Creatives', ['figma', 'ai']],
    ['od', '04 · |Design output', ['creatives', 'product']]
  ];
  const ROUTE = { g1: 'video', v: 'video', ov: 'video', b: '3d', o3: '3d', g2: 'design', d: 'design', od: 'design' };
  // [from, to, kind]  kinds: main (my workflow), help (Claude assists)
  const WIRES = [
    ['c', 'g1', 'main'], ['g1', 'v', 'main'], ['v', 'ov', 'main'],
    ['c', 'b', 'main'], ['b', 'o3', 'main'], ['b', 'v', 'main'],
    ['c', 'g2', 'main'], ['g2', 'd', 'main'], ['d', 'od', 'main'],
    ['c', 'h', 'help'], ['h', 'g1', 'help'], ['h', 'v', 'help'], ['h', 'b', 'help']
  ];

  // build DOM
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'wires'); svg.setAttribute('aria-hidden', 'true');
  root.appendChild(svg);
  HEADS.forEach((t, i) => { const h = document.createElement('p'); h.className = `ct mono h${i}`; h.textContent = t; root.appendChild(h); });
  const nodes = {}, groups = {}, groupOf = {};
  GROUPS.forEach(([gid, label, ids]) => {
    const g = document.createElement('div'); g.className = `kgrp k-${gid}${label ? '' : ' solo'}`; groups[gid] = g;
    if (label) { const [num, txt] = label.split('|'); g.innerHTML = `<p class="gl mono"><span>${num}</span>${txt}</p>`; }
    const wrap = document.createElement('div'); wrap.className = 'knodes';
    ids.forEach(id => {
      const [name, role] = TOOLS[id], out = gid[0] === 'o';
      const n = document.createElement('button');
      n.type = 'button'; n.className = `knode${out ? ' out' : ''}${id === 'brief' ? ' hub' : ''}${id === 'claude' ? ' helper' : ''}${['v', 'd', 'b'].includes(gid) ? ' big' : ''}`;
      n.dataset.id = id; n.setAttribute('data-cursor', '');
      n.innerHTML = `<span class="ic">${ICON[id]}</span><span class="nm"><b>${name}</b><i class="mono">${role}</i></span>`;
      wrap.appendChild(n); nodes[id] = n; groupOf[id] = gid;
    });
    g.appendChild(wrap); root.appendChild(g);
  });
  const read = document.createElement('div'); read.className = 'kread mono'; read.setAttribute('aria-live', 'polite');
  root.parentNode.insertBefore(read, root.nextSibling);
  const idle = '<span class="dot"></span>Hover or tap a tool to see how it plugs into the pipeline. <span class="key"><i></i>Solid green: my workflow</span><span class="key help"><i></i>Dashed: Claude helps, when needed</span>';
  read.innerHTML = idle;

  const paths = WIRES.map(([a, b, k], i) => {
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', `w ${k}`); g.dataset.a = a; g.dataset.b = b;
    const p = document.createElementNS(NS, 'path'); p.id = `kw${i}`; p.setAttribute('class', 'line');
    g.appendChild(p);
    const pulses = [[i * 0.17 % 1, false]];
    pulses.forEach(([off, rev]) => {
      const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', k === 'main' ? 4 : 2.6); c.setAttribute('class', 'pulse');
      const m = document.createElementNS(NS, 'animateMotion');
      const dur = k === 'main' ? 2.6 : 3.6;
      m.setAttribute('dur', dur + 's'); m.setAttribute('repeatCount', 'indefinite'); m.setAttribute('begin', (-off * dur) + 's');
      if (rev) { m.setAttribute('keyPoints', '1;0'); m.setAttribute('keyTimes', '0;1'); m.setAttribute('calcMode', 'linear'); }
      const mp = document.createElementNS(NS, 'mpath'); mp.setAttribute('href', `#kw${i}`);
      m.appendChild(mp); c.appendChild(m); g.appendChild(c);
    });
    svg.appendChild(g);
    return { g, p, a, b, k };
  });

  // geometry: straight runs with rounded corners
  const box = el => { const q = el.classList.contains('solo') ? el.querySelector('.knode') : el, r = q.getBoundingClientRect(), f = root.getBoundingClientRect(); const l = r.left - f.left, t = r.top - f.top; return { l, t, r: l + r.width, b: t + r.height, cx: l + r.width / 2, cy: t + r.height / 2 }; };
  const line = (pts, rad = 18) => pts.map(([x, y], i) => {
    if (!i) return `M${x} ${y}`;
    if (i === pts.length - 1) return `L${x} ${y}`;
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i + 1], da = Math.hypot(x - ax, y - ay), db = Math.hypot(bx - x, by - y), r = Math.min(rad, da / 2, db / 2);
    if (r < .5) return `L${x} ${y}`;
    return `L${x - (x - ax) / da * r} ${y - (y - ay) / da * r} Q${x} ${y} ${x + (bx - x) / db * r} ${y + (by - y) / db * r}`;
  }).join(' ');
  function layout() {
    const f = root.getBoundingClientRect(), vert = matchMedia('(max-width: 1180px)').matches;
    svg.setAttribute('viewBox', `0 0 ${f.width} ${f.height}`); svg.setAttribute('width', f.width); svg.setAttribute('height', f.height);
    const G = {}; Object.entries(groups).forEach(([k, el]) => { G[k] = box(el); });
    const side = (A, B, y1 = A.cy) => { const x = (A.r + B.l) / 2; return line([[A.r, y1], [x, y1], [x, B.cy], [B.l, B.cy]]); };
    const R = f.width - 8;
    const rail = Math.min(G.g1.t, G.v.t, G.h.t) - 20, gx = (G.g1.r + G.v.l) / 2, bx = (Math.max(G.c.r, G.h.r) + G.g1.l) / 2;
    const left = k => [[G.c.l, G.c.cy], [8, G.c.cy], [8, G[k].cy], [G[k].l, G[k].cy]];
    const right = (k, dy) => [[G.h.r, G.h.cy], [R, G.h.cy], [R, G[k].cy + dy], [G[k].r, G[k].cy + dy]];
    const D = vert ? {
      'c>g1': left('g1'), 'c>b': left('b'), 'c>g2': left('g2'),
      'c>h': [[G.c.cx, G.c.b], [G.c.cx, G.h.t]],
      'h>g1': [[G.h.cx, G.h.b], [G.h.cx, G.g1.t]], 'h>v': right('v', -14), 'h>b': right('b', 14),
      'b>v': [[G.b.r, G.b.cy - 14], [R - 11, G.b.cy - 14], [R - 11, G.v.cy + 14], [G.v.r, G.v.cy + 14]]
    } : {
      'c>h': [[G.c.cx, G.c.t], [G.c.cx, G.h.b]],
      'h>g1': [[G.h.r, G.h.cy - 16], [G.g1.l, G.h.cy - 16]],
      'h>v': [[G.h.cx, G.h.t], [G.h.cx, rail], [G.v.cx, rail], [G.v.cx, G.v.t]],
      'h>b': [[G.h.cx, G.h.t], [G.h.cx, rail], [gx, rail], [gx, G.b.cy - 30], [G.b.l, G.b.cy - 30]],
      'c>g1': [[G.c.r, G.c.cy - 22], [bx, G.c.cy - 22], [bx, G.g1.cy + 26], [G.g1.l, G.g1.cy + 26]],
      'c>g2': [[G.c.r, G.c.cy + 22], [bx, G.c.cy + 22], [bx, G.g2.cy], [G.g2.l, G.g2.cy]],
      'c>b': [[G.c.r, G.b.cy], [G.b.l, G.b.cy]],
      'b>v': [[G.v.cx, G.b.t], [G.v.cx, G.v.b]]
    };
    paths.forEach(({ p, a, b }) => {
      const A = G[a], B = G[b], key = `${a}>${b}`; let d;
      if (D[key]) d = line(D[key], 14);
      else if (vert) d = line([[B.cx, A.b], [B.cx, B.t]]);
      else d = side(A, B);
      p.setAttribute('d', d);
    });
  }

  // focus a tool: light its own route from brief to output; Claude stays in the background
  let pinned = null;
  function focus(id) {
    root.classList.toggle('focus', !!id);
    root.classList.toggle('helpfocus', id === 'claude');
    const gid = id && groupOf[id], rt = gid && ROUTE[gid];
    const lit = g => gid === 'c' ? true : gid === 'h' ? ['c', 'h', 'g1', 'v', 'b'].includes(g) : gid === 'b' && (g === 'v' || g === 'ov') ? true : g === 'c' || ROUTE[g] === rt;
    paths.forEach(w => {
      const hot = id && (gid === 'h' ? w.k === 'help' : gid === 'c' && w.b === 'h' ? true : w.k === 'main' && lit(w.a) && lit(w.b));
      w.g.classList.toggle('hot', !!hot);
      w.g.classList.toggle('soft', !!id && !hot && w.k === 'help' && w.b === gid);
    });
    const helped = id && gid !== 'h' && WIRES.some(([x, y, k]) => k === 'help' && y === gid);
    Object.entries(nodes).forEach(([k, n]) => {
      n.classList.toggle('on', k === id); n.classList.toggle('near', !!id && k !== id && lit(groupOf[k]));
      n.classList.toggle('soft', k === 'claude' && !!helped);
    });
    if (!id) { read.innerHTML = idle; return; }
    const [name, role, txt, help] = TOOLS[id];
    read.innerHTML = `<span class="dot"></span><b>${name}</b><em>${role}</em>${txt}${help ? `<span class="key help"><i></i>Claude helps with ${help}, when needed</span>` : ''}`;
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

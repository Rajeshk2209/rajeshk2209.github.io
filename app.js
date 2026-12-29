// Rajesh Kanna portfolio — interactions
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.reveal').forEach(el => io.observe(el));

// hero: pen path draws itself, then the selected anchor follows the scrubber
const pen = $('#pen'), path = $('#penPath'); let len = 1;
function layoutPen() {
  const W = pen.clientWidth, H = 240;
  pen.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const d = `M -40 ${H*.85} C ${W*.17} ${H*.15}, ${W*.32} ${H*.2}, ${W*.47} ${H*.55} S ${W*.76} ${H*.95}, ${W+40} ${H*.1}`;
  path.setAttribute('d', d); $('.pen .guide').setAttribute('d', d); len = path.getTotalLength();
}
layoutPen();
path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
let drawn = 0; const t0 = performance.now();
function setAnchor(f) {
  const p = path.getPointAtLength(f * len), a = path.getPointAtLength(Math.max(0, f * len - 1)), b = path.getPointAtLength(Math.min(len, f * len + 1));
  const ang = Math.atan2(b.y - a.y, b.x - a.x), d = 90, cx = Math.cos(ang) * d, cy = Math.sin(ang) * d;
  $('#anchor').setAttribute('transform', `translate(${p.x} ${p.y})`);
  [['#h1', '#hc1', -1], ['#h2', '#hc2', 1]].forEach(([l, c, s]) => {
    $(l).setAttribute('x2', s * cx); $(l).setAttribute('y2', s * cy); $(c).setAttribute('cx', s * cx); $(c).setAttribute('cy', s * cy);
  });
}
function intro(now) {
  drawn = Math.min(1, (now - t0) / 1800); const e = 1 - Math.pow(1 - drawn, 3);
  path.style.strokeDashoffset = len * (1 - e); setAnchor(.3 * e);
  if (drawn < 1) requestAnimationFrame(intro); else enableBend();
}
// after the draw-in, fx.js bends the curve toward the pointer and the anchor rides along
function enableBend() {
  path.style.strokeDasharray = 'none';
  window.__penBase = (bx, by, k) => {
    const W = pen.clientWidth, H = 240, p = (x, y) => [x + (bx - x) * k * .55, y + (by - y) * k * .9];
    const [c1x, c1y] = p(W*.17, H*.15), [c2x, c2y] = p(W*.32, H*.2), [mx, my] = p(W*.47, H*.55), [c3x, c3y] = p(W*.76, H*.95);
    const d = `M -40 ${H*.85} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${mx} ${my} S ${c3x} ${c3y}, ${W+40} ${H*.1}`;
    queueMicrotask(() => { len = path.getTotalLength(); setAnchor(window.__af ?? .3); });
    return d;
  };
}
reduce ? (path.style.strokeDashoffset = 0, setAnchor(.3), enableBend()) : requestAnimationFrame(intro);
addEventListener('resize', () => { layoutPen(); path.style.strokeDasharray = len; path.style.strokeDashoffset = 0; setAnchor(.3); });

// timeline scrubber: move the mouse over it (or drag on touch) to scrub
const tl = $('#timeline'), ph = $('#playhead'), tc = $('#tc');
function scrub(x) {
  const r = tl.getBoundingClientRect(), f = Math.min(1, Math.max(0, (x - r.left) / r.width));
  ph.style.left = (f * 100) + '%'; window.__af = f; setAnchor(f);
  const fr = Math.round(f * 20 * 25), s = Math.floor(fr / 25), pad = n => String(n).padStart(2, '0');
  tc.textContent = `00:00:${pad(s)}:${pad(fr % 25)}`;
}
tl.addEventListener('pointermove', e => scrub(e.clientX));
tl.addEventListener('pointerdown', e => scrub(e.clientX));

// work grid
const P = window.PROJECTS || [], grid = $('#grid'), filters = $('#filters');
const cats = ['All', ...new Set(P.map(p => p.cat))];
filters.innerHTML = cats.map((c, i) => `<button role="tab" aria-selected="${i === 0}" data-c="${c}">${c}</button>`).join('');
grid.innerHTML = P.map(p => `
  <article class="card reveal${p.wide ? ' wide' : ''}" tabindex="0" data-id="${p.id}" data-c="${p.cat}" aria-label="${p.title}: open case study">
    ${p.cover ? `<picture>${p.wide ? `<source media="(min-width:1290px)" srcset="${p.wide}">` : ''}<img src="${p.cover}" alt="" loading="lazy"></picture>` : `<div class="ph-t x">${p.title}<span class="it">${p.italic}</span></div>`}
    ${p.preview ? `<video src="${p.preview}" muted loop playsinline preload="none"></video>` : ''}
    <div class="ov"><div><span class="mono">${String(p.n).padStart(2, '0')} · ${p.cat} · ${p.year}</span><b>${p.title}</b></div><span class="go" aria-hidden="true">↗</span></div>
  </article>`).join('');
$$('.card', grid).forEach(el => io.observe(el));
filters.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('button', filters).forEach(x => x.setAttribute('aria-selected', x === b));
  $$('.card', grid).forEach(c => c.classList.toggle('hide', b.dataset.c !== 'All' && c.dataset.c !== b.dataset.c));
});
// hover to play the preview clip
$$('.card', grid).forEach(c => {
  const v = $('video', c); if (!v) return;
  c.addEventListener('mouseenter', () => { v.play().then(() => c.classList.add('playing')).catch(() => {}); });
  c.addEventListener('mouseleave', () => { v.pause(); c.classList.remove('playing'); });
});

// case study dialog
const dlg = $('#case'), body = $('#caseBody');
function block(b) {
  if (b.t === 'text') return `<div class="blk"><h4>${b.h}</h4><p>${b.p}</p></div>`;
  if (b.t === 'video') return `<div class="blk ${b.ratio === '9:16' ? 'vert' : ''}">${b.label ? `<p class="lab mono">${b.label}</p>` : ''}<video src="${b.src}" ${b.poster ? `poster="${b.poster}"` : ''} controls playsinline preload="none"></video></div>`;
  if (b.t === 'img') return `<div class="blk"><img src="${b.src}" alt="${b.label || ''}" loading="lazy"></div>`;
  if (b.t === 'duo') return `<div class="blk"><div class="pair">${b.items.map(i => `<img src="${i.src}" alt="${i.label || ''}" loading="lazy">`).join('')}</div></div>`;
  if (b.t === 'gallery') return `<div class="blk">${b.label ? `<p class="lab mono">${b.label}</p>` : ''}<div class="gal">${b.items.map(i => `<figure class="${i.r || ''}"><img src="${i.src}" alt="${i.label || ''}" loading="lazy"><figcaption class="mono">${i.label || ''}</figcaption></figure>`).join('')}</div></div>`;
  if (b.t === 'tabs') return `<div class="tabs"><div class="tab-bar" role="tablist">${b.tabs.map((t, i) => `<button class="tab mono ${i ? '' : 'on'}" role="tab" data-i="${i}">${t.name}<span>${t.count || ''}</span></button>`).join('')}</div>${b.tabs.map((t, i) => `<div class="tab-pane ${i ? '' : 'on'}" data-i="${i}">${t.blocks.map(block).join('')}</div>`).join('')}</div>`;
  if (b.t === 'pair') return `<div class="blk">${b.label ? `<p class="lab mono">${b.label}</p>` : ''}<div class="pair">${b.items.map(i => `<video src="${i.src}" poster="${i.poster || ''}" controls playsinline preload="none"></video>`).join('')}</div></div>`;
  return '';
}
function openCase(id) {
  const p = P.find(x => x.id === id); if (!p) return;
  body.innerHTML = `<p class="lab mono">Case study ${String(p.n).padStart(2, '0')} · ${p.client} · ${p.year}</p>
    <h3 class="x">${p.title}<span class="it">${p.italic}</span></h3><p class="body">${p.summary}</p>
    <div class="meta"><div><span class="mono">Client</span><b>${p.client}</b></div><div><span class="mono">Role</span><b>${p.role}</b></div>${p.tools ? `<div><span class="mono">Tools</span><b>${p.tools}</b></div>` : ''}<div><span class="mono">Year</span><b>${p.year}</b></div><div><span class="mono">Type</span><b>${p.cat}</b></div></div>
    ${p.blocks.length ? p.blocks.map(block).join('') : '<div class="pending mono">Videos and slides coming soon</div>'}`;
  dlg.showModal(); dlg.scrollTop = 0; history.replaceState(null, '', '#' + id);
}
grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openCase(c.dataset.id); });
grid.addEventListener('keydown', e => { if (e.key === 'Enter') { const c = e.target.closest('.card'); if (c) openCase(c.dataset.id); } });
$('#close').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target !== dlg) return; const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close(); });
dlg.addEventListener('close', () => { $$('video', dlg).forEach(v => v.pause()); history.replaceState(null, '', location.pathname); });
if (location.hash.length > 1 && P.some(p => p.id === location.hash.slice(1))) openCase(location.hash.slice(1));

/* click anywhere on a case video to play / pause (only if the browser didn't already) */
document.addEventListener('click', e => {
  const v = e.target.closest && e.target.closest('dialog#case video');
  if (!v) return;
  const r = v.getBoundingClientRect();
  if (e.clientY > r.bottom - 48) return; // leave the control bar alone
  const was = v.paused;
  setTimeout(() => { if (v.paused === was) { was ? v.play() : v.pause(); } }, 60);
});

/* only one case video plays at a time */
document.addEventListener('play', e => {
  if (!(e.target instanceof HTMLVideoElement) || !e.target.closest('dialog#case')) return;
  document.querySelectorAll('dialog#case video').forEach(v => { if (v !== e.target && !v.paused) v.pause(); });
}, true);

/* tabs inside a case study */
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('dialog#case .tab'); if (!t) return;
  const root = t.closest('.tabs'), i = t.dataset.i;
  root.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x.dataset.i === i));
  root.querySelectorAll('.tab-pane').forEach(x => { const on = x.dataset.i === i; x.classList.toggle('on', on); if (!on) x.querySelectorAll('video').forEach(v => v.pause()); });
});

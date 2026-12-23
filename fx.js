// Motion layer: everything here reacts to the pointer or the scroll.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fine = matchMedia('(pointer: fine)').matches;
  const lerp = (a, b, t) => a + (b - a) * t;
  const M = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0, down: false };
  addEventListener('pointermove', e => { M.x = e.clientX; M.y = e.clientY; M.nx = e.clientX / innerWidth - .5; M.ny = e.clientY / innerHeight - .5; }, { passive: true });

  // ---- 1. dot field that scatters away from the cursor (canvas, behind everything)
  const cv = document.createElement('canvas'); cv.className = 'field'; document.body.prepend(cv);
  const cx = cv.getContext('2d'); let W, H, dots = [], dpr = Math.min(2, devicePixelRatio || 1);
  function size() {
    W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
    dots = []; const gap = 34 * dpr;
    for (let y = gap / 2; y < H; y += gap) for (let x = gap / 2; x < W; x += gap) dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
  }
  size(); addEventListener('resize', size);

  // ---- 2. custom cursor: dot + trailing ring with a label
  let ring, dot, lab, R = { x: M.x, y: M.y, s: 1 };
  if (fine) {
    document.documentElement.classList.add('has-cursor');
    ring = document.createElement('div'); ring.className = 'c-ring'; lab = document.createElement('span'); lab.className = 'c-lab mono'; ring.append(lab);
    dot = document.createElement('div'); dot.className = 'c-dot'; document.body.append(ring, dot);
    document.addEventListener('pointerover', e => {
      const big = e.target.closest('.card, .timeline'), btn = !big && e.target.closest('a, button, [data-cursor]');
      ring.classList.toggle('big', !!big); ring.classList.toggle('btn-on', !!btn); dot.classList.toggle('btn-on', !!btn);
      lab.textContent = big ? (big.classList.contains('card') ? 'View' : 'Scrub') : '';
    });
    addEventListener('pointerdown', () => ring.classList.add('press')); addEventListener('pointerup', () => ring.classList.remove('press'));
  }

  // ---- 3. spotlight that follows the pointer
  const spot = document.createElement('div'); spot.className = 'spot'; document.body.prepend(spot);

  // ---- 4. scroll playhead (top progress bar with timecode)
  const bar = document.createElement('div'); bar.className = 'scrollbar'; bar.innerHTML = '<i></i><b class="mono"></b>'; document.body.append(bar);
  const bi = $('i', bar), bb = $('b', bar);

  // ---- 5. hero: split the headline into letters for a wave + 3D parallax
  const h1 = null;
  const heroIn = $('.hero-in'), pen = $('#pen'), path = $('#penPath'), guide = $('.pen .guide');

  // ---- 6. magnetic buttons + tilting cards (bound when they exist)
  function bindMagnets() {
    $$('.btn, .tag, .filters button, .go').forEach(el => {
      if (el._mag) return; el._mag = 1;
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .12}px,${(e.clientY - r.top - r.height / 2) * .18 - 2}px) scale(1.08)`; });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
    $$('.card').forEach(el => {
      if (el._tilt) return; el._tilt = 1;
      const g = document.createElement('i'); g.className = 'glare'; el.append(g);
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(1100px) rotateX(${(.5 - py) * 9}deg) rotateY(${(px - .5) * 11}deg) translateY(-6px)`;
        el.style.setProperty('--gx', px * 100 + '%'); el.style.setProperty('--gy', py * 100 + '%');
        const img = $('img', el); if (img) img.style.transform = `scale(1.08) translate(${(.5 - px) * 14}px,${(.5 - py) * 14}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; const img = $('img', el); if (img) img.style.transform = ''; });
    });
  }
  bindMagnets(); new MutationObserver(bindMagnets).observe(document.body, { childList: true, subtree: true });

  // ---- 7. marquee speed follows scroll velocity
  const mq = $('.mq'); let mqX = 0, lastY = scrollY, vel = 0;

  // ---- main loop
  let t = 0;
  function frame() {
    t += 1;
    const sy = scrollY, dv = sy - lastY; lastY = sy; vel = lerp(vel, dv, .1);

    // dots
    cx.clearRect(0, 0, W, H);
    const mx = M.x * dpr, my = M.y * dpr, rad = 150 * dpr;
    cx.fillStyle = 'rgba(169,193,211,.22)';
    for (const d of dots) {
      const dx = d.x - mx, dy = d.y - my, dist = Math.hypot(dx, dy);
      if (dist < rad) { const f = (1 - dist / rad) * 2.6; d.vx += dx / (dist || 1) * f; d.vy += dy / (dist || 1) * f; }
      d.vx += (d.ox - d.x) * .04; d.vy += (d.oy - d.y) * .04; d.vx *= .82; d.vy *= .82; d.x += d.vx; d.y += d.vy;
      const near = dist < rad * 1.3;
      if (near) { cx.fillStyle = `rgba(61,255,138,${.15 + (1 - dist / (rad * 1.3)) * .75})`; cx.fillRect(d.x - 1.6 * dpr, d.y - 1.6 * dpr, 3.2 * dpr, 3.2 * dpr); cx.fillStyle = 'rgba(169,193,211,.22)'; }
      else cx.fillRect(d.x - dpr, d.y - dpr, 2 * dpr, 2 * dpr);
    }

    // cursor
    if (ring) {
      R.x = lerp(R.x, M.x, .16); R.y = lerp(R.y, M.y, .16);
      ring.style.transform = `translate(${R.x}px,${R.y}px)`; dot.style.transform = `translate(${M.x}px,${M.y}px)`;
    }
    spot.style.transform = `translate(${M.x - 450}px,${M.y - 450}px)`;

    // scroll playhead
    const max = document.documentElement.scrollHeight - innerHeight, f = max > 0 ? sy / max : 0;
    bi.style.width = f * 100 + '%'; const fr = Math.round(f * 90 * 25), pad = n => String(n).padStart(2, '0');
    bb.textContent = `00:${pad(Math.floor(fr / 1500))}:${pad(Math.floor(fr / 25) % 60)}:${pad(fr % 25)}`; bb.style.left = `calc(${f * 100}% - ${f * 110}px)`;

    // hero parallax + curve bending toward the pointer
    const hero = $('.hero');
    if (hero && sy < hero.offsetHeight) {
      if (pen && path && window.__penBase) {
        const r = pen.getBoundingClientRect(), Wd = r.width, Hd = r.height, px = M.x - r.left, py = M.y - r.top;
        const pull = Math.max(0, 1 - Math.hypot(px - Wd / 2, py - Hd / 2) / (Wd * .8));
        window.__bend = { x: lerp(window.__bend?.x || px, px, .12), y: lerp(window.__bend?.y || py, Math.min(Hd * 1.4, Math.max(-Hd * .6, py)), .12), k: pull };
        const b = window.__bend, d = window.__penBase(b.x, b.y, b.k);
        path.setAttribute('d', d); guide.setAttribute('d', d);
      }
    }

    // marquee
    if (mq) { mqX -= .6 + Math.abs(vel) * .35; const w = mq.scrollWidth / 2; if (-mqX > w) mqX += w; mq.style.transform = `translateX(${mqX}px) skewX(${Math.max(-12, Math.min(12, -vel * .4))}deg)`; }

    // section headings drift with scroll
    if (innerWidth > 760) $$('.sec h2').forEach(h => { const r = h.getBoundingClientRect(); const k = (r.top - innerHeight / 2) / innerHeight; h.style.transform = `translateX(${k * -40}px)`; }); else $$('.sec h2').forEach(h => { h.style.transform = ''; });

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

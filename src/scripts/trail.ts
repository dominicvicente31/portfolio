// Water ripples in the background. Every 0.8–1.4s a small, faint ripple forms at a
// random spot, like drops on a still pond. Each click (or tap) sends soft green rings
// out from the pointer until they reach the farthest corner of the viewport, carrying
// twinkling dust with them. Everything fades slowly and nothing persists.
// Off when the visitor prefers reduced motion.
const canvas = document.querySelector<HTMLCanvasElement>('.trail');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas && !reducedMotion) {
  const ctx = canvas.getContext('2d')!;
  const dark = matchMedia('(prefers-color-scheme: dark)');

  const MAX_RINGS = 30;
  const MAX_DUST = 600;

  type RGB = [number, number, number];
  // A ring expands from (x, y) to `reach` over `life` ms; `born` may be in the future (staggered waves).
  interface Ring { x: number; y: number; born: number; life: number; reach: number; alpha: number; width: number }
  // Dust rides outward with the ripple: it sits at `frac` of the ring's radius along `angle`.
  interface Dust { x: number; y: number; born: number; life: number; reach: number; angle: number; frac: number; wobble: number; size: number; star: boolean; phase: number; tint: number }

  let rings: Ring[] = [];
  let dust: Dust[] = [];
  let running = false;

  // Greens pulled from the accent token so the effect follows theme changes.
  let palette: RGB[] = [];
  const readPalette = () => {
    const hex = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    const n = parseInt(hex.replace('#', ''), 16);
    const accent: RGB = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    const tint = (by: number) => accent.map((v) => Math.round(v + (255 - v) * by)) as RGB;
    palette = [accent, tint(0.35), tint(0.65)];
    deep = accent.map((v) => Math.round(v * 0.72)) as RGB; // darker green for rings on light backgrounds
  };
  let deep: RGB = [0, 0, 0];
  const rgba = ([r, g, b]: RGB, a: number) => `rgba(${r},${g},${b},${a})`;

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 3) // stays sharp when zoomed in;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  // Ripples decelerate as they spread, like water.
  const spread = (t: number) => 1 - Math.pow(1 - t, 1.8);
  // Quick fade-in, then a long, even fade-out.
  const envelope = (p: number) => (p <= 0 ? 0 : Math.min(1, p / 0.05) * Math.pow(1 - p, 1.3));

  const WAVES = [
    { delay: 0, alpha: 0.48, width: 1.9, scale: 1 },
    { delay: 260, alpha: 0.32, width: 1.5, scale: 0.92 },
    { delay: 560, alpha: 0.2, width: 1.1, scale: 0.84 },
  ];

  // One ripple: up to three staggered rings plus dust riding outward with them.
  // `intensity` scales ring opacity; `waves` and `specks` set how busy it is.
  function ripple(x: number, y: number, reach: number, intensity: number, waves: number, specks: number, life: number) {
    const now = performance.now();
    for (const w of WAVES.slice(0, waves)) {
      if (rings.length >= MAX_RINGS) rings.shift();
      rings.push({ x, y, born: now + w.delay, life, reach: reach * w.scale, alpha: w.alpha * intensity, width: w.width });
    }

    for (let i = 0; i < specks && dust.length < MAX_DUST; i++) {
      dust.push({
        x,
        y,
        born: now + Math.random() * 300,
        life: life * (0.85 + Math.random() * 0.35),
        reach,
        angle: Math.random() * Math.PI * 2,
        frac: 0.35 + Math.random() * 0.65, // some lag behind the front, so it disperses
        wobble: (Math.random() - 0.5) * 0.25,
        size: 0.5 + Math.random() * 1.3,
        star: Math.random() < 0.3,
        phase: Math.random() * Math.PI * 2,
        tint: Math.floor(Math.random() * 3),
      });
    }
    wake();
  }

  function drawStar(x: number, y: number, r: number) {
    ctx.beginPath();
    ctx.moveTo(x, y - r * 2.4);
    ctx.quadraticCurveTo(x, y, x + r * 2.4, y);
    ctx.quadraticCurveTo(x, y, x, y + r * 2.4);
    ctx.quadraticCurveTo(x, y, x - r * 2.4, y);
    ctx.quadraticCurveTo(x, y, x, y - r * 2.4);
    ctx.fill();
  }

  function frame(now: number) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalCompositeOperation = dark.matches ? 'lighter' : 'source-over';
    const boost = dark.matches ? 1.2 : 1;

    rings = rings.filter((r) => now - r.born < r.life);
    for (const r of rings) {
      const p = (now - r.born) / r.life;
      const a = r.alpha * boost * envelope(p);
      if (a < 0.003) continue;
      ctx.strokeStyle = rgba(dark.matches ? palette[0] : deep, a);
      ctx.lineWidth = r.width * (1 - 0.5 * p);
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.reach * spread(p), 0, Math.PI * 2);
      ctx.stroke();
    }

    dust = dust.filter((d) => now - d.born < d.life);
    for (const d of dust) {
      const p = (now - d.born) / d.life;
      if (p <= 0) continue;
      const radius = d.reach * spread(p) * d.frac;
      const angle = d.angle + d.wobble * p;
      const x = d.x + Math.cos(angle) * radius;
      const y = d.y + Math.sin(angle) * radius;
      const twinkle = 0.6 + 0.4 * Math.sin(now * 0.006 + d.phase);
      ctx.fillStyle = rgba(palette[d.tint], 0.7 * boost * envelope(p) * twinkle);
      if (d.star) drawStar(x, y, d.size * 0.9 + 0.3);
      else {
        ctx.beginPath();
        ctx.arc(x, y, d.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (rings.length || dust.length) requestAnimationFrame(frame);
    else {
      running = false;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
    }
  }

  function wake() {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  // Click / tap: a full ripple that reaches every edge of the screen. Rate-limited so it
  // stays special: mouse clicks at most every 250ms, touch at most once per second, and never
  // more than 4 click ripples alive at once.
  const CLICK_LIFE = 4200;
  const MAX_CLICK_RIPPLES = 4;
  let clicks: number[] = [];
  const splashAt = (x: number, y: number, cooldown: number) => {
    const now = performance.now();
    clicks = clicks.filter((t) => now - t < CLICK_LIFE);
    if (clicks.length >= MAX_CLICK_RIPPLES || (clicks.length && now - clicks[clicks.length - 1] < cooldown)) return;
    clicks.push(now);
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    ripple(x, y, reach, 1, 3, 90, CLICK_LIFE);
  };

  // Mouse: ripple as soon as the button goes down.
  addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'mouse') splashAt(e.clientX, e.clientY, 250);
    },
    { passive: true },
  );
  // Touch / pen: only on a real tap. `click` doesn't fire when a touch turns into a scroll
  // or swipe, so scrolling the page no longer sets off ripples.
  addEventListener(
    'click',
    (e) => {
      const type = (e as PointerEvent).pointerType;
      if (e.detail === 0 || !type || type === 'mouse') return; // keyboard-activated or mouse (handled above)
      splashAt(e.clientX, e.clientY, 1000);
    },
    { passive: true },
  );

  // Splashes from other scripts (the frog): detail = { x, y, reach } in viewport coords.
  addEventListener('water:splash', (e) => {
    const { x, y, reach } = (e as CustomEvent<{ x: number; y: number; reach: number }>).detail;
    ripple(x, y, reach, 0.9, 2, 14, 3200);
  });

  // Ambient: every 0.8–1.4s a small, faint ripple forms somewhere on screen, like
  // drops on a still pond. Skipped while the tab is hidden.
  const ambient = () => {
    if (!document.hidden) {
      ripple(
        Math.random() * innerWidth,
        Math.random() * innerHeight,
        110 + Math.random() * 190,
        0.5 + Math.random() * 0.25,
        Math.random() < 0.5 ? 1 : 2,
        6 + Math.floor(Math.random() * 8),
        3600 + Math.random() * 1400,
      );
    }
    setTimeout(ambient, 800 + Math.random() * 600);
  };
  setTimeout(ambient, 1200);

  readPalette();
  resize();
  addEventListener('resize', resize);
  dark.addEventListener('change', readPalette);
}

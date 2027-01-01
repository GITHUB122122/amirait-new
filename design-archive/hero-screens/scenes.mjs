/* The block scenes shown on the homepage hero screens, traced as single stills.
   shade() returns a lit picture, drawing() the same scene as blue lines on nothing. */
const C = { blue: '#1746f5', ink: '#26282c', ivory: '#f2eee5', stone: '#d9d2c5', sage: '#c3ccb8', clay: '#e3c9b6', slate: '#b9c3cd', white: '#fbfaf7' };
const lin = (h) => [1, 3, 5].map((i) => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
const norm = (v) => { const l = Math.hypot(...v); return v.map((n) => n / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

function build(name) {
  const s = { boxes: [], icons: [], ground: null, sky: null, fog: null, sun: [-0.8, 0.75, 0.35], sunK: 1.45, skyK: 0.62, pan: [0, 0] };
  let at = [0, 0, 0], turn = 0;
  const box = (x, y, z, w, h, d, c, r = 0.05, glow = 0) => {
    const cs = Math.cos(turn), sn = Math.sin(turn);
    s.boxes.push({ x: at[0] + x * cs + z * sn, y: at[1] + y + h / 2, z: at[2] - x * sn + z * cs, a: w / 2, b: h / 2, c: d / 2, cs, sn, col: lin(c), r: Math.min(r, w / 3, h / 3, d / 3), glow });
  };
  const group = (p, t, fn) => { at = p; turn = t; fn(); at = [0, 0, 0]; turn = 0; };
  // The Amirait mark: a blue cube with its edges drawn in white
  const mark = (x, y, z, w, t = 0) => group([x, y, z], t, () => {
    box(0, 0, 0, w, w, w, C.blue, 0.01, 0.1);
    const e = w * 0.085, a = w / 2;
    for (const i of [-1, 1]) for (const j of [-1, 1]) {
      box(i * a, -e / 2, j * a, e, w + e, e, C.white, 0.02, 0.12);
      box(0, (i > 0 ? w : 0) - e / 2, j * a, w, e, e, C.white, 0.02, 0.12);
      box(j * a, (i > 0 ? w : 0) - e / 2, 0, e, e, w, C.white, 0.02, 0.12);
    }
  });
  if (name === 'main') {
    // A Himalayan valley built from blocks, with a path leading to the mark
    const N = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
    const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (N(i, j) * (1 - u) + N(i + 1, j) * u) * (1 - v) + (N(i, j + 1) * (1 - u) + N(i + 1, j + 1) * u) * v; };
    const ridge = (x, y) => { let a = 0, k = 1; for (let o = 0; o < 4; o++) { a += (1 - Math.abs(noise(x, y) * 2 - 1)) * k; x *= 2.03; y *= 2.03; k *= 0.48; } return a / 1.9; };
    const G = { x0: -64, z0: -52, nx: 129, nz: 62, h: [], col: [], glow: [], max: 0 };
    for (let k = 0; k < G.nz; k++) for (let n = 0; n < G.nx; n++) {
      const x = G.x0 + n, z = G.z0 + k, j = 9 - z, bend = Math.round(Math.sin(j * 0.15) * 1.7);
      const side = Math.abs(x + bend) / (6 + j * 0.3), wall = Math.min(1, Math.max(0, side - 0.5) * 0.62), peak = ridge(x * 0.075 + 9, z * 0.075 + 4);
      let h = 0.3 + wall * (1.5 + 44 * Math.max(0, peak - 0.42) ** 1.35) + Math.max(0, j / 60 - 0.6) * 38 * Math.max(0, ridge(x * 0.09 + 3, z * 0.09) - 0.35);
      h = Math.max(0.3, Math.round(h * 2) / 2);
      const path = Math.abs(x + bend) < 0.6 && h < 1, t = N(n, k), lit = path || (N(n * 3, k * 7) > 0.988 && h > 1.4 && h < 8);
      G.h.push(h); G.max = Math.max(G.max, h); G.glow.push(lit ? 0.16 : 0);
      G.col.push(lin(lit ? C.blue : h > 6.5 + t * 2 ? '#f7f4ee' : h > 4 ? (t > 0.5 ? '#77869b' : '#8b98a9') : h > 1 ? (t > 0.45 ? '#9dab92' : '#b8b09d') : (t > 0.5 ? '#cbc2b1' : '#d8d0c0')));
    }
    s.grid = G; mark(0, 0.62, -3, 2.5, Math.PI / 4);
    s.cam = [[0.6, 7.2, 19], [0, 5.2, -14], 34]; s.pan = [0, 40]; s.sun = [-0.72, 0.8, 0.45]; s.sunK = 1.7; s.sky = ['#172744', '#385079', '#8fa3bd']; s.fog = [lin('#7f94b2'), 30, 100];
  }
  if (name === 'web') {
    // A website, an app and a rising campaign, set out as blocks
    s.ground = lin('#e6d8cb');
    box(0, 0, 0, 9, 0.34, 6.2, C.white, 0.06);
    box(0, 0.34, -2.72, 9, 0.12, 0.72, C.ink); [0, 1, 2].forEach((i) => box(-4.1 + i * 0.36, 0.46, -2.72, 0.2, 0.06, 0.2, i ? C.stone : C.blue, 0.02));
    box(0.9, 0.34, -1.02, 6.8, 0.55, 2.3, C.blue);
    box(-0.9, 0.89, -1.35, 2.5, 0.16, 0.32, C.white); box(-1.25, 0.89, -0.8, 1.8, 0.16, 0.32, C.white); box(2.9, 0.89, -1.02, 1.7, 0.75, 1.5, C.ivory);
    box(-3.55, 0.34, 0.35, 1.3, 0.2, 5, C.stone); [0, 1, 2, 3].forEach((i) => box(-3.55, 0.54, -1.5 + i * 0.75, 0.86, 0.12, 0.24, i ? '#8f8b81' : C.blue));
    box(-1.4, 0.34, 1.55, 2.1, 0.75, 2, C.sage); box(0.95, 0.34, 1.55, 2.1, 0.42, 2, C.clay); box(3.3, 0.34, 1.55, 2.1, 1.05, 2, C.slate);
    group([6.8, 0, 1.6], -0.16, () => {
      box(0, 0, 0, 2.9, 0.4, 5.4, C.ink, 0.08); box(0, 0.4, 0, 2.55, 0.06, 5, C.white, 0.02); box(0, 0.46, -1.45, 2.1, 0.5, 1.5, C.blue);
      box(-0.56, 0.46, 0.15, 0.98, 0.7, 1.1, C.sage); box(0.56, 0.46, 0.15, 0.98, 0.35, 1.1, C.slate); box(0, 0.46, 1.15, 2.1, 0.14, 0.3, C.ink); box(0, 0.46, 1.65, 2.1, 0.14, 0.3, C.stone);
    });
    [0.7, 1.35, 2.1, 3.1, 4.3].forEach((h, i) => box(1.3 + i * 1.28, 0, -5.3, 1, h, 1, i === 4 ? C.blue : [C.ivory, C.sage, C.slate, C.white][i]));
    s.cam = [[-9.5, 15.5, 20], [-1.6, 0, -1.2], 27.5]; s.pan = [-5, 95]; s.sun = [-0.75, 0.85, 0.1]; s.sunK = 1.2; s.skyK = 0.5;
  }
  if (name === 'ai') {
    // The core and the tools it connects
    s.ground = lin('#232833');
    const node = (x, z, w, h, c, d, dark) => { box(x, 0, z, w, h, w, c, 0.06); s.icons.push([x, h, z, w * 0.72, d, dark]); };
    const run = (a, b, c, d) => box((a + c) / 2, 0, (b + d) / 2, Math.abs(c - a) + 0.13, 0.07, Math.abs(d - b) + 0.13, '#3d6bff', 0.02, 1.3);
    [[7.1, 0.16, '#303644'], [5.6, 0.42, '#414857'], [4.2, 0.7, C.ivory]].forEach(([w, h, c]) => box(1.5, 0, 0.2, w, h, w, c, 0.06));
    mark(1.5, 0.8, 0.2, 2.5);
    run(1.5, -3.3, 1.5, -6.2); run(1.5, -6.2, -2.6, -6.2); run(5, 0.2, 8.4, 0.2); run(8.4, 0.2, 8.4, -4.2); run(5, 2, 7.6, 2); run(7.6, 2, 7.6, 5.1); run(-2, 0.2, -5, 0.2); run(-5, 0.2, -5, 2.6); run(1.5, 3.7, 1.5, 6.4);
    node(-3.4, -6.2, 2, 1.1, C.ivory, [[4, 5, 20, 5, 20, 16, 11, 16, 7, 20, 7, 16, 4, 16, 4, 5], [8, 10.5, 16, 10.5]]); node(8.4, -5, 2, 1.7, C.sage, [[5, 19, 5, 12], [12, 19, 12, 5], [19, 19, 19, 9]]);
    node(7.6, 5.4, 2, 0.8, C.clay, [[3.5, 6, 20.5, 6, 20.5, 18, 3.5, 18, 3.5, 6], [4, 7, 12, 13, 20, 7]]); node(-5, 3.4, 2, 1.4, C.slate, [[6, 3, 14, 3, 18, 7, 18, 21, 6, 21, 6, 3], [9, 11, 15, 11], [9, 15, 15, 15]]);
    node(1.5, 6.9, 1.7, 0.5, C.blue, [[5, 12, 10, 17, 19, 7]], true);
    s.cam = [[-11.5, 17.5, 21], [-1.6, 0, -2.2], 33]; s.pan = [70, 75]; s.sun = [-0.7, 0.8, 0.12]; s.sunK = 1.55;
  }
  if (name === 'phone-a') {
    s.ground = lin('#eee9df'); [[1.3, C.slate], [2.2, C.sage], [3.4, C.blue]].forEach(([h, c], i) => box(-1.5 + i * 1.5, 0, 0, 1.28, h, 1.28, c));
    s.cam = [[-5.6, 9.5, 13], [0.1, 1.6, 0], 34]; s.pan = [0, 520]; s.sunK = 1.25; s.skyK = 0.5;
  }
  if (name === 'phone-b') { s.ground = lin('#1746f5'); box(0, 0, 0, 3.6, 0.35, 3.6, '#3a64ff', 0.05); mark(0, 0.42, 0, 2.1); s.cam = [[-6, 6.6, 9.5], [0, 1.35, 0], 34]; s.sunK = 1.6; }
  s.sun = norm(s.sun); return s;
}

/* Nearest hit along a ray, or with `any` whether something is in the way */
const hit = { t: 0, n: [0, 0, 0], o: null, i: -1 };
function boxHit(b, ox, oy, oz, dx, dy, dz, far, any) {
  let x = ox - b.x, z = oz - b.z, u = dx, w = dz; const y = oy - b.y;
  if (b.sn) { const q = x * b.cs - z * b.sn; z = x * b.sn + z * b.cs; x = q; const e = u * b.cs - w * b.sn; w = u * b.sn + w * b.cs; u = e; }
  const ix = 1 / (u || 1e-12), iy = 1 / (dy || 1e-12), iz = 1 / (w || 1e-12);
  const ax = (-Math.sign(ix) * b.a - x) * ix, ay = (-Math.sign(iy) * b.b - y) * iy, az = (-Math.sign(iz) * b.c - z) * iz;
  const near = Math.max(ax, ay, az), out = Math.min((Math.sign(ix) * b.a - x) * ix, (Math.sign(iy) * b.b - y) * iy, (Math.sign(iz) * b.c - z) * iz);
  if (near > out || near < 1e-4 || near >= far) return 0;
  if (any) return near;
  // Bend the surface a little near its edges, so they catch the light like real blocks
  const p = [x + u * near, y + dy * near, z + w * near], half = [b.a, b.b, b.c], n = [0, 0, 0], k = near === ax ? 0 : near === ay ? 1 : 2;
  for (let i = 0; i < 3; i++) n[i] = i === k ? -Math.sign([u, dy, w][i]) : Math.max(0, (Math.abs(p[i]) - half[i] + b.r) / b.r) * 0.8 * Math.sign(p[i]);
  const l = Math.hypot(...n); hit.n[0] = (n[0] * b.cs + n[2] * b.sn) / l; hit.n[1] = n[1] / l; hit.n[2] = (-n[0] * b.sn + n[2] * b.cs) / l;
  return near;
}
const col = { x: 0, y: 0, z: 0, a: 0.485, b: 0, c: 0.485, cs: 1, sn: 0, r: 0.03 };
function trace(s, ox, oy, oz, dx, dy, dz, far, any) {
  let best = far, found = false;
  for (const b of s.boxes) { const t = boxHit(b, ox, oy, oz, dx, dy, dz, best, any); if (t) { if (any) return true; best = t; found = true; hit.t = t; hit.o = b; } }
  if (s.ground && dy < 0) { const t = -oy / dy; if (t > 1e-4 && t < best) { if (any) return true; best = t; found = true; hit.t = t; hit.o = s; hit.n[0] = hit.n[2] = 0; hit.n[1] = 1; } }
  const G = s.grid;
  if (G) {
    // Walk the grid cell by cell
    let t = 0; const lx = G.x0 - 0.5, lz = G.z0 - 0.5;
    if (oz > lz + G.nz) { if (dz >= 0) return found; t = (lz + G.nz - 1e-4 - oz) / dz; }
    if (oy + dy * t > G.max && dy < 0) t = Math.max(t, (G.max - oy) / dy);
    const sx = dx > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1; let cx = Math.floor(ox + dx * t - lx), cz = Math.floor(oz + dz * t - lz);
    const ddx = Math.abs(1 / (dx || 1e-12)), ddz = Math.abs(1 / (dz || 1e-12));
    let tx = (lx + cx + (sx > 0 ? 1 : 0) - ox) / (dx || 1e-12), tz = (lz + cz + (sz > 0 ? 1 : 0) - oz) / (dz || 1e-12);
    if (tx < 0) tx = 1e9; if (tz < 0) tz = 1e9;
    while (t < best) {
      if (cz < 0 || cz >= G.nz || cx < 0 || cx >= G.nx || (dy > 0 && oy + dy * t > G.max)) break;
      const i = cz * G.nx + cx, h = G.h[i];
      if (Math.min(oy + dy * t, oy + dy * Math.min(tx, tz)) <= h + 1e-6) { col.x = G.x0 + cx; col.z = G.z0 + cz; col.y = col.b = h / 2; const q = boxHit(col, ox, oy, oz, dx, dy, dz, best, any); if (q) { if (any) return true; hit.t = q; hit.o = G; hit.i = i; return true; } }
      if (tx < tz) { t = tx; tx += ddx; cx += sx; } else { t = tz; tz += ddz; cz += sz; }
    }
  }
  return found;
}
function camera(s, W, H) {
  const [p, to, fov] = s.cam, f = norm(to.map((v, i) => v - p[i])), r = norm(cross(f, [0, 1, 0])), u = cross(r, f), k = Math.tan((fov * Math.PI) / 360);
  const X = (s.pan[0] * W) / (H > W ? 780 : 1800), Y = (s.pan[1] * H) / (H > W ? 1560 : 1000);
  return { p, ray: (x, y) => { x -= X; y -= Y; const a = ((2 * x) / W - 1) * k * (W / H), b = (1 - (2 * y) / H) * k; return norm([0, 1, 2].map((i) => f[i] + r[i] * a + u[i] * b)); },
    put: (q) => { const d = q.map((v, i) => v - p[i]), dot = (v) => d[0] * v[0] + d[1] * v[1] + d[2] * v[2], z = dot(f); return [((dot(r) / z / k / (W / H) + 1) * W) / 2 + X, ((1 - dot(u) / z / k) * H) / 2 + Y, z]; } };
}
const iconPaths = (s, cam) => s.icons.map(([x, y, z, w, d, dark]) => d.map((l) => { let a = ''; for (let i = 0; i < l.length; i += 2) { const [u, v] = cam.put([x + (l[i] / 24 - 0.5) * w, y, z + (l[i + 1] / 24 - 0.5) * w]); a += `${i ? 'L' : 'M'}${u.toFixed(1)} ${v.toFixed(1)}`; } return `<path d="${a}" stroke="${dark ? '#fff' : C.ink}"/>`; }).join('')).join('');

export function shade(name, W, H) {
  const s = build(name), cam = camera(s, W, H), px = Buffer.alloc(W * H * 3), sky = s.sky?.map(lin), warm = lin('#fff0da'), cool = lin('#dce7f6');
  const A = 2, K = 4; let seed = 1; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let R = 0, Gn = 0, B = 0;
    const jit = rnd();
    for (let a = 0; a < A * A; a++) {
      const d = cam.ray(x + ((a % A) + 0.5) / A, y + (Math.floor(a / A) + 0.5) / A);
      let c;
      if (!trace(s, ...cam.p, ...d, 1e6, false)) {
        const v = Math.max(0, Math.min(1, 1 - (y / H) * 1.75)), m = (p, q, t) => p.map((n, i) => n + (q[i] - n) * t), e = (t) => t * t * (3 - 2 * t);
        c = sky ? m(m(sky[2], sky[1], e(Math.min(1, v * 2))), sky[0], e(v)) : [0, 0, 0];
      } else {
        const t = hit.t, o = hit.o, n = [...hit.n], al = o === s ? s.ground : o === s.grid ? o.col[hit.i] : o.col, gl = o === s ? 0 : o === s.grid ? o.glow[hit.i] : o.glow;
        const p = [0, 1, 2].map((i) => cam.p[i] + d[i] * t + n[i] * 0.004);
        const q = s.sun.map((v, i) => v + ((((a + rnd()) / 4 + i * 0.25 + jit) % 1) - 0.5) * 0.022), L = norm(q), nl = n[0] * L[0] + n[1] * L[1] + n[2] * L[2];
        const sun = nl > 0 && !trace(s, ...p, ...L, 200, true) ? nl * s.sunK : 0;
        let open = 0;
        for (let k = 0; k < K; k++) {
          const u = (a * K + k + jit) / (A * A * K), f = 6.28318 * (((a * K + k) * 0.618034 + jit * 7.13) % 1), z = 2 * u - 1, r = Math.sqrt(1 - z * z);
          const w = norm([n[0] + r * Math.cos(f), n[1] + z, n[2] + r * Math.sin(f)]);
          if (!trace(s, ...p, ...w, 9, true)) open += 0.55 + 0.45 * Math.max(0, w[1]);
        }
        open = (open / K) * s.skyK;
        c = al.map((v, i) => v * (sun * warm[i] + open * cool[i] + 0.1 + gl));
        if (s.fog) { const g = Math.max(0, Math.min(0.92, (t - s.fog[1]) / (s.fog[2] - s.fog[1]))); c = c.map((v, i) => v + (s.fog[0][i] - v) * g); }
      }
      R += c[0]; Gn += c[1]; B += c[2];
    }
    const i = (y * W + x) * 3;
    [R, Gn, B].forEach((v, k) => { v /= A * A; v = (v * (1 + v * 0.14)) / (1 + v * 0.42); v = v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055; px[i + k] = Math.max(0, Math.min(255, v * 255 + (rnd() - 0.5))); });
  }
  return { px, over: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${iconPaths(s, cam)}</g></svg>` };
}

export function drawing(name, W, H) {
  const s = build(name), cam = camera(s, W, H), soft = [], bold = [];
  const seen = (q) => { const d = q.map((v, i) => v - cam.p[i]), l = Math.hypot(...d); return !trace(s, ...cam.p, ...d.map((v) => v / l), l - 0.03, true); };
  const edges = (b, to) => {
    const at = (i, j, k) => { const x = i * b.a, z = k * b.c; return [b.x + x * b.cs + z * b.sn, b.y + j * b.b, b.z - x * b.sn + z * b.cs]; };
    const v = [-1, 1], E = []; for (const i of v) for (const j of v) E.push([at(-1, i, j), at(1, i, j)], [at(i, -1, j), at(i, 1, j)], [at(i, j, -1), at(i, j, 1)]);
    for (const [p, q] of E) {
      const P = cam.put(p), Q = cam.put(q); if (P[2] < 0.5 || Q[2] < 0.5 || Math.max(P[0], Q[0]) < 0 || Math.min(P[0], Q[0]) > W || Math.min(P[1], Q[1]) > H) continue;
      const n = Math.max(2, Math.min(60, Math.ceil(Math.hypot(P[0] - Q[0], P[1] - Q[1]) / 7))); let from = null, last = null;
      for (let i = 0; i <= n; i++) { const m = p.map((c, a) => c + ((q[a] - c) * i) / n), on = seen(m); if (on) { last = cam.put(m); from ??= last; } if ((!on || i === n) && from) { if (from !== last) to.push(`M${from[0].toFixed(1)} ${from[1].toFixed(1)}L${last[0].toFixed(1)} ${last[1].toFixed(1)}`); from = null; } }
    }
  };
  for (const b of s.boxes) edges(b, bold);
  if (s.grid) s.grid.h.forEach((h, i) => { const G = s.grid, z = G.z0 + Math.floor(i / G.nx); if (z > -44) edges({ x: G.x0 + (i % G.nx), z, y: h / 2, b: h / 2, a: 0.485, c: 0.485, cs: 1, sn: 0 }, G.glow[i] ? bold : soft); });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><g fill="none" stroke="${C.blue}" stroke-width="1.8" stroke-linecap="round"><path opacity=".34" d="${soft.join('')}"/><path opacity=".78" d="${bold.join('')}"/></g><g fill="none" stroke-width="3">${iconPaths(s, cam).replace(/stroke="#\w+"/g, `stroke="${C.blue}"`)}</g></svg>`;
}

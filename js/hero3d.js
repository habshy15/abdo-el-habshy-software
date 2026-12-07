/* Interactive 3D hero — phone, laptop and floating app icons (procedural, no models) */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const PALETTE = ["#8b6cff", "#22d3ee", "#ff5ca8", "#ffb547", "#34d399", "#4f8cff", "#b04dff", "#ff7a59"];

/* ---------- canvas helpers ---------- */
function canvasTex(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function rr(x, X, Y, w, h, r) {
  x.beginPath();
  x.moveTo(X + r, Y);
  x.arcTo(X + w, Y, X + w, Y + h, r);
  x.arcTo(X + w, Y + h, X, Y + h, r);
  x.arcTo(X, Y + h, X, Y, r);
  x.arcTo(X, Y, X + w, Y, r);
  x.closePath();
}

// simple white glyphs drawn inside a box (cx, cy, size s)
const GLYPHS = {
  play(x, cx, cy, s) { x.beginPath(); x.moveTo(cx - s * .28, cy - s * .36); x.lineTo(cx + s * .38, cy); x.lineTo(cx - s * .28, cy + s * .36); x.closePath(); x.fill(); },
  chat(x, cx, cy, s) { rr(x, cx - s * .4, cy - s * .32, s * .8, s * .56, s * .18); x.fill(); x.beginPath(); x.moveTo(cx - s * .2, cy + s * .2); x.lineTo(cx - s * .3, cy + s * .42); x.lineTo(cx, cy + s * .22); x.fill(); },
  star(x, cx, cy, s) { x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? s * .18 : s * .42, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } x.closePath(); x.fill(); },
  heart(x, cx, cy, s) { x.beginPath(); x.moveTo(cx, cy + s * .36); x.bezierCurveTo(cx - s * .55, cy, cx - s * .32, cy - s * .45, cx, cy - s * .16); x.bezierCurveTo(cx + s * .32, cy - s * .45, cx + s * .55, cy, cx, cy + s * .36); x.fill(); },
  bolt(x, cx, cy, s) { x.beginPath(); x.moveTo(cx + s * .08, cy - s * .44); x.lineTo(cx - s * .26, cy + s * .06); x.lineTo(cx - s * .02, cy + s * .06); x.lineTo(cx - s * .1, cy + s * .44); x.lineTo(cx + s * .26, cy - s * .08); x.lineTo(cx + s * .02, cy - s * .08); x.closePath(); x.fill(); },
  grid(x, cx, cy, s) { const q = s * .3, g = s * .08; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([i, j]) => { rr(x, cx + (i < 0 ? -q - g / 2 : g / 2), cy + (j < 0 ? -q - g / 2 : g / 2), q, q, q * .28); x.fill(); }); },
  camera(x, cx, cy, s) { rr(x, cx - s * .4, cy - s * .24, s * .8, s * .52, s * .12); x.fill(); x.save(); x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(cx, cy + s * .02, s * .16, 0, 7); x.fill(); x.restore(); x.beginPath(); x.arc(cx, cy + s * .02, s * .09, 0, 7); x.fill(); },
  music(x, cx, cy, s) { x.beginPath(); x.ellipse(cx - s * .14, cy + s * .26, s * .14, s * .11, -.4, 0, 7); x.fill(); x.fillRect(cx - s * .02, cy - s * .4, s * .07, s * .66); x.beginPath(); x.moveTo(cx - s * .02, cy - s * .4); x.quadraticCurveTo(cx + s * .3, cy - s * .3, cx + s * .26, cy - s * .04); x.quadraticCurveTo(cx + s * .18, cy - s * .2, cx + s * .05, cy - s * .2); x.fill(); },
};
const GLYPH_KEYS = Object.keys(GLYPHS);

function drawIcon(x, X, Y, s, color, glyph) {
  const g = x.createLinearGradient(X, Y, X + s, Y + s);
  g.addColorStop(0, color); g.addColorStop(1, shade(color, -0.35));
  x.fillStyle = g; rr(x, X, Y, s, s, s * .26); x.fill();
  x.fillStyle = "rgba(255,255,255,.95)";
  GLYPHS[glyph](x, X + s / 2, Y + s / 2, s * .62);
}
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v + (k < 0 ? v * k : (255 - v) * k))));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

/* ---------- screen textures ---------- */
function phoneScreen() {
  return canvasTex(512, 1080, (x, w, h) => {
    rr(x, 0, 0, w, h, 70); x.clip();
    const bg = x.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#1d1450"); bg.addColorStop(1, "#08243d");
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    [["rgba(139,108,255,.55)", 80, 260, 360], ["rgba(34,211,238,.4)", 470, 760, 380], ["rgba(255,92,168,.25)", 120, 980, 300]].forEach(([c, cx, cy, r]) => {
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, c); g.addColorStop(1, "transparent");
      x.fillStyle = g; x.fillRect(0, 0, w, h);
    });
    // status bar + island
    x.fillStyle = "#fff"; x.font = "600 30px 'Segoe UI', Arial, sans-serif"; x.fillText("9:41", 52, 62);
    [0, 1, 2, 3].forEach((i) => x.fillRect(392 + i * 11, 58 - i * 6, 7, 6 + i * 6));
    rr(x, 446, 38, 40, 22, 6); x.fill();
    x.fillStyle = "#000"; rr(x, 186, 26, 140, 42, 21); x.fill();
    // widget
    x.fillStyle = "rgba(255,255,255,.12)"; rr(x, 40, 110, w - 80, 190, 40); x.fill();
    x.strokeStyle = "rgba(255,255,255,.18)"; x.lineWidth = 2; x.stroke();
    x.fillStyle = "#fff"; x.font = "800 40px 'Segoe UI', Arial, sans-serif"; x.fillText("ABDO EL HABSHY", 72, 190);
    const tg = x.createLinearGradient(72, 0, 360, 0); tg.addColorStop(0, "#22d3ee"); tg.addColorStop(1, "#b49cff");
    x.fillStyle = tg; x.font = "800 36px 'Segoe UI', Arial, sans-serif"; x.fillText("SOFTWARE", 72, 240);
    x.fillStyle = "rgba(255,255,255,.6)"; x.font = "26px 'Segoe UI', Arial, sans-serif"; x.fillText("Apps · Mobile & Windows", 72, 278);
    // icon grid 4×4
    const s = 92, gap = (w - 4 * s) / 5;
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        const i = r * 4 + c;
        drawIcon(x, gap + c * (s + gap), 340 + r * 150, s, PALETTE[i % PALETTE.length], GLYPH_KEYS[(i * 3) % GLYPH_KEYS.length]);
        x.fillStyle = "rgba(255,255,255,.35)"; rr(x, gap + c * (s + gap) + 16, 340 + r * 150 + s + 14, s - 32, 8, 4); x.fill();
      }
    // dock
    x.fillStyle = "rgba(255,255,255,.14)"; rr(x, 28, 930, w - 56, 120, 44); x.fill();
    for (let i = 0; i < 4; i++) drawIcon(x, 50 + i * 110 + 4, 944, 92, PALETTE[(i * 2 + 1) % PALETTE.length], GLYPH_KEYS[(i + 2) % GLYPH_KEYS.length]);
  });
}

function laptopScreen() {
  return canvasTex(1024, 640, (x, w, h) => {
    const bg = x.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#130d38"); bg.addColorStop(1, "#071a2e");
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    const glow = x.createRadialGradient(780, 120, 0, 780, 120, 500); glow.addColorStop(0, "rgba(139,108,255,.5)"); glow.addColorStop(1, "transparent");
    x.fillStyle = glow; x.fillRect(0, 0, w, h);
    // window
    x.fillStyle = "#11112a"; rr(x, 60, 36, w - 120, h - 110, 18); x.fill();
    x.strokeStyle = "rgba(255,255,255,.12)"; x.lineWidth = 2; x.stroke();
    x.fillStyle = "#181838"; rr(x, 60, 36, w - 120, 44, 18); x.fill(); x.fillRect(60, 60, w - 120, 20);
    x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 2.5;
    x.beginPath(); x.moveTo(850, 58); x.lineTo(866, 58); x.stroke();
    x.strokeRect(886, 50, 14, 14);
    x.beginPath(); x.moveTo(920, 50); x.lineTo(934, 64); x.moveTo(934, 50); x.lineTo(920, 64); x.stroke();
    drawIcon(x, 76, 46, 24, "#8b6cff", "grid");
    x.fillStyle = "rgba(255,255,255,.75)"; x.font = "600 18px 'Segoe UI', Arial, sans-serif"; x.fillText("ABDO EL HABSHY SOFTWARE", 112, 64);
    // sidebar
    for (let i = 0; i < 6; i++) {
      x.fillStyle = i === 0 ? "rgba(139,108,255,.35)" : "rgba(255,255,255,.06)";
      rr(x, 80, 100 + i * 52, 170, 38, 10); x.fill();
      x.fillStyle = i === 0 ? "#fff" : "rgba(255,255,255,.3)"; rr(x, 96, 115 + i * 52, 90 - (i % 3) * 18, 8, 4); x.fill();
    }
    // banner
    const bn = x.createLinearGradient(270, 0, 944, 0); bn.addColorStop(0, "#22d3ee"); bn.addColorStop(.55, "#8b6cff"); bn.addColorStop(1, "#b04dff");
    x.fillStyle = bn; rr(x, 270, 100, 654, 150, 16); x.fill();
    x.fillStyle = "#fff"; x.font = "800 34px 'Segoe UI', Arial, sans-serif"; x.fillText("Apps for Mobile & Windows", 300, 170);
    x.fillStyle = "rgba(255,255,255,.75)"; rr(x, 300, 196, 180, 32, 16); x.fill();
    // cards
    for (let i = 0; i < 6; i++) {
      const cx = 270 + (i % 3) * 222, cy = 270 + Math.floor(i / 3) * 128;
      x.fillStyle = "rgba(255,255,255,.06)"; rr(x, cx, cy, 210, 116, 14); x.fill();
      drawIcon(x, cx + 14, cy + 14, 50, PALETTE[(i + 3) % PALETTE.length], GLYPH_KEYS[(i + 1) % GLYPH_KEYS.length]);
      x.fillStyle = "rgba(255,255,255,.55)"; rr(x, cx + 76, cy + 22, 100, 10, 5); x.fill();
      x.fillStyle = "rgba(255,255,255,.22)"; rr(x, cx + 76, cy + 44, 70, 8, 4); x.fill();
      x.fillStyle = "rgba(139,108,255,.6)"; rr(x, cx + 14, cy + 80, 182, 22, 11); x.fill();
    }
    // taskbar
    x.fillStyle = "rgba(10,10,28,.85)"; x.fillRect(0, h - 52, w, 52);
    for (let i = 0; i < 6; i++) {
      const X = w / 2 - 150 + i * 52;
      if (i === 0) { x.fillStyle = "#4fb3ff"; [[0, 0], [13, 0], [0, 13], [13, 13]].forEach(([a, b]) => x.fillRect(X + 8 + a, h - 40 + b, 11, 11)); }
      else drawIcon(x, X + 6, h - 44, 34, PALETTE[i % PALETTE.length], GLYPH_KEYS[i % GLYPH_KEYS.length]);
    }
  });
}

function glyphTex(glyph) {
  return canvasTex(256, 256, (x) => { x.fillStyle = "#fff"; GLYPHS[glyph](x, 128, 128, 150); });
}

function glowTexture(inner, outer) {
  return canvasTex(256, 256, (x) => {
    const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, inner); gr.addColorStop(1, outer);
    x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  });
}

/* ---------- object builders ---------- */
function makePhone(body, mobile) {
  const g = new THREE.Group();
  const W = 1.25, H = 2.6, D = 0.14;
  const b = new THREE.Mesh(new RoundedBoxGeometry(W, H, D, mobile ? 3 : 6, 0.17), body);
  b.castShadow = true;
  g.add(b);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.09, H - 0.09), new THREE.MeshBasicMaterial({ map: phoneScreen(), transparent: true, toneMapped: false }));
  screen.position.z = D / 2 + 0.002;
  g.add(screen);
  // back camera bump
  const bump = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.46, 0.05, 3, 0.1), body);
  bump.position.set(0.3, 0.95, -D / 2 - 0.02);
  g.add(bump);
  const lensMat = new THREE.MeshStandardMaterial({ color: 0x05050c, metalness: 0.9, roughness: 0.1 });
  [[0.2, 1.05], [0.4, 0.85]].forEach(([x, y]) => {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 20), lensMat);
    l.rotation.x = Math.PI / 2; l.position.set(x, y, -D / 2 - 0.06); g.add(l);
  });
  return g;
}

function makeLaptop(body, mobile) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new RoundedBoxGeometry(3.0, 0.09, 2.0, mobile ? 2 : 4, 0.04), body);
  base.castShadow = true;
  g.add(base);
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.1), new THREE.MeshStandardMaterial({ color: 0x0b0b16, roughness: 0.6 }));
  deck.rotation.x = -Math.PI / 2; deck.position.set(0, 0.047, -0.25); g.add(deck);
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.5), new THREE.MeshStandardMaterial({ color: 0x23233d, roughness: 0.4, metalness: 0.4 }));
  pad.rotation.x = -Math.PI / 2; pad.position.set(0, 0.047, 0.62); g.add(pad);
  const lid = new THREE.Group();
  lid.position.set(0, 0.04, -0.98);
  lid.rotation.x = -0.24;
  const shell = new THREE.Mesh(new RoundedBoxGeometry(3.0, 1.95, 0.06, mobile ? 2 : 4, 0.04), body);
  shell.position.y = 0.975; shell.castShadow = true;
  lid.add(shell);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.86, 1.79), new THREE.MeshBasicMaterial({ map: laptopScreen(), toneMapped: false }));
  scr.position.set(0, 0.99, 0.032);
  lid.add(scr);
  g.add(lid);
  return g;
}

function makeIcon(color, glyph, Mat, mobile) {
  const g = new THREE.Group();
  const m = new Mat({ color, roughness: 0.22, metalness: 0.15, envMapIntensity: 1.1, ...(Mat === THREE.MeshPhysicalMaterial ? { clearcoat: 1, clearcoatRoughness: 0.15 } : {}) });
  const box = new THREE.Mesh(new RoundedBoxGeometry(0.78, 0.78, 0.22, mobile ? 3 : 5, 0.16), m);
  box.castShadow = true;
  g.add(box);
  const gm = new THREE.MeshBasicMaterial({ map: glyphTex(glyph), transparent: true, depthWrite: false, toneMapped: false });
  const front = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), gm);
  front.position.z = 0.112; g.add(front);
  const back = front.clone(); back.rotation.y = Math.PI; back.position.z = -0.112; g.add(back);
  return g;
}

export function initHero(canvas, { hoverTarget = canvas, reduceMotion = false } = {}) {
  const mobile = matchMedia("(max-width: 860px), (pointer: coarse)").matches;
  const gsap = window.gsap;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = !mobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x07070f, 13, 30);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const lookAt = new THREE.Vector3(0, 0.9, 0);

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0xdcd6ff, 0x07071a, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(4, 9, 5);
  key.castShadow = !mobile;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 25 });
  key.shadow.bias = -0.0005;
  scene.add(key);
  const glowLight = new THREE.PointLight(0x8b6cff, 40, 14, 2);
  glowLight.position.set(0, 3, 3);
  scene.add(glowLight);
  const rim = new THREE.PointLight(0x22d3ee, 34, 16, 2);
  rim.position.set(-4, 4, -5);
  scene.add(rim);

  /* ---------- world ---------- */
  const world = new THREE.Group();
  const rig = new THREE.Group();
  world.add(rig);
  scene.add(world);

  // tile platform (app-grid look)
  const N = 10, TILE = 0.66, half = (N * TILE) / 2 - TILE / 2;
  const tileGeo = new RoundedBoxGeometry(TILE * 0.9, 0.16, TILE * 0.9, 2, 0.06);
  const tileMat = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.3, envMapIntensity: 0.6 });
  const board = new THREE.InstancedMesh(tileGeo, tileMat, N * N);
  board.receiveShadow = true;
  const c1 = new THREE.Color(0x0e0e26), c2 = new THREE.Color(0x1a1846), hot = new THREE.Color(0x7fa0ff);
  const tiles = [];
  const dummy = new THREE.Object3D();
  const tmpC = new THREE.Color();
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const x = i * TILE - half, z = j * TILE - half;
      const base = c1.clone().lerp(c2, Math.random() * 0.8);
      tiles.push({ x, z, d: Math.hypot(x, z), base, glow: 0 });
      board.setColorAt(tiles.length - 1, base);
    }
  rig.add(board);

  const frame = new THREE.Mesh(
    new RoundedBoxGeometry(N * TILE + 0.4, 0.12, N * TILE + 0.4, 2, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x090918, roughness: 0.4, metalness: 0.5 })
  );
  frame.position.y = -0.12;
  frame.receiveShadow = true;
  rig.add(frame);

  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.MeshBasicMaterial({ map: glowTexture("rgba(139,108,255,0.55)", "rgba(34,211,238,0)"), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = -0.3;
  rig.add(glow);

  /* ---------- objects ---------- */
  const Mat = mobile ? THREE.MeshStandardMaterial : THREE.MeshPhysicalMaterial;
  const bodyMat = new Mat({ color: 0x24243c, roughness: 0.28, metalness: 0.85, envMapIntensity: 1.2, ...(mobile ? {} : { clearcoat: 0.6, clearcoatRoughness: 0.2 }) });

  const layout = [
    { make: () => makePhone(bodyMat, mobile), p: [0.5, 1.75, 0.7], s: 1.05, ry: -0.3, sway: true },
    { make: () => makeLaptop(bodyMat, mobile), p: [-2.3, 0.3, -1.6], s: 0.95, ry: 0.55, sway: true, amp: 0.08 },
    { make: () => makeIcon(0x8b6cff, "play", Mat, mobile), p: [2.4, 2.6, -0.6], s: 1 },
    { make: () => makeIcon(0x22d3ee, "chat", Mat, mobile), p: [-1.9, 3.1, 1.2], s: 0.95 },
    { make: () => makeIcon(0xff5ca8, "heart", Mat, mobile), p: [2.1, 0.95, 2.0], s: 0.9 },
    { make: () => makeIcon(0xffb547, "star", Mat, mobile), p: [-0.6, 3.7, -1.3], s: 0.85 },
    { make: () => makeIcon(0x34d399, "music", Mat, mobile), p: [3.1, 1.5, -2.3], s: 0.85, desktop: true },
    { make: () => makeIcon(0x4f8cff, "camera", Mat, mobile), p: [-3.1, 1.3, 1.9], s: 0.85, desktop: true },
    { make: () => makeIcon(0xb04dff, "bolt", Mat, mobile), p: [1.4, 4.0, 0.9], s: 0.75, desktop: true },
  ].filter((l) => !(mobile && l.desktop));

  const pieces = [];
  const pickables = [];
  layout.forEach((l, idx) => {
    const g = l.make();
    g.position.set(...l.p);
    g.rotation.y = l.ry || 0;
    g.userData = {
      base: new THREE.Vector3(...l.p), scale: l.s, sway: !!l.sway, amp: l.amp ?? 0.2, phase: idx * 1.7,
      dir: idx % 2 ? 1 : -1, intro: { v: reduceMotion ? 1 : 0 }, jump: { v: 0 }, spin: { v: 0 }, ry: l.ry || 0,
    };
    g.scale.setScalar(0.0001);
    g.traverse((o) => { if (o.isMesh) { o.userData.piece = g; pickables.push(o); } });
    rig.add(g);
    pieces.push(g);
  });

  /* ---------- particles ---------- */
  const PN = mobile ? 160 : 420;
  const pGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(PN * 3), spd = new Float32Array(PN);
  for (let i = 0; i < PN; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 16;
    pos[i * 3 + 1] = Math.random() * 8 - 1;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    spd[i] = 0.1 + Math.random() * 0.35;
  }
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      size: 0.06, map: glowTexture("rgba(200,190,255,1)", "rgba(139,108,255,0)"), color: 0xc9bdff,
      transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    })
  );
  world.add(dust);

  /* ---------- sizing ---------- */
  let camBase = { y: 4.6, z: 12 }, lookShift = 0;
  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const wide = w / h > 1.15;
    // موبايل (طولي): الأجهزة فوق والكلام تحت
    const tall = w / h < 0.75;
    world.position.set(wide ? -3.0 - Math.min((w / h - 1.15) * 1.6, 1.4) : tall ? 0.3 : 0, wide ? 0 : 1.6, 0);
    camBase = wide ? { y: 4.6, z: 12 } : tall ? { y: 4.4, z: 19.5 } : { y: 6, z: 16.5 };
    lookShift = tall ? -2.1 : 0;   // الكاميرا تبص لتحت → الأجهزة تطلع لفوق الشاشة
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  /* ---------- interaction ---------- */
  const pointer = new THREE.Vector2(0, 0), target = new THREE.Vector2(0, 0);
  const ndc = new THREE.Vector2(9, 9);
  const ray = new THREE.Raycaster();
  let inside = false;

  function updatePointer(e) {
    const r = canvas.getBoundingClientRect();
    inside = e.clientY >= r.top && e.clientY <= r.bottom && e.clientX >= r.left && e.clientX <= r.right;
    target.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    ndc.copy(target);
  }
  window.addEventListener("pointermove", updatePointer, { passive: true });

  let pulse = 0;
  function jump(piece) {
    if (!gsap) return;
    const u = piece.userData;
    gsap.timeline()
      .to(u.jump, { v: 1.2, duration: 0.35, ease: "power2.out" })
      .to(u.jump, { v: 0, duration: 0.9, ease: "bounce.out" });
    gsap.to(u.spin, { v: u.spin.v + Math.PI * 2, duration: 1.2, ease: "power3.inOut" });
    pulse = 1;
  }
  hoverTarget.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    updatePointer(e);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, false)[0];
    if (hit) jump(hit.object.userData.piece);
  });

  /* ---------- intro ---------- */
  if (gsap && !reduceMotion) {
    pieces.forEach((p, i) =>
      gsap.to(p.userData.intro, { v: 1, duration: 1.6, delay: 0.5 + i * 0.12, ease: "elastic.out(1, 0.7)" })
    );
  }

  /* ---------- loop ---------- */
  const clock = new THREE.Clock();
  let running = false, visible = true, hovered = null, last = 0;

  function tick() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const motion = reduceMotion ? 0 : 1;

    pointer.lerp(target, 0.06);
    const sp = Math.min(window.scrollY / window.innerHeight, 1.2);

    rig.rotation.y = pointer.x * 0.4 + Math.sin(t * 0.12) * 0.25 * motion + sp * 0.8;
    rig.rotation.x = -pointer.y * 0.1;
    camera.position.set(pointer.x * 0.8, camBase.y + pointer.y * 0.6 + sp * 2.2, camBase.z - sp * 2);
    camera.lookAt(lookAt.x + world.position.x * 0.55, lookAt.y + world.position.y + lookShift, 0);

    glowLight.position.set(pointer.x * 5 + world.position.x, 3 + pointer.y * 2, 3);
    glowLight.intensity = 40 + pulse * 120;
    pulse *= 0.92;

    let hitTile = -1;
    if (inside && t - last > 0.05) {
      last = t;
      ray.setFromCamera(ndc, camera);
      const ph = ray.intersectObjects(pickables, false)[0];
      hovered = ph ? ph.object.userData.piece : null;
      hoverTarget.style.cursor = hovered ? "pointer" : "";
      const bh = ray.intersectObject(board, false)[0];
      hitTile = bh ? bh.instanceId : -1;
      board.userData.hit = hitTile;
    } else hitTile = board.userData.hit ?? -1;

    const hp = hitTile >= 0 ? tiles[hitTile] : null;
    for (let k = 0; k < tiles.length; k++) {
      const tl = tiles[k];
      const intro = reduceMotion ? 1 : Math.min(Math.max((t - tl.d * 0.12) / 0.7, 0), 1);
      const e = 1 - Math.pow(1 - intro, 3);
      const near = hp ? Math.max(0, 1 - Math.hypot(tl.x - hp.x, tl.z - hp.z) / 1.4) : 0;
      tl.glow += (near - tl.glow) * 0.12;
      const y = (1 - e) * -3 + Math.sin(t * 1.3 - tl.d * 0.9) * 0.05 * motion + tl.glow * 0.18;
      dummy.position.set(tl.x, y - 0.1, tl.z);
      dummy.updateMatrix();
      board.setMatrixAt(k, dummy.matrix);
      tmpC.copy(tl.base).lerp(hot, tl.glow * 0.6);
      board.setColorAt(k, tmpC);
    }
    board.instanceMatrix.needsUpdate = true;
    board.instanceColor.needsUpdate = true;

    for (const p of pieces) {
      const u = p.userData;
      const bob = Math.sin(t * 0.9 + u.phase) * u.amp * motion;
      const hoverLift = p === hovered ? 0.25 : 0;
      u.hl = (u.hl || 0) + (hoverLift - (u.hl || 0)) * 0.15;
      p.position.y = u.base.y + bob + u.jump.v + u.hl + (1 - u.intro.v) * -3;
      p.scale.setScalar(Math.max(u.intro.v, 0.0001) * u.scale);
      p.rotation.y = u.ry + (u.sway ? Math.sin(t * 0.5 + u.phase) * 0.3 : t * 0.35 * u.dir) * motion + u.spin.v;
      p.rotation.z = Math.sin(t * 0.6 + u.phase) * (u.sway ? 0.03 : 0.15) * motion;
      p.rotation.x = u.sway ? 0 : Math.sin(t * 0.7 + u.phase) * 0.2 * motion;
    }

    const a = pGeo.attributes.position.array;
    for (let i = 0; i < PN; i++) {
      a[i * 3 + 1] += spd[i] * dt * motion;
      if (a[i * 3 + 1] > 7) a[i * 3 + 1] = -1;
    }
    pGeo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  const sync = () => renderer.setAnimationLoop(running && visible && !document.hidden ? tick : null);
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; sync(); });
  io.observe(canvas);
  document.addEventListener("visibilitychange", sync);

  return {
    pause() { running = false; sync(); },
    resume() { running = true; clock.getDelta(); sync(); },
    dispose() { running = false; sync(); ro.disconnect(); io.disconnect(); renderer.dispose(); },
  };
}

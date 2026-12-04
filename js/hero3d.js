/* Interactive 3D chess hero — procedural pieces, no external models needed */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const V = (x, y) => new THREE.Vector2(x, y);
const BASE = [[0, 0], [0.56, 0], [0.56, 0.07], [0.5, 0.12], [0.52, 0.18], [0.42, 0.24], [0.36, 0.3]];

function lathe(points, seg) {
  return new THREE.LatheGeometry(points.map(([x, y]) => V(x, y)), seg);
}

/* ---------- piece builders (height ≈ 1–2.2 units) ---------- */
function makePiece(type, mat, seg) {
  const g = new THREE.Group();
  const add = (geo, y = 0, x = 0, z = 0, material = mat) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = true;
    g.add(m);
    return m;
  };
  switch (type) {
    case "pawn":
      add(lathe([...BASE, [0.22, 0.42], [0.17, 0.7], [0.3, 0.76], [0.3, 0.81], [0.16, 0.85], [0, 0.85]], seg));
      add(new THREE.SphereGeometry(0.24, seg, seg / 2), 1.04);
      break;
    case "rook": {
      add(lathe([...BASE, [0.33, 0.4], [0.28, 1.0], [0.4, 1.05], [0.4, 1.3], [0.3, 1.3], [0.3, 1.2], [0, 1.2]], seg));
      const box = new THREE.BoxGeometry(0.16, 0.16, 0.14);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const m = add(box, 1.38, Math.cos(a) * 0.34, Math.sin(a) * 0.34);
        m.rotation.y = -a;
      }
      break;
    }
    case "bishop":
      add(lathe([...BASE, [0.24, 0.42], [0.17, 1.0], [0.32, 1.05], [0.32, 1.1], [0.16, 1.14], [0, 1.14]], seg));
      add(new THREE.SphereGeometry(0.25, seg, seg / 2), 1.42).scale.set(1, 1.4, 1);
      add(new THREE.SphereGeometry(0.075, 12, 8), 1.83);
      break;
    case "queen": {
      add(lathe([...BASE, [0.3, 0.42], [0.18, 1.25], [0.36, 1.32], [0.36, 1.38], [0.22, 1.45], [0.32, 1.64], [0.26, 1.68], [0, 1.62]], seg));
      add(new THREE.SphereGeometry(0.11, 16, 10), 1.78);
      const s = new THREE.SphereGeometry(0.055, 10, 8);
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2;
        add(s, 1.68, Math.cos(a) * 0.29, Math.sin(a) * 0.29);
      }
      break;
    }
    case "king":
      add(lathe([...BASE, [0.32, 0.42], [0.2, 1.35], [0.38, 1.42], [0.38, 1.48], [0.24, 1.55], [0.35, 1.82], [0.2, 1.88], [0, 1.88]], seg));
    {
      // تاج ذهبي بدل الصليب
      const gold = new THREE.MeshStandardMaterial({ color: 0xe3c46f, metalness: 0.95, roughness: 0.22, emissive: 0x2a1d00, envMapIntensity: 1.3 });
      const pearl = new THREE.MeshStandardMaterial({ color: 0xfff6e0, metalness: 0.1, roughness: 0.15 });
      const ruby = new THREE.MeshStandardMaterial({ color: 0x2ee59d, metalness: 0.3, roughness: 0.1, emissive: 0x0b5a38 });
      add(new THREE.CylinderGeometry(0.37, 0.33, 0.16, seg), 1.96, 0, 0, gold);           // حلقة التاج
      add(new THREE.TorusGeometry(0.36, 0.025, 8, seg), 2.04, 0, 0, gold).rotation.x = Math.PI / 2;
      add(new THREE.SphereGeometry(0.25, seg, seg / 2, 0, Math.PI * 2, 0, Math.PI / 2), 2.0, 0, 0, gold).scale.set(1, 0.9, 1); // قبة
      const spike = new THREE.ConeGeometry(0.07, 0.28, 12);
      const bead = new THREE.SphereGeometry(0.05, 12, 8);
      const n = 8;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, r = 0.33;
        const c = add(spike, 2.17, Math.cos(a) * r, Math.sin(a) * r, gold);
        c.rotation.z = -Math.cos(a) * 0.18;   // مايلة لبره شوية
        c.rotation.x = Math.sin(a) * 0.18;
        add(bead, 2.33, Math.cos(a) * (r + 0.03), Math.sin(a) * (r + 0.03), pearl);
        if (i % 2 === 0) add(new THREE.SphereGeometry(0.04, 10, 8), 1.96, Math.cos(a + 0.4) * 0.37, Math.sin(a + 0.4) * 0.37, ruby); // جواهر على الحلقة
      }
      add(new THREE.SphereGeometry(0.06, 12, 8), 2.25, 0, 0, gold);                        // قاعدة الجوهرة
      add(new THREE.OctahedronGeometry(0.09, 0), 2.38, 0, 0, ruby).scale.set(1, 1.4, 1);    // جوهرة فوق
    }
      break;
    case "knight": {
      add(lathe([...BASE, [0.36, 0.4], [0.32, 0.5], [0, 0.5]], seg));
      const s = new THREE.Shape();
      s.moveTo(-0.3, 0.45);
      s.lineTo(0.36, 0.45);
      s.quadraticCurveTo(0.36, 0.95, 0.16, 1.22);
      s.lineTo(0.12, 1.5);
      s.lineTo(-0.02, 1.32);
      s.quadraticCurveTo(-0.28, 1.3, -0.46, 1.02);
      s.lineTo(-0.52, 0.86);
      s.quadraticCurveTo(-0.44, 0.74, -0.26, 0.84);
      s.quadraticCurveTo(-0.1, 0.9, -0.12, 0.76);
      s.quadraticCurveTo(-0.3, 0.62, -0.3, 0.45);
      const geo = new THREE.ExtrudeGeometry(s, {
        depth: 0.26, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 3, curveSegments: 18,
      });
      geo.translate(0, 0, -0.13);
      add(geo);
      break;
    }
  }
  return g;
}

function glowTexture(inner, outer) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d");
  const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, inner);
  gr.addColorStop(1, outer);
  x.fillStyle = gr;
  x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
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
  scene.fog = new THREE.Fog(0x050a07, 13, 30);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const lookAt = new THREE.Vector3(0, 0.9, 0);

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0xcfffe6, 0x06120c, 0.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(4, 9, 5);
  key.castShadow = !mobile;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 25 });
  key.shadow.bias = -0.0005;
  scene.add(key);
  const greenLight = new THREE.PointLight(0x2ee59d, 40, 14, 2);
  greenLight.position.set(0, 3, 3);
  scene.add(greenLight);
  const rim = new THREE.PointLight(0xd9bf7a, 30, 16, 2);
  rim.position.set(-4, 4, -5);
  scene.add(rim);

  /* ---------- world ---------- */
  const world = new THREE.Group();
  const rig = new THREE.Group();
  world.add(rig);
  scene.add(world);

  // board
  const N = 8, TILE = 0.82, half = (N * TILE) / 2 - TILE / 2;
  const tileGeo = new THREE.BoxGeometry(TILE * 0.96, 0.2, TILE * 0.96);
  const tileMat = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.2, envMapIntensity: 0.6 });
  const board = new THREE.InstancedMesh(tileGeo, tileMat, N * N);
  board.receiveShadow = true;
  const dark = new THREE.Color(0x0a1d14), light = new THREE.Color(0x1d5c40), hot = new THREE.Color(0x4dffb5);
  const tiles = [];
  const dummy = new THREE.Object3D();
  const tmpC = new THREE.Color();
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const x = i * TILE - half, z = j * TILE - half;
      tiles.push({ x, z, d: Math.hypot(x, z), base: (i + j) % 2 ? light : dark, glow: 0 });
      board.setColorAt(tiles.length - 1, (i + j) % 2 ? light : dark);
    }
  rig.add(board);

  // board frame
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(N * TILE + 0.5, 0.16, N * TILE + 0.5),
    new THREE.MeshStandardMaterial({ color: 0x07130d, roughness: 0.4, metalness: 0.5 })
  );
  frame.position.y = -0.12;
  frame.receiveShadow = true;
  rig.add(frame);

  // glow under board
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.MeshBasicMaterial({ map: glowTexture("rgba(46,229,157,0.55)", "rgba(46,229,157,0)"), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = -0.3;
  rig.add(glow);

  /* ---------- materials ---------- */
  const seg = mobile ? 24 : 48;
  const Mat = mobile ? THREE.MeshStandardMaterial : THREE.MeshPhysicalMaterial;
  const ivory = new Mat({ color: 0xe9f1ea, roughness: 0.3, metalness: 0.05, envMapIntensity: 0.9, ...(mobile ? {} : { clearcoat: 1, clearcoatRoughness: 0.2 }) });
  const emerald = new Mat({ color: 0x0f6a45, roughness: 0.18, metalness: 0.35, emissive: 0x03170d, envMapIntensity: 1.1, ...(mobile ? {} : { clearcoat: 1, clearcoatRoughness: 0.1 }) });

  /* ---------- pieces ---------- */
  const layout = [
    { t: "king", m: ivory, p: [0, 0.1, 0], s: 1.35, float: false },
    { t: "queen", m: emerald, p: [-1.9, 1.5, -1.3], s: 1.0 },
    { t: "knight", m: ivory, p: [2.0, 1.7, 0.7], s: 1.15, ry: -0.8 },
    { t: "rook", m: emerald, p: [2.3, 0.7, -2.0], s: 0.95 },
    { t: "bishop", m: emerald, p: [-2.4, 2.5, 1.3], s: 0.95 },
    { t: "pawn", m: ivory, p: [1.0, 3.1, -1.7], s: 0.9, desktop: true },
    { t: "pawn", m: emerald, p: [-0.9, 0.9, 2.3], s: 0.9, desktop: true },
    { t: "knight", m: emerald, p: [-3.2, 0.6, -0.4], s: 0.85, ry: 0.9, desktop: true },
  ].filter((l) => !(mobile && l.desktop));

  const pieces = [];
  const pickables = [];
  layout.forEach((l, idx) => {
    const g = makePiece(l.t, l.m, seg);
    g.position.set(...l.p);
    g.rotation.y = l.ry || 0;
    g.userData = {
      base: new THREE.Vector3(...l.p), scale: l.s, float: l.float !== false, phase: idx * 1.7,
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
      size: 0.06, map: glowTexture("rgba(160,255,210,1)", "rgba(46,229,157,0)"), color: 0x9bffd0,
      transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    })
  );
  world.add(dust);

  /* ---------- sizing ---------- */
  let camBase = { y: 4.6, z: 12 };
  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const wide = w / h > 1.15;
    world.position.set(wide ? -3.0 - Math.min((w / h - 1.15) * 1.6, 1.4) : 0, wide ? 0 : 1.2, 0);
    camBase = wide ? { y: 4.6, z: 12 } : { y: 6, z: 17 };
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

  function jump(piece) {
    if (!gsap) return;
    const u = piece.userData;
    gsap.timeline()
      .to(u.jump, { v: 1.4, duration: 0.35, ease: "power2.out" })
      .to(u.jump, { v: 0, duration: 0.9, ease: "bounce.out" });
    gsap.to(u.spin, { v: u.spin.v + Math.PI * 2, duration: 1.2, ease: "power3.inOut" });
    pulse = 1;
  }
  let pulse = 0;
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

    // smooth pointer
    pointer.lerp(target, 0.06);
    const sp = Math.min(window.scrollY / window.innerHeight, 1.2);

    rig.rotation.y = pointer.x * 0.45 + t * 0.04 * motion + sp * 0.8;
    rig.rotation.x = -pointer.y * 0.1;
    camera.position.set(pointer.x * 0.8, camBase.y + pointer.y * 0.6 + sp * 2.2, camBase.z - sp * 2);
    camera.lookAt(lookAt.x + world.position.x * 0.55, lookAt.y + world.position.y, 0);

    greenLight.position.set(pointer.x * 5 + world.position.x, 3 + pointer.y * 2, 3);
    greenLight.intensity = 40 + pulse * 120;
    pulse *= 0.92;

    // hover raycast (desktop, throttled)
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

    // board wave + hover glow
    const hp = hitTile >= 0 ? tiles[hitTile] : null;
    for (let k = 0; k < tiles.length; k++) {
      const tl = tiles[k];
      const intro = reduceMotion ? 1 : Math.min(Math.max((t - tl.d * 0.12) / 0.7, 0), 1);
      const e = 1 - Math.pow(1 - intro, 3);
      const near = hp ? Math.max(0, 1 - Math.hypot(tl.x - hp.x, tl.z - hp.z) / 1.6) : 0;
      tl.glow += (near - tl.glow) * 0.12;
      const y = (1 - e) * -3 + Math.sin(t * 1.3 - tl.d * 0.9) * 0.05 * motion + tl.glow * 0.18;
      dummy.position.set(tl.x, y - 0.1, tl.z);
      dummy.updateMatrix();
      board.setMatrixAt(k, dummy.matrix);
      tmpC.copy(tl.base).lerp(hot, tl.glow * 0.55);
      board.setColorAt(k, tmpC);
    }
    board.instanceMatrix.needsUpdate = true;
    board.instanceColor.needsUpdate = true;

    // pieces
    for (const p of pieces) {
      const u = p.userData;
      const bob = u.float ? Math.sin(t * 0.9 + u.phase) * 0.2 * motion : 0;
      const hoverLift = p === hovered ? 0.25 : 0;
      u.hl = (u.hl || 0) + (hoverLift - (u.hl || 0)) * 0.15;
      p.position.y = u.base.y + bob + u.jump.v + u.hl + (1 - u.intro.v) * -3;
      p.scale.setScalar(Math.max(u.intro.v, 0.0001) * u.scale);
      p.rotation.y = u.ry + (u.float ? t * 0.25 * u.dir * motion : t * 0.1 * motion) + u.spin.v;
      p.rotation.z = u.float ? Math.sin(t * 0.6 + u.phase) * 0.12 * motion : 0;
    }

    // dust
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

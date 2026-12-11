// Shared 3D material for the MEDLENS style sketches: glossy glass objects rendered with three.js.
// Every render is static (one frame) so slides screenshot and print the same way every time.
import * as THREE from "./three.module.js";
import { RoomEnvironment } from "./addons/RoomEnvironment.js";

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function setup(canvas, { fov = 32, z = 9, exposure = 1.05 } = {}) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(fov, w / h, 0.1, 100);
  camera.position.set(0, 0, z);
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-4, 6, 6);
  scene.add(key, new THREE.AmbientLight(0x88aaff, 0.35));
  return { renderer, scene, camera };
}

const glass = (o = {}) =>
  new THREE.MeshPhysicalMaterial({
    color: 0xeaf3ff, metalness: 0, roughness: 0.04, transmission: 1, thickness: 0.5, ior: 1.45,
    clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, opacity: 1, envMapIntensity: 1.4, ...o,
  });

const glossy = (color, o = {}) =>
  new THREE.MeshPhysicalMaterial({
    color, metalness: 0.05, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.3, ...o,
  });

function rod(a, b, r, mat) {
  const d = new THREE.Vector3().subVectors(b, a);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 16), mat);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return m;
}

function glowSprite(color, size) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.18, color);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  s.scale.setScalar(size);
  return s;
}

// Half a capsule (hemisphere + half the cylinder), built on the Y axis from the pole (y = -len/2 - r) to y = 0.
function halfCapsule(r, len, seg = 64) {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = (i / 24) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.sin(t) * r, -len / 2 - Math.cos(t) * r));
  }
  pts.push(new THREE.Vector2(r, 0));
  return new THREE.LatheGeometry(pts, seg);
}

/** A glass capsule: one clear half, one blue-tinted half, holding a small interaction network. */
export function renderCapsule(canvas, { tilt = -0.62, seed = 7, nodes = 26, z = 9, spin = 0.5 } = {}) {
  const { renderer, scene, camera } = setup(canvas, { z });
  const group = new THREE.Group();
  const R = 1.18, L = 2.5;
  const clear = new THREE.Mesh(halfCapsule(R, L), glass({ thickness: 0.35, color: 0xf4f9ff }));
  clear.rotation.z = Math.PI;
  const tinted = new THREE.Mesh(halfCapsule(R, L), glass({ color: 0x74a9ff, attenuationColor: new THREE.Color(0x3d8bff), attenuationDistance: 1.9, thickness: 1.0 }));
  // a thin seam ring where the halves meet
  const seam = new THREE.Mesh(new THREE.TorusGeometry(R * 1.005, 0.025, 12, 96), glossy(0xdbe8ff, { roughness: 0.25 }));
  seam.rotation.x = Math.PI / 2;
  group.add(clear, tinted, seam);

  // the network inside: glossy nodes, thin glass edges, glow points
  const rand = rng(seed);
  const pts = [];
  for (let i = 0; i < nodes; i++) {
    const y = (rand() - 0.5) * (L + R * 0.9);
    const a = rand() * Math.PI * 2, rr = Math.sqrt(rand()) * R * 0.62;
    pts.push(new THREE.Vector3(Math.cos(a) * rr, y, Math.sin(a) * rr));
  }
  const nodeMat = glossy(0xffffff, { emissive: 0x9cc4ff, emissiveIntensity: 0.6 });
  const edgeMat = glossy(0xcfe0ff, { transparent: true, opacity: 0.85, emissive: 0x6ea2ff, emissiveIntensity: 0.9 });
  pts.forEach((p, i) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.035 + rand() * 0.05, 24, 24), nodeMat);
    s.position.copy(p);
    group.add(s);
    { const g = glowSprite("rgba(140,195,255,0.85)", 0.25 + rand() * 0.45); g.position.copy(p); group.add(g); }
    pts.forEach((q, j) => { if (j > i && p.distanceTo(q) < 0.95) group.add(rod(p, q, 0.016, edgeMat)); });
  });
  group.rotation.z = tilt;
  group.rotation.y = spin;
  group.rotation.x = 0.12;
  scene.add(group);
  renderer.render(scene, camera);
}

/**
 * A glossy interaction network around one centre drug. `partners` is [{ name, level }].
 * Returns label anchors in CSS pixels relative to the canvas, so slides can place HTML labels.
 */
export function renderNetwork(canvas, { centre = "Warfarin", partners = [], z = 11, palette, spinY = 0.35 } = {}) {
  const { renderer, scene, camera } = setup(canvas, { z, exposure: 1.1 });
  const col = palette || { Major: 0xff6f61, Moderate: 0x4c8dff, Minor: 0xbfd6ff, Unknown: 0x7d8fb3 };
  const group = new THREE.Group();
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.85, 64, 64), glass({ color: 0xe3efff, thickness: 1.6, attenuationColor: new THREE.Color(0x3f8cf0), attenuationDistance: 1.8 }));
  const inner = new THREE.Mesh(new THREE.SphereGeometry(0.42, 48, 48), glossy(0x7fb0f5, { emissive: 0x2a64c0, emissiveIntensity: 0.2 }));
  group.add(core, inner, glowSprite("rgba(90,150,255,0.8)", 2.6));
  const n = partners.length, anchors = [];
  const out = partners.map((p, i) => {
    const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
    const radius = p.level === "Major" ? 2.6 : p.level === "Moderate" ? 3.3 : 3.8;
    return { ...p, pos: new THREE.Vector3(Math.cos(th) * r * radius * 1.25, y * radius * 0.82, Math.sin(th) * r * radius) };
  });
  out.forEach((p) => {
    const c = col[p.level] ?? col.Unknown;
    const size = p.level === "Major" ? 0.3 : p.level === "Moderate" ? 0.22 : 0.17;
    const s = new THREE.Mesh(new THREE.SphereGeometry(size, 40, 40), glossy(c, { emissive: c, emissiveIntensity: 0.18 }));
    s.position.copy(p.pos);
    const w = p.level === "Major" ? 0.045 : p.level === "Moderate" ? 0.026 : 0.014;
    group.add(s, rod(new THREE.Vector3(), p.pos, w, glossy(c, { transparent: true, opacity: p.level === "Major" ? 0.95 : 0.6, emissive: c, emissiveIntensity: 0.25 })));
    if (p.level === "Major") { const g = glowSprite("rgba(255,120,100,0.55)", 1.1); g.position.copy(p.pos); group.add(g); }
  });
  group.rotation.y = spinY;
  group.rotation.x = 0.18;
  scene.add(group);
  renderer.render(scene, camera);
  group.updateMatrixWorld(true);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  out.forEach((p) => {
    const v = p.pos.clone().applyMatrix4(group.matrixWorld);
    const depth = v.z;
    v.project(camera);
    anchors.push({ name: p.name, level: p.level, x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, front: depth > -0.4 });
  });
  return anchors;
}

/** A glass ball-and-stick molecule chain, for side art. */
export function renderMolecule(canvas, { seed = 3, atoms = 16, z = 10, tilt = 0.5 } = {}) {
  const { renderer, scene, camera } = setup(canvas, { z });
  const rand = rng(seed);
  const group = new THREE.Group();
  const pts = [new THREE.Vector3(0, -3.2, 0)];
  for (let i = 1; i < atoms; i++) {
    const prev = pts[Math.max(0, i - 1 - (i % 4 === 0 ? 1 : 0))];
    const a = rand() * Math.PI * 2;
    pts.push(prev.clone().add(new THREE.Vector3(Math.cos(a) * 0.75, 0.42 + rand() * 0.3, Math.sin(a) * 0.75)));
    group.add(rod(prev, pts[i], 0.07, glass({ color: 0xcfe2ff, thickness: 0.2 })));
  }
  pts.forEach((p, i) => {
    const big = i % 5 === 0;
    const m = new THREE.Mesh(new THREE.SphereGeometry(big ? 0.42 : 0.26, 48, 48),
      big ? glass({ color: 0x8cb8ff, attenuationColor: new THREE.Color(0x3d8bff), attenuationDistance: 1.6, thickness: 0.8 }) : glossy(0xf3f7ff));
    m.position.copy(p);
    group.add(m);
    if (big) { const g = glowSprite("rgba(110,170,255,0.7)", 1.2); g.position.copy(p); group.add(g); }
  });
  group.rotation.z = tilt;
  scene.add(group);
  renderer.render(scene, camera);
}

/** Real DDInter 2.0 partners of Warfarin (processed category exports, `db_drug_interactions.csv`). */
export const WARFARIN_PARTNERS = [
  ["Ibuprofen", "Major"], ["Amiodarone", "Major"], ["Fluconazole", "Major"], ["Clopidogrel", "Major"],
  ["Naproxen", "Major"], ["Ciprofloxacin", "Major"], ["Metronidazole", "Major"], ["Heparin", "Major"],
  ["Rifampicin", "Major"], ["Diclofenac", "Major"], ["Acetaminophen", "Moderate"], ["Omeprazole", "Moderate"],
  ["Sertraline", "Moderate"], ["Fluoxetine", "Moderate"], ["Tramadol", "Moderate"], ["Celecoxib", "Moderate"],
  ["Levothyroxine", "Moderate"], ["Phenytoin", "Moderate"], ["Allopurinol", "Moderate"], ["Amoxicillin", "Moderate"],
  ["Atorvastatin", "Minor"], ["Simvastatin", "Minor"],
].map(([name, level]) => ({ name, level }));

/**
 * A row of glass stations joined by a glowing rod. `gate` is the index drawn as a ring (the guard).
 * Returns the stations' centres in CSS pixels relative to the canvas.
 */
export function renderPipeline(canvas, { n = 5, gate = 3, z = 12, spread = 9.6 } = {}) {
  const { renderer, scene, camera } = setup(canvas, { z, fov: 13, exposure: 1.1 });
  const group = new THREE.Group();
  const xs = Array.from({ length: n }, (_, i) => -spread / 2 + (spread * i) / (n - 1));
  const a = new THREE.Vector3(xs[0], 0, 0), b = new THREE.Vector3(xs[n - 1], 0, 0);
  group.add(rod(a, b, 0.035, glossy(0x8fb6ff, { emissive: 0x4c8dff, emissiveIntensity: 0.9 })));
  for (let k = 0; k < 40; k++) { const g = glowSprite("rgba(110,170,255,0.5)", 0.35); g.position.set(xs[0] + ((xs[n - 1] - xs[0]) * k) / 39, 0, 0); group.add(g); }
  xs.forEach((x, i) => {
    if (i === gate) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.13, 48, 96), glossy(0xff7a6b, { emissive: 0xff5a48, emissiveIntensity: 0.35 }));
      ring.position.set(x, 0, 0); ring.rotation.y = 0.5;
      const halo = glowSprite("rgba(255,120,100,0.6)", 2.2); halo.position.set(x, 0, -0.2);
      group.add(ring, halo);
    } else {
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.6, 64, 64), glass({ color: 0xdbe9ff, thickness: 1.2, attenuationColor: new THREE.Color(0x3d7fea), attenuationDistance: 1.5 }));
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.25, 40, 40), glossy(0xffffff, { emissive: 0x6ea2ff, emissiveIntensity: 0.7 }));
      shell.position.set(x, 0, 0); core.position.set(x, 0, 0);
      const g = glowSprite("rgba(120,175,255,0.7)", 1.6); g.position.set(x, 0, -0.1);
      group.add(g, shell, core);
    }
  });
  group.rotation.x = 0.08;
  scene.add(group);
  renderer.render(scene, camera);
  group.updateMatrixWorld(true);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  return xs.map((x) => { const v = new THREE.Vector3(x, 0, 0).applyMatrix4(group.matrixWorld).project(camera); return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h }; });
}

/** A row of stations with a "planned" look: clear hollow glass shells, no glowing core, a dashed rod. */
export function renderPlannedRow(canvas, { n = 4, z = 14, spread = 12 } = {}) {
  const { renderer, scene, camera } = setup(canvas, { z, fov: 13, exposure: 1.1 });
  const group = new THREE.Group();
  const xs = Array.from({ length: n }, (_, i) => -spread / 2 + (spread * i) / (n - 1));
  const dash = glossy(0xdfe9ff, { transparent: true, opacity: 0.75 });
  for (let x = xs[0]; x < xs[n - 1]; x += 0.36) group.add(rod(new THREE.Vector3(x, 0, 0), new THREE.Vector3(Math.min(x + 0.2, xs[n - 1]), 0, 0), 0.025, dash));
  xs.forEach((x) => {
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.58, 64, 64), glass({ color: 0xf2f7ff, thickness: 0.25, roughness: 0.08 }));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.018, 12, 96), glossy(0xffffff, { transparent: true, opacity: 0.9 }));
    shell.position.set(x, 0, 0); ring.position.set(x, 0, 0);
    group.add(shell, ring);
  });
  scene.add(group);
  renderer.render(scene, camera);
  group.updateMatrixWorld(true);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  return xs.map((x) => { const v = new THREE.Vector3(x, 0, 0).applyMatrix4(group.matrixWorld).project(camera); return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h }; });
}

/** A unit chart of glass spheres: `n` units in `cols` columns, the last `bad` units drawn in coral. */
export function renderUnits(canvas, { n = 39, bad = 1, cols = 13, gap = 1.05, z = 22 } = {}) {
  const { renderer, scene, camera } = setup(canvas, { z, fov: 20, exposure: 1.08 });
  const group = new THREE.Group();
  const rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    const c = i % cols, r = Math.floor(i / cols);
    const x = (c - (cols - 1) / 2) * gap, y = ((rows - 1) / 2 - r) * gap;
    const isBad = i >= n - bad;
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.42, 48, 48), isBad
      ? glossy(0xff7a6b, { emissive: 0xff5a48, emissiveIntensity: 0.2 })
      : glass({ color: 0xdcebff, thickness: 1.1, attenuationColor: new THREE.Color(0x4090f0), attenuationDistance: 1.5 }));
    shell.position.set(x, y, 0);
    group.add(shell);
    if (!isBad) { const core = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 32), glossy(0xffffff, { emissive: 0x6ea2ff, emissiveIntensity: 0.6 })); core.position.set(x, y, 0); group.add(core); }
    else { const g = glowSprite("rgba(255,120,100,0.55)", 1.6); g.position.set(x, y, -0.1); group.add(g); }
  }
  group.rotation.x = -0.05;
  scene.add(group);
  renderer.render(scene, camera);
}

// Hero 3D scene: five silver iPhone models in a fan, each showing a screen.
// Loaded lazily (dynamic import) so three.js never blocks the first paint.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const SILVER = ['EDIT_BODY_COLOR', 'side_button_frame', 'back_cam_frame'];
const BLACK = ['frame', 'sensor', 'Speakers', 'island_frame', 'lens', 'lens_2', 'lens_texture_4', 'back_lens', 'lensss', 'lensss.001'];

function material(name, original) {
  if (name.startsWith('Screen')) return null; // replaced per phone
  if (SILVER.includes(name)) {
    return new THREE.MeshStandardMaterial({ color: 0xd9dbde, metalness: 1, roughness: 0.22 });
  }
  if (name === 'EDIT__BACK_MAGSAFE_COVER' || name === 'filler') {
    return new THREE.MeshStandardMaterial({ color: 0xe4e5e7, metalness: 0.35, roughness: 0.45 });
  }
  // the Dynamic Island and front sensors: unlit pure black, as on a real phone
  if (['island_frame', 'sensor', 'lensss', 'lensss.001', 'front_lens_texture'].includes(name)) {
    return new THREE.MeshBasicMaterial({ color: 0x000000 });
  }
  if (BLACK.includes(name) || name.startsWith('frame:')) return new THREE.MeshStandardMaterial({ color: 0x030304, metalness: 0, roughness: 0.55 });
  if (name === 'camera_glass') {
    return new THREE.MeshPhysicalMaterial({ color: 0x000000, transparent: true, opacity: 0.15, roughness: 0, metalness: 0 });
  }
  if (name === 'screws' || name === 'Charging_port' || name === 'signal_antennas') {
    return new THREE.MeshStandardMaterial({ color: 0x8d8f93, metalness: 0.8, roughness: 0.35 });
  }
  // textured bits (lens rings, flash, front camera) keep their textures
  if (original?.map) {
    return new THREE.MeshStandardMaterial({ map: original.map, metalness: 0.3, roughness: 0.3 });
  }
  return new THREE.MeshStandardMaterial({ color: 0x1a1a1c, metalness: 0.4, roughness: 0.4 });
}

/* Screen artwork, drawn into a canvas: the client's poster if given, else the brand screen */
function loadImage(src) {
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = () => res(null);
    img.src = src;
  });
}

async function screenTexture({ poster, logo }) {
  const W = 540;
  const H = 1170;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');

  const bg = g.createRadialGradient(W / 2, 0, 0, W / 2, 0, H * 0.9);
  bg.addColorStop(0, '#16404c');
  bg.addColorStop(0.55, '#0b0b0c');
  bg.addColorStop(1, '#000');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  const img = poster ? await loadImage(poster) : null;
  if (img) {
    const s = Math.max(W / img.width, H / img.height);
    g.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s);
  } else if (logo) {
    const l = await loadImage('/brand/logo-holo-720.webp');
    if (l) {
      const w = W * 0.86;
      const h = (l.height / l.width) * w;
      g.drawImage(l, (W - w) / 2, H * 0.27 - h / 2, w, h);
    }
  } else {
    // the brand star with its line, across the screen
    const star = await loadImage('/brand/star-line-1600.webp');
    if (star) {
      const w = W * 2; // the line runs past the screen edges, the star stays large
      const h = (star.height / star.width) * w;
      g.drawImage(star, (W - w) / 2, H * 0.27 - h / 2, w, h);
    }
  }

  // reel interface: caption bars and side icons
  g.fillStyle = 'rgba(255,255,255,0.32)';
  roundRect(g, 40, H - 150, W * 0.55, 16, 8);
  g.fillStyle = 'rgba(255,255,255,0.2)';
  roundRect(g, 40, H - 120, W * 0.38, 16, 8);
  g.fillStyle = 'rgba(255,255,255,0.85)';
  [H - 420, H - 340, H - 260].forEach((cy) => {
    g.beginPath();
    g.arc(W - 60, cy, 18, 0, Math.PI * 2);
    g.fill();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false;
  tex.anisotropy = 4;
  return tex;
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.fill();
}

// Fan layout (model units: a phone is ~241 wide, 500 tall)
const LAYOUT = [
  { x: -560, y: -95, z: -40, rz: 0.13, ry: 0.32 },
  { x: -285, y: -35, z: -10, rz: 0.06, ry: 0.16 },
  { x: 0, y: 0, z: 40, rz: 0, ry: 0, s: 1.12 },
  { x: 285, y: -35, z: -10, rz: -0.06, ry: -0.16 },
  { x: 560, y: -95, z: -40, rz: -0.13, ry: -0.32 },
];

export async function mountPhoneScene(host, { screens, motionAllowed, onReady }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  const key = new THREE.DirectionalLight(0xffffff, 1.2);
  key.position.set(-400, 600, 900);
  scene.add(key);

  const camera = new THREE.PerspectiveCamera(26, 1, 10, 20000);

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync('/models/phone.glb');
  const base = gltf.scene;
  const shared = new Map();
  base.traverse((o) => {
    if (!o.isMesh) return;
    const name = o.material?.name || '';
    if (!shared.has(name)) shared.set(name, material(name, o.material));
    const m = shared.get(name);
    if (m) o.material = m;
  });

  const textures = await Promise.all(screens.map((s) => screenTexture(s)));
  const screenMats = textures.map((map) => new THREE.MeshBasicMaterial({ map, toneMapped: false }));

  const rig = new THREE.Group();
  scene.add(rig);
  const phones = LAYOUT.map((l, i) => {
    const p = base.clone(true);
    // the screen kept its source material (named "Screen…"): give each phone its own artwork
    p.traverse((o) => {
      if (o.isMesh && (o.material?.name || '').startsWith('Screen')) o.material = screenMats[i];
    });
    p.rotation.y = Math.PI; // the source model faces away from the camera
    const holder = new THREE.Group();
    holder.add(p);
    holder.position.set(l.x, l.y, l.z);
    holder.rotation.set(0, l.ry, l.rz);
    holder.scale.setScalar(l.s || 1);
    holder.userData = { ...l, delay: Math.abs(i - 2) * 0.12 };
    rig.add(holder);
    return holder;
  });

  // Framing: all five phones on every screen, cut by the bottom edge at the same depth as on
  // desktop. The fan's width always fits. On a wide area the top of the phones sits near the top
  // (desktop); on a taller area the cut line stays where it is on desktop and the space above
  // the phones simply grows.
  const FAN_W = 1800; // world width that must fit
  const REF_ASPECT = 4.3; // the desktop hero's phone area (about 1440 x 330)
  const REF_HH = FAN_W / REF_ASPECT / 2;
  const CUT_Y = 280 - REF_HH * 1.8; // world height of the bottom edge on desktop
  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const hh = FAN_W / camera.aspect / 2;
    const cy = camera.aspect >= REF_ASPECT ? 280 - hh * 0.8 : CUT_Y + hh;
    const halfV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = hh / halfV;
    camera.position.set(0, cy, dist);
    camera.lookAt(0, cy, 0);
    camera.updateProjectionMatrix();
  }
  resize();

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e) => {
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  if (motionAllowed) window.addEventListener('pointermove', onPointer, { passive: true });

  const start = performance.now();
  const ease = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
  let raf = 0;
  let visible = true;

  function frame(now) {
    const t = (now - start) / 1000;
    phones.forEach((p, i) => {
      const d = p.userData;
      const k = motionAllowed ? ease((t - 0.3 - d.delay) / 1.2) : 1;
      const bob = motionAllowed ? Math.sin(t * 0.9 + i * 0.8) * 7 : 0;
      p.position.y = d.y - (1 - k) * 700 + bob;
      p.rotation.y = d.ry + (motionAllowed ? Math.sin(t * 0.5 + i) * 0.03 : 0);
    });
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    rig.rotation.y = pointer.x * 0.12;
    rig.rotation.x = pointer.y * 0.04;
    renderer.render(scene, camera);
    if (motionAllowed && visible) raf = requestAnimationFrame(frame);
  }

  // A strict GPU may reject a shader: then keep the still picture instead of an empty canvas
  let shaderFailed = false;
  renderer.debug.onShaderError = () => {
    shaderFailed = true;
  };
  renderer.compile(scene, camera);
  renderer.render(scene, camera);
  if (shaderFailed || !renderer.getContext() || renderer.getContext().isContextLost()) {
    renderer.dispose();
    throw new Error('WebGL shaders failed to compile');
  }

  host.appendChild(canvas);
  frame(performance.now());
  if (!motionAllowed) frame(start + 5000);
  onReady?.();

  const io = new IntersectionObserver(([e]) => {
    const was = visible;
    visible = e.isIntersecting && !document.hidden;
    if (visible && !was && motionAllowed) raf = requestAnimationFrame(frame);
  });
  io.observe(host);
  const onVis = () => {
    const was = visible;
    visible = !document.hidden;
    if (visible && !was && motionAllowed) raf = requestAnimationFrame(frame);
  };
  document.addEventListener('visibilitychange', onVis);
  const ro = new ResizeObserver(() => {
    resize();
    if (!motionAllowed) frame(start + 5000);
  });
  ro.observe(host);

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('pointermove', onPointer);
    textures.forEach((t) => t.dispose());
    screenMats.forEach((m) => m.dispose());
    shared.forEach((m) => m?.dispose());
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
    canvas.remove();
  };
}

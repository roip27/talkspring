// TalkSpring cartoon tutor: an original stylised 3D character built only from code (three.js, MIT).
// No downloaded models or textures. Blinks, looks around, breathes, nods and moves its mouth while it speaks.
import * as THREE from 'three';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const col = c => new THREE.Color(c);

function skinMat(c) {
  return new THREE.MeshPhysicalMaterial({ color: col(c), roughness: .62, sheen: .6, sheenRoughness: .8, sheenColor: col('#ffcfb8'), clearcoat: .08 });
}
function mat(c, o = {}) { return new THREE.MeshStandardMaterial({ color: col(c), roughness: .7, ...o }) }

function irisTexture(c) {
  const s = 256, cv = document.createElement('canvas'); cv.width = cv.height = s; const g = cv.getContext('2d');
  const base = col(c), dark = base.clone().multiplyScalar(.45), light = base.clone().lerp(col('#ffffff'), .35);
  const rg = g.createRadialGradient(s / 2, s / 2, s * .08, s / 2, s / 2, s * .5);
  rg.addColorStop(0, '#' + light.getHexString()); rg.addColorStop(.55, '#' + base.getHexString()); rg.addColorStop(.92, '#' + dark.getHexString()); rg.addColorStop(1, '#1b1410');
  g.fillStyle = rg; g.beginPath(); g.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2); g.fill();
  g.globalAlpha = .18; g.strokeStyle = '#fff'; g.lineWidth = 2;
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; g.beginPath(); g.moveTo(s / 2 + Math.cos(a) * s * .16, s / 2 + Math.sin(a) * s * .16); g.lineTo(s / 2 + Math.cos(a) * s * .44, s / 2 + Math.sin(a) * s * .44); g.stroke() }
  g.globalAlpha = 1; g.fillStyle = '#0d0b0a'; g.beginPath(); g.arc(s / 2, s / 2, s * .17, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function tube(points, r, m, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points, closed);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 40, r, 10, closed), m);
}
function taperTube(points, r0, r1, m) {
  // a strand or eyebrow that is thicker in the middle
  const curve = new THREE.CatmullRomCurve3(points); const geo = new THREE.TubeGeometry(curve, 48, 1, 12, false);
  const pos = geo.attributes.position, n = 49, seg = 13;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), rr = r0 + (r1 - r0) * Math.sin(Math.PI * t), c = curve.getPointAt(t);
    for (let j = 0; j < seg; j++) { const k = i * seg + j; const v = V3(pos.getX(k), pos.getY(k), pos.getZ(k)).sub(c).multiplyScalar(rr).add(c); pos.setXYZ(k, v.x, v.y, v.z) }
  }
  geo.computeVertexNormals(); return new THREE.Mesh(geo, m);
}

// one smooth head: rounder skull, softer jaw, fuller cheeks and a small chin
function headGeometry(g) {
  const geo = new THREE.SphereGeometry(1, 112, 84), p = geo.attributes.position, v = new THREE.Vector3();
  const bump = (v, cx, cy, cz, r, a) => { const d = Math.hypot(v.x - cx, v.y - cy, v.z - cz); return d < r ? a * (1 - d / r) ** 2 * (3 - 2 * (1 - (1 - d / r))) : 0 };
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let x = v.x * .9, y = v.y * (g === 'm' ? 1.06 : 1.03), z = v.z * .93;
    if (y < 0) { const k = Math.min(1, -y); x *= 1 - .22 * k ** 1.6; z = z > 0 ? z * (1 + .1 * k) : z * (1 - .25 * k) }
    let push = 0;
    for (const s of [-1, 1]) push += bump({ x, y, z }, .42 * s, -.3, .62, .42, .07);
    push += bump({ x, y, z }, 0, -.86, .5, .3, .05) - bump({ x, y, z }, 0, .05, .85, .28, .02);
    const n = new THREE.Vector3(x, y, z).normalize(); x += n.x * push; y += n.y * push; z += n.z * push;
    p.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals(); return geo;
}

function buildCharacter(look) {
  const L = Object.assign({ skin: '#e8b48f', hair: '#3a2418', streak: null, iris: '#5b7a3a', shirt: '#6d4bd8', lips: '#c96b6b', style: 'long', g: 'f', brows: null, beard: false }, look || {});
  const root = new THREE.Group(), body = new THREE.Group(), headPivot = new THREE.Group(), head = new THREE.Group();
  root.add(body); body.add(headPivot); headPivot.position.set(0, 1.55, 0); headPivot.add(head);
  const skin = skinMat(L.skin), hairM = mat(L.hair, { roughness: .45, metalness: .05 }), shirtM = mat(L.shirt, { roughness: .85 });
  const hairDark = mat(col(L.hair).multiplyScalar(.7), { roughness: .5 });

  // torso and neck
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.62, .9, 16, 48), shirtM); torso.rotation.z = Math.PI / 2; torso.scale.set(1, 1, .62); torso.position.set(0, .2, -.05); body.add(torso);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(.3, .07, 16, 40), mat(col(L.shirt).multiplyScalar(.8))); collar.rotation.x = Math.PI / 2 - .25; collar.position.set(0, .86, .08); body.add(collar);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.27, .32, .7, 32), skin); neck.position.set(0, 1.05, 0); body.add(neck);

  // head shape: cranium + soft cheeks and chin
  const cranium = new THREE.Mesh(headGeometry(L.g), skin); head.add(cranium);
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(.17, 32, 24), skin); ear.scale.set(.45, 1, .75); ear.position.set(.88 * s, -.02, -.02); head.add(ear);
    const blush = new THREE.Mesh(new THREE.CircleGeometry(.13, 32), new THREE.MeshBasicMaterial({ color: col('#ff8a8a'), transparent: true, opacity: .22, depthWrite: false }));
    blush.position.set(.46 * s, -.27, .83); blush.lookAt(blush.position.clone().multiplyScalar(2)); head.add(blush);
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(.1, 32, 24), skin); nose.scale.set(1, .85, 1.1); nose.position.set(0, -.2, .93); head.add(nose);
  const bridge = new THREE.Mesh(new THREE.CapsuleGeometry(.05, .2, 8, 16), skin); bridge.position.set(0, -.05, .9); bridge.rotation.x = -.25; head.add(bridge);

  // eyes: sclera, iris with painted texture, eyelids that blink, lashes, highlight
  const eyes = [], lids = [];
  const sclera = new THREE.MeshPhysicalMaterial({ color: col('#fbf7f2'), roughness: .25, clearcoat: 1, clearcoatRoughness: .05 });
  const irisM = new THREE.MeshPhysicalMaterial({ map: irisTexture(L.iris), roughness: .2, clearcoat: 1, clearcoatRoughness: .02 });
  const lashM = mat('#1a1210', { roughness: .6 });
  for (const s of [-1, 1]) {
    const eye = new THREE.Group(); eye.position.set(.33 * s, .04, .7); head.add(eye);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(.21, 48, 36), sclera); ball.scale.z = .9; eye.add(ball);
    const look = new THREE.Group(); eye.add(look);
    const iris = new THREE.Mesh(new THREE.CircleGeometry(.118, 48), irisM); iris.position.z = .195; look.add(iris);
    const glint = new THREE.Mesh(new THREE.CircleGeometry(.032, 20), new THREE.MeshBasicMaterial({ color: '#fff' })); glint.position.set(.05 * s + .02, .07, .205); eye.add(glint);
    const glint2 = new THREE.Mesh(new THREE.CircleGeometry(.014, 16), new THREE.MeshBasicMaterial({ color: '#fff' })); glint2.position.set(-.04 * s, -.05, .208); eye.add(glint2);
    // upper lid (a shell of skin that rotates down) and a lower lid
    const lidPivot = new THREE.Group(); eye.add(lidPivot);
    const upper = new THREE.Mesh(new THREE.SphereGeometry(.226, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), skin); upper.rotation.x = -1.15; lidPivot.add(upper);
    const lash = new THREE.Mesh(new THREE.TorusGeometry(.226, L.g === 'f' ? .016 : .01, 8, 48, Math.PI), lashM); lash.rotation.set(0, 0, 0); lidPivot.add(lash);
    lash.rotation.x = -1.15 + Math.PI / 2; lash.rotation.order = 'XYZ';
    if (L.g === 'f') { const flick = new THREE.Mesh(new THREE.ConeGeometry(.018, .07, 8), lashM); flick.position.set(.22 * s, .02, .04); flick.rotation.z = -1.1 * s; lidPivot.add(flick) }
    const lower = new THREE.Mesh(new THREE.SphereGeometry(.224, 48, 16, 0, Math.PI * 2, Math.PI * .62, Math.PI * .38), skin); lower.rotation.x = .35; eye.add(lower);
    eyes.push(look); lids.push({ pivot: lidPivot, upper, lash });
    // eyebrow
    const bc = L.brows || col(L.hair).multiplyScalar(.85);
    const brow = taperTube([V3(-.15 * s, -.02, 0), V3(-.02 * s, .03, .02), V3(.13 * s, .015, 0), V3(.2 * s, -.03, -.03)].map(p => p.add(V3(.33 * s, .33, .78))), .008, L.g === 'f' ? .03 : .042, mat(bc, { roughness: .8 }));
    head.add(brow); eyes[s < 0 ? 0 : 1].brow = brow;
  }

  // mouth: dark inside, teeth, two lips that open with the jaw
  const mouth = new THREE.Group(); mouth.position.set(0, -.5, .86); head.add(mouth);
  const inner = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), mat('#4a1b1f', { roughness: .9 })); inner.scale.set(.17, .02, .08); mouth.add(inner);
  const teeth = new THREE.Mesh(new THREE.BoxGeometry(.2, .05, .04, 4, 2, 2), mat('#fbf8f2', { roughness: .3 })); teeth.position.set(0, .03, .02); mouth.add(teeth);
  const tongue = new THREE.Mesh(new THREE.SphereGeometry(.08, 24, 16), mat('#c55a62', { roughness: .6 })); tongue.scale.set(1.2, .4, 1); tongue.position.set(0, -.04, -.01); mouth.add(tongue);
  const lipM = new THREE.MeshPhysicalMaterial({ color: col(L.lips), roughness: .45, clearcoat: L.g === 'f' ? .5 : .1 });
  const upperLip = taperTube([V3(-.19, -.01, -.03), V3(-.08, .035, .03), V3(0, .02, .045), V3(.08, .035, .03), V3(.19, -.01, -.03)], .01, .03, lipM); mouth.add(upperLip);
  const lowerLip = taperTube([V3(-.17, -.01, -.03), V3(-.07, -.045, .03), V3(.07, -.045, .03), V3(.17, -.01, -.03)], .01, .036, lipM); mouth.add(lowerLip);
  const chin = new THREE.Group(); chin.position.set(0, -.72, .62); head.add(chin);

  // beard for some men
  if (L.beard) {
    const bm = mat(col(L.hair).multiplyScalar(.9), { roughness: .95 });
    const beard = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32, 0, Math.PI * 2, Math.PI * .5, Math.PI * .5), bm); beard.scale.set(.8, .72, .74); beard.position.set(0, -.34, .08); head.add(beard);
    const mous = taperTube([V3(-.21, -.44, .84), V3(-.09, -.39, .9), V3(.09, -.39, .9), V3(.21, -.44, .84)], .01, .038, bm); head.add(mous);
  }

  // hair
  const hair = new THREE.Group(); head.add(hair);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(1.04, 64, 48, 0, Math.PI * 2, 0, Math.PI * .52), hairM); cap.scale.set(.93, 1.02, .98); cap.rotation.x = -.62; cap.position.set(0, .08, -.05); hair.add(cap);
  const back = new THREE.Mesh(new THREE.SphereGeometry(1.03, 48, 36), hairM); back.scale.set(.9, .98, .8); back.position.set(0, .06, -.34); hair.add(back);
  const strands = [];
  if (L.style === 'short' || L.style === 'buzz') {
    const quiff = new THREE.Mesh(new THREE.SphereGeometry(.62, 48, 32), hairM); quiff.scale.set(1.25, .55, .9); quiff.position.set(.12, .86, .32); quiff.rotation.z = -.12; hair.add(quiff);
    for (const s of [-1, 1]) { const side = new THREE.Mesh(new THREE.SphereGeometry(.4, 32, 24), hairM); side.scale.set(.45, 1, 1.1); side.position.set(.8 * s, .3, -.05); hair.add(side) }
    if (L.style === 'buzz') quiff.visible = false;
  } else {
    // swept bangs from a side parting
    const part = .25;
    for (let i = 0; i < 6; i++) {
      const t = i / 5, x0 = part - .05, x1 = -.75 + t * .85;
      const st = taperTube([V3(x0, .9, .35), V3((x0 + x1) / 2, .9, .62), V3(x1, .7, .82), V3(x1 * 1.1, .5, .84)], .04, .15, hairM); hair.add(st); strands.push(st);
    }
    for (let i = 0; i < 3; i++) { const x1 = .45 + i * .14; const st = taperTube([V3(part + .05, .9, .35), V3(x1 * .8, .88, .6), V3(x1, .66, .76)], .04, .14, hairM); hair.add(st) }
    if (L.style === 'long' || L.style === 'pony') {
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
        const z = .35 - i * .22;
        const st = taperTube([V3(.85 * s, .4, z), V3(.98 * s, -.2, z - .05), V3(.95 * s, -.9, z - .1), V3(.85 * s, -1.45, z - .05)], .03, .17, i === 1 && s > 0 && L.streak ? mat(L.streak, { roughness: .45 }) : hairM); hair.add(st);
      }
      const backHair = new THREE.Mesh(new THREE.CapsuleGeometry(.75, 1.1, 12, 32), hairM); backHair.scale.set(1.05, 1, .5); backHair.position.set(0, -.65, -.5); hair.add(backHair);
    }
    if (L.style === 'bob') for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.5, 40, 30), hairM); b.scale.set(.7, 1.05, 1); b.position.set(.72 * s, -.25, -.05); hair.add(b) }
    if (L.style === 'bun') { const bun = new THREE.Mesh(new THREE.SphereGeometry(.38, 40, 30), hairM); bun.position.set(0, .95, -.55); hair.add(bun) }
    if (L.streak && L.style !== 'long') strands[0].material = mat(L.streak, { roughness: .45 });
    if (L.streak && L.style === 'long') { strands[1].material = mat(L.streak, { roughness: .45 }); strands[2].material = strands[1].material }
  }
  root.userData = { L, body, torso, headPivot, head, eyes, lids, mouth, inner, teeth, tongue, upperLip, lowerLip, chin };
  return root;
}

// mouth shapes from letters: open, wide, round
function visemeOf(ch) {
  if ('aäá'.includes(ch)) return [1, .9, 0];
  if ('eéi'.includes(ch)) return [.55, 1.1, 0];
  if ('oó'.includes(ch)) return [.75, .6, 1];
  if ('uwq'.includes(ch)) return [.4, .45, 1];
  if ('mbp'.includes(ch)) return [0, .85, 0];
  if ('fv'.includes(ch)) return [.18, .95, 0];
  if (' .,!?'.includes(ch)) return [.02, .9, 0];
  return [.32, .9, 0];
}

export class Toon {
  constructor(el, look) {
    this.el = el; this.look = look;
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    el.appendChild(r.domElement); r.domElement.style.cssText = 'width:100%;height:100%;display:block';
    const sc = this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(24, 1, .1, 50); this.camera.position.set(0, 1.5, 9.2); this.camera.lookAt(0, 1.3, 0);
    sc.add(new THREE.HemisphereLight(0xfff4ea, 0x6a5a8a, 1.15));
    const key = new THREE.DirectionalLight(0xfff0e0, 2.4); key.position.set(2.5, 4, 5); sc.add(key);
    const fill = new THREE.DirectionalLight(0xdfe8ff, .7); fill.position.set(-4, 1.5, 3); sc.add(fill);
    const rim = new THREE.DirectionalLight(0xc9b8ff, 1.6); rim.position.set(-2, 3, -4); sc.add(rim);
    this.char = buildCharacter(look); sc.add(this.char);
    this.t0 = performance.now(); this.blinkAt = 1.5; this.blinkT = -1; this.gaze = V3(0, 0, 0); this.gazeTo = V3(0, 0, 0); this.nextGaze = 1;
    this.talk = null; this.open = 0; this.wide = .9; this.round = 0; this.smile = .35;
    this.resize(); this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(el);
    const loop = () => { this.raf = requestAnimationFrame(loop); this.tick() }; loop();
  }
  resize() { const w = this.el.clientWidth || 300, h = this.el.clientHeight || 300; this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix() }
  speak(text, rate = 1) { const s = String(text || '').toLowerCase(); this.talk = { s, t: performance.now(), cps: 13.5 * (rate || 1) } }
  boundary(charIndex) { if (this.talk) this.talk.t = performance.now() - charIndex / this.talk.cps * 1000 }
  stop() { this.talk = null }
  tick() {
    const now = performance.now(), t = (now - this.t0) / 1000, U = this.char.userData;
    // breathing and idle sway
    U.torso.scale.x = 1 + Math.sin(t * 1.6) * .008; U.body.position.y = Math.sin(t * 1.6) * .006;
    const talking = !!this.talk;
    U.headPivot.rotation.y = Math.sin(t * .37) * .07 + Math.sin(t * .91) * .03 + this.gaze.x * .25;
    U.headPivot.rotation.x = Math.sin(t * .53) * .025 + (talking ? Math.sin(t * 5.3) * .02 : 0) - this.gaze.y * .15;
    U.headPivot.rotation.z = Math.sin(t * .29) * .035;
    // gaze: look mostly at the camera, sometimes away
    if (t > this.nextGaze) { const away = Math.random() < (talking ? .35 : .5); this.gazeTo.set(away ? (Math.random() - .5) * .5 : (Math.random() - .5) * .06, away ? (Math.random() - .3) * .25 : (Math.random() - .5) * .04, 0); this.nextGaze = t + .7 + Math.random() * 2.4 }
    this.gaze.lerp(this.gazeTo, .18);
    for (const e of U.eyes) { e.rotation.y = this.gaze.x * .8; e.rotation.x = -this.gaze.y * .8 }
    // blink
    if (t > this.blinkAt && this.blinkT < 0) { this.blinkT = t; this.blinkAt = t + 1.8 + Math.random() * 3.5; if (Math.random() < .15) this.blinkAt = t + .35 }
    let close = 0; if (this.blinkT >= 0) { const k = (t - this.blinkT) / .16; close = k < .5 ? k * 2 : Math.max(0, 2 - k * 2); if (k >= 1) this.blinkT = -1 }
    const lidBase = .26 + this.gaze.y * -.25;
    for (const l of U.lids) l.pivot.rotation.x = lidBase + close * 1.05;
    // brows lift a little while talking
    for (const e of U.eyes) if (e.brow) e.brow.position.y = (talking ? Math.max(0, Math.sin(t * 2.7)) * .025 : 0) + this.gaze.y * .02;
    // mouth from text timing
    let o = .02, w = .9, r = 0;
    if (talking) {
      const i = Math.floor((now - this.talk.t) / 1000 * this.talk.cps);
      if (i >= this.talk.s.length + 2) this.talk = null; else { const v = visemeOf(this.talk.s[i] || ' '); o = v[0]; w = v[1]; r = v[2] }
    }
    this.open += (o - this.open) * .35; this.wide += (w - this.wide) * .3; this.round += (r - this.round) * .3;
    this.smile += ((talking ? .25 : .4) - this.smile) * .05;
    const op = this.open;
    U.inner.scale.set(.15 * (1 - this.round * .35), .015 + op * .1, .07);
    U.inner.position.y = -op * .04;
    U.teeth.visible = op > .25; U.teeth.position.y = .02 - op * .01;
    U.tongue.position.y = -.03 - op * .06;
    U.upperLip.position.y = op * .012 + this.smile * .01; U.lowerLip.position.y = -op * .1;
    const sx = this.wide * (1 - this.round * .35) + this.smile * .06; U.upperLip.scale.x = sx; U.lowerLip.scale.x = sx * .97; U.lowerLip.scale.y = 1 + this.round * .3;
    U.upperLip.position.z = this.round * .03; U.lowerLip.position.z = this.round * .03;
    U.chin.position.y = -.72 - op * .06;
    this.renderer.render(this.scene, this.camera);
  }
  destroy() { cancelAnimationFrame(this.raf); this.ro && this.ro.disconnect(); this.renderer.dispose(); this.renderer.domElement.remove() }
}

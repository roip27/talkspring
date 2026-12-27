// TalkSpring cartoon tutor: an original stylised 3D character built only from code (three.js, MIT).
// No downloaded models or textures. Blinks, looks around, breathes, nods and moves its mouth while it speaks.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const col = c => new THREE.Color(c);
function rnd(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296 }

// a smooth ellipsoid bump: centre c, radii r (x,y,z), amount a
function bump(p, c, r, a) { const dx = (p.x - c[0]) / r[0], dy = (p.y - c[1]) / r[1], dz = (p.z - c[2]) / r[2]; const d = dx * dx + dy * dy + dz * dz; return d < 1 ? a * (1 - d) * (1 - d) : 0 }

// ---------- head: one sculpted surface with painted skin tones ----------
function headGeometry(L) {
  const geo = new THREE.SphereGeometry(1, 150, 120), p = geo.attributes.position, v = new THREE.Vector3(), n = new THREE.Vector3();
  const base = col(L.skin), rosy = base.clone().lerp(col('#e0605a'), .32), shade = base.clone().multiplyScalar(.8), light = base.clone().lerp(col('#fff3e8'), .16);
  const colors = new Float32Array(p.count * 3), c = new THREE.Color();
  const m = L.g === 'm';
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let x = v.x * (m ? .84 : .8), y = v.y * 1.1, z = v.z * .94;
    if (y < 0) { const k = Math.min(1, -y); x *= 1 - (m ? .18 : .28) * k ** 1.15; z = z > 0 ? z * (1 + .05 * k) : z * (1 - .2 * k); y *= 1 - .08 * k * k }
    const P = { x, y, z };
    let d = 0;
    d += bump(P, [0, -.15, .93], [.085, .2, .18], m ? .14 : .11);
    d += bump(P, [0, -.29, .97], [.075, .06, .1], .05); d += bump(P, [0, -.34, .96], [.05, .03, .08], -.015);
    for (const s of [-1, 1]) {
      d += bump(P, [.075 * s, -.31, .9], [.05, .04, .07], .035);
      d += bump(P, [.32 * s, .02, .84], [.2, .15, .2], -.09);
      d += bump(P, [.33 * s, .25, .84], [.22, .07, .14], .035);
      d += bump(P, [.5 * s, -.12, .72], [.24, .16, .24], .03);
    }
    d += bump(P, [0, -.48, .93], [.22, .1, .14], .02);
    d += bump(P, [0, -.38, .95], [.05, .05, .08], -.012);
    d += bump(P, [0, -.86, .58], [.18, .12, .18], .04);
    n.set(x, y, z).normalize(); x += n.x * d; y += n.y * d; z += n.z * d;
    p.setXYZ(i, x, y, z);
    c.copy(base);
    let r = 0; for (const s of [-1, 1]) r += bump(P, [.45 * s, -.32, .72], [.25, .2, .3], 1) * .7 + bump(P, [.9 * s, 0, 0], [.2, .3, .3], 1) * .6;
    r += bump(P, [0, -.22, .95], [.12, .14, .2], 1) * .6;
    c.lerp(rosy, Math.min(1, r) * (L.blush ?? 1));
    let sh = 0; for (const s of [-1, 1]) sh += bump(P, [.32 * s, .05, .82], [.2, .16, .2], 1) * .55;
    sh += Math.max(0, -y - .55) * 1.2;
    c.lerp(shade, Math.min(1, sh));
    c.lerp(light, bump(P, [0, .55, .7], [.5, .35, .4], 1) * .8);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals(); return geo;
}

// a layer that hugs the head (hair cap, beard): the head surface pushed out where the field is positive
// and tucked under the skin where it is negative, so the edge comes out smooth
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) };
function shellFrom(geo, off, field) {
  const pos = geo.attributes.position, nor = geo.attributes.normal, idx = geo.index.array, out = new Float32Array(pos.count * 3), keep = [], f = new Float32Array(pos.count);
  const v = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); n.fromBufferAttribute(nor, i); f[i] = field(v); const o = -.03 + (off + .03) * sstep(-.5, .5, f[i]); out[i * 3] = v.x + n.x * o; out[i * 3 + 1] = v.y + n.y * o; out[i * 3 + 2] = v.z + n.z * o }
  for (let t = 0; t < idx.length; t += 3) { const a = idx[t], b = idx[t + 1], c = idx[t + 2]; if (Math.max(f[a], f[b], f[c]) > -.6) keep.push(a, b, c) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(out, 3)); g.setIndex(keep); g.computeVertexNormals(); return g;
}
function hairField(front) { return v => { const a = Math.abs(Math.atan2(v.x, v.z)); const H = front - (front - .3) * sstep(.5, 1.3, a) - .4 * sstep(1.5, 2.1, a) - .3 * sstep(2.2, 2.9, a); return (v.y - H) / .05 } }
function beardField(v) {
  const hole = ((v.x / .27) ** 2 + ((v.y + .52) / .15) ** 2 - 1) / .3;
  const low = (-.4 + Math.max(0, Math.abs(v.x) - .28) * .75 - v.y) / .05;
  return Math.min(hole, low, (v.z + .3) / .08);
}

function skinMat(c, vc) {
  return new THREE.MeshPhysicalMaterial({ color: vc ? '#ffffff' : col(c), vertexColors: !!vc, roughness: .58, sheen: .25, sheenRoughness: .7, sheenColor: col('#ffcbb5'), specularIntensity: .3 });
}
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: col(c), roughness: .7, ...o });

function irisTexture(c) {
  const s = 512, cv = document.createElement('canvas'); cv.width = cv.height = s; const g = cv.getContext('2d');
  const base = col(c), dark = base.clone().multiplyScalar(.35), light = base.clone().lerp(col('#fff2c8'), .45);
  const rg = g.createRadialGradient(s / 2, s / 2, s * .06, s / 2, s / 2, s * .5);
  rg.addColorStop(0, '#' + light.getHexString()); rg.addColorStop(.42, '#' + base.getHexString()); rg.addColorStop(.86, '#' + dark.getHexString()); rg.addColorStop(1, '#120c0a');
  g.fillStyle = rg; g.beginPath(); g.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2); g.fill();
  const R = rnd(7);
  for (let i = 0; i < 160; i++) { const a = R() * Math.PI * 2, r0 = s * (.15 + R() * .05), r1 = s * (.3 + R() * .17); g.strokeStyle = R() < .5 ? 'rgba(255,255,240,.13)' : 'rgba(0,0,0,.14)'; g.lineWidth = 1 + R() * 2; g.beginPath(); g.moveTo(s / 2 + Math.cos(a) * r0, s / 2 + Math.sin(a) * r0); g.lineTo(s / 2 + Math.cos(a + .05) * r1, s / 2 + Math.sin(a + .05) * r1); g.stroke() }
  g.fillStyle = '#070505'; g.beginPath(); g.arc(s / 2, s / 2, s * .16, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function taperTube(points, r0, r1, m, segs = 48, rad = 12) {
  const curve = new THREE.CatmullRomCurve3(points); const geo = new THREE.TubeGeometry(curve, segs, 1, rad, false);
  const pos = geo.attributes.position, n = segs + 1, seg = rad + 1;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), rr = r0 + (r1 - r0) * Math.sin(Math.PI * t), c = curve.getPointAt(t);
    for (let j = 0; j < seg; j++) { const k = i * seg + j; const v = V3(pos.getX(k), pos.getY(k), pos.getZ(k)).sub(c).multiplyScalar(rr).add(c); pos.setXYZ(k, v.x, v.y, v.z) }
  }
  geo.computeVertexNormals(); return new THREE.Mesh(geo, m);
}

// one lock of hair: wide at the root, a point at the tip, slightly flattened
function lock(points, w, m) {
  const curve = new THREE.CatmullRomCurve3(points), segs = 36, rad = 10, geo = new THREE.TubeGeometry(curve, segs, 1, rad, false), pos = geo.attributes.position;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, rr = w * (1 - t ** 2.2) ** .9 * (t < .08 ? .6 + t * 5 : 1), c = curve.getPointAt(t), tan = curve.getTangentAt(t), side = V3(0, 1, 0).cross(tan); if (side.lengthSq() < 1e-4) side.set(1, 0, 0); side.normalize(); const bin = tan.clone().cross(side).normalize();
    for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; const v = V3(pos.getX(k), pos.getY(k), pos.getZ(k)).sub(c); const a = v.dot(side), b = v.dot(bin); v.copy(side).multiplyScalar(a * 1.35).add(bin.clone().multiplyScalar(b * .42)).add(tan.clone().multiplyScalar(v.dot(tan))); v.multiplyScalar(rr).add(c); pos.setXYZ(k, v.x, v.y, v.z) }
  }
  geo.computeVertexNormals(); return new THREE.Mesh(geo, m);
}

function hairMats(c, n = 4) {
  const b = col(c), out = [];
  for (let i = 0; i < n; i++) { const h = b.clone().offsetHSL(0, 0, (i - n / 2) * .01); out.push(new THREE.MeshPhysicalMaterial({ color: h, roughness: .5, sheen: .45, sheenRoughness: .4, sheenColor: h.clone().lerp(col('#ffffff'), .12) })) }
  return out;
}

function buildCharacter(look) {
  const L = Object.assign({ skin: '#e8b48f', hair: '#3a2418', streak: null, iris: '#5b7a3a', shirt: '#6d4bd8', lips: '#c96b6b', style: 'long', g: 'f', brows: null, beard: false, seed: 3 }, look || {});
  const R = rnd(L.seed * 97 + L.hair.length);
  const root = new THREE.Group(), body = new THREE.Group(), headPivot = new THREE.Group(), head = new THREE.Group();
  root.add(body); body.add(headPivot); headPivot.position.set(0, 1.58, 0); headPivot.add(head);
  const skinV = skinMat(L.skin, true), skin = skinMat(L.skin), HM = hairMats(L.hair);
  const shirtM = new THREE.MeshPhysicalMaterial({ color: col(L.shirt), roughness: .88, sheen: .25, sheenRoughness: .9, sheenColor: col(L.shirt).lerp(col('#ffffff'), .15) });

  const prof = [[0, -1.2], [1.0, -1.2], [1.12, -.6], [1.08, .02], [.95, .3], [.62, .44], [.33, .5], [0, .52]].map(([r, y]) => new THREE.Vector2(r, y));
  const torso = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), shirtM); torso.scale.set(1, 1, .58); torso.position.set(0, .2, -.05); body.add(torso);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(.3, .055, 16, 48), std(col(L.shirt).multiplyScalar(.85), { roughness: .9 })); collar.rotation.x = Math.PI / 2 - .18; collar.scale.set(1, 1.1, 1); collar.position.set(0, .72, .04); body.add(collar);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.25, .3, .75, 40), skin); neck.position.set(0, 1.08, 0); body.add(neck);

  const headGeo = headGeometry(L); const cranium = new THREE.Mesh(headGeo, skinV); head.add(cranium);
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(.17, 32, 24), skin); ear.scale.set(.4, 1, .7); ear.position.set(.86 * s, -.04, -.04); ear.rotation.y = .3 * s; head.add(ear);
    const inner = new THREE.Mesh(new THREE.SphereGeometry(.1, 24, 16), std(col(L.skin).multiplyScalar(.82), { roughness: .8 })); inner.scale.set(.3, .8, .5); inner.position.set(.9 * s, -.04, -.01); head.add(inner);
  }

  const eyes = [], lids = [];
  const sclera = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .4 });
  const irisM = new THREE.MeshStandardMaterial({ map: irisTexture(L.iris), roughness: .5 });
  const cornea = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .05, roughness: 0, clearcoat: 1, clearcoatRoughness: 0, depthWrite: false });
  const lashM = std('#120c0a', { roughness: .6 });
  const lidSkin = skinMat(col(L.skin).multiplyScalar(.97));
  for (const s of [-1, 1]) {
    const eye = new THREE.Group(); eye.position.set(.31 * s, .04, .65); head.add(eye);
    const bg = new THREE.SphereGeometry(.215, 48, 36), bp = bg.attributes.position, scol = new Float32Array(bp.count * 3); for (let q = 0; q < bp.count; q++) { const yy = bp.getY(q) / .215, k = .93 - Math.max(0, yy) * .22; scol[q * 3] = .94 * k; scol[q * 3 + 1] = .91 * k; scol[q * 3 + 2] = .87 * k } bg.setAttribute("color", new THREE.BufferAttribute(scol, 3)); const ball = new THREE.Mesh(bg, sclera); eye.add(ball);
    const look = new THREE.Group(); eye.add(look);
    const iris = new THREE.Mesh(new THREE.CircleGeometry(.125, 56), irisM); iris.position.z = .217; look.add(iris);
    const glint = new THREE.Mesh(new THREE.CircleGeometry(.02, 20), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .95 })); glint.position.set(.045, .055, .22); look.add(glint); const glint2 = new THREE.Mesh(new THREE.CircleGeometry(.009, 12), glint.material); glint2.position.set(-.04, -.045, .221); look.add(glint2);
    const lidPivot = new THREE.Group(); eye.add(lidPivot);
    const upper = new THREE.Mesh(new THREE.SphereGeometry(.227, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), lidSkin); upper.rotation.x = -1.15; lidPivot.add(upper);
    const lash = new THREE.Mesh(new THREE.TorusGeometry(.228, L.g === 'f' ? .014 : .009, 8, 48, Math.PI), lashM); lash.rotation.x = -1.15 + Math.PI / 2; lidPivot.add(lash);
    if (L.g === 'f') for (let k = 0; k < 9; k++) { const a = .25 + k / 8 * (Math.PI - .5), cone = new THREE.Mesh(new THREE.ConeGeometry(.007, .05 + (s * (Math.PI / 2 - a) > 0 ? .025 : 0), 6), lashM); const g = new THREE.Group(); g.rotation.x = -1.15 + Math.PI / 2; lidPivot.add(g); cone.position.set(Math.cos(a) * .23, Math.sin(a) * .23, 0); cone.rotation.z = a - Math.PI / 2; cone.rotateX(.9); g.add(cone) }
    const crease = taperTube([V3(-.17, .14, .07), V3(-.06, .2, .13), V3(.06, .2, .13), V3(.17, .13, .06)].map(p => p.setX(p.x * s)), .002, .008, std(col(L.skin).multiplyScalar(.7), { roughness: .9 })); eye.add(crease);
    const lower = new THREE.Mesh(new THREE.SphereGeometry(.224, 48, 16, 0, Math.PI * 2, Math.PI * .63, Math.PI * .37), lidSkin); lower.rotation.x = .3; eye.add(lower);
    eyes.push(look); lids.push({ pivot: lidPivot });
    const bc = L.brows || col(L.hair).multiplyScalar(.85);
    const brow = taperTube([V3(-.15 * s, -.03, 0), V3(-.03 * s, .03, .03), V3(.11 * s, .025, .01), V3(.2 * s, -.03, -.04)].map(p => p.add(V3(.32 * s, .3, .79))), .006, L.g === 'f' ? .026 : .04, std(bc, { roughness: .85 }), 40, 10);
    head.add(brow); look.brow = brow;
  }

  const mouth = new THREE.Group(); mouth.position.set(0, -.52, .91); head.add(mouth);
  const inner = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), std('#3d1418', { roughness: .95 })); inner.scale.set(.15, .015, .07); mouth.add(inner);
  const teeth = new THREE.Mesh(new THREE.CapsuleGeometry(.025, .14, 6, 16), std('#f8f4ec', { roughness: .3 })); teeth.rotation.z = Math.PI / 2; teeth.position.set(0, .025, .005); mouth.add(teeth);
  const tongue = new THREE.Mesh(new THREE.SphereGeometry(.08, 24, 16), std('#b8525a', { roughness: .55 })); tongue.scale.set(1.15, .4, 1); tongue.position.set(0, -.04, -.02); mouth.add(tongue);
  const lipM = new THREE.MeshPhysicalMaterial({ color: col(L.lips), roughness: .38, clearcoat: L.g === 'f' ? .45 : .1, clearcoatRoughness: .3, sheen: .4 });
  const upperLip = taperTube([V3(-.21, .03, -.06), V3(-.12, .028, .015), V3(-.04, .036, .045), V3(0, .022, .05), V3(.04, .036, .045), V3(.12, .028, .015), V3(.21, .03, -.06)], .008, L.g === 'f' ? .034 : .022, lipM); mouth.add(upperLip);
  const lowerLip = taperTube([V3(-.19, .025, -.06), V3(-.09, -.03, .025), V3(0, -.038, .035), V3(.09, -.03, .025), V3(.19, .025, -.06)], .008, L.g === 'f' ? .044 : .032, lipM); mouth.add(lowerLip);

  if (L.beard) {
    const bm = hairMats(L.hair, 1)[0]; bm.roughness = .8;
    const beard = new THREE.Group(); head.add(beard);
    // a short full beard: a smooth band along the jaw and a rounded chin, with the mouth left clear
    const shell = new THREE.Mesh(shellFrom(headGeo, .04, beardField), bm); beard.add(shell);
    const mous = taperTube([V3(-.21, -.47, .9), V3(-.09, -.43, .98), V3(.09, -.43, .98), V3(.21, -.47, .9)], .01, .035, bm); head.add(mous);
  }

  const hair = new THREE.Group(); head.add(hair);
  const scalp = new THREE.Mesh(shellFrom(headGeo, .05, hairField(L.g === 'm' ? .58 : .5)), HM[0]); hair.add(scalp);
  const backShell = new THREE.Mesh(shellFrom(headGeo, .09, v => Math.min((.05 - v.z) / .1, (v.y + .6) / .1)), HM[0]); if (L.style !== 'short' && L.style !== 'buzz') hair.add(backShell);
  const pick = () => HM[Math.floor(R() * HM.length)];
  const streakM = L.streak ? hairMats(L.streak, 2) : null;
  const scalpPt = (th, ph, r = 1.03) => V3(Math.sin(ph) * Math.sin(th) * .88 * r, Math.cos(ph) * 1.13 * r + .07, Math.sin(ph) * Math.cos(th) * .97 * r - .04);
  if (L.style === 'short' || L.style === 'buzz') {
    const n = L.style === 'buzz' ? 0 : 90;
    for (let i = 0; i < n; i++) {
      const th = (R() - .5) * 2.6, ph = .05 + R() * .6, p0 = scalpPt(th, ph, 1.0), nrm = p0.clone().normalize();
      const flow = V3(0, .55, 1).sub(nrm.clone().multiplyScalar(nrm.dot(V3(0, .55, 1)))).normalize();
      const p1 = p0.clone().add(flow.clone().multiplyScalar(.2)).add(nrm.clone().multiplyScalar(.02)), p2 = p1.clone().add(flow.clone().multiplyScalar(.2)).add(nrm.clone().multiplyScalar(-.025));
      hair.add(lock([p0, p1, p2], .11 + R() * .03, pick()));
    }
  } else {
    const part = .28;
    for (let i = 0; i < 30; i++) {
      const t = i / 29, x1 = -.74 + t * 1.2, root = V3(part + (R() - .5) * .06, 1.0, .25 + R() * .06);
      const mid = V3((root.x + x1) / 2, .93, .66 + R() * .05), tip = V3(x1 * 1.05, .52 + Math.abs(x1) * .1 + R() * .06, .84 - Math.abs(x1) * .12);
      const m = streakM && i >= 4 && i <= 9 ? streakM[i % 2] : pick(); hair.add(lock([root, mid, tip], .12 + R() * .03, m));
    }
    if (L.style === 'long' || L.style === 'pony') {
      for (const s of [-1, 1]) for (let i = 0; i < 16; i++) {
        const z = .45 - i * .09 + R() * .03, th = s * (.95 + i * .1), r0 = scalpPt(th, .9 + R() * .2, 1.0);
        const pts = [r0, V3(.98 * s, .1, z * .9), V3(1.0 * s + (R() - .5) * .08, -.6, z * .85 - .05), V3(.92 * s + (R() - .5) * .12, -1.35 - R() * .25, z * .7)];
        const m = streakM && s > 0 && (i === 1 || i === 2) ? streakM[0] : pick(); hair.add(lock(pts, .16 + R() * .04, m));
      }
      const mass = new THREE.Mesh(new THREE.CapsuleGeometry(.78, 1.2, 16, 40), HM[0]); mass.scale.set(1.08, 1, .45); mass.position.set(0, -.55, -.52); hair.add(mass);
      for (let i = 0; i < 22; i++) { const x = -.85 + i / 21 * 1.7; hair.add(lock([V3(x * .7, .75, -.72), V3(x * 1.0, -.1, -.9), V3(x * 1.05, -.9, -.82), V3(x * .98, -1.5, -.66)], .2, pick())) }
    }
    if (L.style === 'bob') for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const z = .42 - i * .1, r0 = scalpPt(s * (.95 + i * .12), .85 + R() * .2, 1.0); hair.add(lock([r0, V3(1.0 * s, .0, z), V3(.96 * s, -.45, z * .9), V3(.8 * s, -.62, z * .85 + .04)], .14, pick())) }
    if (L.style === 'bun') { const bun = new THREE.Mesh(new THREE.SphereGeometry(.36, 40, 30), HM[2]); bun.position.set(0, .98, -.55); hair.add(bun); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; hair.add(lock([V3(Math.cos(a) * .3, .98 + Math.sin(a) * .3, -.4), V3(Math.cos(a + .6) * .36, .98 + Math.sin(a + .6) * .36, -.6), V3(Math.cos(a + 1.2) * .2, .98 + Math.sin(a + 1.2) * .2, -.82)], .1, pick())) } }
  }
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } });
  root.userData = { L, body, torso, headPivot, head, eyes, lids, mouth, inner, teeth, tongue, upperLip, lowerLip };
  return root;
}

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
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .95;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(r.domElement); r.domElement.style.cssText = 'width:100%;height:100%;display:block';
    const sc = this.scene = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .28; pm.dispose();
    this.camera = new THREE.PerspectiveCamera(22, 1, .1, 50); this.camera.position.set(0, 1.55, 9.6); this.camera.lookAt(0, 1.32, 0);
    sc.add(new THREE.HemisphereLight(0xfff4ea, 0x5d5078, .55));
    const key = new THREE.DirectionalLight(0xfff0e2, 2.6); key.position.set(2.2, 4.2, 5.2); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -2.2, bottom: -2.2, right: 2.2, top: 2.2, near: 2, far: 14 }); key.shadow.camera.updateProjectionMatrix(); key.shadow.radius = 6; key.shadow.bias = -.0008; key.shadow.normalBias = .02; sc.add(key);
    const fill = new THREE.DirectionalLight(0xe4ecff, .55); fill.position.set(-4, 1.2, 3.5); sc.add(fill);
    const rim = new THREE.DirectionalLight(0xd9ccff, 2.2); rim.position.set(-2.5, 3, -4.5); sc.add(rim);
    const rim2 = new THREE.DirectionalLight(0xffe2c8, 1.2); rim2.position.set(3, 2, -4); sc.add(rim2);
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
    U.torso.scale.x = 1 + Math.sin(t * 1.6) * .006; U.body.position.y = Math.sin(t * 1.6) * .006;
    const talking = !!this.talk;
    U.headPivot.rotation.y = Math.sin(t * .37) * .07 + Math.sin(t * .91) * .03 + this.gaze.x * .25;
    U.headPivot.rotation.x = Math.sin(t * .53) * .025 + (talking ? Math.sin(t * 5.3) * .018 : 0) - this.gaze.y * .15;
    U.headPivot.rotation.z = Math.sin(t * .29) * .03;
    if (t > this.nextGaze) { const away = Math.random() < (talking ? .35 : .5); this.gazeTo.set(away ? (Math.random() - .5) * .5 : (Math.random() - .5) * .06, away ? (Math.random() - .3) * .25 : (Math.random() - .5) * .04, 0); this.nextGaze = t + .7 + Math.random() * 2.4 }
    this.gaze.lerp(this.gazeTo, .18);
    for (const e of U.eyes) { e.rotation.y = this.gaze.x * .8; e.rotation.x = -this.gaze.y * .8 }
    if (t > this.blinkAt && this.blinkT < 0) { this.blinkT = t; this.blinkAt = t + 1.8 + Math.random() * 3.5; if (Math.random() < .15) this.blinkAt = t + .35 }
    let close = 0; if (this.blinkT >= 0) { const k = (t - this.blinkT) / .16; close = k < .5 ? k * 2 : Math.max(0, 2 - k * 2); if (k >= 1) this.blinkT = -1 }
    const lidBase = .2 + this.gaze.y * -.25;
    for (const l of U.lids) l.pivot.rotation.x = lidBase + close * 1.02;
    for (const e of U.eyes) if (e.brow) e.brow.position.y = (talking ? Math.max(0, Math.sin(t * 2.7)) * .02 : 0) + this.gaze.y * .02;
    let o = .02, w = .9, r = 0;
    if (talking) { const i = Math.floor((now - this.talk.t) / 1000 * this.talk.cps); if (i >= this.talk.s.length + 2) this.talk = null; else { const v = visemeOf(this.talk.s[i] || ' '); o = v[0]; w = v[1]; r = v[2] } }
    this.open += (o - this.open) * .35; this.wide += (w - this.wide) * .3; this.round += (r - this.round) * .3;
    this.smile += ((talking ? .25 : .4) - this.smile) * .05;
    const op = this.open;
    U.inner.scale.set(.14 * (1 - this.round * .35), .012 + op * .09, .065); U.inner.position.y = -op * .035;
    U.teeth.visible = op > .25; U.tongue.position.y = -.03 - op * .05;
    U.upperLip.position.y = op * .01 + this.smile * .008; U.lowerLip.position.y = -op * .09;
    const sx = this.wide * (1 - this.round * .35) + this.smile * .06; U.upperLip.scale.x = sx; U.lowerLip.scale.x = sx * .97; U.lowerLip.scale.y = 1 + this.round * .3;
    U.upperLip.position.z = this.round * .03; U.lowerLip.position.z = this.round * .03;
    this.renderer.render(this.scene, this.camera);
  }
  destroy() { cancelAnimationFrame(this.raf); this.ro && this.ro.disconnect(); this.renderer.dispose(); this.renderer.domElement.remove() }
}

// Skater: tubuh bertulang yang posenya dihitung (kaki dikunci ke papan, lengan mencari seimbang), beserta papannya.
import { pasangSepatu } from './sepatu.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RINGAN } from './ringan.js';
import { TRIK } from './skate.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
// Matriks tulang dikirim lewat uniform, bukan tekstur: pada GPU Intel tekstur tulang kadang rusak.
export function tambalTulang(b, k) {
  b.onBeforeCompile = (s) => { s.uniforms.tulang = { get value() { return k.boneMatrices; } }; s.vertexShader = s.vertexShader.replace('#include <skinning_pars_vertex>', `#ifdef USE_SKINNING
    uniform mat4 bindMatrix; uniform mat4 bindMatrixInverse; uniform mat4 tulang[${k.bones.length}];
    mat4 getBoneMatrix(const in float i){ return tulang[int(i + 0.5)]; }
  #endif`); };
  b.customProgramCacheKey = () => 'tulang' + k.bones.length; b.onBeforeRender = () => { b.uniformsNeedUpdate = true; }; return b;
}
const vP = V(), eP = new THREE.Euler(), a1 = V(), a2 = V(), a3 = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), dunia = (o, v) => o.getWorldPosition(v);
export const arahkan = (o, anak, mau) => { dunia(o, a1); dunia(anak, a2).sub(a1).normalize(); q1.setFromUnitVectors(a2, a3.copy(mau).normalize()); o.parent.getWorldQuaternion(q2); o.quaternion.premultiply(q2.clone().invert().multiply(q1).multiply(q2)); o.updateWorldMatrix(false, true); };
// Dua ruas menuju sasaran dengan lutut atau siku menekuk ke arah tuas.
export const jangkau = (o, m, u, sasar, tuas) => { const p = dunia(o, V()), l1 = p.distanceTo(dunia(m, V())), l2 = dunia(m, V()).distanceTo(dunia(u, V())), d = sasar.clone().sub(p), j = Math.min(d.length(), (l1 + l2) * 0.995), n = d.normalize(), x = (l1 * l1 - l2 * l2 + j * j) / (2 * j), y = Math.sqrt(Math.max(0, l1 * l1 - x * x)), t = tuas.clone().addScaledVector(n, -tuas.dot(n)).normalize(); arahkan(o, m, n.clone().multiplyScalar(x).addScaledVector(t, y)); arahkan(m, u, p.clone().addScaledVector(n, j).sub(dunia(m, V()))); };
function buatPapan() {
  const g = new THREE.Group(), P = 0.8, L = 0.105, bentuk = (t) => { const x = Math.abs(t); return x < 0.27 ? 0 : (x - 0.27) ** 1.35 * 0.85; }; // hidung dan ekor melengkung naik
  const lapis = (y0, y1, warna, peta) => { const s = new THREE.Shape(), r = L, a = P / 2 - r; s.moveTo(-r, -a); s.lineTo(-r, a); s.absarc(0, a, r, Math.PI, 0, true); s.lineTo(r, -a); s.absarc(0, -a, r, 0, -Math.PI, true); const q = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 14 }); const p0 = q.attributes.position, uv = q.attributes.uv; for (let i = 0; i < p0.count; i++) uv.setXY(i, p0.getX(i) / (2 * L) + 0.5, p0.getY(i) / P + 0.5); q.rotateX(-Math.PI / 2); const hi = new THREE.PlaneGeometry(1, 1); hi.dispose(); const p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + y0 + bentuk(p.getZ(i))); q.computeVertexNormals(); const m = new THREE.Mesh(q, new THREE.MeshStandardMaterial({ color: warna, map: peta || null, roughness: peta ? 0.35 : 0.9 })); m.castShadow = true; g.add(m); return m; };
  const c = document.createElement('canvas'); c.width = 256; c.height = 1024; const k = c.getContext('2d'); k.fillStyle = '#e9402f'; k.fillRect(0, 0, 256, 1024); for (let y = 0; y < 16; y++) for (let x = 0; x < 4; x++) { k.save(); k.translate(x * 64 + 32, y * 64 + 32); k.rotate(Math.PI / 4); k.fillStyle = (x + y) % 2 ? '#ffcf3f' : '#17181f'; k.fillRect(-19, -19, 38, 38); k.fillStyle = '#e9402f'; k.fillRect(-9, -9, 18, 18); k.restore(); } k.save(); k.translate(128, 512); k.rotate(Math.PI / 2); k.fillStyle = '#17181f'; k.fillRect(-330, -78, 660, 156); k.fillStyle = '#fff'; k.font = '800 122px "Fira Sans Condensed", sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('KESBOR', 0, 6); k.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  lapis(0.099, 0.103, 0xffffff, t); lapis(0.103, 0.112, 0xc79358); lapis(0.112, 0.115, 0x1b1c20);
  const logam = new THREE.MeshStandardMaterial({ color: 0xc4c9cf, metalness: 0.85, roughness: 0.28 }), karet = new THREE.MeshStandardMaterial({ color: 0xf3efe4, roughness: 0.5 }), T = new THREE.CylinderGeometry(1, 1, 1, 18).rotateZ(Math.PI / 2), roda = [];
  for (const z of [-0.23, 0.23]) { const a = new THREE.Mesh(T, logam); a.scale.set(0.2, 0.011, 0.011); a.position.set(0, 0.032, z); const b = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.055, 0.075), logam); b.position.set(0, 0.07, z); g.add(a, b); for (const x of [-0.088, 0.088]) { const r = new THREE.Mesh(T, karet); r.scale.set(0.036, 0.032, 0.032); r.position.set(x, 0.032, z); r.castShadow = true; g.add(r); roda.push(r); } }
  return { g, roda };
}
export async function buatSkater() {
  const [gl, t, tn] = await Promise.all([new GLTFLoader().loadAsync('aset/karakter.glb'), new THREE.TextureLoader().loadAsync('aset/karakter.webp'), new THREE.TextureLoader().loadAsync('aset/karakter-n.webp')]);
  t.flipY = tn.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; let mesh; gl.scene.traverse((o) => { if (o.isSkinnedMesh) mesh = o; });
  mesh.material = tambalTulang(new THREE.MeshStandardMaterial({ map: t, normalMap: tn, roughness: 0.78 }), mesh.skeleton);
  const q = new THREE.BufferGeometry(); for (const [n, x] of Object.entries(mesh.geometry.attributes)) q.setAttribute(n, x); q.setIndex(RINGAN.karakter.bayang);
  const by = new THREE.SkinnedMesh(q, tambalTulang(new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), mesh.skeleton)); by.bind(mesh.skeleton, mesh.bindMatrix); by.customDepthMaterial = tambalTulang(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), mesh.skeleton); by.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = by.frustumCulled = false; mesh.parent.add(by);
  const akar = gl.scene, g = new THREE.Group(), badan = new THREE.Group(), papan = buatPapan(), gaya = new THREE.Group(), poros = new THREE.Group(), B = (n) => akar.getObjectByName(n), mixer = new THREE.AnimationMixer(akar), klip = mixer.clipAction(gl.animations.find((a) => a.name === 'diam')); klip.play();
  badan.add(akar); papan.g.position.y = -0.1; poros.add(papan.g); poros.rotation.order = 'YXZ'; gaya.add(badan, poros); g.add(gaya); // poros setinggi dek: papan berputar pada sumbunya sendiri
  pasangSepatu(mesh, B); klip.time = 0.05; mixer.update(0); g.updateMatrixWorld(true);
  const istirahat = new Map(); akar.traverse((o) => { if (o.isBone) istirahat.set(o, [o.position.clone(), o.quaternion.clone()]); });
  const S = { jongkok: 0.2, miring: 0, naik: 0.35, pelintir: 0, tekuk: 0, imbang: 0, jatuh: 0, dorong: 0, yaw: 0, geser: 0, turun: 0, ungkit: 0, angkat: 0, sakit: 0, duduk: 0, henti: 0 }; let waktu = 0, gulung = 0; const W = (v) => g.localToWorld(v), D = (v) => v.transformDirection(gaya.matrixWorld), Dg = (v) => v.transformDirection(g.matrixWorld);
  return { g, papan: poros, mesh, badan, S,
    // Sumbu lokal: +z arah maju, +x kiri, y atas. P: keadaan fisika, I: masukan.
    gerak(dt, P, I, laju) {
      waktu += dt; const h = 1 - Math.exp(-dt * 13), naik = !P.pijak && !P.rel, Z = P.sakit, mau = { henti: P.rem && P.vs < 0.7 && P.pijak && !Z && !P.jatuh ? 1 : 0, sakit: Z ? 1 : 0, duduk: Z?.pose === 'duduk' ? 1 : 0, jongkok: Z ? (Z.pose === 'lutut' ? 0.5 : 0.16) + Math.sin(waktu * 3.4) * 0.03 : P.jatuh ? 0.5 : P.tahan && !naik ? 1 : naik ? (P.vy > 0 ? 0.62 : 0.4) : P.rel ? 0.55 : P.rem ? (P.vs < 0.7 ? 0.05 : 0.6) : 0.24 + Math.max(0, 0.25 - (P.sejak || 0)) * 2, miring: P.jatuh ? 0 : -(P.vu || 0) * 0.055 - (I.x || 0) * 0.1 + Math.sin(waktu * 15) * Math.min(1, P.slip || 0) * 0.32, naik: P.rel ? 0.95 : naik ? 0.85 : P.rem && P.vs < 0.7 ? 0.02 : P.licin ? 0.8 : 0.35, pelintir: naik ? 0.25 : 0, imbang: P.rel ? P.imbang : 0, jatuh: P.jatuh ? 1 : 0, dorong: P.dorongT > 0.55 ? 1 : 0, yaw: P.rel && P.slide !== 'fifty' ? Math.PI / 2 : 0, geser: !P.rel ? 0 : P.slide === 'noseslide' ? -0.28 : P.slide === 'tailslide' ? 0.28 : 0, turun: !P.rel ? 0 : P.slide === 'fifty' ? -0.03 : -0.075, ungkit: !P.rel ? 0 : P.slide === 'noseslide' ? 0.14 : P.slide === 'tailslide' ? -0.14 : 0, angkat: 0 }; for (const k in mau) S[k] += (mau[k] - S[k]) * (k === 'jatuh' ? Math.min(1, dt * (Z ? 5 : 9)) : k === 'sakit' || k === 'duduk' ? Math.min(1, dt * 5) : h);
      gulung += laju * dt / 0.032; for (const r of papan.roda) r.rotation.x = gulung;
      for (const [o, [p, q]] of istirahat) { o.position.copy(p); o.quaternion.copy(q); }
      // Papan berputar penuh saat trik: gulung (z), belok (y), ungkit (x). Kaki naik memberi ruang lalu menangkap papan.
      const t = P.trik ? Math.min(1, P.trikT / TRIK[P.trik].T) : 0, q0 = Math.min(1, Math.max(0, (t - 0.06) / 0.8)), e = (q0 * q0 * (3 - 2 * q0) * 0.6 + q0 * 0.4) * Math.PI * 2, n = P.trik, putarPapan = n && n !== 'indy', angkat = putarPapan ? Math.sin(Math.PI * Math.min(1, t * 1.04)) ** 0.7 : 0;
      const [rz, ry, rx] = !putarPapan ? [0, 0, 0] : { kickflip: [e, 0, 0], heelflip: [-e, 0, 0], shoveit: [0, e / 2, 0], tiga60: [e, e, 0], hardflip: [e, -e / 2, -Math.sin(Math.PI * q0) * 0.85], impossible: [0, 0, -e] }[n], pop = naik && !n && P.udara < 0.34 ? Math.sin(P.udara / 0.34 * Math.PI) * 0.5 : 0;
      gaya.rotation.y = S.yaw; gaya.position.set(S.geser, S.turun, 0); poros.position.set(0, 0.1 + angkat * 0.06, 0);
      poros.rotation.set(rx - pop - (naik && !n ? Math.max(-0.12, Math.min(0.3, P.vy * 0.035)) : 0) + S.ungkit - (P.rem && P.pijak && P.vs > 0.7 ? 0.2 : 0), ry, rz + (n ? 0 : S.miring * 0.35));
      if (S.jatuh > 0.02) { poros.position.set(S.jatuh * 0.9, 0.22 + Math.abs(Math.sin(waktu * 7)) * 0.2 * S.jatuh, 0.9 * S.jatuh); poros.rotation.set(waktu * 6 * S.jatuh, waktu * 3 * S.jatuh, waktu * 9 * S.jatuh); }
      if (S.sakit > 0.01) { // papan dikempit di bawah lengan kiri, atau tergeletak di samping saat duduk
        const d = S.duduk; vP.set(0.33 + d * 0.32, 0.8 - d * 0.7, 0.04 + d * 0.15); poros.position.lerp(vP, S.sakit); eP.set((-Math.PI / 2 + 0.16) * (1 - d), Math.PI / 2 * (1 - d) + 0.35 * d, 0, 'YXZ'); poros.quaternion.slerp(q1.setFromEuler(eP), S.sakit); }
      const rebahMiring = S.miring + S.imbang * 0.5; badan.rotation.set(S.jatuh * 1.45 - rebahMiring * Math.sin(S.yaw), 0, rebahMiring * Math.cos(S.yaw)); badan.position.set(0, 0.115 * (1 - S.sakit) + S.jatuh * 0.12, S.jatuh * 0.5);
      const rebah = S.jatuh > 0.02 && !Z, sk = S.sakit, hip = (0.93 - S.jongkok * 0.34) * (1 - S.duduk) + 0.13 * S.duduk, putar = 1.22 - S.pelintir * 0.3; // badan menyamping: kaki kiri di depan
      akar.rotation.y = -putar * (1 - sk); const H = B('Hips'); H.position.y = hip * 100; akar.position.set((0.03 + S.jongkok * 0.1) * (1 - sk), 0, -0.02 - S.jongkok * 0.03); g.updateMatrixWorld(true);
      for (const [b, x, y] of [['Spine02', 0.16, 0.12], ['Spine01', 0.2, 0.16], ['Spine', 0.16, 0.2]]) { B(b).rotateX(S.jongkok * x * 1.7 + 0.03 + sk * ({ lutut: 0.1, kepala: 0.02, duduk: 0.05 }[Z?.pose] ?? 0)); B(b).rotateY(y * (0.75 + S.pelintir) * (1 - sk)); } g.updateMatrixWorld(true);
      const lutut = D(V(-1, 0.1, 0.25)).lerp(Dg(V(0, 0.25, 1)), sk), tendang = S.dorong * Math.max(0, Math.sin((1.1 - (P.dorongT || 0)) / 0.55 * Math.PI)); const alas = (x, y, z) => badan.localToWorld(V(x, y, z));
      if (!rebah) for (const [s, z, yaw] of [['Left', 0.235, 0.62], ['Right', -0.235, 0.05]]) { // telapak menempel papan
        const dor = s === 'Right' ? tendang : 0, f = alas(0.085 + dor * 0.2, 0.12 + angkat * 0.3 - dor * 0.12 + z * S.ungkit * -0.9, z * (1 + angkat * 0.12) - dor * 0.45 * Math.cos((1.1 - (P.dorongT || 0)) * 6)); const kk = s === 'Left' ? 1 : -1; if (s === 'Right' && S.henti > 0.01 && P.pijak) f.lerp(W(V(-0.3, 0.12 + Math.max(0, Math.sin(waktu * 7)) * 0.035, -0.16)), S.henti); if (sk > 0.01) f.lerp(W(V(kk * (0.12 + S.duduk * 0.06), 0.12, -0.03 + S.duduk * 0.56)), sk); jangkau(B(s + 'UpLeg'), B(s + 'Leg'), B(s + 'Foot'), f, lutut); arahkan(B(s + 'Foot'), B(s + 'ToeBase'), D(V(-Math.cos(yaw), -0.8, Math.sin(yaw))).lerp(Dg(V(kk * 0.25, -0.82, 1)), sk)); }
      const a = S.naik, g1 = Math.sin(waktu * 5.3) * 0.06, indy = n === 'indy' ? Math.sin(Math.PI * t) ** 0.5 : 0;
      for (const [s, k] of [['Left', 1], ['Right', -1]]) { const p = dunia(B(s + 'Arm'), V()); let v = p.clone().add(D(V(-0.24 + 0.1 * a, -0.42 + a * 0.62 + g1 * k + S.imbang * 0.45 * k, k * (0.24 + a * 0.3))).multiplyScalar(0.47)); if (s === 'Right' && indy) v = v.lerp(alas(-0.1, 0.12, -0.03), indy); let siku = D(V(0.5, -0.8, -0.2 * k));
        if (sk > 0.01) { // tangan kiri memegang papan, tangan kanan mengusap bagian yang sakit atau melambai
          const gosok = Math.sin(waktu * 8), kpl = dunia(B('Head'), V()); let m, t2 = V(-1, 0, -0.35);
          if (s === 'Left') { m = S.duduk > 0.5 ? W(V(0.36, 0.3, 0.26)) : W(V(0.4, 0.74, 0.1)); t2 = V(0.7, -0.1, -0.7); }
          else if (Z?.sapa !== undefined && Z.sapa < 1.7) { m = kpl.add(Dg(V(-0.36 + Math.sin(waktu * 11) * 0.1, 0.16, 0.2).normalize()).multiplyScalar(0.42)); t2 = V(-0.8, -0.6, 0); }
          else if (Z?.pose === 'pinggang') { m = W(V(-0.17, hip + 0.09 + gosok * 0.025, -0.15)); }
          else if (Z?.pose === 'lutut') { m = W(V(-0.15 + gosok * 0.02, 0.5, 0.2)); }
          else { m = kpl.add(Dg(V(0, 0, 1)).multiplyScalar(0.03 + gosok * 0.03)).add(Dg(V(-1, 0, 0)).multiplyScalar(0.1)); m.y += 0.16; t2 = V(-1, 0.1, 0.2); }
          v = v.lerp(m, sk); siku = siku.lerp(Dg(t2), sk); }
        jangkau(B(s + 'Arm'), B(s + 'ForeArm'), B(s + 'Hand'), v, siku); }
      // Kepala selalu melihat ke depan.
      const kep = B('Head'), m = V(0, 0, 1).transformDirection(kep.matrixWorld), ke = Dg(V(-0.18 * Math.cos(S.yaw), -0.08, 1)); q1.setFromUnitVectors(V(m.x, 0, m.z).normalize(), V(ke.x, 0, ke.z).normalize()); kep.parent.getWorldQuaternion(q2); kep.quaternion.premultiply(q2.clone().invert().multiply(new THREE.Quaternion().slerp(q1, 0.85)).multiply(q2)); if (sk > 0.01) { kep.rotateX((Z?.pose === 'lutut' ? 0 : 0.06) * sk); kep.rotateY(Math.sin(waktu * 10) * 0.26 * sk * Math.max(0, 1 - (Z?.t ?? 9) / 1.6)); }
    } };
}

// Warga kampung: manusia 3D bertulang (master/warga.py). Gerak dasar dari klip, tangan dan kaki dikunci ke benda (sapu, gerobak, motor).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { arahkan, jangkau, tambalTulang } from './skater.js';
import { letak } from './lintasan.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), HIJAB = [0xe07a9c, 0x2f5f9e, 0xf0e6d0, 0x2f7f62, 0x7a4a9a, 0xc9502f, 0x1d2027];
let G;
export async function siapWarga() {
  const T = new THREE.TextureLoader(), L = new GLTFLoader(), t = {}, tek = async (n) => { const x = await T.loadAsync(`aset/${n}.webp`); x.flipY = false; x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; t[n] = x; };
  const [b, e] = await Promise.all([L.loadAsync('aset/warga-bapak.glb'), L.loadAsync('aset/warga-emak.glb'), ...['polo', 'batik', 'hijau', 'koko', 'garis'].map((n) => tek('bapak-' + n)), ...['mawar', 'biru', 'hijau', 'kebaya'].flatMap((n) => [tek('emak-' + n), tek('daster-' + n)])]);
  G = { t, bapak: b, emak: e, kulit: {} };
}
function buat(jenis, busana, hijab, peci) {
  const sumber = G[jenis], akar = clone(sumber.scene), m = new THREE.AnimationMixer(akar), B = {}, kulit = [];
  akar.traverse((o) => { if (o.isBone) B[o.name] = o; if (!o.isSkinnedMesh) return; kulit.push(o); o.frustumCulled = false; o.castShadow = o.receiveShadow = true; const n = o.name + o.parent.name;
    if (/hijab/.test(n) && hijab === undefined) { o.visible = false; return; }
    const peta = /rok/.test(n) ? G.t['daster-' + busana] : /hijab/.test(n) ? null : G.t[jenis + '-' + busana]; o.material = tambalTulang(new THREE.MeshStandardMaterial({ map: peta, color: /hijab/.test(n) ? HIJAB[hijab % HIJAB.length] : 0xffffff, roughness: 0.88, side: /rok|hijab/.test(n) ? THREE.DoubleSide : THREE.FrontSide }), o.skeleton);
    o.customDepthMaterial = tambalTulang(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), o.skeleton); });
  const g = new THREE.Group(); g.add(akar); if (jenis === 'emak') akar.scale.setScalar(0.91);
  if (peci) { g.updateMatrixWorld(true); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.104, 0.1, 22), new THREE.MeshStandardMaterial({ color: 0x15161b, roughness: 0.95 })); p.scale.z = 1.18; p.castShadow = true; const h = B.head.getWorldPosition(V()); p.position.set(h.x, 1.725, h.z - 0.012); p.rotation.x = -0.1; g.add(p); g.updateMatrixWorld(true); B.head.attach(p); }
  const klip = {}; for (const a of sumber.animations) klip[a.name] = a; return { g, akar, m, B, klip, jenis, kulit };
}
const SAPU = (() => { const k = new THREE.MeshStandardMaterial({ color: 0xc79a4e, roughness: 0.9 }), l = new THREE.MeshStandardMaterial({ color: 0x7a5a2c, roughness: 1 }); return () => { const g = new THREE.Group(), a = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.15, 7), k); a.position.y = 0.72; const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.13, 0.34, 12), l); b.position.y = 0.13; b.scale.z = 0.45; const c = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.07, 10), new THREE.MeshStandardMaterial({ color: 0xd8232a })); c.position.y = 0.29; g.add(a, b, c); g.traverse((o) => { o.castShadow = true; }); return g; }; })();
const BUSANA = { bapak: ['polo', 'hijau', 'garis'], emak: ['mawar', 'biru', 'hijau'], tamuB: ['batik', 'koko'], tamuE: ['kebaya', 'mawar'] };
// W.orang: { gaya, s, u, h, ry, o, induk }. ry 0 = menghadap searah laju; Math.PI = menghadap pemain.
export function buatWarga(D, W, acakan) {
  const g = new THREE.Group(), L = [], r = acakan, pilih = (a) => a[Math.floor(r() * a.length)]; W.g.add(g);
  W.orang.forEach((q) => {
    const pesta = q.gaya === 'tamu' || q.pesta, jenis = q.jenis || (['nyapu', 'belanja'].includes(q.gaya) || (r() < 0.45 && !['dorong', 'motor'].includes(q.gaya)) ? 'emak' : 'bapak'), e = jenis === 'emak', koko = pesta || D.L.tema === 'ronda';
    const o = buat(jenis, q.busana || pilih(pesta ? BUSANA[e ? 'tamuE' : 'tamuB'] : BUSANA[jenis]), e && r() < 0.62 ? Math.floor(r() * 7) : undefined, !e && koko && r() < 0.6), n = { dorong: 'walk', jalan: 'walk', telepon: 'phone', menunjuk: 'points', jual: 'idle' }[q.gaya] || (q.o?.gerak === 'seberang' ? 'walk' : q.gaya === 'belanja' && r() < 0.4 && !q.rintangan ? 'points' : 'idle');
    const a = o.m.clipAction(o.klip[n]); o.aksi = { [n]: a }; o.kini = n; a.play(); a.time = r() * 2; a.timeScale = n === 'walk' ? 1.05 : 0.8 + r() * 0.4; if (q.gaya === 'nyapu') { o.sapu = SAPU(); o.g.add(o.sapu); } o.q = q; o.f = r() * 6; o.kf = 0; o.tulang = Object.values(o.B); o.pinggul = o.B.hips.position.clone(); o.g.visible = false; g.add(o.g); L.push(o);
  });
  const T = V(), a = V(), taruh = (o, s, u, h, ry) => { const [x, y, z] = D.dunia(s, u, D.e(s) + h); o.g.position.set(x, y, z); o.g.rotation.y = Math.PI - D.arah(s) + ry; };
  return { L,
    // n: kaget, marah, sorak, lambai. Badan dan muka selalu berputar ke arah pemain.
    reaksi(o, n, lama = 1.8) { if (o.q.sempit && n !== 'sorak') n = 'kaget'; o.reaksi = { n, t: 0, lama }; },
    dekat: (P, jauh = 10) => L.filter((o) => o.g.visible && o.q.gaya !== 'motor' && o.jarak < jauh && Math.abs(o.g.position.y - P.dunia.y) < 1.5).sort((a, b) => a.jarak - b.jarak)[0],
    gerak(t, dt, P) {
    let hidup = 0; for (const o of L) { const q = o.q, s = q.o ? letak(q.o, t, P.picu[q.o.s])[0] : q.s; o.jarak = Math.abs(s - P.s); o.sKini = s; }
    for (const o of L.slice().sort((p, q) => p.jarak - q.jarak)) {
      const q = o.q, terlihat = o.jarak < 42 && hidup < 11 && o.sKini > P.s - 5.5; o.g.visible = terlihat; if (!terlihat) continue; hidup++; const by = o.jarak < 15; if (by !== o.by) { o.by = by; o.kulit.forEach((x) => { x.castShadow = by; }); }
      let u = q.u || 0, ry = q.ry || 0; if (q.o?.gerak === 'seberang') { const [, x] = letak(q.o, t); ry = letak(q.o, t + 0.05)[1] > x ? -Math.PI / 2 : Math.PI / 2; u = x; } else if (q.o) u = letak(q.o, t, P.picu[q.o.s])[1];
      const maju = q.gaya === 'dorong' ? 1.75 : q.gaya === 'motor' ? 0.12 : 0; if (q.o?.gerak === 'motor') { ry = Math.PI; } taruh(o, o.sKini + maju, u, q.h || 0, ry); o.uKini = u; const Q = o.reaksi; if (Q && (Q.t += dt) > Q.lama) o.reaksi = null; const kr = Q ? Math.min(1, Q.t / 0.14, (Q.lama - Q.t) / 0.3 + 0.001) : 0, bebas = !['dorong', 'motor'].includes(q.gaya);
      { const mau = Q && !q.o && !q.sempit ? 1 : 0; o.kf += (mau - o.kf) * Math.min(1, dt * 6); if (o.kf > 0.01) { const y = Math.atan2(P.dunia.x - o.g.position.x, P.dunia.z - o.g.position.z) - o.g.rotation.y; o.g.rotation.y += Math.atan2(Math.sin(y), Math.cos(y)) * o.kf; } if (Q?.n === 'kaget' && q.gaya !== 'motor') o.g.position.y += Math.max(0, Math.sin(Math.min(1, Q.t / 0.32) * Math.PI)) * 0.13; if (Q?.n === 'sorak') o.g.position.y += Math.abs(Math.sin(Q.t * 8)) * 0.07 * kr; }
      // Mixer hanya menulis nilai yang berubah, jadi pose klip dipulihkan dulu supaya putaran tambahan tidak menumpuk.
      if (o.bersih) o.tulang.forEach((b, i) => { b.quaternion.copy(o.bersih[i]); }); o.B.hips.position.copy(o.pinggul); o.m.update(dt); o.bersih ||= o.tulang.map((b) => b.quaternion.clone()); o.tulang.forEach((b, i) => o.bersih[i].copy(b.quaternion)); o.pinggul.copy(o.B.hips.position); const g0 = o.g, B = o.B, W3 = (x, y, z) => g0.localToWorld(V(x, y, z)), A = (x, y, z) => V(x, y, z).transformDirection(g0.matrixWorld), tangan = (k, v, siku) => jangkau(B['upper_arm' + k], B['forearm' + k], B['hand' + k], v, siku);
      if (Q && bebas) { // tangan mengikuti perasaan
        if (Q.n === 'kaget') B.spine.rotateX(-0.16 * kr); if (Q.n === 'marah') B.spine.rotateX(0.12 * kr); g0.updateMatrixWorld(true); const kp = B.head.getWorldPosition(V());
        const ke = (k, x, y, z, siku) => { const a = B['upper_arm' + k], b = B['forearm' + k], q1 = a.quaternion.clone(), q2 = b.quaternion.clone(); tangan(k, kp.clone().add(A(1, 0, 0).multiplyScalar(x)).add(A(0, 0, 1).multiplyScalar(z)).add(V(0, y, 0)), siku); a.quaternion.copy(q1.slerp(a.quaternion, kr)); b.quaternion.copy(q2.slerp(b.quaternion, kr)); b.updateWorldMatrix(false, true); }, g = Math.sin(Q.t * 13);
        if (Q.n === 'kaget') { ke('L', 0.1, 0.02, 0.12, A(0.5, -1, 0.3)); ke('R', -0.1, 0.02, 0.12, A(-0.5, -1, 0.3)); } else if (Q.n === 'sorak') { ke('L', 0.16, 0.36 + g * 0.05, 0.16, A(0.6, 0, 0.8)); ke('R', -0.16, 0.36 - g * 0.05, 0.16, A(-0.6, 0, 0.8)); }
        else if (Q.n === 'marah') { ke('R', -0.14, 0.06 + g * 0.09, 0.32, A(-0.5, -0.9, 0)); ke('L', 0.16, -0.6, 0.12, A(1, 0, 0)); } else if (Q.n === 'lambai') ke('R', -0.18 + g * 0.08, 0.24, 0.2, A(-0.6, -0.7, 0.3)); }
      if (q.gaya === 'dorong') { B.spine.rotateX(0.16); g0.updateMatrixWorld(true); tangan('L', W3(0.24, 0.98, 0.46), A(0.5, -0.7, -0.4)); tangan('R', W3(-0.24, 0.98, 0.46), A(-0.5, -0.7, -0.4)); }
      else if (q.gaya === 'nyapu' && Q) { o.sapu.position.set(0.34, 0.02, 0.16); o.sapu.rotation.set(0, 0, 0.06); }
      else if (q.gaya === 'nyapu') { const y = Math.sin(t * 3.4 + o.f), k = o.sapu; B.spine.rotateX(0.3); B.chest.rotateY(-y * 0.16); g0.updateMatrixWorld(true); k.position.set(-0.05 + y * 0.34, 0.0 + Math.max(0, Math.cos(t * 3.4 + o.f)) * 0.03, 0.62); k.rotation.set(-0.42, 0, y * 0.24); k.updateMatrixWorld(true); tangan('R', k.localToWorld(V(0, 0.92, 0)), A(-0.7, -0.6, -0.2)); tangan('L', k.localToWorld(V(0, 1.2, 0)), A(0.7, -0.5, -0.2)); }
      else if (q.gaya === 'motor') { B.hips.position.y -= 0.06; g0.position.y -= 0.14; B.spine.rotateX(0.12); g0.updateMatrixWorld(true); for (const [k, x] of [['L', 1], ['R', -1]]) { jangkau(B['thigh' + k], B['shin' + k], B['foot' + k], W3(x * 0.17, 0.42, 0.22), A(x * 0.35, 0.3, 1)); arahkan(B['foot' + k], B['toe' + k], A(0, -0.15, 1)); tangan(k, W3(x * 0.27, 1.2, 0.5), A(x * 0.8, -0.5, -0.3)); } }
      if (o.jarak < 12 && o.jenis && bebas && (Q || q.gaya !== 'nyapu')) { // menoleh ke pemain yang lewat
        g0.updateMatrixWorld(true); a.copy(P.dunia).sub(B.head.getWorldPosition(T)); const l = V(0, 0, 1).transformDirection(g0.matrixWorld), sd = Math.max(-1.1, Math.min(1.1, Math.atan2(a.x * l.z - a.z * l.x, a.x * l.x + a.z * l.z))); o.toleh = (o.toleh || 0) + (sd - (o.toleh || 0)) * Math.min(1, dt * 5); B.neck.rotateY(o.toleh * 0.45); B.head.rotateY(o.toleh * 0.5); }
    }

  } };
}

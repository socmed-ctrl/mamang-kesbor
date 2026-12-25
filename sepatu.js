// Sepatu skate pemain: sol karet putih, badan suede hitam, tali putih. Dibentuk dalam pose dasar model lalu ditempel ke tulang kaki.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const halus = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, lin = (T, x) => { let i = 0; while (i < T.length - 2 && x > T[i + 1][0]) i++; const [a, p] = T[i], [b, q] = T[i + 1]; return p + (q - p) * halus(a, b, x); };
const P = 0.285, LEBAR = [[0, 0.018], [0.04, 0.032], [0.22, 0.038], [0.42, 0.038], [0.68, 0.05], [0.86, 0.044], [0.96, 0.026], [1, 0.008]], TINGGI = [[0, 0.088], [0.1, 0.112], [0.36, 0.116], [0.5, 0.098], [0.74, 0.066], [0.9, 0.055], [1, 0.03]];
// t 0 tumit sampai 1 ujung jari; sudut a mengelilingi telapak.
function lingkar(y0, y1, lebih, n = 48) { const v = [], ix = []; for (let j = 0; j < 4; j++) for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, t = 0.5 - Math.cos(a) * 0.5, k = Math.sin(a) >= 0 ? 1 : -1, l = lin(LEBAR, t) + lebih * (j === 1 || j === 2 ? 1 : 0.86); v.push(k * l * Math.min(1, Math.abs(Math.sin(a)) * 3) + 0.006 * Math.sin(t * Math.PI), j < 2 ? y0 + (j ? 0.004 : 0) : j === 2 ? y1 - 0.003 : y1, (t - 0.5) * (P + lebih * 2)); }
  for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); } for (const j of [0, 3]) { const c = v.length / 3; v.push(0, j ? y1 : y0, 0); for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; j ? ix.push(a, c, a + 1) : ix.push(a, a + 1, c); } } return jadi(v, ix); }
const jadi = (v, ix) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; };
const punggung = (t, a, lebih = 0) => { const l = lin(LEBAR, t) + lebih, h = lin(TINGGI, t) + lebih, c = Math.cos(a), s = Math.sin(a), sempit = 1 - 0.3 * halus(0.02, 0.1, Math.max(0, h * s - 0.05)); return [Math.sign(c) * Math.abs(c) ** 0.62 * l * sempit + 0.006 * Math.sin(t * Math.PI), 0.02 + (h - 0.02) * Math.max(0, s) ** 0.72, (t - 0.5) * P]; };
function kulit(t0, t1, a0, a1, lebih, n = 30, m = 22) { const v = [], ix = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) v.push(...punggung(t0 + (t1 - t0) * i / n, a0 + (a1 - a0) * j / m, lebih)); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); }
  for (const [i, t] of [[0, t0], [n, t1]]) if (t < 0.01 || t > 0.99) { const c = v.length / 3; v.push(0, 0.02, (t - 0.5) * P); for (let j = 0; j < m; j++) ix.push(i * (m + 1) + j, i * (m + 1) + j + 1, c); } return jadi(v, ix); }
const warna = (g, c) => { const w = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([w.r, w.g, w.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g; };
function bentuk() {
  const G = [warna(lingkar(0, 0.03, 0.005), 0xe9e7df), warna(lingkar(0.012, 0.016, 0.0062), 0x1b1b1e), warna(kulit(0, 1, 0, Math.PI, 0), 0x1a1a1d), warna(kulit(0.8, 0.995, 0.02, Math.PI - 0.02, 0.0022), 0xe4e2da), warna(kulit(0.0, 0.1, 0.02, Math.PI * 0.99, 0.002), 0xc8202c)];
  for (const [a, b] of [[0.12, 0.62], [Math.PI - 0.62, Math.PI - 0.12]]) for (const t of [0.34, 0.42]) G.push(warna(kulit(t, t + 0.045, a, b, 0.002, 4, 8), 0xe4e2da)); // dua garis di sisi, seperti garis wasit
  for (let i = 0; i < 6; i++) { const t = 0.47 + i * 0.05, titik = []; for (let j = 0; j <= 8; j++) titik.push(new THREE.Vector3(...punggung(t + (j % 2 ? 0.004 : -0.004), Math.PI * (0.3 + 0.05 * j), 0.0035))); G.push(warna(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(titik), 10, 0.0034, 5), 0xf2f0ea)); }
  const kerah = new THREE.TorusGeometry(0.036, 0.0115, 9, 26).rotateX(Math.PI / 2).scale(0.92, 1, 1.28).translate(0.004, 0.112, -P * 0.27); G.push(warna(kerah, 0x26262a));
  return mergeGeometries(G.map((g) => g.index ? g.toNonIndexed() : g));
}
export function pasangSepatu(mesh, B) {
  const bhn = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, side: THREE.DoubleSide }), dasar = bentuk(), r = [];
  for (const [s, k, x, z, belok] of [['Left', 1, 0.139, 0.012, 0.2], ['Right', -1, -0.141, 0.012, -0.2]]) {
    const i = mesh.skeleton.bones.findIndex((b) => b.name === s + 'Foot'), g = dasar.clone(); if (k < 0) { g.scale(-1, 1, 1); g.computeVertexNormals(); }
    g.applyMatrix4(new THREE.Matrix4().makeRotationY(belok).setPosition(x, 0, z)); g.applyMatrix4(mesh.bindMatrix).applyMatrix4(mesh.skeleton.boneInverses[i]); const m = new THREE.Mesh(g, bhn); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; B(s + 'Foot').add(m); r.push(m);
  }
  return r;
}

// Spanduk merek di arena. Isi SPANDUK untuk sponsor: "semua" berlaku di setiap level, nomor level (1 sampai 10) menggantinya khusus di level itu.
// judul dan teks: tulisan spanduk. latar dan tinta: warna. gambar: berkas di folder aset (misalnya 'aset/merek.png'), dipakai sebagai pengganti tulisan; ukuran terbaik 2048x512.
import * as THREE from 'three'; import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const SPANDUK = {
  semua: { judul: 'Merek Anda di sini', teks: 'Sponsor: DST Studio 0812-1215-7582', latar: ['#ffc85a', '#ffffff'], tinta: '#151833', gambar: '' },
  // 3: { judul: 'Nama Merek', teks: 'Slogan merek', latar: ['#d8232a'], tinta: '#ffffff', gambar: '' },
};
const simpan = new Map(); // tekstur dipakai ulang antar level
function kain(m, latar, w, h) {
  const k = [m.judul, m.teks, latar, m.tinta, m.gambar, w, h].join('|'); if (simpan.has(k)) return simpan.get(k);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  const dasar = () => { x.fillStyle = latar; x.fillRect(0, 0, w, h); };
  const tulis = (s, y, besar, tebal) => { x.font = `${tebal} ${besar}px "Fira Sans Condensed", sans-serif`; const l = x.measureText(s).width, muat = w * 0.9; if (l > muat) x.font = `${tebal} ${besar * muat / l}px "Fira Sans Condensed", sans-serif`; x.fillText(s, w / 2, y); };
  dasar(); x.fillStyle = m.tinta; x.textAlign = 'center'; x.textBaseline = 'middle'; tulis(m.judul, h * 0.42, Math.min(h * 0.5, w * 0.16), 800); tulis(m.teks, h * 0.8, Math.min(h * 0.2, w * 0.07), 800);
  if (m.gambar) { const i = new Image(); i.onload = () => { dasar(); const s = Math.min(w * 0.94 / i.width, h * 0.88 / i.height); x.drawImage(i, (w - i.width * s) / 2, (h - i.height * s) / 2, i.width * s, i.height * s); t.needsUpdate = true; }; i.src = m.gambar; }
  simpan.set(k, t); return t;
}
// Lembar kain sedikit melendut dan bergelombang.
function lembar(w, h) {
  const g = new THREE.PlaneGeometry(w, h, 16, 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const f = p.getX(i) / w; p.setZ(i, Math.sin(f * 11) * 0.05 * (1 - 4 * f * f) + 0.012); p.setY(i, p.getY(i) - (1 - 4 * f * f) * 0.09); }
  g.computeVertexNormals(); return g;
}
// daftar: { m: letak dunia, w, h, dua: true bila terbaca dari dua arah }. Yang di tembok hanya satu sisi.
export function pasangSpanduk(g, daftar, no, lampu) {
  const m = SPANDUK[no + 1] || SPANDUK.semua, kelompok = new Map();
  daftar.forEach((s, i) => {
    const tex = kain(m, m.latar[i % m.latar.length], 1024, 256); if (!kelompok.has(tex)) kelompok.set(tex, []);
    for (const b of s.dua ? [0, Math.PI] : [0]) kelompok.get(tex).push(lembar(s.w, s.h).applyMatrix4(new THREE.Matrix4().makeRotationY(b)).applyMatrix4(s.m));
  });
  for (const [tex, gs] of kelompok) { const o = new THREE.Mesh(mergeGeometries(gs), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.12 + lampu * 0.25 })); gs.forEach((x) => x.dispose()); o.castShadow = true; o.name = 'spanduk'; g.add(o); }
}

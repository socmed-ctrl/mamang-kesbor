// Lintasan gang: jalur melengkung naik turun. Semua benda memakai koordinat (s = jarak tempuh, u = samping kanan, h = tinggi dari jalan). Tanpa three.js supaya bisa diuji di node.
export function acak(b) { return () => { b = (b + 0x6d2b79f5) | 0; let t = Math.imul(b ^ (b >>> 15), 1 | b); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const G = 19;
// laju: m/detik; lebar: setengah lebar gang; padat: jarak antar rintangan; goyang: sulitnya seimbang di kabel; motor, ayam, gerobak, orang: jumlah rintangan bergerak. tema: rupa dunia di tema.js.
export const LEVEL = [
  { nama: 'Gang Mawar', tema: 'mawar', waktu: 'pagi', benih: 2, bagian: 10, laju: 7.4, lebar: 2.45, padat: 9, goyang: 1.0, motor: 0, ayam: 1, gerobak: 0, orang: 1, isi: ['lompat', 'rumah', 'atap', 'turun', 'kabel'] },
  { nama: 'Pasar Rakyat', tema: 'pasar', waktu: 'subuh', benih: 42, bagian: 12, laju: 7.7, lebar: 2.45, padat: 8.4, goyang: 1.2, motor: 0, ayam: 2, gerobak: 1, orang: 2, isi: ['pasar', 'licin', 'kabel', 'rumah', 'lompat', 'atap'] },
  { nama: 'Pinggir Kali', tema: 'kali', waktu: 'sore', benih: 82, bagian: 12, laju: 8.0, lebar: 2.35, padat: 7.8, goyang: 1.4, motor: 1, ayam: 2, gerobak: 1, orang: 2, isi: ['jembatan', 'relGenteng', 'turun', 'kereta', 'kali', 'kabel'] },
  { nama: 'Kondangan', tema: 'kondangan', waktu: 'siang', benih: 123, bagian: 12, laju: 8.3, lebar: 2.45, padat: 7.4, goyang: 1.6, motor: 1, ayam: 2, gerobak: 1, orang: 2, isi: ['tenda', 'tanggaPanjang', 'rumah', 'kereta', 'atap', 'kabel'] },
  { nama: 'Pasar Malam', tema: 'bazar', waktu: 'malam', benih: 163, bagian: 14, laju: 8.6, lebar: 2.4, padat: 7.0, goyang: 1.8, motor: 1, ayam: 1, gerobak: 2, orang: 2, isi: ['bazar', 'licin', 'relGenteng', 'kereta', 'rumah', 'jembatan', 'turun'] },
  { nama: 'Kampung Pelangi', tema: 'pelangi', waktu: 'siang', benih: 202, bagian: 14, laju: 8.9, lebar: 2.2, padat: 6.7, goyang: 2.0, motor: 2, ayam: 3, gerobak: 2, orang: 3, isi: ['tanggaPanjang', 'tembok', 'relGenteng', 'jembatan', 'rumah', 'kereta', 'atap'] },
  { nama: 'Hujan Kabel Kusut', tema: 'hujan', waktu: 'hujan', benih: 242, bagian: 15, laju: 9.2, lebar: 2.2, padat: 6.4, goyang: 2.2, motor: 2, ayam: 1, gerobak: 2, orang: 3, isi: ['licin', 'kabel', 'jembatan', 'tembok', 'kereta', 'jemuran', 'pasar'] },
  { nama: 'Proyek Atap', tema: 'proyek', waktu: 'panas', benih: 282, bagian: 16, laju: 9.5, lebar: 2.15, padat: 6.1, goyang: 2.4, motor: 2, ayam: 2, gerobak: 3, orang: 2, isi: ['relGenteng', 'lompat', 'tembok', 'jembatan', 'tanggaPanjang', 'kereta', 'atap', 'rumah'] },
  { nama: 'Malam Takbiran', tema: 'ronda', waktu: 'takbir', benih: 324, bagian: 17, laju: 9.8, lebar: 2.15, padat: 5.8, goyang: 2.6, motor: 3, ayam: 2, gerobak: 3, orang: 3, isi: ['tembok', 'licin', 'jemuran', 'rumah', 'bazar', 'tanggaPanjang', 'kereta', 'relGenteng'] },
  { nama: 'Raja Gang', tema: 'raja', waktu: 'senja', benih: 366, bagian: 21, laju: 10.2, lebar: 2.1, padat: 5.5, goyang: 2.8, motor: 3, ayam: 3, gerobak: 4, orang: 4, isi: ['pasar', 'jembatan', 'tembok', 'rumah', 'relGenteng', 'licin', 'tenda', 'tanggaPanjang', 'kereta', 'kabel'] },
];
LEVEL.forEach((L, i) => { L.no = i; });
const HALANG = { gerobak: [0.95, 0.5, 1.7], motor: [0.95, 0.36, 1.05], pot: [0.3, 0.3, 0.62], drum: [0.32, 0.32, 0.95], kursi: [0.32, 0.32, 0.85], galon: [0.28, 0.55, 0.52], ayam: [0.24, 0.24, 0.5], sepeda: [0.85, 0.25, 1.0], jemuran: [0.12, 9, 2.3], motorJalan: [0.95, 0.36, 1.5], gerobakJalan: [1.25, 0.5, 1.75], emak: [0.3, 0.42, 1.55], warga: [0.26, 0.26, 1.65], jalanKaki: [0.26, 0.26, 1.65], tembok: [0.6, 1, 2.7], lapak: [1.15, 0.5, 2.3], peti: [0.35, 0.6, 0.5], meja: [0.4, 1, 0.76], kursiTamu: [0.9, 0.34, 0.9], dinding: [0.12, 1, 2.95], mejaMakan: [3, 0.42, 0.78], mejaTamu: [0.38, 1, 0.5], sofa: [1.05, 0.42, 0.85], lemari: [0.5, 0.3, 1.9] };

export function buatLintasan(L) {
  const r = acak(L.benih * 977 + 13), ant = (a, b) => a + (b - a) * r(), W = L.lebar, V = L.laju;
  const D = { L, permukaan: [], lubang: [], rel: [], halang: [], pelontar: [], koin: [], simpan: [], bagian: [], miring: [], licin: [], kereta: [] };
  let c = 0;
  const muka = (s0, s1, h0, h1, jenis, o = {}) => { const m = { s0, s1, u0: -W, u1: W, h0, h1, jenis, ...o }; D.permukaan.push(m); return m; };
  const halang = (jenis, s, u, o = {}) => { const [ds, du, h] = HALANG[jenis]; D.halang.push({ jenis, s, u, ds, du, y0: 0, h, alas: 0, f: r() * 6.28, ...o }); };
  const koin = (s, u, h) => D.koin.push({ s, u, h });
  const simpan = (s, h = 0, u = 0) => D.simpan.push({ s, h, u });
  const lereng = (s0, s1, m) => D.miring.push({ s0, s1, m });
  // Rintangan diselang-seling kiri dan kanan, selalu tersisa celah selebar papan.
  const slalom = (s0, s1) => {
    let k = r() < 0.5 ? 1 : -1; for (let s = s0; s < s1; s += L.padat * ant(0.85, 1.2)) {
      const x = r(), j = r() < 0.16 ? 'emak' : x < 0.2 ? 'gerobak' : x < 0.38 ? 'motor' : x < 0.52 ? 'sepeda' : x < 0.66 ? 'drum' : x < 0.78 ? 'galon' : x < 0.9 ? 'pot' : 'kursi', du = HALANG[j][1];
      halang(j, s, k * (W - du - ant(0.05, 0.25 + L.no * 0.03))); if (L.no > 3 && r() < 0.12 * (L.no - 3) && j !== 'gerobak') halang('pot', s, k * (W - du * 2 - 0.75));
      for (let q = 0; q < 2; q++) koin(s - 0.5 + q, -k * W * 0.45, 0.75); if (r() < 0.72) k = -k;
    }
  };
  const ramp = (s, pj, h, o) => { muka(s, s + pj, 0, h, 'ramp', { lengkung: 1, ...o }); return s + pj; };
  // Pelontar mengatur laju supaya mendarat tepat: jarak d, naik dh.
  const lontar = (s, d, dh, T) => D.pelontar.push({ s0: s, s1: s + 1.6, u0: -W, u1: W, vs: d / T, vy: (dh + 0.5 * G * T * T) / T });
  const B = {
    lurus() { simpan(c + 0.5); const p = ant(16, 26); lereng(c, c + p, ant(-0.07, 0.015)); slalom(c + 7, c + p - 5); c += p; },
    lompat() { // ramp papan melewati gerobak atau tumpukan drum
      simpan(c + 0.5); const e = ramp(c + 7, 2.6, 0.95 + L.no * 0.02); const n = 1 + Math.min(2, L.no >> 2); for (let i = 0; i < n; i++) for (const u of [-1.7, -0.6, 0.6, 1.7]) if (Math.abs(u) < W - 0.2) halang('drum', e + 0.9 + i * 0.85, u); for (let i = 0; i < 4; i++) koin(e + 0.4 + i * 1.1, 0, 1.9 + Math.sin(i / 3 * Math.PI) * 0.6); c = e + 15; },
    kali() { // jembatan putus: loncat dari ramp
      simpan(c + 0.5); const e = ramp(c + 8, 2.6, 0.85), g = 2.4 + L.no * 0.2; D.lubang.push({ s0: e, s1: e + g }); for (let i = 0; i < 4; i++) koin(e + 0.3 + i * g / 3.5, 0, 1.8 + Math.sin(i / 3 * Math.PI) * 0.6); c = e + g + 9; if (L.no > 4 && r() < 0.6) D.rel.push({ s0: e + 0.6, s1: e + g + 5, u0: W * 0.5, u1: W * 0.5, h0: 0.95, h1: 0.75, sag: 0, jenis: 'pipa' }); },
    turun() { // tangga panjang dengan pegangan besi untuk grind
      simpan(c + 0.5); const p = ant(12, 18) + L.no * 0.6; lereng(c + 5, c + 5 + p, -ant(0.2, 0.26) - L.no * 0.006); D.bagian.push({ jenis: 'tangga', s0: c + 5, s1: c + 5 + p }); const k = r() < 0.5 ? 1 : -1; D.rel.push({ s0: c + 5.5, s1: c + 4.5 + p, u0: k * W * 0.3, u1: k * W * 0.3, h0: 0.72, h1: 0.72, sag: 0, jenis: 'pagar' });
      for (let s = c + 7; s < c + 4 + p; s += 2.2) koin(s, k * W * 0.3, 1.45); if (L.no > 1) halang('pot', c + 5 + p * 0.55, -k * W * 0.55); c += p + 15; },
    jemuran() { simpan(c + 0.5); const n = 1 + (L.no > 5); for (let i = 0; i < n; i++) { halang('jemuran', c + 10 + i * 9, 0, { y0: 1.12 }); koin(c + 10 + i * 9, 0, 0.5); } lereng(c, c + 12 + n * 9, -0.04); c += 12 + n * 9; },
    atap() { // pelontar ke genteng, beberapa atap, lalu turun lewat seng miring
      simpan(c + 0.5); const n = 2 + Math.min(3, Math.floor(r() * 2 + L.no * 0.3)), h0 = ant(2.9, 3.7); let h = h0, s = c + 13; lontar(c + 6, 9.4, h0 + 0.05, 1.12); D.bagian.push({ jenis: 'pelontar', s0: c + 6, s1: c + 7.6 }); koin(c + 11, 0, h0 + 1.8); koin(c + 12.4, 0, h0 + 1.9);
      const awal = s; for (let i = 0; i < n; i++) {
        const p = ant(6.5, 9) + V * 0.22, x = r(), jenis = i === 0 ? 'dak' : x < 0.4 ? 'dak' : x < 0.72 ? 'seng' : 'genteng';
        if (jenis === 'genteng') { muka(s, s + p / 2, h, h + p * 0.13, 'genteng', { naik: 1 }); muka(s + p / 2, s + p, h + p * 0.13, h, 'genteng'); } else muka(s, s + p, h, h, jenis);
        if (i) { koin(s - 0.9, 0, h + 1.5); simpan(s + 0.8, h); } if (jenis !== 'genteng' && i && r() < 0.35 + L.no * 0.05) halang(r() < 0.5 ? 'pot' : 'galon', s + p * 0.62, (r() < 0.5 ? 1 : -1) * W * 0.5, { alas: h }); koin(s + p * 0.5, 0, h + (jenis === 'genteng' ? p * 0.13 : 0) + 0.75);
        s += p; if (i < n - 1) { s += 1.3 + L.no * 0.13 + r() * 0.8; h = Math.max(2.5, Math.min(4.6, h + ant(-0.7, 0.35))); }
      }
      D.bagian.push({ jenis: 'atap', s0: awal, s1: s }); const t = h * 2.5; muka(s, s + t, h, 0, 'turunan'); koin(s + t * 0.3, 0, h * 0.7 + 0.75); koin(s + t * 0.6, 0, h * 0.4 + 0.75); c = s + t + 7; },
    kabel() { // ramp ke kabel listrik; di bawahnya lapak pasar
      simpan(c + 0.5); const p = ant(13, 18) + L.no * 0.7, h = ant(2.5, 3.1), u = (r() < 0.5 ? -1 : 1) * W * ant(0, 0.3); lontar(c + 6, 7.6, h + 0.3, 1.0); D.bagian.push({ jenis: 'pelontar', s0: c + 6, s1: c + 7.6 });
      const a = c + 11.6; D.rel.push({ s0: a, s1: a + p, u0: u, u1: u * -0.6, h0: h, h1: h - 0.35, sag: 0.35, jenis: 'kabel' }); D.bagian.push({ jenis: 'kabel', s0: a, s1: a + p }); for (let i = 0; i < 6; i++) { const t = (i + 0.7) / 6.5; koin(a + p * t, u + (u * -1.6) * t, h - 0.35 * t - 1.4 * t * (1 - t) + 0.75); }
      slalom(a + 7, a + p - 1); c = a + p + 9; },
  };
  Object.assign(B, {
    tembok() { // pojok tembok rumah menjorok bergantian: harus zigzag, tidak bisa diloncati
      simpan(c + 0.5); const n = 2 + (L.no > 5) + (L.no > 8), g = Math.max(1.4, 2 - L.no * 0.07), du = W - g / 2, jarak = (2 * W - g) / 4.6 * V + 6; let k = r() < 0.5 ? 1 : -1, s = c + 10;
      for (let i = 0; i < n; i++, k = -k, s += jarak) { halang('tembok', s, k * (W - du), { du, ds: ant(0.5, 0.9), k }); koin(s, -k * (W - g / 2), 0.75); } c = s + 4; },
    pasar() { // lorong lapak di dua sisi, pembeli dan peti di tengah
      simpan(c + 0.5); const n = 6 + Math.min(4, L.no >> 1), a = c + 8; D.bagian.push({ jenis: 'pasar', s0: a - 1.5, s1: a + n * 2.7 }); for (let i = 0; i < n; i++) for (const k of [-1, 1]) halang('lapak', a + i * 2.7, k * (W - 0.5), { k });
      let k = 1; for (let s = a + 4; s < a + n * 2.7 - 3; s += V * 0.88) { const x = r(); if (x < 0.4) halang('peti', s, 0, { du: W - 1 }); else { halang('warga', s, k * (W - 1.3), { gaya: 'belanja' }); koin(s, -k * (W - 1.4), 0.75); k = -k; } } c = a + n * 2.7 + 6; },
    tenda() { // tenda kondangan: kursi tamu, meja prasmanan yang harus diloncati, tamu berjalan
      simpan(c + 0.5); const p = 21 + L.no * 0.8, a = c + 7; D.bagian.push({ jenis: 'tenda', s0: a, s1: a + p }); for (let s = a + 1.5; s < a + p - 1; s += 2.1) for (const k of [-1, 1]) if (r() < 0.8) halang('kursiTamu', s, k * (W - 0.34), { k });
      const m = 1 + (L.no > 5); for (let i = 0; i < m; i++) { const s = a + p * (i + 0.8) / (m + 0.6); halang('meja', s, 0, { du: W - 0.72 }); koin(s, 0, 1.75); } halang('jalanKaki', a + p * 0.25, 0, { gerak: 'seberang', T: ant(4, 6), a: W - 1.2, gaya: 'tamu' }); halang('warga', a + p * 0.92, (r() < 0.5 ? 1 : -1) * (W - 1.05), { gaya: 'tamu' }); c = a + p + 6; },
    bazar() { // warung gerobak berselang-seling dengan antrean pembeli
      simpan(c + 0.5); const n = 4 + (L.no >> 2), jarak = Math.max(5.6, L.padat * 0.95), a = c + 9; let k = r() < 0.5 ? 1 : -1; D.bagian.push({ jenis: 'bazar', s0: a - 2, s1: a + n * jarak }); for (let i = 0; i < n; i++, k = -k) { const s = a + i * jarak; halang('gerobak', s, k * (W - 0.55), { warung: 1, k }); halang('warga', s + 0.5, k * (W - 1.4), { gaya: 'belanja', hadap: k }); koin(s, -k * W * 0.55, 0.75); } c = a + n * jarak + 5; },
  });
  Object.assign(B, {
    jembatan() { // jembatan kali yang papannya habis: hanya tersisa satu pipa panjang untuk diseberangi
      simpan(c + 0.5); const p = 15 + L.no * 1.4, h = 0.95, u = (r() < 0.5 ? -1 : 1) * W * ant(0, 0.2 + L.no * 0.02); lontar(c + 5, 5.2, h + 0.3, 0.8); D.bagian.push({ jenis: 'pelontar', s0: c + 5, s1: c + 6.6 }); const a = c + 11, e = a + p; D.lubang.push({ s0: a, s1: e, jembatan: 1 }); D.bagian.push({ jenis: 'jembatan', s0: a, s1: e });
      D.rel.push({ s0: a - 1.2, s1: e + 1.6, u0: u, u1: -u, h0: h, h1: h, sag: 0, jenis: 'jembatan' }); for (let s = a + 2.4; s < e - 1; s += 2.6) koin(s, u - 2 * u * (s - a + 1.2) / (p + 2.8), h + 0.75); c = e + 10; },
    relGenteng() { // atap genteng dihubungkan pipa: loncat ke pipa di bubungan, seberangi celah antarrumah
      simpan(c + 0.5); const n = 2 + (L.no > 4) + (L.no > 8), h = ant(2.9, 3.3), g = 6.4 + L.no * 0.42; lontar(c + 6, 9.4, h + 0.15, 1.12); D.bagian.push({ jenis: 'pelontar', s0: c + 6, s1: c + 7.6 }); koin(c + 11, 0, h + 1.8); let s = c + 13; const awal = s;
      for (let i = 0; i <= n; i++) { const p = 8 + V * 0.55 + (i ? 0 : 1.5), h1 = h + 0.7; muka(s, s + p, h, h1, 'genteng', { naik: 1 }); s += p; if (i === n) break; const u = (r() < 0.5 ? -1 : 1) * W * ant(0.05, 0.42); if (i) simpan(s - p + 0.8, h + 0.09, u); D.rel.push({ s0: s - 2.8, s1: s + g + 1.5, u0: u, u1: u, h0: h1 + 0.42, h1: h1 + 0.3, sag: 0, jenis: 'bubungan' }); for (let q = 0; q < 3; q++) koin(s + 0.6 + q * g / 2.6, u, h1 + 1.15); s += g; }
      D.bagian.push({ jenis: 'atap', s0: awal, s1: s }); const t = (h + 0.7) * 2.5; muka(s, s + t, h + 0.7, 0, 'turunan'); koin(s + t * 0.4, 0, h * 0.7 + 0.75); c = s + t + 7; },
    rumah() { // jalan pintas lewat ruang tamu dan ruang makan warga
      simpan(c + 0.5); const p = 23 + V * 0.7, a = c + 8, l = Math.max(1.02, 1.42 - L.no * 0.04); let k = r() < 0.5 ? 1 : -1; const pintu = (s, u) => { for (const [x, y] of [[-W - 0.05, u - l], [u + l, W + 0.05]]) if (y - x > 0.12) halang('dinding', s, (x + y) / 2, { du: (y - x) / 2 }); return { s, u, l }; }, P0 = pintu(a, k * (W - l) * ant(0, 0.75)), P1 = pintu(a + p, -k * (W - l) * ant(0, 0.75));
      D.bagian.push({ jenis: 'rumah', s0: a, s1: a + p, pintu: [P0, P1], k }); const m = a + 7.4, um = k * W * 0.5; halang('mejaMakan', m, um, { k }); D.rel.push({ s0: m - 3.05, s1: m + 3.05, u0: um, u1: um, h0: 0.86, h1: 0.86, sag: 0, jenis: 'meja' }); for (let q = 0; q < 3; q++) koin(m - 1.6 + q * 1.6, um, 1.6);
      if (L.no > 1) halang('lemari', a + 5.2, -k * (W - 0.3), { k: -k }); halang('sofa', a + 11.8, -k * (W - 0.42), { k: -k }); halang('mejaTamu', a + p - 10.6, 0, { du: W - 0.25, h: 0.46 + Math.min(0.16, L.no * 0.02) }); koin(a + p - 10.6, 0, 1.6); halang('warga', a + 9.4, -k * (W - 0.3), { gaya: 'berdiri' }); halang('warga', a + p - 3.4, k * (W - 0.3), { gaya: 'berdiri' }); c = a + p + 6; },
    licin() { // jalan basah berlumut: belok ditahan lama atau mengerem mendadak membuat kepleset
      simpan(c + 0.5); const p = 14 + L.no * 1.1, a = c + 7; D.licin.push({ s0: a, s1: a + p }); D.bagian.push({ jenis: 'licin', s0: a, s1: a + p }); let k = r() < 0.5 ? 1 : -1; for (let s = a + 6; s < a + p - 1; s += Math.max(6.4, 9.4 - L.no * 0.3), k = -k) { halang(r() < 0.5 ? 'galon' : 'pot', s, k * (W - ant(0.9, 1.3))); koin(s, -k * W * 0.45, 0.75); } c = a + p + 7; },
    tanggaPanjang() { // tangga kampung yang sangat panjang; deretan pot memaksa pemain bertahan di pegangan besi
      simpan(c + 0.5); const p = 34 + L.no * 1.8, a = c + 5, k = r() < 0.5 ? 1 : -1, u = k * W * 0.22; lereng(a, a + p, -0.24); D.bagian.push({ jenis: 'tangga', s0: a, s1: a + p, panjang: 1 }); D.rel.push({ s0: a + 0.8, s1: a + p - 0.8, u0: u, u1: u, h0: 0.74, h1: 0.74, sag: 0, jenis: 'tangga' });
      for (let s = a + 12; s < a + p - 5; s += 11.5 - L.no * 0.25) for (let x = -W + 0.42; x <= W - 0.3; x += 0.78) halang('pot', s, x, { deret: 1 }); for (let s = a + 3; s < a + p - 2; s += 2.6) koin(s, u, 1.5); c = a + p + 13; },
    kereta() { // perlintasan: palang turun, pemain mengerem sendiri dan menunggu kereta panjang lewat
      simpan(c + 0.5); const n = 6 + Math.min(3, L.no >> 1), v = 20, S = c + 18, R = S + 5.4; D.kereta.push({ s: S, rel: R, pemicu: S - 15, n, v, k: r() < 0.5 ? 1 : -1, tiba: 1.7, lama: 1.7 + n * 13.4 / v + 0.45 }); D.bagian.push({ jenis: 'perlintasan', s0: S, s1: R + 3 }); for (let q = 0; q < 3; q++) koin(R - 1 + q, 0, 0.75); c = R + 10; },
  });
  c = 10; let q = [...L.isi]; const jumlah = L.bagian;
  for (let i = 0; i < jumlah; i++) { if (i % 2 === 0) B.lurus(); else { if (!q.length) q = [...L.isi]; const [j] = q.splice(L.no && i > 1 ? Math.floor(r() * q.length) : 0, 1); D.bagian.push({ jenis: 'bagian ' + j, s0: c, s1: c }); B[j](); } }
  simpan(c); D.finis = c + 12; D.panjang = D.finis + 45;
  // Rintangan bergerak hanya di bagian jalan biasa.
  const datar = D.simpan.filter((x, i) => !x.h && D.simpan[i + 1] && D.simpan[i + 1].s - x.s > 15 && !D.pelontar.some((p) => p.s0 > x.s - 2 && p.s0 < x.s + 20) && !D.lubang.some((p) => p.s0 > x.s - 4 && p.s0 < x.s + 22) && !D.permukaan.some((p) => p.s0 > x.s && p.s0 < x.s + 20) && !D.bagian.some((p) => ['rumah', 'perlintasan', 'licin'].includes(p.jenis) && p.s0 < x.s + 36 && p.s1 > x.s - 6)).slice(1);
  for (let k = 0; k < L.ayam && datar.length; k++) { const x = datar[Math.floor(r() * datar.length)]; halang('ayam', x.s + ant(6, 13), 0, { gerak: 'ayam', T: ant(2.4, 3.6) }); }
  for (let k = 0; k < L.motor && datar.length; k++) { const x = datar[Math.floor(r() * datar.length)]; halang('motorJalan', x.s + 14, (r() < 0.5 ? -1 : 1) * W * 0.5, { gerak: 'motor', pemicu: x.s, v: 4 + L.no * 0.2 }); }
  for (let k = 0; k < L.gerobak && datar.length; k++) { const x = datar[Math.floor(r() * datar.length)]; halang('gerobakJalan', x.s + ant(3, 8), (r() < 0.5 ? -1 : 1) * (W - ant(0.6, 0.95)), { gerak: 'motor', pemicu: x.s, v: 1.3 + L.no * 0.05 }); }
  for (let k = 0; k < L.orang && datar.length; k++) { const x = datar[Math.floor(r() * datar.length)]; halang('jalanKaki', x.s + ant(6, 14), 0, { gerak: 'seberang', T: ant(4.5, 7), a: W - 0.35, gaya: 'jalan' }); }
  D.halang.sort((a, b) => a.s - b.s); D.permukaan.sort((a, b) => a.s0 - b.s0);

  // Jalur dunia: arah berbelok halus, tinggi mengikuti kemiringan tiap bagian. Atap dan kabel selalu di bagian datar.
  const N = Math.ceil(D.panjang + 40), X = new Float64Array(N * 2 + 2), Z = new Float64Array(N * 2 + 2), T = new Float64Array(N * 2 + 2), E = new Float64Array(N * 2 + 2);
  let x = 0, z = 0, th = 0, k = 0, tuju = 0, e = 0;
  const kunci = (s) => D.bagian.some((b) => ['atap', 'kabel', 'jembatan', 'rumah', 'perlintasan'].includes(b.jenis) && s > b.s0 - 14 && s < b.s1 + 12);
  for (let i = 0; i < X.length; i++) {
    const s = i / 2; X[i] = x; Z[i] = z; T[i] = th; E[i] = e;
    if (i % 36 === 0) tuju = s < 20 ? 0 : (r() - 0.5 - th * 0.55) * 0.055; if (kunci(s)) tuju *= 0.96; k += (tuju - k) * 0.09; th += k * 0.5; x += Math.sin(th) * 0.5; z -= Math.cos(th) * 0.5;
    const m = D.miring.find((q) => s >= q.s0 && s < q.s1); e += (m ? m.m * Math.min(1, (s - m.s0) / 1.5, (m.s1 - s) / 1.5) : 0) * 0.5;
  }
  const lihat = (A, s) => { const i = Math.max(0, Math.min(X.length - 2, s * 2)), a = Math.floor(i); return A[a] + (A[a + 1] - A[a]) * (i - a); };
  D.e = (s) => lihat(E, s); D.arah = (s) => lihat(T, s); D.titik = (s) => [lihat(X, s), lihat(Z, s)];
  D.dunia = (s, u, y) => { const t = lihat(T, s); return [lihat(X, s) + Math.cos(t) * u, y, lihat(Z, s) + Math.sin(t) * u]; };
  D.X = X; D.Z = Z; D.jumlah = X.length;
  D.batasWaktu = Math.round(D.finis / (V * 0.74) + 14 + D.kereta.reduce((j, k) => j + k.lama + 1, 0));

  // Petak 8 m supaya pemeriksaan tabrakan ringan.
  const petak = (isi, a, b) => { const p = []; for (const o of isi) for (let i = Math.floor(a(o) / 8); i <= Math.floor(b(o) / 8); i++) (p[Math.max(0, i)] ||= []).push(o); return (s) => p[Math.floor(s / 8)] || []; };
  D.mukaDi = petak(D.permukaan, (o) => o.s0 - 1, (o) => o.s1 + 1); D.relDi = petak(D.rel, (o) => o.s0 - 1, (o) => o.s1 + 1); D.halangDi = petak(D.halang, (o) => o.s - (o.gerak === 'motor' ? 24 : o.ds + 1), (o) => o.s + (o.gerak === 'motor' ? 24 : o.ds + 1));
  return D;
}
export const tinggiMuka = (m, s) => { const t = Math.max(0, Math.min(1, (s - m.s0) / (m.s1 - m.s0))); return m.h0 + (m.h1 - m.h0) * (m.lengkung ? t ** 1.5 : t); };
export const titikRel = (q, s) => { const t = (s - q.s0) / (q.s1 - q.s0); return [q.u0 + (q.u1 - q.u0) * t, q.h0 + (q.h1 - q.h0) * t - q.sag * 4 * t * (1 - t)]; };
// Tinggi pijakan tertinggi yang tidak lebih tinggi dari y (nilai relatif terhadap jalan); -9 bila lubang.
export function alas(D, s, u, y) {
  let t = D.lubang.some((l) => s > l.s0 && s < l.s1) ? -9 : 0, a = null;
  for (const m of D.mukaDi(s)) if (s >= m.s0 && s <= m.s1 && u >= m.u0 && u <= m.u1) { const h = tinggiMuka(m, s); if (h <= y && h > t) { t = h; a = m; } }
  return [t, a];
}
// Letak rintangan saat ini; yang bergerak bergantung pada jam level dan, untuk motor, saat pemain memicunya.
export function letak(o, t, picu) {
  if (o.gerak === 'ayam') { const a = t / o.T * 6.2832 + o.f; return [o.s + Math.sin(a * 0.5) * 0.4, Math.sin(a) * 1.5]; }
  if (o.gerak === 'seberang') return [o.s, Math.sin(t / o.T * 6.2832 + o.f) * o.a];
  if (o.gerak === 'motor') return [picu === undefined ? o.s + 18 : o.s + 18 - (t - picu) * o.v, o.u];
  return [o.s, o.u];
}

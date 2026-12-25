// Fisika skateboard: luncur, jongkok, ollie, trik, grind di kabel dan pegangan, pelontar, dan jatuh. Keadaan berupa objek polos supaya bot bisa menyalinnya.
import { G, alas, letak, titikRel } from './lintasan.js';
export const DT = 1 / 120;
export const TRIK = { kickflip: { nama: 'Kickflip', T: 0.42, nilai: 100 }, heelflip: { nama: 'Heelflip', T: 0.44, nilai: 150 }, shoveit: { nama: 'Pop Shove-it', T: 0.38, nilai: 120 }, tiga60: { nama: '360 Flip', T: 0.56, nilai: 350 }, hardflip: { nama: 'Hardflip', T: 0.5, nilai: 300 }, impossible: { nama: 'Impossible', T: 0.56, nilai: 320 }, indy: { nama: 'Indy Grab', T: 0.5, nilai: 200 } };
// Gaya di atas rel. Arah stik saat menempel memilih gaya; tanpa arah bergiliran supaya semuanya muncul.
export const SLIDE = { boardslide: { nama: 'Boardslide', nilai: 150 }, noseslide: { nama: 'Noseslide', nilai: 200 }, tailslide: { nama: 'Tailslide', nilai: 220 }, fifty: { nama: '50-50 Grind', nilai: 100 } };
const GILIR = ['boardslide', 'tailslide', 'noseslide', 'fifty'];
const pilihTrik = (x, y) => y < -0.5 ? (Math.abs(x) > 0.5 ? 'impossible' : 'tiga60') : y > 0.5 ? (Math.abs(x) > 0.5 ? 'indy' : 'hardflip') : x < -0.5 ? 'heelflip' : x > 0.5 ? 'shoveit' : 'kickflip';
const pilihSlide = (P, x, y) => y < -0.5 ? 'noseslide' : y > 0.5 ? 'tailslide' : Math.abs(x) > 0.5 ? 'boardslide' : GILIR[P.nSlide++ % 4];
export const awal = (D, k = 0) => { const p = D.simpan[k] || { s: 2, h: 0, u: 0 }; return { s: k < 0 ? 2 : p.s, u: p.u, y: D.e(k < 0 ? 2 : p.s) + p.h, vs: D.L.laju * 0.6, vu: 0, vy: 0, pijak: true, muka: null, rel: null, imbang: 0, goyang: 0, slide: '', nSlide: k < 0 ? 0 : k, relT: 0, tahan: false, tahanT: 0, coyote: 0, mintaRel: 0, trik: '', trikT: 0, udara: 0, tinggi: 0, dorongT: 0, jatuh: '', kebal: 1, k: Math.max(0, k), t: 0, picu: {}, diam: 0, hy: 0, slip: 0, licin: false, rem: null }; };
export const salin = (P) => ({ ...P, picu: { ...P.picu } });
// I: x samping, y maju mundur, ollie dan grind ditahan, trik dan dorong baru ditekan. Kejadian dimasukkan ke ev bila diberikan.
export function langkah(D, P, I, dt = DT, ev) {
  const L = D.L, e = D.e(P.s), W = L.lebar; P.t += dt; P.kebal -= dt; P.dorongT -= dt; P.mintaRel = I.grind ? 0.22 : P.mintaRel - dt;
  if (P.jatuh) return;
  const licin = D.licin.some((l) => P.s > l.s0 && P.s < l.s1), x0 = Math.abs(I.x); if (licin !== P.licin) { P.licin = licin; if (licin) ev?.push(['licin']); }
  // Perlintasan: palang turun saat pemain mendekat; laju dibatasi supaya selalu berhenti sebelum garis.
  let palang = null; for (const k of D.kereta) if (P.s > k.pemicu && P.s <= k.s) { const n = 'K' + k.s; if (P.picu[n] === undefined) { P.picu[n] = P.t; ev?.push(['kereta', k]); } if (P.t - P.picu[n] < k.lama) palang = k; } if (P.rem && !palang) ev?.push(['bebas']); P.rem = palang;
  const catat = (...a) => ev?.push(a), jatuh = (sebab) => { if (P.kebal > 0 && sebab !== 'lubang') return false; P.jatuh = sebab; P.rel = null; catat('jatuh', sebab); return true; };
  const ollie = (kuat) => { P.vy = Math.max(P.vy, 0) * 0.6 + 5.2 + 2.3 * kuat; P.pijak = false; P.rel = null; P.coyote = 0; P.udara = 0; P.tinggi = P.y; catat('ollie', kuat); };
  // OLLIE ditahan = jongkok, dilepas = meloncat; makin lama ditahan makin tinggi.
  const lepas = P.tahan && !I.ollie; if (I.ollie) P.tahanT = P.tahan ? P.tahanT + dt : 0; P.tahan = !!I.ollie;
  if (lepas && (P.pijak || P.rel || P.coyote > 0)) ollie(Math.min(1, P.tahanT / 0.35));
  const sasar = L.laju * (I.y < 0 ? 1 - I.y * 0.22 : 1 - I.y * 0.5), lereng = (D.e(P.s + 0.5) - e) * 2;
  if (I.dorong && P.dorongT <= 0 && P.pijak) { P.vs = Math.min(P.vs + 2.6, L.laju * 1.55); P.dorongT = 1.1; catat('dorong'); }

  if (P.rel) { // grind: badan makin oleng, arah stik menahan keseimbangan
    const q = P.rel, a = D.arah(P.s); P.relT += dt; P.goyang += (P.imbang * (1.6 + L.goyang) + Math.sin(P.t * 2.3 + q.s0) * (0.7 + L.goyang * 0.35) * (q.s1 - q.s0 > 16 ? 1 + Math.min(0.7, P.relT * 0.2) : 1) + I.x * 7.5) * dt; P.goyang *= 1 - dt * 1.1; P.imbang += P.goyang * dt;
    P.vs += (Math.max(sasar, P.vs * 0.98) - P.vs) * dt; P.s += P.vs * dt; const [u, h] = titikRel(q, P.s); P.vu = 0; P.u = u; const y = D.e(P.s) + h; P.vy = (y - P.y) / dt; P.y = y;
    if (I.trik && P.relT > 0.3) { const lama = P.slide; P.slide = pilihSlide(P, I.tx ?? I.x, I.ty ?? I.y); if (P.slide === lama) P.slide = GILIR[(GILIR.indexOf(lama) + 1) % 4]; P.goyang += (P.imbang < 0 ? -0.35 : 0.35); catat('grind', P.slide, q.jenis); }
    if (Math.abs(P.imbang) > 1) { jatuh('oleng'); return; }
    if (P.s >= q.s1) { P.rel = null; P.vy = Math.max(P.vy, 0) + 2.4; P.udara = 0; P.tinggi = P.y; catat('lepasRel', P.relT); }
  } else {
    if (P.pijak) { P.vs += Math.max(-9, Math.min(4.5, (sasar - P.vs) * 1.6)) * dt - lereng * G * 0.3 * dt; const c = licin ? 6 : 26; P.vu += Math.max(-c * dt, Math.min(c * dt, I.x * 4.6 * (palang ? Math.min(1, P.vs / 3) : 1) + (licin ? Math.sin(P.t * 1.9) * 0.9 : 0) - P.vu));
      P.slip = Math.max(0, P.slip + (licin ? x0 * 2.3 - (x0 < 0.25 ? 1.5 : 0.65) + (I.y > 0.3 ? 1.1 : 0) + L.no * 0.02 : -2.5) * dt); if (P.slip > 1 && jatuh('licin')) return; }
    else { P.vu += Math.max(-10 * dt, Math.min(10 * dt, I.x * 4.2 - P.vu)); P.vy -= G * dt; P.udara += dt; P.coyote -= dt; }
    if (palang) { P.vs = Math.min(P.vs, Math.sqrt(Math.max(0, 13 * (palang.s - P.s - 0.15)))); if (P.vs < 0.35) P.vs = 0; } else P.vs = Math.max(2, P.vs); const s1 = P.s + P.vs * dt; P.u += P.vu * dt; if (Math.abs(P.u) > W - 0.28) { P.u = Math.sign(P.u) * (W - 0.28); if (Math.abs(P.vu) > 2.5) catat('gesek'); P.vu = 0; if (P.pijak) P.vs *= 1 - dt * 0.9; }
    const e1 = D.e(s1), hk = P.y - e; // dinding di depan: bibir rendah dinaiki, sisanya menabrak
    const [tinggi] = alas(D, s1, P.u, 99), kini = P.pijak ? hk : P.y + P.vy * dt - e1;
    if (tinggi > kini + 0.32) { if (tinggi - kini < 0.85 && !P.pijak) { P.y = e1 + tinggi; P.vy = 0; } else { if (P.kebal > 0) P.kebal = 0; jatuh('tembok'); return; } }
    P.s = s1;
    if (P.pijak) {
      const [h, m] = alas(D, P.s, P.u, hk + 0.35), y = e1 + h, vy = (y - P.y) / dt;
      if (y < P.y - 0.06 - P.vs * dt * 0.75 || (P.hy > 1.2 && vy < P.hy - 1.6)) { P.pijak = false; P.coyote = 0.1; P.udara = 0; P.vy = Math.min(8, Math.max(0, P.hy)); P.tinggi = P.y; P.muka = null; P.y += P.vy * dt; if (P.vy > 1) catat('ramp'); } else { P.hy = vy; P.y = y; P.muka = m; }
    } else {
      P.y += P.vy * dt;
      if (P.vy < 2.2) for (const q of D.relDi(P.s)) if (P.s > q.s0 - 0.2 && P.s < q.s1 - 0.8) { // menempel ke rel: tombol GRIND memperbesar jangkauan
        const [u, h] = titikRel(q, Math.max(q.s0, P.s)), dy = P.y - e1 - h, j = P.mintaRel > 0 ? 1.15 : 0.4; if (Math.abs(P.u - u) < j && dy < (P.mintaRel > 0 ? 0.3 : 0.08) && dy > (P.mintaRel > 0 ? -0.55 : -0.3)) {
          if (P.trik && P.trikT < TRIK[P.trik].T * 0.8) { jatuh('trik'); return; } if (P.trik) catat('trik', P.trik); P.trik = ''; P.rel = q; P.s = Math.max(q.s0, P.s); P.relT = 0; P.imbang = Math.max(-0.35, Math.min(0.35, (P.u - u) * 0.3)); P.goyang = 0; P.vy = 0; P.slide = pilihSlide(P, I.x, I.y); catat('grind', P.slide, q.jenis); return; } }
      const [h, m] = alas(D, P.s, P.u, P.y - e1 + 0.12 + Math.max(0, -P.vy * dt)), y = e1 + h;
      if (P.y <= y && P.vy <= 0.5) {
        if (P.trik && P.trikT < TRIK[P.trik].T * 0.86) { P.y = y; P.kebal = 0; jatuh('trik'); return; }
        if (P.trik) catat('trik', P.trik); P.trik = ''; const v = -P.vy; P.y = y; P.vy = 0; P.hy = 0; P.pijak = true; P.muka = m; if (licin && Math.abs(P.vu) > 1.6) P.slip += 0.4; catat('mendarat', v, P.udara);
      }
      if (P.y < e1 - 1.6) { jatuh('lubang'); return; }
    }
    for (const q of D.pelontar) if (P.s > q.s0 + 0.5 && P.s < q.s1 && P.y - e1 < 1.6) { P.s = q.s1; P.y = D.e(q.s1) + 0.05; P.vs = q.vs; P.vy = q.vy; P.pijak = false; P.udara = 0; P.coyote = 0; P.tinggi = P.y; P.tahanT = 0; catat('lontar'); }
  }
  // Trik hanya di udara.
  if (I.trik && !P.pijak && !P.rel && !P.trik) { const tx = I.tx ?? I.x, ty = I.ty ?? I.y; P.trik = pilihTrik(tx, ty); P.trikT = 0; catat('mulaiTrik', P.trik); }
  if (P.trik) { P.trikT += dt; if (P.trikT >= TRIK[P.trik].T && !P.pijak) { catat('trik', P.trik); P.trik = ''; } }
  const y0 = P.y - D.e(P.s), badan = P.tahan && (P.pijak || P.rel) ? 1 : 1.7;
  for (const o of D.halangDi(P.s)) {
    if (o.gerak === 'motor' && P.picu[o.s] === undefined && P.s > o.pemicu) { P.picu[o.s] = P.t; catat('motor', o); }
    const [s, u] = letak(o, P.t, P.picu[o.s]); if (Math.abs(P.s - s) < o.ds + 0.22 && Math.abs(P.u - u) < o.du + 0.18 && y0 < o.alas + o.h - 0.14 && y0 + badan > o.alas + o.y0) { if (jatuh(o.jenis)) return; }
  }
  while (P.k + 1 < D.simpan.length && P.s > D.simpan[P.k + 1].s && (P.pijak || P.rel)) P.k++;
}
// Tempat berdiri lagi setelah jatuh: di situ juga bila jalan di depannya lapang, selain itu di titik simpan terakhir.
export function bangkit(D, P) {
  const aman = awal(D, P.k), s = P.s - 0.9, W = D.L.lebar - 0.45; Object.assign(aman, { t: P.t, picu: P.picu, vs: 0 });
  if (P.jatuh === 'lubang' || s < aman.s || P.y - D.e(P.s) > 0.45 || D.lubang.some((l) => l.s1 > s - 1 && l.s0 < s + 11) || [...D.permukaan, ...D.pelontar].some((m) => m.s1 > s - 1 && m.s0 < s + 9)) return aman;
  const lapang = (u) => !D.halang.some((o) => o.gerak !== 'motor' && o.s + o.ds > s - 0.5 && o.s - o.ds < s + 7 && (o.gerak || Math.abs(o.u - u) < o.du + 0.42));
  const u = [P.u, ...[0, 0.5, -0.5, 1, -1, 1.5, -1.5, 2, -2].sort((a, b) => Math.abs(a - P.u) - Math.abs(b - P.u))].find((x) => Math.abs(x) <= W && lapang(x));
  return u === undefined ? aman : Object.assign(aman, { s, u, y: D.e(s) });
}

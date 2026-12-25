// Efek disintesis langsung; musik, suasana, dan ucapan dari berkas.
let ctx, out, musik, alamG, saringan, noise, mati = false;
export const aktif = () => ctx?.state === 'running';
export function mulai() {
  if (!ctx) {
    ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = mati ? 0 : 0.6; out.connect(ctx.destination);
    musik = ctx.createGain(); saringan = ctx.createBiquadFilter(); saringan.frequency.value = 19000; musik.connect(saringan).connect(out); alamG = ctx.createGain(); alamG.connect(out);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; atur();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
}
export function bisu(ya = !mati) { mati = ya; if (out) out.gain.value = mati ? 0 : 0.6; return mati; }
function amplop(vol, at, dur, ke = out) { const g = ctx.createGain(); g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.001, at + dur); g.connect(ke); return g; }
function desis(vol, dur, type, f0, f1, at, ke) { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); s.buffer = noise; f.type = type; f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + dur); s.connect(f).connect(amplop(vol, at, dur, ke)); s.start(at, Math.random() * 0.5); s.stop(at + dur); }
function nada(vol, dur, type, f0, f1, at, ke) { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + dur); o.connect(amplop(vol, at, dur, ke)); o.start(at); o.stop(at + dur); }
const S = {
  ollie: (t) => { desis(0.55, 0.05, 'highpass', 1800, 3200, t); nada(0.4, 0.07, 'square', 320, 140, t); desis(0.2, 0.18, 'bandpass', 700, 1700, t + 0.03); },
  mendarat: (t, v) => { nada(Math.min(0.6, 0.2 + v * 0.04), 0.1, 'sine', 170, 60, t); for (const k of [0, 0.035]) desis(0.4, 0.05, 'bandpass', 1500, 700, t + k); },
  mulaiTrik: (t) => desis(0.3, 0.22, 'bandpass', 900, 3000, t),
  trik: (t) => { nada(0.16, 0.09, 'square', 660, 660, t); nada(0.16, 0.2, 'square', 990, 990, t + 0.08); },
  grind: (t) => { desis(0.6, 0.16, 'highpass', 2600, 4200, t); nada(0.3, 0.12, 'sawtooth', 240, 180, t); },
  lontar: (t) => { nada(0.5, 0.45, 'sawtooth', 130, 720, t); desis(0.4, 0.5, 'bandpass', 500, 3400, t); },
  dorong: (t) => { desis(0.35, 0.16, 'lowpass', 1300, 400, t); desis(0.2, 0.3, 'bandpass', 600, 1200, t + 0.08); },
  gesek: (t) => desis(0.3, 0.15, 'bandpass', 1200, 700, t),
  koin: (t, k) => { const f = 880 * 2 ** ((k % 8) / 12); nada(0.12, 0.08, 'square', f, f, t); nada(0.12, 0.2, 'square', f * 1.5, f * 1.5, t + 0.07); },
  minum: (t) => { for (let k = 0; k < 4; k++) nada(0.3, 0.09, 'sine', 260 + k * 30, 420 + k * 40, t + k * 0.19); [659, 880].forEach((f, i) => nada(0.16, 0.25, 'triangle', f, f, t + 0.8 + i * 0.09)); },
  jantung: (t) => { nada(0.6, 0.12, 'sine', 70, 45, t); nada(0.45, 0.12, 'sine', 62, 42, t + 0.2); },
  kombo: (t) => [660, 880, 1320].forEach((f, i) => nada(0.18, 0.22, 'triangle', f, f, t + i * 0.06)),
  jatuh: (t) => { desis(0.7, 0.35, 'lowpass', 2200, 200, t); nada(0.6, 0.22, 'sine', 160, 45, t); for (const k of [0.16, 0.3, 0.42]) nada(0.3, 0.06, 'square', 420, 200, t + k); },
  motor: (t) => { nada(0.26, 0.9, 'sawtooth', 85, 150, t); for (const k of [0.1, 0.35]) nada(0.24, 0.16, 'square', 520, 520, t + k); },
  titik: (t) => [523, 659, 784].forEach((f, i) => nada(0.2, 0.25, 'triangle', f, f, t + i * 0.09)),
  kereta: (t) => { for (const [k, d] of [[0, 0.45], [0.6, 1.1]]) for (const f of [311, 370, 466]) { nada(0.13, d, 'sawtooth', f, f * 0.985, t + k); nada(0.1, d, 'square', f / 2, f / 2, t + k); } },
  lonceng: (t) => { for (const [f, v] of [[1180, 0.2], [2390, 0.1], [3710, 0.05]]) nada(v, 0.34, 'sine', f, f * 0.995, t); },
  licin: (t) => { desis(0.4, 0.35, 'bandpass', 900, 2600, t); nada(0.12, 0.3, 'sine', 900, 1500, t + 0.03); },
  finis: (t) => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nada(0.24, 0.4, 'square', f, f, t + i * 0.13)),
  kalah: (t) => [392, 349, 311, 262].forEach((f, i) => nada(0.24, 0.4, 'square', f, f * 0.98, t + i * 0.2)),
};
// Suara roda menggelinding dan gesekan besi yang terus berbunyi, mengikuti laju.
let roda, besi;
export function gelinding(laju, pijak, rel) {
  if (!aktif()) return;
  if (!roda) { const buat = (tipe, f, q) => { const s = ctx.createBufferSource(), k = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; s.loop = true; k.type = tipe; k.frequency.value = f; k.Q.value = q; g.gain.value = 0; s.connect(k).connect(g).connect(out); s.start(); return { k, g }; }; roda = buat('bandpass', 420, 0.8); besi = buat('bandpass', 3400, 5); }
  const t = ctx.currentTime; roda.g.gain.setTargetAtTime(pijak ? Math.min(0.32, laju * 0.028) : 0, t, 0.03); roda.k.frequency.setTargetAtTime(260 + laju * 32, t, 0.05); besi.g.gain.setTargetAtTime(rel ? 0.42 : 0, t, 0.03);
}
// Deru kereta: gemuruh rendah ditambah ketukan sambungan rel.
let deru, ketukT = 0;
export function derum(v) {
  if (!aktif() || (!deru && !v)) return; const t = ctx.currentTime; if (!deru) { const s = ctx.createBufferSource(), k = ctx.createBiquadFilter(); deru = ctx.createGain(); s.buffer = noise; s.loop = true; k.type = 'lowpass'; k.frequency.value = 240; deru.gain.value = 0; s.connect(k).connect(deru).connect(out); s.start(); }
  deru.gain.setTargetAtTime(v * 1.5, t, 0.08); if (v > 0.55 && t > ketukT) { ketukT = t + 0.33; for (const q of [0, 0.09]) { desis(0.35 * v, 0.05, 'bandpass', 900, 500, t + q); nada(0.3 * v, 0.06, 'sine', 120, 70, t + q); } }
}
export const bunyi = (n, d) => { if (aktif() && S[n]) S[n](ctx.currentTime, d); };
// Musik dan suasana kampung (master/musik.py), ucapan pemain dan warga (master/ucapan.py).
const MUSIK = { mawar: 'ska', pasar: 'koplo', kali: 'ska', kondangan: 'koplo', bazar: 'koplo', pelangi: 'ska', hujan: 'punk', proyek: 'punk', ronda: 'punk', raja: 'punk' }, ALAM = { mawar: 'pagi', pasar: 'ramai', kali: 'kali', kondangan: 'ramai', bazar: 'ramai', pelangi: 'pagi', hujan: 'hujan', proyek: 'proyek', ronda: 'malam', raja: 'ramai' };
const PANJANG = { 'musik-ska': 46.8293, 'musik-koplo': 54.0845, 'musik-punk': 43.1461 }, berkas = {}, putar = {}; let mau = ['menu', 'mawar'], pening = false, bermusik = true;
const ambil = (n) => berkas[n] ||= fetch(`aset/${n}.mp3`).then((r) => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }).then((b) => ctx.decodeAudioData(b)).catch(() => null);
async function lingkar(jenis, n, ke, vol) { // ganti lagu dengan memudar silang; berkas diulang tanpa jeda
  const k = putar[jenis]; if (k?.n === n) return k.g.gain.setTargetAtTime(vol, ctx.currentTime, 0.25); const x = putar[jenis] = { n, g: ctx.createGain() }; if (k) { k.g.gain.setTargetAtTime(0, ctx.currentTime, 0.3); setTimeout(() => k.s?.stop(), 2000); }
  x.g.gain.value = 0; x.g.connect(ke); const b = await ambil(n); if (!b || putar[jenis] !== x) return; const s = x.s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = 0.5; s.loopEnd = 0.5 + (PANJANG[n] || 24); s.connect(x.g); s.start(0, 0.5); atur();
}
function atur() { if (!ctx) return; const [k, tema] = mau, v = ({ main: 0.42, menu: 0.4, selesai: 0.36, tamat: 0.45, gagal: 0.25, jeda: 0.14 }[k] ?? 0.4) * (bermusik ? 1 : 0); for (const [j, n, ke, vol] of [['musik', 'musik-' + MUSIK[tema], musik, v * (pening ? 0.5 : 1)], ['alam', 'alam-' + ALAM[tema], alamG, k === 'jeda' ? 0.12 : pening ? 0.45 : 0.28]]) if (putar[j]?.n === n) putar[j].g.gain.setTargetAtTime(vol, ctx.currentTime, 0.25); else lingkar(j, n, ke, vol); saringan.frequency.setTargetAtTime(pening ? 520 : 19000, ctx.currentTime, pening ? 0.06 : 0.35); }
export function aturMusik(ya) { bermusik = ya; atur(); }
export function main(k, tema) { mau = [k, tema]; atur(); }
export function sakit(ya) { pening = ya; atur(); } // musik terdengar teredam selama pemain kesakitan
// Ucapan: suara sesuai arah dan jarak; musik mengalah sebentar.
export let terucap = 0;
export async function ucap(tokoh, kunci, kiri = 0, jarak = 0) {
  if (!aktif()) return; const b = await ambil(`ucap-${tokoh}-${kunci}`); if (!b) return; const s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner(), t = ctx.currentTime; s.buffer = b; s.playbackRate.value = 0.97 + Math.random() * 0.06; g.gain.value = 1.5 / (1 + jarak * 0.07); p.pan.value = Math.max(-0.8, Math.min(0.8, kiri)); s.connect(g).connect(p).connect(out); s.start(); terucap++;
  musik.gain.cancelScheduledValues(t); musik.gain.setTargetAtTime(0.42, t, 0.05); musik.gain.setTargetAtTime(1, t + b.duration, 0.3);
}
export const keadaan = () => ({ musik: putar.musik?.n, alam: putar.alam?.n, bunyi: !!(putar.musik?.s && putar.alam?.s), pening, terucap });

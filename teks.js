// Teks yang muncul saat bermain. Tiap jenis punya tempat sendiri (index.html) dan gerak huruf sendiri, jadi tidak saling menutupi.
const $ = (id) => document.getElementById(id);
// Pecah kalimat menjadi huruf yang digerakkan satu per satu; pembaca layar tetap membaca kalimat utuh.
export function huruf(e, teks, gerak = '') {
  e.textContent = ''; const baca = document.createElement('span'), isi = document.createElement('span'); baca.className = 'baca'; baca.textContent = teks; isi.className = 'huruf ' + gerak; isi.setAttribute('aria-hidden', 'true'); const n = teks.replace(/\s/g, '').length; isi.style.setProperty('--n', n); let i = 0;
  teks.split(' ').forEach((k, j) => { if (j) isi.append(' '); const q = document.createElement('span'); q.className = 'kata'; for (const c of k) { const x = document.createElement('i'); x.textContent = c; x.style.setProperty('--i', i); x.style.setProperty('--a', ((i * 37) % 11 - 5) / 5); i++; q.append(x); } isi.append(q); }); e.append(baca, isi); return isi;
}
let jamKabar, tetap = false;
// Pita atas di antara dua panel. ms 0 = bertahan sampai diganti; gerak = nama gaya huruf di index.html.
export function kabar(a, b = '', ms = 1600, gerak = 'jatuh', paksa = false) {
  if (tetap && !paksa) return; tetap = !ms; const e = $('kabar'); clearTimeout(jamKabar); e.className = ''; const j = document.createElement('div'), isi = huruf(j, a, gerak); j.className = 'judul'; e.replaceChildren(j);
  if (b) { const s = document.createElement('small'); s.textContent = b; e.append(s); }
  const muat = e.clientWidth / Math.max(1, isi.offsetWidth); if (muat < 0.6) j.classList.add('dua'); else if (muat < 1) j.style.fontSize = muat * 0.98 + 'em'; e.className = 'ada'; if (ms) jamKabar = setTimeout(tutup, ms);
}
export function tutup() { tetap = false; clearTimeout(jamKabar); const e = $('kabar'); if (e.classList.contains('ada')) e.className = 'pergi'; }
// Kombo di bawah: angka, lalu nama trik terakhir. Tiap nama bergerak menirukan triknya.
const GERAK = [[/Kickflip|Heelflip/, 'balik'], [/360|Shove/, 'putar'], [/Hardflip|Impossible/, 'guling'], [/Indy/, 'raih'], [/slide|Grind/, 'gesek'], [/Terbang/, 'naik']];
let lama = 0, jamCap;
export function kombo(L, nilai, cara = '') {
  const e = $('kombo'), [b, k] = e.children; if (cara === 'gagal') { e.className = 'ada gagal'; lama = 0; clearTimeout(jamCap); return; }
  if (!L.length) { lama = 0; if (!e.classList.contains('cap')) e.className = ''; return; }
  if (L.length !== lama) { clearTimeout(jamCap); if (lama > L.length || !lama) k.replaceChildren(); for (const n of L.slice(lama > L.length ? 0 : lama)) { const x = document.createElement('span'); x.className = 'trik ' + (GERAK.find(([p]) => p.test(n))?.[1] || 'naik'); x.textContent = n; k.append(x); } while (k.children.length > 3) k.firstChild.remove(); lama = L.length; b.classList.remove('denyut'); void b.offsetWidth; b.classList.add('denyut'); }
  e.className = 'ada'; b.textContent = `${nilai} × ${L.length}`;
}
// Kombo masuk skor: tempat yang sama berubah menjadi cap nilai.
export function cap(nilai, puji) { const e = $('kombo'), [b, k] = e.children; lama = 0; clearTimeout(jamCap); b.classList.remove('denyut'); b.textContent = '+' + nilai; k.replaceChildren(); if (puji) { const x = document.createElement('span'); huruf(x, puji, 'sorak'); k.append(x); } e.className = 'ada cap'; jamCap = setTimeout(() => { e.className = ''; }, 1200); }
export function bersih() { tutup(); clearTimeout(jamCap); lama = 0; $('kombo').className = ''; }
export function denyut(e) { e.classList.remove('denyut'); void e.offsetWidth; e.classList.add('denyut'); }

import * as THREE from 'three';
import { LEVEL, acak, alas, buatLintasan } from './lintasan.js';
import { DT, SLIDE, TRIK, awal, bangkit, langkah } from './skate.js';
import { siapAset } from './dasar.js';
import { buatGang } from './gang.js';
import { buatSkater } from './skater.js';
import { buatWarga, siapWarga } from './warga.js';
import { buatPasca } from './pasca.js';
import { angin } from './tanaman.js';
import * as suara from './suara.js';
import { LUKA, UCAP } from './ucapan.js';
import * as teks from './teks.js';
import { kabar } from './teks.js';

const $ = (id) => document.getElementById(id);
const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: false, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false; // tata warna dikerjakan pasca.js
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.15, 900), hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1), surya = new THREE.DirectionalLight(0xffffff, 3), senter = new THREE.PointLight(0xffd9a0, 0, 15, 1.6);
surya.castShadow = true; surya.shadow.bias = -0.0003; surya.shadow.normalBias = 0.035; Object.assign(surya.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 170 }); scene.add(hemi, surya, surya.target, senter);
document.body.classList.add('muat'); await document.fonts.load('800 40px "Fira Sans Condensed"');
const [anak] = await Promise.all([buatSkater(), siapAset(), siapWarga()]); scene.add(anak.g); document.body.classList.remove('muat');
// Tingkat mutu: turun satu tingkat bila GPU kewalahan, lalu dicoba naik lagi.
const TINGKAT = [{ skala: 1.25, ao: true, msaa: 4, bayang: 4096 }, { skala: 1, ao: true, msaa: 4, bayang: 4096 }, { skala: 1, ao: true, msaa: 2, bayang: 2048 }, { skala: 0.86, ao: true, msaa: 2, bayang: 2048 }, { skala: 0.8, ao: false, msaa: 2, bayang: 1536 }, { skala: 0.72, ao: false, msaa: 0, bayang: 1024 }];
const kartuGrafis = (() => { const c = renderer.getContext(), e = c.getExtension('WEBGL_debug_renderer_info'); return e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; })(), lambat = /Intel|SwiftShader|Basic Render/i.test(kartuGrafis); if (lambat) $('grafis').hidden = false;
const pasca = buatPasca(renderer); let mutu = lambat ? 5 : 1;
function ukur() { const Q = TINGKAT[mutu], layar = Math.min(innerWidth * devicePixelRatio, 1920); renderer.setPixelRatio(layar / innerWidth * Q.skala); renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); pasca.atur(Q); if (surya.shadow.mapSize.x !== Q.bayang) { surya.shadow.mapSize.set(Q.bayang, Q.bayang); surya.shadow.map?.dispose(); surya.shadow.map = null; } }
addEventListener('resize', ukur); ukur();
const pmrem = new THREE.PMREMGenerator(renderer); let sekitar;
function cahayaLangit() { const k = new THREE.Scene(), u = W.langit.material.uniforms, l = new THREE.Mesh(W.langit.geometry, W.langit.material); u.bola.value = 0; k.add(l); sekitar?.dispose(); sekitar = pmrem.fromScene(k, 0, 0.1, 900); u.bola.value = 1; scene.environment = sekitar.texture; }

// Asap roda, debu, dan percikan api.
const lembut = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const k = c.getContext('2d'), g = k.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = g; k.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
function partikel(n, bhn) { const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), bhn, n), b = Array.from({ length: n }, () => ({ u: 0, p: new THREE.Vector3(), v: new THREE.Vector3() })); m.frustumCulled = false; for (let i = 0; i < n; i++) m.setColorAt(i, new THREE.Color(1, 1, 1)); scene.add(m); return { m, b, i: 0 }; }
const asap = partikel(90, new THREE.MeshBasicMaterial({ map: lembut, transparent: true, opacity: 0.3, depthWrite: false })), api = partikel(140, new THREE.MeshBasicMaterial({ map: lembut, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
const warnaT = new THREE.Color(), mT = new THREE.Matrix4(), vT = new THREE.Vector3(), wT = new THREE.Vector3(), qT = new THREE.Quaternion(), sT = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), kosong = new THREE.Matrix4().makeScale(0, 0, 0), arahK = new THREE.Vector3();
function sembur(q, p, n, c, sebar, r, umur, dasar) { for (let i = 0; i < n; i++) { const b = q.b[q.i]; b.p.copy(p); b.v.set((Math.random() - 0.5) * sebar, Math.random() * sebar * 0.6, (Math.random() - 0.5) * sebar); if (dasar) b.v.add(dasar); b.u = b.l = umur * (0.6 + Math.random() * 0.7); b.r = r * (0.6 + Math.random() * 0.8); q.m.setColorAt(q.i, warnaT.set(c)); q.i = (q.i + 1) % q.b.length; } q.m.instanceColor.needsUpdate = true; }

let tahanMutu = 3, D, P, W, level = 0, state = 'menu', t = 0, uang = 0, skor = 0, ambil = new Set(), runtun = 0, jam = 0, tunda = 0, sisa = 0, kombo = [], nilai = 0, komboT = 0, relT = 0, goyang = 0, laju = 0, sejak = 9, nama = '', putar = 0, akhirT = 0, darah = 100, sakit = null, tenang = 0, detakT = 0, bagianKini = -1, loncengT = 0;
const total = { t: 0, sandal: 0, dari: 0, skor: 0 }, pos = new THREE.Vector3(), lihat = new THREE.Vector3(), kenal = new Set();
const rekor = (l) => { try { return +localStorage.getItem('skate-' + l) || 0; } catch { return 0; } }, angka = (n) => Math.round(n).toLocaleString('id-ID'), fw = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;
function muat(l) {
  level = l; if (W) { scene.remove(W.g); W.buang(); } D = buatLintasan(LEVEL[l]); W = buatGang(D); W.warga = buatWarga(D, W, acak(LEVEL[l].benih + 77)); scene.add(W.g);
  const S = W.S, K = pasca.akhir; scene.fog = new THREE.Fog(S.kabut, 30, S.jauh); hemi.color.set(S.langit); hemi.groundColor.set(S.tanah); hemi.intensity = S.isi; surya.color.set(S.matahari); surya.intensity = S.kuat; senter.intensity = S.lampu === 1 ? 22 : 5;
  K.pajan.value = S.pajan; K.sinar.value.set(S.matahari); K.arah.value.set(...S.arah).normalize(); K.kabut.value = S.haze; K.hangat.value.setRGB(...S.hangat); cahayaLangit(); tahanMutu = 3; ulang();
}
function ulang() { P = awal(D, -1); darah = 100; sakit = null; tenang = 0; bersihBicara(); document.body.classList.remove('sakit'); $('tanya').classList.remove('ada'); suara.sakit(false); t = uang = skor = runtun = nilai = 0; kombo = []; komboT = 0; ambil = new Set(); sejak = 9; bagianKini = -1; teks.bersih(); tulisKombo(); kamera(1); hud(); }
function hud() { $('skor').textContent = angka(skor); $('uang').textContent = `${uang}/${D.koin.length}`; $('lvl').textContent = level + 1; const s = Math.max(0, D.batasWaktu - t); $('waktu').textContent = fw(s); $('waktu').classList.toggle('genting', s < 10); $('rel').firstChild.style.width = `${Math.min(100, P.s / D.finis * 100)}%`; $('darah').classList.toggle('tipis', darah < 35); $('darah').lastChild.firstChild.style.width = `${darah}%`; $('darah').setAttribute('aria-valuenow', Math.round(darah)); $('imbang').classList.toggle('ada', !!P.rel && state === 'main'); if (P.rel) $('imbang').firstChild.style.left = `${50 + P.imbang * 46}%`; }
function tulisKombo(cara = '') { teks.kombo(kombo, angka(nilai), cara); }
function tambah(n, v) { if (n) { kombo.push(n); } nilai += v; komboT = 1.1; tulisKombo(); }
function bankir() { if (!kombo.length) return; const v = nilai * kombo.length; skor += v; if (v >= 500) { suara.bunyi('kombo'); teks.cap(angka(v), v >= 3000 ? 'Gila!' : v >= 1200 ? 'Mantap!' : ''); } teks.denyut($('nilai')); kombo = []; nilai = 0; tulisKombo(); }
function ganti(s) {
  state = s; if (s === 'tamat') window.hitung?.('tamat'); tunda = 0.35; document.body.classList.toggle('main', s !== 'menu'); document.body.classList.toggle('jeda', s === 'jeda'); $('menu').classList.toggle('buka', s === 'menu'); $('panel').classList.toggle('buka', ['jeda', 'gagal', 'selesai', 'tamat'].includes(s)); suara.main(s, LEVEL[level].tema);
  if (s !== 'main') suara.gelinding(0, false, false);
  kirim({ info: { menu: 'OLLIE untuk mulai', main: LEVEL[level].nama, jeda: 'OLLIE untuk lanjut', gagal: 'OLLIE untuk ulang', selesai: 'OLLIE untuk lanjut', tamat: 'OLLIE ke menu' }[s], menu: s === 'menu' ? 1 : 0, nama });
}
function panel(j, x, a) { teks.bersih(); teks.huruf($('pJudul'), j, 'jatuh'); $('pTeks').textContent = x; $('pAksi').textContent = a; }
function mulai() { window.hitung?.('level', level + 1); suara.mulai(); ulang(); ganti('main'); kabar(LEVEL[level].nama, `Level ${level + 1}${level ? '' : '. Tahan lalu lepas OLLIE untuk meloncat'}`, 3000, 'jatuh', true); }
function jeda(x = '') { if (state !== 'main') return; panel('Jeda', x, 'OLLIE lanjut, ULANG kembali ke menu'); ganti('jeda'); }
const terbaik = () => { try { return Math.max(+localStorage.getItem('skate-total') || 0, ...LEVEL.map((_, l) => rekor(l))); } catch { return 0; } };
function selesai() {
  bankir(); const sisaT = Math.max(0, D.batasWaktu - t), bonus = Math.round(sisaT) * 50; skor += bonus; const l = rekor(level), baru = skor > l; if (baru) localStorage.setItem('skate-' + level, Math.round(skor)); hud(); suara.bunyi('finis'); getar([60, 60, 60, 60, 160]); total.t += t; total.skor += skor; total.sandal += uang; total.dari += D.koin.length; if (total.skor > terbaik()) localStorage.setItem('skate-total', Math.round(total.skor));
  const x = `Skor ${angka(skor)}${baru ? ', rekor baru' : `, rekor ${angka(l)}`}\nBonus waktu ${angka(bonus)}\n${uang} dari ${D.koin.length} pasang sandal`; akhirT = 0;
  if (level === LEVEL.length - 1) { panel(`${nama || 'Pemain'}, Mamang Kesbor sejati!`, `10 level tamat dalam ${fw(total.t)}\nSkor total ${angka(total.skor)}\n${total.sandal} dari ${total.dari} pasang sandal`, 'OLLIE kembali ke menu'); ganti('tamat'); } else { panel(`Level ${level + 1} selesai`, x, `OLLIE lanjut ke level ${level + 2}, ${LEVEL[level + 1].nama}`); ganti('selesai'); }
}
// Layar judul: kartu pemain berisi nama dan QR, serta pengaturan.
function bukaMain(ya) { $('main').classList.toggle('buka', ya); document.body.classList.toggle('dialog', ya); if (ya) setTimeout(() => $('nama').focus(), 60); else $('nama').blur(); }
const PILIHAN = { musik: true, suara: true, ringan: false, ...(() => { try { return JSON.parse(localStorage.getItem('kesbor-atur')) || {}; } catch { return {}; } })() }; let diAtur = false;
function terapkan() { suara.aturMusik(PILIHAN.musik); suara.bisu(!PILIHAN.suara); if (PILIHAN.ringan !== mutuRingan) { mutuRingan = PILIHAN.ringan; mutu = mutuRingan || lambat ? 5 : 1; tahanMutu = 3; ukur(); } for (const [k, a, b] of [['musik', 'Nyala', 'Mati'], ['suara', 'Nyala', 'Mati'], ['ringan', 'Ringan', 'Otomatis']]) { const e = $('a-' + k); e.setAttribute('aria-pressed', PILIHAN[k]); e.lastChild.textContent = PILIHAN[k] ? a : b; } $('a-penuh').lastChild.textContent = document.fullscreenElement ? 'Nyala' : 'Mati'; }
let mutuRingan = false;
function bukaAtur(ya) { diAtur = ya; $('atur').classList.toggle('buka', ya); terapkan(); if (ya) $('aTutup').focus(); else document.activeElement?.blur(); tekan = 0; tunda = 0.3; }
function baru() { if (!nama) { bukaMain(true); $('ajakan').textContent = 'Isi nama dulu, ya.'; $('nama').focus(); kirim({ info: 'Isi nama dulu', menu: 1, nama }); return; } Object.assign(total, { t: 0, sandal: 0, dari: 0, skor: 0 }); bukaMain(false); if (level) muat(0); mulai(); }
function keMenu() { bukaMain(false); if (level) muat(0); else ulang(); ganti('menu'); tulisHp(); }
function isiNama(v, dariHp) { nama = String(v ?? '').replace(/[^\p{L}\p{N} .'-]/gu, '').replace(/\s+/g, ' ').trimStart().slice(0, 14); if (dariHp || $('nama').value !== nama) $('nama').value = nama; nama = nama.trim(); if (!dariHp) kirim({ nama, menu: state === 'menu' ? 1 : 0 }); }

// Masukan: stik HP lewat relay, atau papan ketik.
const pad = { x: 0, y: 0, cx: 0, cy: 0, b: 0 }, tombol = new Set(), I = { x: 0, y: 0 }; let tekan = 0, bLama = 0;
let sentuh = 0; // ketukan yang turun dan naik sebelum bingkai berikutnya
const KUNCI = { Space: 1, ShiftLeft: 2, KeyC: 2, KeyE: 4, KeyX: 4, KeyF: 8, KeyR: 16, Escape: 32, KeyP: 32, Enter: 1 };
addEventListener('keydown', (e) => { if (e.target.id === 'nama') { suara.mulai(); if (e.code === 'Escape') return bukaMain(false); if (e.code === 'Enter' || e.code === 'NumpadEnter') { e.preventDefault(); isiNama($('nama').value); if (state === 'menu') baru(); } return; } if (diAtur && e.code !== 'Escape') return; if (e.code === 'KeyM') { PILIHAN.suara = !PILIHAN.suara; return terapkan(); } if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault(); suara.mulai(); tombol.add(e.code); if (!e.repeat) sentuh |= KUNCI[e.code] || 0; });
addEventListener('keyup', (e) => tombol.delete(e.code)); addEventListener('blur', () => tombol.clear()); addEventListener('pointerdown', () => suara.mulai());
$('nama').addEventListener('input', () => isiNama($('nama').value)); $('mulai').onclick = () => { if (state === 'menu') baru(); }; document.addEventListener('focusin', (e) => { if (e.target.tagName === 'BUTTON') e.target.blur(); });
function masukan() { const k = (...c) => c.some((x) => tombol.has(x)) ? 1 : 0; let b = pad.b; for (const [c, v] of Object.entries(KUNCI)) if (tombol.has(c)) b |= v; b |= sentuh; sentuh = 0; I.x = Math.max(-1, Math.min(1, pad.x + k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'))); I.y = Math.max(-1, Math.min(1, pad.y + k('KeyS', 'ArrowDown') - k('KeyW', 'ArrowUp'))); tekan |= b & ~bLama; bLama = b; I.ollie = !!((b | tekan) & 1) && !I.telan; /* ketukan yang lebih singkat dari satu bingkai tetap terhitung */ if (!(b & 1)) I.telan = false; I.grind = !!(b & 2); }
function tekanMenu() { const k = tekan; tekan = 0; if (tunda > 0) return; if (diAtur) { if (k & 32) bukaAtur(false); return; } if (state === 'menu' && $('main').classList.contains('buka') && k & 32) return bukaMain(false); const ok = k & 33; if (ok) I.telan = true; // tekan yang menutup menu tidak ikut meloncat
  if (state === 'menu') { if (ok) baru(); } else if (state === 'jeda') { if (ok) ganti('main'); else if (k & 16) keMenu(); } else if (state === 'gagal') { if (ok) mulai(); else if (k & 16) keMenu(); } else if (state === 'selesai' && ok) { muat(level + 1); mulai(); } else if (state === 'tamat' && ok) keMenu(); }

const SEBAB = { oleng: 'Oleng!', tembok: 'Nabrak atap!', lubang: 'Kecebur!', trik: 'Trik belum selesai!', gerobak: 'Nabrak gerobak!', motor: 'Nabrak motor!', motorJalan: 'Awas motor!', ayam: 'Awas ayam!', jemuran: 'Kesangkut jemuran!', pot: 'Nabrak pot!', drum: 'Nabrak drum!', kursi: 'Nabrak kursi!', galon: 'Nabrak galon!', emak: 'Kena sapu emak!', warga: 'Maaf, Pak, Bu!', jalanKaki: 'Awas orang lewat!', lapak: 'Lapak berantakan!', peti: 'Nabrak peti buah!', meja: 'Prasmanan tumpah!', kursiTamu: 'Nabrak kursi tamu!', gerobakJalan: 'Awas gerobak lewat!', sepeda: 'Nabrak sepeda!', licin: 'Kepleset!', dinding: 'Nabrak dinding!', mejaMakan: 'Piring berantakan!', mejaTamu: 'Kesandung meja!', sofa: 'Nyungsep di sofa!', lemari: 'Nabrak lemari!' }, REL = { kabel: 'Kabel', pagar: 'Pegangan', pipa: 'Pipa', jembatan: 'Jembatan', bubungan: 'Genteng', tangga: 'Tangga', meja: 'Meja Makan' };
const GAYA = { lubang: 'air', licin: 'licin', oleng: 'oleng', trik: 'terbang', emak: 'sapu', jemuran: 'kain', motorJalan: 'motor', motor: 'motor' };
// Judul rintangan besar saat pemain memasukinya; petunjuknya hanya pertama kali.
const JUDUL_BAGIAN = { jembatan: ['Jembatan putus!', 'Mendarat di pipa, tahan GRIND', 'bilah'], relGenteng: ['Lewat genteng!', 'OLLIE ke pipa sebelum ujung atap', 'genteng'], rumah: ['Permisi, numpang lewat!', 'GRIND meja makan, loncati meja tamu', 'pintu'], tanggaPanjang: ['Tangga seribu!', 'Bertahan di pegangan sampai bawah', 'anak'] };
function judulBagian() { const i = D.bagian.findLastIndex((b) => b.jenis.startsWith('bagian ') && b.s0 + 2 < P.s); if (i === bagianKini || i < 0) return; bagianKini = i; const n = D.bagian[i].jenis.slice(7), J = JUDUL_BAGIAN[n]; if (!J) return; const baru = !kenal.has(n); kenal.add(n); if (n !== 'rumah') kenal.add('lontar'); kabar(J[0], baru ? J[1] : '', baru ? 2400 : 1300, J[2]); }
function derumKereta(dt) { let v = 0; for (const k of D.kereta) { const q = P.t - P.picu['K' + k.s], akhir = k.lama - 0.45; if (q >= 0 && q < k.lama + 4) v = Math.max(v, Math.min(1, q / k.tiba, 1 - (q - akhir) / 4) / (1 + Math.max(0, P.s - k.rel) * 0.05)); } suara.derum(v); if (P.rem && (loncengT -= dt) < 0) { loncengT = 0.42; suara.bunyi('lonceng'); } if (v > 0.9) goyang = Math.max(goyang, 0.035); }
function kakiDunia(v) { const [x, y, z] = D.dunia(P.s, P.u, P.y); return v.set(x, y + 0.04, z); }
function main(dt) {
  if (tekan & 32) { tekan = 0; return jeda(); }
  if (sakit) return adegan(dt);
  t += dt; if (t >= D.batasWaktu) { suara.bunyi('kalah'); getar(250); panel('Waktu habis', `Sampai ${Math.round(P.s / D.finis * 100)}% gang\nSkor ${angka(skor)}`, `OLLIE ulang level ${level + 1}, ULANG kembali ke menu`); hud(); ganti('gagal'); return; }
  if (tekan & 16) { tekan &= ~16; const p = P; P = awal(D, p.k); P.t = p.t; P.picu = p.picu; kombo = []; nilai = 0; tulisKombo(); kamera(1); lihat.copy(wT); return; }
  const sentil = Math.hypot(pad.cx, pad.cy) > 0.6, baruSentil = sentil && !I.sentil; I.sentil = sentil; I.tx = baruSentil ? pad.cx : undefined; I.ty = baruSentil ? pad.cy : undefined; I.trik = !!(tekan & 4) || baruSentil; // tongkat kanan disentil = trik sesuai arah
  I.dorong = !!(tekan & 8); tekan = 0; sisa = Math.min(sisa + dt, 0.1); const ev = [];
  while (sisa >= DT) { sisa -= DT; langkah(D, P, I, DT, ev); I.trik = I.dorong = false; if (P.jatuh) break; }
  kakiDunia(vT); sejak += dt; if (P.pijak || P.rel) { komboT -= dt; } else komboT = Math.max(komboT, 0.7);
  for (const [e, a, b] of ev) {
    if (e === 'jatuh') { suara.bunyi('jatuh'); getar(200); goyang = 0.5; sembur(asap, vT, 14, 0xd8cbb4, 3, 0.9, 0.7); if (kombo.length) tulisKombo('gagal'); kombo = []; nilai = 0; runtun = 0; mulaiSakit(a); kabar(SEBAB[a] || 'Jatuh!', '', 1500, GAYA[a] || 'tabrak', true); break; }
    suara.bunyi(e, e === 'mendarat' ? a : 0);
    if (e === 'ollie') { getar(15); sembur(asap, vT, 3, 0xe8e0d0, 1, 0.4, 0.4); } if (e === 'mendarat') { sejak = 0; if (a > 4) { sembur(asap, vT, 8, 0xe8dfce, 2.2, 0.6, 0.5); getar(25); } if (a > 9) goyang = 0.16; if (b > 0.95) tambah('Terbang Tinggi', 150); }
    if (e === 'trik') { tambah(TRIK[a].nama, TRIK[a].nilai); getar(20); } if (e === 'grind') { tambah(`${SLIDE[a].nama} ${REL[b]}`, SLIDE[a].nilai); getar([30, 30, 30]); relT = 0; if (!kenal.has('rel')) { kenal.add('rel'); kabar('Jaga keseimbangan!', 'Lawan arah oleng. TRIK mengganti gaya slide', 1900, 'oleng'); } }
    if (e === 'lontar') { getar([40, 30, 80]); sembur(asap, vT, 12, 0xffe2a0, 3, 0.7, 0.6); if (!kenal.has(e)) { kenal.add(e); kabar('Terbang!', 'TRIK di udara, tahan GRIND untuk naik kabel', 1800, 'terbang'); } } if (e === 'motor') kabar('Awas motor!', '', 900, 'motor');
    if (e === 'licin') { const b = !kenal.has(e); kenal.add(e); kabar('Licin!', b ? 'Belok pelan, jangan ditahan' : '', b ? 2200 : 1200, 'licin'); }
    if (e === 'kereta') { getar([80, 60, 80, 60, 200]); loncengT = 0; kabar('Kereta lewat!', 'Rem otomatis, tunggu sampai palang naik', 0, 'kereta', true); }
    if (e === 'bebas') { getar(40); suara.bunyi('dorong'); P.dorongT = 1.1; kabar('Gas lagi!', '', 1000, 'gas', true); }
  }
  judulBagian(); derumKereta(dt); if (P.licin && P.pijak && Math.random() < dt * 34) sembur(asap, vT, 1, 0xcfe8f0, 1.5, 0.22, 0.3);
  if (P.rel) { nilai += 110 * dt; relT += dt; komboT = 1.1; tulisKombo(); const [x, y, z] = [vT.x, vT.y, vT.z]; if (Math.random() < dt * 60) sembur(api, vT.set(x, y - 0.02, z), 3, Math.random() < 0.3 ? 0x9fd8ff : 0xffb040, 3.4, 0.09, 0.35, arahK.set(-Math.sin(D.arah(P.s)) * 3, 0.8, Math.cos(D.arah(P.s)) * 3)); if (Math.random() < dt * 14) sembur(asap, vT, 1, 0xdedede, 0.7, 0.5, 0.7); }
  else if (P.pijak && Math.abs(P.vu) > 3 && Math.random() < dt * 25) sembur(asap, vT, 1, 0xe2d8c6, 0.8, 0.35, 0.4);
  D.koin.forEach((k, i) => { if (!ambil.has(i) && Math.abs(k.s - P.s) < 0.75 && Math.abs(k.u - P.u) < 0.85 && Math.abs(D.e(k.s) + k.h - P.y - 0.8) < 1.15) { ambil.add(i); uang++; skor += 25; teks.denyut($('uang')); darah = Math.min(100, darah + 2); suara.bunyi('koin', runtun++); sembur(api, vT.set(...D.dunia(k.s, k.u, D.e(k.s) + k.h)), 7, i % 2 ? 0xffffff : 0x3b8df0, 2.4, 0.13, 0.35); } });
  if (komboT <= 0 && kombo.length) bankir(); sapaan(dt, ev);
  suara.gelinding(P.vs, P.pijak, !!P.rel); if (P.s >= D.finis && (P.pijak || P.rel)) selesai(); hud();
}
// Gelembung ucapan yang menempel pada kepala pemain atau warga.
const bicaraan = [];
function bersihBicara() { for (const b of bicaraan) b.e.remove(); bicaraan.length = 0; }
function bicara(tokoh, kunci, o) {
  const e = document.createElement('div'), siapa = o || anak, x = UCAP[tokoh][kunci]; x.split(' ').forEach((k, i) => { const b = document.createElement('b'); b.textContent = k; b.style.setProperty('--i', i); if (i) e.append(' '); e.append(b); }); if (tokoh === 'p') e.className = 'p'; for (let i = bicaraan.length - 1; i >= 0; i--) if (bicaraan[i].siapa === siapa || bicaraan.length > 2) { bicaraan[i].e.remove(); bicaraan.splice(i, 1); }
  e.hidden = true; $('gelembung').append(e); bicaraan.push({ e, siapa, t: 1.3 + x.length * 0.045, tinggi: !o ? (sakit?.pose === 'duduk' ? 1.25 : 1.9) : 1.92 }); vT.copy(siapa.g.position).project(camera); suara.ucap(tokoh, kunci, vT.x * 0.7, o ? Math.max(0, siapa.g.position.distanceTo(camera.position) - 3) : 0);
}
// Kotak pemain di layar dalam piksel, dari tulang dan papannya; semua teks harus di luar kotak ini.
const TULANG = [['Head', 0.2], ['Head', 0.02], ['LeftHand', 0], ['RightHand', 0], ['LeftForeArm', 0], ['RightForeArm', 0], ['Hips', 0], ['LeftLeg', 0], ['RightLeg', 0], ['LeftToeBase', -0.05], ['RightToeBase', -0.05]].map(([n, y]) => [anak.g.getObjectByName(n), y]);
function kotakPemain() {
  camera.updateMatrixWorld(); let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const tambah = () => { vT.project(camera); if (vT.z > 1) return; const x = (vT.x + 1) / 2 * innerWidth, y = (1 - vT.y) / 2 * innerHeight; a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); d = Math.max(d, y); };
  for (const [o, y] of TULANG) { o.getWorldPosition(vT); vT.y += y; tambah(); } for (const z of [-0.42, 0.42]) { vT.set(0, 0, z); anak.papan.localToWorld(vT); tambah(); } return [a, b, c, d];
}
// Judul, kombo, dan ajakan punya tempat di luar pemain; bila kamera mendekat dan pemain masuk ke sana, teksnya bergeser ke sisi yang kosong atau menghilang sebentar.
const SELALU = [['kabar', '.huruf, small'], ['kombo', 'b, .trik'], ['imbang', ''], ['tanya', '.pil']], geserTeks = {};
function jauhkanTeks([a, b, c, d]) {
  const aman = b > innerHeight * 0.27 && d < innerHeight * 0.8;
  for (const [n, q] of SELALU) { const e = $(n), lama = geserTeks[n] || 0; if (aman && !lama || !/ada/.test(e.className)) { if (lama !== 0) { geserTeks[n] = 0; e.style.translate = e.style.visibility = ''; } continue; }
    let k = 1e9, l = 1e9, m = -1e9, o = -1e9; for (const x of q ? e.querySelectorAll(q) : [e]) { const r = x.getBoundingClientRect(); if (r.width < 2) continue; k = Math.min(k, r.left - lama); m = Math.max(m, r.right - lama); l = Math.min(l, r.top); o = Math.max(o, r.bottom); }
    const kena = (g) => k + g < c + 10 && m + g > a - 10 && l < d + 6 && o > b - 6; let g = 0, hilang = false; if (k < 1e9 && kena(0)) { const ki = a - 14 - m, ka = c + 14 - k, atas = l < innerHeight * 0.3, x0 = atas ? innerWidth * 0.2 : 12, x1 = atas ? innerWidth * 0.8 : innerWidth - 12, bisa = [ki, ka].filter((v) => k + v > x0 && m + v < x1).sort((v, w) => Math.abs(v) - Math.abs(w)); if (bisa.length) g = bisa.find((v) => lama && Math.sign(v) === Math.sign(lama)) ?? bisa[0]; else hilang = true; }
    if (Math.abs(g - lama) > 0.5 || !g) { geserTeks[n] = g; e.style.translate = g ? g + 'px 0' : ''; } e.style.visibility = hilang ? 'hidden' : ''; if (hilang && !g) geserTeks[n] = 0.001; }
}
function gambarBicara(dt) {
  const isi = [], main = state !== 'menu', kotak = main ? kotakPemain() : null; if (main) { jauhkanTeks(kotak); const [a, b, c, d] = kotak; isi.push([(a + c) / 2, b, (c - a) / 2, d - b]); }
  const u = Math.min(innerWidth / 100, innerHeight / 56.25) * 0.75, atas = 20.5 * u, bawah = innerHeight - 14.5 * u; // tempatnya di antara bilah imbang dan kombo; gelembung yang bertemu digeser
  for (let i = bicaraan.length - 1; i >= 0; i--) {
    const b = bicaraan[i]; b.t -= dt; vT.copy(b.siapa.g.position); vT.y += b.tinggi; vT.project(camera); if (b.t <= 0 || !b.siapa.g.visible && b.siapa !== anak) { b.e.remove(); bicaraan.splice(i, 1); continue; } b.e.hidden = vT.z > 1; if (b.e.hidden) continue;
    const l = b.e.offsetWidth / 2, tg = b.e.offsetHeight, x0 = Math.max(l + 12, Math.min(innerWidth - l - 12, (vT.x + 1) / 2 * innerWidth)), jepit = (y) => Math.max(atas, Math.min(bawah - tg, y)), y0 = jepit((1 - vT.y) / 2 * innerHeight - tg * 1.15), kena = (x, y) => isi.some(([p, q, r, t]) => Math.abs(x - p) < l + r + u && y < q + t + 1.3 * u && q < y + tg + 1.3 * u);
    let x = x0, y = y0; if (kena(x, y)) for (const [p, q, r, t] of isi) { const c = [[x0, q - tg - 1.4 * u], [x0, q + t + 1.4 * u], [p - r - l - 1.2 * u, y0], [p + r + l + 1.2 * u, y0]].filter(([a, c]) => c >= atas && c + tg <= bawah && a - l > 8 && a + l < innerWidth - 8 && !kena(a, c)).sort((m, n) => Math.hypot(m[0] - x0, m[1] - y0) - Math.hypot(n[0] - x0, n[1] - y0))[0]; if (c) { [x, y] = c; break; } }
    if (kena(x, y)) { b.e.remove(); bicaraan.splice(i, 1); continue; } isi.push([x, y, l, tg]); b.e.style.translate = `${x - l}px ${y}px`;
  }
}
const huruf = (o) => o.jenis === 'emak' ? 'e' : 'b', pilih = (...a) => a[Math.floor(Math.random() * a.length)];
// Warga bereaksi saat pemain lewat: kaget bila nyaris tertabrak, bersorak bila triknya bagus.
function sapaan(dt, ev) {
  tenang -= dt; if (sakit) return;
  for (const o of W.warga.L) { if (!o.g.visible || o.sudah || o.jarak > 0.6) continue; const du = Math.abs((o.uKini || 0) - P.u); if (du < 1 && P.vs > 4 && Math.abs(o.g.position.y - P.y) < 0.9) { o.sudah = true; W.warga.reaksi(o, 'kaget', 1.6); if (o.q.o || o.q.gaya === 'nyapu' || du < 0.75) { skor += 50; if (tenang <= 0) { bicara(huruf(o), pilih('kaget', 'kaget', o.jenis === 'emak' ? 'pelan' : 'awas'), o); tenang = 3; } } } }
  const hebat = ev.some(([e, a]) => e === 'trik' && TRIK[a].nilai >= 300 || e === 'lepasRel') || ev.some(([e, , u]) => e === 'mendarat' && u > 1.1);
  if (hebat && kombo.length) { let n = 0; for (const o of W.warga.L) if (o.g.visible && o.jarak < 16 && o.sKini > P.s - 1 && !['motor', 'dorong'].includes(o.q.gaya) && !o.reaksi) { W.warga.reaksi(o, 'sorak', 1.8); if (!n++ && tenang <= 0) { bicara(huruf(o), 'widih', o); tenang = 5; } } if (!n && tenang <= 0) { bicara('p', pilih('hihu', 'widih')); tenang = 6; } }
  if (ev.some(([e]) => e === 'lontar') && tenang <= 0) { bicara('p', 'hihu'); tenang = 4; }
}
// Jatuh: pemain terguling, berdiri memegang papan sambil menahan sakit. Waktu level berhenti sampai pemain siap.
function mulaiSakit(sebab) {
  const [luka, bagian] = LUKA[sebab] || [15, 'lutut'], tuju = bangkit(D, P); darah = Math.max(0, darah - luka); const habis = darah <= 0, pose = habis ? 'duduk' : bagian; sakit = { t: 0, tuju, pose, habis, acara: [], jatuhDi: P.s }; document.body.classList.add('sakit'); suara.sakit(true); $('merah').style.transition = 'none'; $('merah').style.opacity = 1; requestAnimationFrame(() => { $('merah').style.transition = 'opacity 1.4s'; $('merah').style.opacity = 0; });
  const z = sakit, a = (t, f) => z.acara.push([t, f]), dagang = ['lapak', 'peti', 'meja', 'kursiTamu'].includes(sebab), gerobak = /gerobak/.test(sebab);
  a(0.02, () => bicara('p', pilih('aduh1', 'waduh'))); a(0.45, () => { const o = W.warga.dekat(P, 9); if (!o || o.q.o || o.q.gaya === 'dorong') return; if (sebab === 'emak') { W.warga.reaksi(o, 'marah', 2.4); if (o.jenis === 'emak') bicara('e', 'sapu', o); } else { W.warga.reaksi(o, 'kaget', 2); bicara(huruf(o), o.jenis === 'emak' ? (dagang ? 'dagang' : 'kaget') : gerobak ? 'gerobak' : pilih('kaget', 'jatuh'), o); } });
  a(1.9, () => bicara('p', { kepala: 'aduh2', pinggang: 'aduh3', lutut: 'aduh4', duduk: 'aduh1' }[pose]));
}
function adegan(dt) {
  const z = sakit, sapaDulu = z.t; z.t += dt; P.t += dt; suara.gelinding(0, false, false);
  if (!z.pindah && z.t > 0.95) { z.pindah = true; const t = P.t; P = z.tuju; P.t = t; P.sakit = { pose: z.pose, t: 0 }; $('kombo').className = ''; kamera(3); lihat.copy(wT); /* pindah adegan langsung: kamera yang merayap akan menembus pemain */ z.siap = z.t + 1; }
  if (P.sakit) { P.sakit.t += dt; }
  for (const x of z.acara) if (x[0] > sapaDulu && x[0] <= z.t) x[1]();
  if (z.t > 0.9 && z.t < 3.6 && Math.random() < dt * 16) { const a = jam * 5; sembur(api, vT.set(anak.g.position.x + Math.cos(a) * 0.26, anak.g.position.y + (z.pose === 'duduk' ? 1.05 : 1.75), anak.g.position.z + Math.sin(a) * 0.26), 1, 0xffd84a, 0.2, 0.12, 0.4, arahK.set(0, 0.3, 0)); }
  if (darah < 35 && (detakT -= dt) < 0) { detakT = 0.8; suara.bunyi('jantung'); getar(40); }
  const siap = z.siap && z.t > z.siap; $('tanya').classList.toggle('ada', !!siap); if (siap && !z.kabar) { z.kabar = true; kirim({ info: 'OLLIE untuk lanjut' }); }
  if (siap && tekan & 17) { I.telan = !!(tekan & 1); lanjutMain(); } tekan = 0; hud();
}
function lanjutMain() {
  const z = sakit; if (z.habis) { darah = 100; skor = Math.round(skor * 0.75); kabar('Darah pulih', 'Skor berkurang seperempat', 1600, 'jantung', true); }
  delete P.sakit; P.vs = D.L.laju * 0.6; P.kebal = 1.5; P.dorongT = 1.1; P.tahan = false; sakit = null; sisa = 0; tenang = 2; suara.sakit(false); suara.bunyi('dorong'); bicara('p', 'gas'); document.body.classList.remove('sakit'); $('tanya').classList.remove('ada'); kirim({ info: LEVEL[level].nama }); hud();
}
function kamera(a) {
  if (sakit?.pindah) { // dekat, dari belakang samping; pemain menghadap kamera
    const k = P.u > 0 ? -1 : 1, [x, y, z] = D.dunia(Math.max(-3, P.s - 2.9), Math.max(-D.L.lebar + 0.3, Math.min(D.L.lebar - 0.3, P.u + k * 0.55)), P.y + 1.5); pos.lerp(vT.set(x, y, z), Math.min(1, a * 0.45)); const [p, q, r] = D.dunia(P.s, P.u + k * 0.12, P.y + (sakit.pose === 'duduk' ? 0.75 : 1.08)); wT.set(p, q, r); lihat.lerp(wT, Math.min(1, a * 0.5)); return; }
  let uk = P.u * 0.62 + (P.rel ? (P.u > 0 ? -0.8 : 0.8) : 0); const j = 3.7 + Math.min(1, P.vs * 0.06), s = P.s - j, ruang = D.bagian.find((b) => b.jenis === 'rumah' && s > b.s0 - 1.5 && s < b.s1 + 1); let h = Math.max(P.y + 1.6, D.e(s) + Math.max(0, alas(D, Math.max(0, s), P.u * 0.6, 99)[0]) + 0.95); if (ruang) { h = Math.min(h, D.e(s) + 2.3); for (const p of ruang.pintu) if (s > p.s - 1.6 && s < p.s + 1.2) uk = Math.max(p.u - p.l + 0.32, Math.min(p.u + p.l - 0.32, uk)); } if (P.rem && P.vs < 4) { uk = P.u + (P.u > 0 ? -1.1 : 1.1); h = P.y + 1.25; } const [x, y, z] = (() => { for (const o of D.halang) if (o.jenis === 'tembok' && o.s > s - 1.2 && o.s < P.s + 0.4 && P.y - D.e(P.s) < 2) uk = o.k > 0 ? Math.min(uk, o.u - o.du - 0.4) : Math.max(uk, o.u + o.du + 0.4); return D.dunia(Math.max(-3, s), uk, h); })(); vT.set(x, y, z); pos.lerp(vT, a);
  const [a1, b1, c1] = D.dunia(P.s + 3.4, P.rem && P.vs < 4 ? P.u * 0.4 : P.u * 0.75, P.y * 0.62 + D.e(P.s + 6) * 0.38 + (P.y - D.e(P.s)) * 0.3 + 0.75); wT.set(a1, b1, c1); lihat.lerp(wT, Math.min(1, a * 1.5));
}
function gambarSkater(dt) {
  const y = P.y, [x, , z] = D.dunia(P.s, P.u, 0), m = P.pijak || P.rel ? Math.atan2(P.pijak ? P.hy : P.vy, Math.max(2, P.vs)) : anak.g.rotation.x * -0.94; laju += ((state === 'main' || state === 'menu' ? P.vs : 0) - laju) * Math.min(1, dt * 8); anak.g.position.set(x, y, z);
  const tuju = P.sakit ? -D.arah(P.s) - 0.2 * (P.u > 0 ? -1 : 1) : Math.PI - D.arah(P.s) - (P.jatuh ? 0 : Math.atan2(P.vu, Math.max(3, P.vs)) * 0.75) + (P.rel?.jenis === 'pagar' ? 0 : 0); putar += (Math.atan2(Math.sin(tuju - putar), Math.cos(tuju - putar))) * Math.min(1, dt * (P.sakit ? 5 : 14) + (dt === 0)); anak.g.rotation.order = 'YXZ'; anak.g.rotation.set(-Math.max(-0.6, Math.min(0.6, m)) * (P.jatuh ? 0 : 1), putar, 0);
  P.sejak = sejak; anak.gerak(dt, P, state === 'main' ? I : { x: 0 }, laju);
}
const JUDUL = 24, TERBANG = [[0.5, -1.15, 0.95, 0.5], [0.9, 1.5, 1.35, -0.7], [0.2, 1.2, 0.72, 0.9]], eT = new THREE.Euler(), qX = new THREE.Quaternion();
function bingkai(dt) {
  jam += dt; tunda -= dt; masukan(); angin.value = jam; if (state === 'main') main(dt); else tekanMenu();
  if (state === 'menu') { // kamera menyusuri gang
    // Judul: pemain meluncur di tempat, sandal melayang di sekelilingnya, latar kabur.
    anak.g.visible = true; P.s = JUDUL; P.u = 0.12 * Math.sin(jam * 0.8); P.y = D.e(P.s); P.vs = 5; P.vu = Math.cos(jam * 0.8) * 0.6; const [x, y, z] = D.dunia(P.s - 5.1, 0.25 + Math.sin(jam * 0.35) * 0.18, P.y + 1.15), [a, b, c] = D.dunia(P.s, 0.05, P.y + 1.4); camera.position.set(x, y, z); lihat.set(a, b, c); camera.up.set(0, 1, 0); camera.lookAt(lihat);
  } else if (state === 'selesai' || state === 'tamat') { akhirT += dt; anak.g.visible = true; P.vs = Math.max(0, P.vs - dt * 5); P.s = Math.min(D.panjang, P.s + P.vs * dt); P.y = D.e(P.s); P.pijak = true; P.rel = null; P.vu = 0; P.hy = 0; const s = P.s + 3.6 - Math.min(1, akhirT / 3) * 0.6, [x, y, z] = D.dunia(s, Math.sin(akhirT * 0.4) * 1.2 + 0.3, D.e(s) + 1.35); pos.lerp(vT.set(x, y, z), Math.min(1, dt * 2.5)); const [a, b, c] = D.dunia(P.s, P.u, P.y + 0.95); lihat.lerp(vT.set(a, b, c), Math.min(1, dt * 4)); camera.position.copy(pos); camera.lookAt(lihat); }
  else { anak.g.visible = true; if (state === 'main') kamera(1 - Math.exp(-dt * 10)); camera.position.copy(pos); goyang = Math.max(0, goyang - dt); if (goyang) { camera.position.x += (Math.random() - 0.5) * goyang * 0.4; camera.position.y += (Math.random() - 0.5) * goyang * 0.4; } camera.up.set(0, 1, 0); camera.lookAt(lihat); if (state === 'main' && !sakit) camera.rotateZ(-P.vu * 0.009 - (P.rel ? P.imbang * 0.07 : 0)); }
  const fov = (state === 'menu' ? 46 : 60) + (state === 'main' ? Math.max(0, P.vs - 6) * 1.7 : 0); if (Math.abs(camera.fov - fov) > 0.05) { camera.fov += (fov - camera.fov) * (state === 'menu' ? 1 : Math.min(1, dt * 4)); camera.updateProjectionMatrix(); }
  if (state !== 'jeda') gambarSkater(dt); else anak.g.visible = true; if (state === 'main' && !sakit && P.kebal > 0 && t > 1.5) anak.g.visible = Math.sin(jam * 34) > -0.4;
  const S = W.S, pusat = anak.g.position; camera.getWorldDirection(arahK); surya.target.position.set(Math.round((pusat.x + arahK.x * 14) / 2) * 2, Math.round(pusat.y), Math.round((pusat.z + arahK.z * 14) / 2) * 2); surya.position.copy(surya.target.position).addScaledVector(vT.set(...S.arah).normalize(), 85); surya.target.updateMatrixWorld();
  for (const q of W.petak) q.m.visible = Math.hypot(q.c.x - camera.position.x, q.c.z - camera.position.z) - q.r < S.jauh; for (const q of W.tabur) q.m.visible = Math.hypot(q.c.x - camera.position.x, q.c.z - camera.position.z) - q.r < [32, 25, 21, 17, 13, 8][mutu]; { const l = Math.hypot(arahK.x, arahK.z) || 1; W.saring(camera.position, arahK.x / l, arahK.z / l, S.jauh); }
  senter.position.set(anak.g.position.x, anak.g.position.y + 2.3, anak.g.position.z); W.langit.position.set(camera.position.x, camera.position.y - 3, camera.position.z); W.langit.material.uniforms.t.value = jam; W.gambar(P.t, P.picu, jam); W.cuaca?.kini(jam, camera.position); P.dunia = anak.g.position; if (state === 'menu') W.warga.gerak(jam, dt, P); else W.warga.gerak(P.t, state === 'jeda' ? 0 : dt, P);
  sT.setScalar(0.55); qT.setFromAxisAngle(Y, Math.atan2(camera.position.x - pusat.x, camera.position.z - pusat.z) + Math.sin(jam * 2.2) * 0.75); W.koin.forEach((k, i) => { const ada = !ambil.has(i) && !(sakit?.pindah && Math.abs(D.koin[i].s - P.s) < 4) && Math.abs(k[0] - camera.position.x) + Math.abs(k[2] - camera.position.z) < 75; if (ada) mT.compose(vT.set(k[0], k[1] + Math.sin(jam * 3 + i) * 0.05, k[2]), qT, sT); if (state === 'menu' && TERBANG[i]) { const [ds, du, h, r] = TERBANG[i], [x, y, z] = D.dunia(JUDUL + ds, du, P.y + h + Math.sin(jam * 1.7 + i * 2) * 0.07); mT.compose(vT.set(x, y, z), qX.setFromEuler(eT.set(-0.5 + Math.sin(jam + i) * 0.2, Math.PI - D.arah(JUDUL) + 0.35 * r + Math.sin(jam * 0.9 + i) * 0.3 + Math.PI, r + Math.sin(jam * 1.3 + i) * 0.15)), sT); } for (const o of W.sandal) o.setMatrixAt(i, ada ? mT : kosong); }); for (const o of W.sandal) o.instanceMatrix.needsUpdate = true;
  for (const [q, g, b] of [[asap, -0.6, 1.6], [api, 9, -0.6]]) { q.b.forEach((p, i) => { if (p.u > 0) { p.u -= dt; p.v.y -= g * dt; p.p.addScaledVector(p.v, dt); const k = p.u / p.l; mT.compose(p.p, camera.quaternion, sT.setScalar(p.r * (b > 0 ? 1 + (1 - k) * b : 1) * Math.min(1, Math.max(0, k * 2.5)))); q.m.setMatrixAt(i, mT); } else q.m.setMatrixAt(i, kosong); }); q.m.instanceMatrix.needsUpdate = true; }
  $('suara').style.display = suara.aktif() ? 'none' : ''; gambarBicara(state === 'jeda' ? 0 : dt); pasca.akhir.gelap.value = 0; pasca.akhir.bokeh.value = state === 'menu' ? 0.011 : 0; renderer.info.reset(); pasca.render(scene, camera, jam);
}

// Ruang acak: hanya HP yang memindai QR di layar ini yang bisa mengendalikan.
let ruang = sessionStorage.getItem('ruang-mamang-kesbor'), ws, adaHp = false;
if (!/^[a-z0-9]{10}$/.test(ruang || '')) { ruang = [...crypto.getRandomValues(new Uint8Array(10))].map((b) => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join(''); sessionStorage.setItem('ruang-mamang-kesbor', ruang); }
const kirim = (o) => { if (ws?.readyState === 1 && adaHp) ws.send(JSON.stringify(o)); }, getar = (g) => kirim({ getar: g }), nol = () => Object.assign(pad, { x: 0, y: 0, cx: 0, cy: 0, b: 0 });
function tulisHp(server = true) { $('kartu').classList.toggle('ok', adaHp); $('hpStatus').textContent = adaHp ? 'Stik tersambung' : server ? 'Pindai dengan HP' : 'Server mati'; $('hpInfo').textContent = adaHp ? 'Isi nama, lalu tekan OLLIE' : server ? 'Arahkan kamera HP ke QR ini' : ''; $('ajakan').textContent = 'Siapa namamu?'; $('terbaik').textContent = angka(terbaik()); }
function sambung() {
  document.getElementById('unduh')?.remove(); ws = window.stikHp = new Sambungan('game', ruang); ws.onrelay = (ada) => $('kartu').classList.toggle('hp', ada || adaHp); ws.onopen = () => { $('qr').src = gambarQr(new URL('stik.html?r=' + ruang, location.href).href.replace(/\?uji$/, '')); tulisHp(); };
  ws.onmessage = (e) => { window.hitung?.('gerak', e.data); const m = JSON.parse(e.data);
    if ('nama' in m) { if (state === 'menu') { isiNama(m.nama, true); if (m.mulai) baru(); } return; }
    if ('pad' in m) { const dulu = adaHp; adaHp = !!m.pad; nol(); tulisHp(); if (dulu && !adaHp) jeda('Stik HP terputus. Buka lagi halamannya di HP.'); if (adaHp && !dulu) { suara.bunyi('titik'); kirim({ info: state === 'menu' ? 'OLLIE untuk mulai' : 'Tersambung', menu: state === 'menu' ? 1 : 0, nama }); } } else for (const k of ['x', 'y', 'cx', 'cy']) pad[k] = Math.max(-1, Math.min(1, +m[k] || 0));
    if ('b' in m) { pad.b = m.b & 63; tekan |= pad.b & ~bLama; bLama = pad.b | (bLama & ~63); } };
  ws.onclose = (e) => { adaHp = false; nol(); tulisHp(false); jeda('Sambungan ke server terputus.'); if (e.code !== 4001) setTimeout(sambung, 1500); else { $('hpStatus').textContent = 'Game dibuka di tab lain'; $('hpInfo').textContent = 'Tutup tab ini'; } };
}
$('tap').onclick = () => { suara.mulai(); if (state !== 'menu') return; if (nama && adaHp) baru(); else bukaMain(true); }; $('tutup').onclick = () => bukaMain(false);
$('gir').onclick = () => { suara.mulai(); bukaAtur(true); }; $('aTutup').onclick = () => bukaAtur(false); for (const k of ['musik', 'suara', 'ringan']) $('a-' + k).onclick = () => { PILIHAN[k] = !PILIHAN[k]; try { localStorage.setItem('kesbor-atur', JSON.stringify(PILIHAN)); } catch {} terapkan(); };
$('a-penuh').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}); addEventListener('fullscreenchange', terapkan);
muat(0); ganti('menu'); terapkan(); tulisHp(); sambung();
let lama = performance.now(), rata = 16, stabil = 0, batas = 0, naikTadi = false;
const putaran = (k) => {
  const nyata = k - lama; if (nyata < 80) rata += (nyata - rata) * 0.03; tahanMutu -= nyata / 1000; stabil = rata < 17.8 ? stabil + nyata / 1000 : 0; // sendatan sesaat tidak dihitung
  if (tahanMutu < 0 && rata > 20 && mutu < TINGKAT.length - 1) { if (stabil === 0 && naikTadi) batas = mutu + 1; mutu++; naikTadi = false; tahanMutu = 2.5; rata = 16; ukur(); } else if (stabil > 12 && mutu > Math.max(batas, rata < 9.5 ? 0 : 1)) { mutu--; naikTadi = true; stabil = 0; tahanMutu = 1.5; ukur(); }
  const dt = Math.min(0.05, Math.max(0, nyata / 1000)); lama = k; bingkai(dt); }; renderer.setAnimationLoop(putaran);
if (new URLSearchParams(location.search).has('uji')) window.__g = { kotakPemain, get W() { return W; }, get D() { return D; }, get P() { return P; }, set P(v) { P = v; }, get state() { return state; }, get level() { return level; }, get uang() { return uang; }, get darah() { return darah; }, set darah(v) { darah = v; }, get sakit() { return sakit; }, suara, mulaiSakit, get skor() { return skor; }, get t() { return t; }, set t(v) { t = v; }, get kombo() { return kombo; }, set kombo(v) { kombo = v; }, bicara, teks, tambah, get nama() { return nama; }, pad, I, muat, mulai, bingkai, renderer, camera, anak, total, isiNama, awal, kamera, lihat, wT, TINGKAT, get mutu() { return mutu; }, set mutu(v) { mutu = v; tahanMutu = 1e9; ukur(); }, get tekan() { return tekan; }, set tekan(v) { tekan = v; } };

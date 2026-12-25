// Dasar rupa kampung dari game Lompat Genteng: suasana, aset foto dan model, bahan, dan langit.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { acak } from './lintasan.js';
import { MEDAN } from './medan.js';
import { siapSandal } from './sandal.js';
import { RINGAN } from './ringan.js';

export const SUASANA = {
  pagi: { foto: 'pagi', kali: [1.2, 1.4, 1.75], atas: 0x2f7fd0, kabut: 0xb4cfe4, matahari: 0xffdfb4, kuat: 5.2, langit: 0xb5d5fa, tanah: 0x9a8570, isi: 0.6, pajan: 1.12, arah: [0.75, 0.5, -0.45], jauh: 190, lampu: 0, haze: 0.22, hangat: [1.03, 1, 0.96] },
  siang: { foto: 'pagi', kali: [1.05, 1.4, 1.95], atas: 0x2277d4, kabut: 0xa9cdea, matahari: 0xfff3dc, kuat: 6, langit: 0xb8dcff, tanah: 0xa08c74, isi: 0.65, pajan: 1.08, arah: [0.45, 0.85, 0.3], jauh: 210, lampu: 0, haze: 0.12, hangat: [1.01, 1, 0.98] },
  sore: { foto: 'sore', kali: [1.45, 1.2, 1.05], atas: 0x5c5f92, kabut: 0xe0a07c, matahari: 0xffa658, kuat: 6.4, langit: 0xc4a8e8, tanah: 0xa87058, isi: 0.75, pajan: 0.95, arah: [-0.7, 0.3, -0.65], jauh: 185, lampu: 0.35, haze: 0.75, hangat: [1.03, 1, 0.97] },
  senja: { foto: 'sore', kali: [1.0, 1.0, 1.3], atas: 0x3f4688, kabut: 0xa07c96, matahari: 0xff9a66, kuat: 4.4, langit: 0xa8a0e8, tanah: 0x786470, isi: 1.15, pajan: 1.05, arah: [0.6, 0.24, -0.75], jauh: 170, lampu: 0.7, haze: 0.8, hangat: [1.02, 0.98, 1.03] },
  malam: { foto: 'malam', kali: [0.75, 0.95, 1.6], atas: 0x0a0f22, kabut: 0x222d4c, matahari: 0x9db8ff, kuat: 2.4, langit: 0x7c98e0, tanah: 0x5a4a48, isi: 1.1, pajan: 1.25, arah: [0.5, 0.7, -0.4], jauh: 150, lampu: 1, haze: 0.12, hangat: [0.98, 1, 1.05] },
  hujan: { foto: 'sore', kali: [0.62, 0.86, 1.02], atas: 0x56616c, kabut: 0x8a959e, matahari: 0xd0dce8, kuat: 1.3, langit: 0xb4c4d4, tanah: 0x6a6a68, isi: 1.5, pajan: 1.15, arah: [0.15, 0.97, 0.2], jauh: 120, lampu: 0.6, haze: 0.1, hangat: [0.97, 1, 1.03] },
  panas: { foto: 'pagi', kali: [1.5, 1.3, 1.25], atas: 0x4f9ac4, kabut: 0xe6cfa6, matahari: 0xffdf9c, kuat: 6.6, langit: 0xf0e0c0, tanah: 0xc09468, isi: 0.6, pajan: 1.02, arah: [-0.5, 0.62, -0.4], jauh: 180, lampu: 0, haze: 0.45, hangat: [1.06, 1, 0.9] },
  takbir: { foto: 'malam', kali: [1.1, 0.95, 1.5], atas: 0x120f2c, kabut: 0x352c4a, matahari: 0xb0b4ff, kuat: 2.0, langit: 0xa08ee0, tanah: 0x6a5040, isi: 1.25, pajan: 1.3, arah: [-0.4, 0.6, -0.6], jauh: 150, lampu: 1, haze: 0.15, hangat: [1.06, 1, 0.95] },
  subuh: { foto: 'sore', kali: [0.5, 0.52, 0.85], atas: 0x18204a, kabut: 0x6f6488, matahari: 0xffb48c, kuat: 2.3, langit: 0x8c94e0, tanah: 0x584858, isi: 1.05, pajan: 1.2, arah: [0.55, 0.28, -0.7], jauh: 175, lampu: 1, haze: 0.6, hangat: [1, 0.99, 1.04] },
};

let A; // aset yang sudah dimuat: tekstur foto dan model rumah
export async function siapAset() {
  if (A) return A;
  const T = new THREE.TextureLoader(), G = new GLTFLoader(), a = {};
  const tek = async (n, warna = true, ulang = true) => { const t = await T.loadAsync(`aset/${n}.webp`); if (ulang) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; if (warna) t.colorSpace = THREE.SRGBColorSpace; a[n] = t; return t; };
  const model = async (n) => { const [g, t] = await Promise.all([G.loadAsync(`aset/${n}.glb`), tek(n), tek(n + '-n', false)]); t.flipY = a[n + '-n'].flipY = false; g.scene.traverse((o) => { if (o.isMesh) a[n + '3d'] = o.geometry; }); const m = MEDAN[n]; a[n + '3d'].translate(-m.p[0], m.u[1] / 2 - m.p[1], -m.p[2]);
    for (const k of ['jauh', 'bayang']) { const q = new THREE.BufferGeometry(); for (const [x, y] of Object.entries(a[n + '3d'].attributes)) q.setAttribute(x, y); q.setIndex(RINGAN[n][k]); a[n + k] = q; } };
  await Promise.all([...['genteng', 'plester', 'beton', 'seng', 'tanah', 'fasad1', 'fasad2', 'langit-pagi', 'langit-sore', 'langit-malam', 'aspal2', 'beton2', 'paving2', 'tanah2', 'pasir2', 'noda2'].map((n) => tek(n)), ...['genteng-n', 'seng-n', 'beton-n', 'tanah-n', 'plester-n', 'fasad1-n', 'fasad2-n', 'fasad1-k', 'fasad2-k', 'aspal2-n', 'beton2-n', 'paving2-n', 'tanah2-n', 'pasir2-n', 'noda2-n'].map((n) => tek(n, false)), ...['rumah1', 'rumah2', 'ruko', 'masjid'].map(model)]);
  a.sandal = await siapSandal(); return (A = a);
}
function kanvas(n, gambar) {
  const c = document.createElement('canvas'); c.width = c.height = n; gambar(c.getContext('2d'), n);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}
export const aset = () => A;
export { kanvas };
// Rumah model digambar berkelompok; bagian bawah digelapkan karena gang sempit jarang kena cahaya.
export function bahanRumah(n) {
  const m = new THREE.MeshStandardMaterial({ map: A[n], normalMap: A[n + '-n'], roughness: 0.9, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vTeduh;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTeduh = mix(.5, 1., smoothstep(0., .42, position.y));'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTeduh;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb *= vTeduh;'); };
  return m;
}

// Langit foto: dipasang mengelilingi kubah berpasangan cermin supaya tidak ada sambungan, lalu melebur ke warna kabut di cakrawala.
export function langit(S) {
  const u = { foto: { value: A['langit-' + S.foto] }, atas: { value: new THREE.Color(S.atas) }, kabut: { value: new THREE.Color(S.kabut) }, sinar: { value: new THREE.Color(S.matahari) }, arah: { value: new THREE.Vector3(...S.arah).normalize() }, malam: { value: S.lampu === 1 ? 1 : 0 }, kali: { value: new THREE.Vector3(...S.kali) }, bola: { value: 1 }, t: { value: 0 } };
  const m = new THREE.Mesh(new THREE.SphereGeometry(400, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false, uniforms: u,
    vertexShader: 'varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 v; uniform sampler2D foto; uniform vec3 atas,kabut,sinar,arah; uniform vec3 kali; uniform float malam,bola,t;
      void main(){ vec3 d=normalize(v); float e=asin(clamp(d.y,-1.,1.))/1.5708, a=(atan(d.x,d.z)-atan(arah.x,arah.z))/3.14159+t*.0004; a=1.-abs(mod(a+1.,2.)-1.);
        vec3 c=textureLod(foto,vec2(clamp(.5+a*.48,.02,.98),clamp(e*2.1+.14,.01,.99)),0.).rgb*kali; c=mix(c,atas,smoothstep(.34,.5,e)); c=mix(kabut,c,smoothstep(-.005,.06,e));
        float s=max(dot(d,arah),0.); c*=1.25; c+=sinar*(pow(s,10.)*.2+pow(s,90.)*.5)*(1.-malam*.6); c=mix(c,sinar*(malam>.5?2.:14.),smoothstep(.9988,.9993,s)*bola*smoothstep(-.005,.02,d.y)); if(bola<.5&&d.y<0.) c=mix(kabut,vec3(.2,.17,.14)*(malam>.5?.25:1.),smoothstep(0.,-.15,d.y));
        gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
      }` }));
  m.frustumCulled = false; m.renderOrder = -1; return m;
}


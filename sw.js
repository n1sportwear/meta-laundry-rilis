// Menyimpan aplikasi di HP supaya bisa dibuka tanpa internet.
// VERSI dan BERKAS diisi tool/siapkan_web.mjs. Data pelanggan tidak pernah disimpan di sini.
const VERSI = '2026.12.16-1117';
const BERKAS = {
 "assets/AssetManifest.bin": "sha256-bCwx/CXKp9N44YiQ7IOpqYhRLQ9OANGdUM26WrxrOus=",
 "assets/AssetManifest.bin.json": "sha256-P7/HH3eGx4II+/oKRfpQEdjUH6bTVwd75m7K32gbWuM=",
 "assets/FontManifest.json": "sha256-6YnDPl/sBV+rZh+Fl1IxPmf0hYZwg65ZT6pkAJgXHZ8=",
 "assets/assets/fonts/OFL.txt": "sha256-mVxxmcq2WVT1RZljJnVdrue2PMa0KwbBPaH5UCqwipk=",
 "assets/assets/fonts/PlusJakartaSans-Bold.ttf": "sha256-X1NC73aGK1tTZdHf8aZnYp36SE44jdYCVS9kchnDhw8=",
 "assets/assets/fonts/PlusJakartaSans-ExtraBold.ttf": "sha256-fWDSG13sUBx3Q36Aqr1Tnx16ewrH1K2jYdTUKrx8Veo=",
 "assets/assets/fonts/PlusJakartaSans-Medium.ttf": "sha256-x3urdX10Auxtk0HV992q+yR04XAmeSaXukYkx9yJyvc=",
 "assets/assets/lambang.png": "sha256-+AxsaEXyqoaW1OOfk0uAVrMIbqoKcl1gzurr+iI+X1U=",
 "assets/assets/logo-lebar.png": "sha256-2kL73flaMBhypj6wO0VV7m2NS+qpKe1p9fNh6+4NbxQ=",
 "assets/fonts/MaterialIcons-Regular.otf": "sha256-G3yjktlQ3SFKUuT8txg6qyyelh8nk0ris+Tvxb+Rwwo=",
 "assets/fonts/fallback/Roboto-Regular.ttf": "sha256-eehRQEZX2sIQaz0irSVtR4JKmldlRY7bcskQKkWBbZU=",
 "assets/packages/material_ui/shaders/ink_sparkle.frag": "sha256-LcpauT1Owp6WP5lvORYyC6YIJelTffsUmmgAjHoWsCY=",
 "assets/shaders/ink_sparkle.frag": "sha256-LcpauT1Owp6WP5lvORYyC6YIJelTffsUmmgAjHoWsCY=",
 "assets/shaders/stretch_effect.frag": "sha256-q0EvB6W5tQtnqIWyTb4Wkpc4rihjBAfWSQySTK8KMiA=",
 "canvaskit/canvaskit.js": "sha256-Rxm1HI4qTiNxw7NShtsDnv33bc90WfuBC/X8yqIu42w=",
 "canvaskit/canvaskit.wasm": "sha256-88L/Fk8yQhfr4dhJABEOQlwBlfxj806LWN6EKgR+DBw=",
 "firebase/firebase-app.js": "sha256-f4K9ysJp/TlOTjnEo/H4dxpxwDD6tCrnhX1NWTYHIdE=",
 "firebase/firebase-auth.js": "sha256-CUuGyUrrV+4JxuOTg9iQsOLuhS70+5oK7xsV2whPdEE=",
 "firebase/firebase-firestore-pipelines.js": "sha256-FnfML7haZub5x0M/yfa9VdGojDkBY2YM5bonM5od8gQ=",
 "flutter_bootstrap.js": "sha256-VA12e7AtwJUYu8idj+/Hv4TBTs+J/Mb9LSXwKExVilE=",
 "ikon/ikon-180.png": "sha256-ki7NHK8oIIOEn/OoKAdqXJCgx/iuedL7DcT6EYRJcP0=",
 "ikon/ikon-192.png": "sha256-eG+3GYun8SJ9o1r31ZJSK874hzy9pXfJcz/+9MyoZy0=",
 "ikon/ikon-48.png": "sha256-sEtS/bWSrHaLuT6lpGTovAOvk6HxZSDk0wcZJhvIyas=",
 "ikon/ikon-512.png": "sha256-2Sw89pQe1ke0suWg5Elw/vpFgMBxgeQKTeXUN229Jys=",
 "ikon/ikon-aman-512.png": "sha256-8ZuAc6k4rtjGqlSQRs1crE9DlLZZNNyFYcmx3RJbiog=",
 "ikon/lambang.png": "sha256-IQ6h6cZUFcV7ffJcXCm6B1Mg9xYc9izOpfR0UkthnWE=",
 "index.html": "sha256-lHsJkUmvFYxjLCZNw7QflyPocfpir5g/0WGV1rysGEA=",
 "main.dart.js": "sha256-DdLHU+L6D+zJ5sizVP5CX9QMR8akADCgPUZX9KbL/X4=",
 "manifest.json": "sha256-BFTmBJUxSl6KAQRly1Z5jjBqiIEEkD8akur7ShqtDYU=",
 "pembuka.css": "sha256-Owf53URGmDCtt0P4V7BJMoOSeIOZGE5XpnBsxn3atyQ="
};
const SIMPANAN = `meta-laundry-${VERSI}`;
const HURUF = 'meta-laundry-huruf';

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const c = await caches.open(SIMPANAN);
  // Sidik jari tiap berkas dicocokkan; kalau ada yang rusak, versi lama tetap dipakai.
  await Promise.all(Object.entries(BERKAS).map(async ([nama, sidik]) => {
    const r = await fetch(new Request(nama, { cache: 'reload', integrity: sidik }));
    if (!r.ok) throw new Error(nama);
    await c.put(nama, r);
  }));
  await self.skipWaiting();
})()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) {
    if (k.startsWith('meta-laundry-') && k !== SIMPANAN && k !== HURUF) await caches.delete(k);
  }
  await self.clients.claim();
})()));

async function ambil(req, kunci) {
  const c = await caches.open(SIMPANAN);
  return (await c.match(kunci, { ignoreSearch: true })) ?? fetch(req);
}

// Huruf cadangan (misalnya emoji di nama pelanggan).
async function ambilHuruf(req) {
  const c = await caches.open(HURUF);
  const ada = await c.match(req);
  if (ada) return ada;
  const r = await fetch(req);
  if (r.ok) await c.put(req, r.clone());
  return r;
}

self.addEventListener('fetch', (e) => {
  const { request: req } = e;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === 'https://fonts.gstatic.com') return e.respondWith(ambilHuruf(req));
  if (!req.url.startsWith(self.registration.scope) || url.pathname.endsWith('/versi.json')) return;
  e.respondWith(ambil(req, req.mode === 'navigate' ? 'index.html' : req));
});

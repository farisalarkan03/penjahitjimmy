# PLAN — Website Penjahit Jimmy (Tailor & Konveksi)

Acuan pengembangan landing page profil usaha **PENJAHIT JIMMY — Tailor & Konveksi**, Jl. Purnawirawan No. 11, LK. III, Langkapura, Bandar Lampung. Usaha keluarga sejak 2001.

**Identitas brand:** judul `PENJAHIT JIMMY`, sub-judul `TAILOR & KONVEKSI`, logo dari `img/logo.svg` (huruf "J" script + bintang).

---

## 1. Tujuan
- Landing page elegan, klasik, responsif, interaktif.
- Teknologi: **HTML5 + CSS3 + Vanilla JavaScript** (tanpa framework, tanpa build step).
- Siap dibuka langsung (`index.html`) dan di-deploy ke hosting statis (Netlify, Vercel, GitHub Pages, cPanel).

## 2. Struktur File
```
WEB PENJAHIT JIMMY/
├── index.html        # Struktur & konten halaman
├── css/
│   └── style.css     # Seluruh styling (variabel warna di :root)
├── img/
│   └── logo.svg      # Logo asli (juga dipakai sebagai favicon)
├── js/
│   └── main.js       # Interaktivitas + CONFIG (no. WA, pesan, IG, telepon)
├── PLAN.md           # Dokumen acuan ini
└── COPYWRITING.md    # Teks final, microcopy, pesan WA, meta SEO
```

## 3. Konsep Visual (Classic Tailor)
| Elemen | Nilai |
|---|---|
| Font heading | **Cinzel** (Google Fonts) |
| Font paragraf | **Lora** → fallback `Times New Roman`, serif |
| Background terang | Ivory `#F9F6F0` |
| Background gelap | Dark Charcoal `#1A1A1A` |
| Primary | Espresso `#2C221E` / Hitam Klasik `#1C1C1C` |
| Aksen | Antique Gold `#C5A059` |
| Teks sekunder | Warm Gray `#5A524C` |

Ornamen: hairline border emas (1px), divider dekoratif (garis – ✦ – garis), spacing lega, sudut tajam (tanpa radius besar).

## 4. Struktur Halaman
| # | Section | ID | Isi Utama | Background |
|---|---|---|---|---|
| A | Header sticky | `#header` | Emblem logo + PENJAHIT JIMMY / Tailor & Konveksi, menu, hamburger | Transparan → charcoal saat scroll |
| B | Hero slider | `#beranda` | 4 slide, logo, eyebrow lokasi + sejak 2001, PENJAHIT JIMMY + TAILOR & KONVEKSI, CTA WA + Hasil Jahitan, jam buka | Foto |
| C | Tentang | `#tentang` | Usaha keluarga sejak 2001, 3 keunggulan, lencana 2001 | Ivory |
| D | Layanan | `#layanan` | 3 kartu (Custom, Seragam & Konveksi, Permak) + teks bantu + tombol WA per layanan | Charcoal |
| E | Portofolio | `#portofolio` | Filter, grid, lightbox, CTA "Kirim Foto Referensi" | Ivory |
| F | Proses Kerja | `#proses` | 4 langkah: Konsultasi → Ukur & Bahan → Fitting → Siap Diambil + CTA | Krem tua |
| G | Kontak | `#kontak` | Alamat lengkap, jam buka 08.00–17.00, WA, telepon, IG, petunjuk arah, iframe Maps | Espresso |
| H | Floating WA | `.wa-float` | Tombol melayang kanan bawah | — |
| I | Footer | `footer` | Logo, kalimat posisi, tautan cepat, sosial, © 2026, back to top | Hitam |

## 5. Fitur JavaScript
- [x] **Image slider** — fade, autoplay 5 dtk, prev/next, dots, swipe (touch), pause on hover, keyboard ← →.
- [x] **Smooth scroll** — dengan offset tinggi header.
- [x] **Mobile navbar toggle** — hamburger ↔ X, tutup saat link diklik / tekan Esc.
- [x] **Active menu on scroll** — link menu menyala sesuai section.
- [x] **Portfolio filter** — tanpa reload, animasi fade.
- [x] **Lightbox** — gambar besar, caption, tombol X, klik latar / Esc untuk tutup, navigasi ← →.
- [x] **Scroll reveal** — fade-up via `IntersectionObserver`.
- [x] **Back to top** + floating WA.
- [x] **CONFIG terpusat** — nomor WA, telepon, IG, lokasi Maps, dan **6 pesan WA kontekstual** (`data-wa="umum|custom|seragam|permak|referensi|jadwal"`).
- [x] **Fallback gambar** — jika URL Unsplash gagal dimuat, diganti placeholder elegan.

## 6. Responsif (Breakpoint)
- `> 1024px` desktop: layanan 3 kolom, portofolio 3 kolom, proses 4 kolom.
- `≤ 1200px`: jarak menu dirapatkan.
- `≤ 1080px`: navbar menjadi hamburger (6 menu).
- `≤ 1024px` tablet: portofolio, layanan, & proses 2 kolom.
- `≤ 900px`: Tentang & Kontak 1 kolom, panah slider disembunyikan.
- `≤ 600px` HP: layanan & proses 1 kolom, portofolio 2 kolom, hero dipadatkan.

## 7. Cara Mengubah Konten
| Yang diubah | Lokasi |
|---|---|
| Nomor WhatsApp & pesan otomatis | `js/main.js` → `CONFIG.whatsappNumber`, `CONFIG.whatsappMessages` |
| Instagram / telepon / lokasi Maps | `js/main.js` → `CONFIG.instagram`, `CONFIG.phoneNumber`, `CONFIG.mapsUrl` |
| Teks halaman | `index.html` (acuan teks: `COPYWRITING.md`) |
| Gambar slider / portofolio | `index.html` → atribut `src` (ditandai komentar `<!-- GANTI GAMBAR -->`) |
| Warna & font | `css/style.css` → blok `:root` |
| Logo | `index.html` → `<symbol id="logo-mark">` di awal `<body>` (salinan inline `img/logo.svg`) |
| Jam buka / alamat | `index.html` → section `#kontak` |
| Lokasi peta | `index.html` → `iframe` di `#kontak` (koordinat `-5.3879873,105.2234358`) |

## 8. Checklist Sebelum Deploy
- [ ] Ganti `628XXXXXXXXXX` dengan nomor WA asli.
- [ ] Ganti username Instagram & nomor telepon.
- [ ] Ganti foto Unsplash dengan foto karya asli (disarankan WebP, lebar ±1200px), lalu perbarui alt & caption.
- [x] Jam operasional (08.00 – 17.00 WIB) dan alamat lengkap sudah diisi.
- [x] Titik Google Maps sesuai listing resmi (https://maps.app.goo.gl/DY1T4GGZCp5JcJGq8).
- [ ] Uji di HP (Chrome Android / Safari iOS) dan desktop.

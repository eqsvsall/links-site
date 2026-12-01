<div align="center">
  <img src="./public/readme-banner.png" alt="EQSVSALL — All my links, one place" width="100%" />

  <h1>EQSVSALL — Social Links</h1>
  <p><strong>Semua link gue, satu tempat.</strong></p>
  <p>Personal link page dengan visual soft brutalism, warna pastel, tipografi ekspresif, dan interaksi yang halus.</p>

  <p>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React.js" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111" alt="JavaScript" /></a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/CSS"><img src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white" alt="CSS" /></a>
  </p>
  <p>
    <a href="https://vercel.com/"><img src="https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" /></a>
    <a href="https://github.com/"><img src="https://img.shields.io/badge/Source-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  </p>
</div>

---

## Tentang project

EQSVSALL adalah website personal untuk mengumpulkan tautan sosial dalam satu halaman. Pengunjung dapat membuka WhatsApp, Instagram, atau TikTok secara langsung tanpa harus mencari tautan satu per satu.

Desainnya menggabungkan nuansa **soft brutalism** dengan latar seperti kertas, garis hitam tegas, bayangan offset, dan aksen warna mint, peach, lavender, serta kuning. Layout dibuat responsif agar tetap nyaman digunakan dari ponsel maupun desktop.

## Fitur utama

- **Navigasi sticky** dengan tombol chat WhatsApp; tautan #anchor digulir halus lewat Lenis.
- **Hero** dua kolom: headline, dua aksi (chat WhatsApp, lihat semua link), dan tiga tile ikon bertumpuk dengan parallax.
- **Kartu link** WhatsApp, Instagram, TikTok: animasi masuk, hover terangkat, dan fokus keyboard.
- **Alur** dengan judul per kata, kata dicoret (strike), stiker berputar, dan tiga langkah yang berotasi saat scroll.
- **Stack** teknologi yang dipakai.
- **Kontak dan footer**: tombol "buka whatsapp" dengan nomor, tombol salin nomor, daftar kontak, navigasi, dan tombol ke atas.
- **WhatsApp mengambang** dengan denyut pelan; menyingkir saat bagian kontak terlihat.
- **Background music** berulang; browser dapat menunggu interaksi pertama sebelum memulai audio.
- **Reduced-motion**, fokus keyboard yang terlihat, dan tata letak responsif.

## Tech stack

| Teknologi | Peran |
| --- | --- |
| TypeScript | Type safety untuk komponen dan konfigurasi data |
| JavaScript | Bahasa dasar ekosistem web dan runtime tooling |
| CSS | Styling, layout responsif, warna, dan efek visual |
| Next.js 15 | Framework React dengan App Router |
| React 19 | Komponen dan UI |
| GSAP 3 | Animasi, ScrollTrigger, dan interaksi |
| Lenis | Smooth scrolling |
| React Icons | Ikon sosial |
| Vercel | Platform deployment |
| GitHub | Source control dan hosting repository |

## Struktur project

```text
links-site/
├── app/
│   ├── globals.css       # Global styles dan desain visual
│   ├── layout.tsx        # Root layout dan metadata
│   └── page.tsx          # Komposisi halaman utama
├── components/
│   ├── Cards.tsx         # Kartu WhatsApp, Instagram, dan TikTok
│   ├── Footer.tsx        # CTA dan footer
│   ├── FloatingWhatsApp.tsx
│   ├── Hero.tsx          # Hero section dan animasi
│   ├── MusicPlayer.tsx  # Background music
│   ├── SmoothScroll.tsx # Integrasi Lenis dan GSAP
│   ├── StrikeSection.tsx
│   └── Title.tsx
├── lib/
│   └── links.ts          # Data tautan dan nomor WhatsApp
├── public/
│   ├── fonts/
│   ├── icon.svg
│   ├── readme-banner.png
│   └── vlowns-media.mp3
├── package.json
└── README.md
```

## Menjalankan secara lokal

Pastikan Node.js dan npm sudah terpasang.

```bash
# Clone repository
git clone <repository-url>
cd links-site

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

Untuk membuat production build:

```bash
npm run build
npm start
```

## Kustomisasi

### Mengubah tautan sosial

Edit file `lib/links.ts`. Di sana tersedia konfigurasi nomor WhatsApp, pesan awal chat, username, dan URL untuk setiap kartu sosial.

### Mengubah tampilan

Edit `app/globals.css` untuk menyesuaikan warna, font, ukuran, spacing, border, shadow, dan responsive breakpoint. Variabel warna utama berada di bagian `:root`.

### Mengubah musik

Ganti file `public/vlowns-media.mp3` dengan audio milik sendiri, lalu sesuaikan sumber audio di `components/MusicPlayer.tsx` jika nama filenya berbeda. Pemutaran otomatis dapat dibatasi oleh kebijakan browser.

## Deployment ke Vercel

1. Push repository ke GitHub.
2. Import repository tersebut dari dashboard Vercel.
3. Pastikan framework terdeteksi sebagai **Next.js**.
4. Jalankan deployment dengan build command default `next build`.

Vercel akan membuat deployment baru setiap kali perubahan di-push ke branch yang terhubung.

---

<div align="center">
  <strong>EQSVSALL</strong><br />
  <sub>All my links. One place.</sub>
</div>

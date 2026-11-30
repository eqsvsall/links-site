# eqsvsall · halaman link

Website satu halaman bertema **soft brutalism**: Next.js (App Router) + React + TypeScript, animasi **GSAP + ScrollTrigger**, scroll halus **Lenis**.

## Isi
- Judul muncul per kata mengikuti scroll (`components/Title.tsx`)
- Hero dengan parallax berlapis, bentuk berputar, lencana "scroll" yang berputar sepanjang halaman
- Dua pita miring yang bergeser berlawanan arah saat scroll
- Teks dicoret (strike), stiker berputar masuk, chip yang berotasi
- 3 kartu link (WhatsApp Channel, TikTok, Instagram) dengan animasi masuk dan hover
- Tombol WhatsApp mengambang berisi logo dan nomor
- Hormati `prefers-reduced-motion` (animasi dimatikan kalau perangkat memintanya)

## Jalankan
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Ubah isi
Semua link dan nomor ada di `lib/links.ts`. Warna ada di bagian `:root` di `app/globals.css`.

## Deploy (Vercel)
Import repo ini di Vercel. Framework terdeteksi otomatis sebagai Next.js, tanpa pengaturan tambahan.

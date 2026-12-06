# Vınnn Oto Galeri

Tamamen **statik** oto galeri vitrini. React 18 + TypeScript + Vite + Tailwind CSS v3.  
Derlenince çıkan `dist/` klasörünü GitHub Pages, Netlify veya Cloudflare Pages’e yükleyebilirsin. Backend / PHP / veritabanı yok.

## Kurulum

```bash
npm install
npm run dev
```

Testler:

```bash
npm test
```

Yayın derlemesi (sen çalıştırırsın):

```bash
npm run build
npm run preview
```

`vite.config.ts` içinde `base: './'` vardır; alt klasör hosting’de de çalışır. Router `HashRouter` kullandığı için sayfa yenilenince 404 olmaz (`#/araclar?...`).

## Araç ekleme

1. `src/data/cars.ts` dosyasına yeni kayıt ekle (`id` benzersiz olsun).
2. Fotoğrafları `public/cars/{id}/` altına koy: `1.jpg`, `2.jpg`, …
3. `fotograflar: ['1.jpg', '2.jpg', ...]` alanını doldur (ilk dosya kapak).

### Fotoğraf önerisi

- En az **5 fotoğraf**: ön, yan, arka, iç mekân, kilometre göstergesi.
- Yaklaşık **1600px** genişliğe küçültüp sıkıştır (JPEG/WebP).
- Fotoğraf yoksa sitede referans SVG çizimi yedek olarak görünür.

## Ayarlar ve taksit

- Telefon, WhatsApp, adres, harita, hakkımızda, neden biz: `src/data/settings.ts`
- Taksit planları aynı dosyada `taksitPlanlari`. Yer tutucu `[BURAYA YAZ]` iken hesaplayıcı gizlenir.
- Uydurma banka / oran yazma; gerçek planı doldurunca hesaplayıcı açılır.

## Hosting

1. `npm run build`
2. `dist/` içeriğini yükle (Netlify / Cloudflare Pages / GitHub Pages)
3. GitHub Pages’te proje sayfası kullanıyorsan `base: './'` zaten uygun

Referans tasarım: kökteki `otogaleri.html`

# Otogaleri Vitrini

Tamamen **statik** oto galeri vitrini. React 18 + TypeScript + Vite + Tailwind CSS v3.  
Derlenince çıkan `dist/` klasörünü GitHub Pages, Netlify veya Cloudflare Pages’e yükleyebilirsin. Backend / PHP / veritabanı yok.

Repo: [github.com/dnzgnrd/Otogaleri-Vitrini](https://github.com/dnzgnrd/Otogaleri-Vitrini)

## Kurulum

```bash
npm install
npm run dev
```

Testler:

```bash
npm test
```

Yayın derlemesi:

```bash
npm run build
npm run preview
```

`vite.config.ts` içinde `base: './'` vardır; alt klasör hosting’de de çalışır. Router `HashRouter` kullandığı için sayfa yenilenince 404 olmaz (`#/araclar?...`).

## Araç ekleme

1. `src/data/cars.ts` dosyasına yeni kayıt ekle (`id` benzersiz olsun).
2. Fotoğrafları `public/cars/{id}/` altına koy: `1.jpg`, `2.jpg`, …
3. `fotograflar: ['1.jpg', '2.jpg', ...]` alanını doldur (ilk dosya kapak).

**Canlıda görünürlük:** `yayinda: false` olan veya fotoğrafı olmayan araçlar üretim derlemesinde gizlenir. Geliştirme modunda hepsi görünür; fotoğrafsız kartlarda uyarı rozeti çıkar.

### Fotoğraf önerisi

- En az **5 fotoğraf**: ön, yan, arka, iç mekân, kilometre göstergesi.
- Yaklaşık **1600px** genişliğe küçültüp sıkıştır (JPEG/WebP).
- Fotoğraf yoksa geliştirmede referans SVG çizimi yedek olarak görünür.

## Ayarlar (`src/data/settings.ts`)

Tüm galeri metinleri ve iletişim bilgileri buradan okunur; bileşenlere numara/adres yazma.

| Alan | Not |
|------|-----|
| `galeriAdi` | Logo yanındaki ad. Boşsa sadece logo ikonu. |
| `telefon`, `telefonGosterim`, `whatsapp`, `adres`, `calismaSaatleri` | Boş bırakılabilir. Boş alanlar sitede gizlenir (`Ara`, WhatsApp, harita, açık/kapalı rozeti vb.). |
| `whatsapp` | Sadece rakam, `90` ile başlayan, boşluksuz. |
| `adres` | Doluysa Google Haritalar gömmesi ve “Haritada aç” çıkar (API anahtarı yok). |
| `hakkimizda` | Paragraf dizisi. |
| `nedenBiz` | Kartlar; `aktif: false` olanlar gizlenir. |
| `heroBilgileri` | Ana sayfa rozetleri; stok kartı dinamik olabilir. |
| `taksitPlanlari` | Hesaplayıcı **her zaman** çalışır. Varsayılan plan örnek değerdir; gerçek oran/vadelerle değiştir. |

Uydurma kuruluş yılı, müşteri sayısı, banka adı veya faiz oranı yazma. Geliştirme modunda boş iletişim alanları için konsola Türkçe uyarı düşer.

## Taksit hesaplayıcı

- Araç, peşinat (5 puan adım) ve vade seçilir; faiz oranı plandan sabit gelir.
- Stokta görünür araç yoksa “Araç fiyatı (TL)” alanı çıkar.
- Sonuç: aylık taksit, kredi/peşinat tutarı, toplam geri ödeme, maliyet farkı, aylık faiz oranı.

## Hosting

1. `npm run build`
2. `dist/` içeriğini yükle (Netlify / Cloudflare Pages / GitHub Pages)
3. GitHub Pages’te proje sayfası kullanıyorsan `base: './'` zaten uygun

Referans tasarım: kökteki `otogaleri.html`

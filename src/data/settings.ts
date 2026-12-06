import type { GallerySettings } from '../types'

export const settings: GallerySettings = {
  // Gerçek bilgiyi buraya yaz
  galeriAdi: '',
  // Gerçek bilgiyi buraya yaz
  telefon: '',
  // Gerçek bilgiyi buraya yaz
  telefonGosterim: '',
  // Gerçek bilgiyi buraya yaz (sadece rakam, 90 ile başlayan, boşluksuz)
  whatsapp: '',
  // Gerçek bilgiyi buraya yaz
  adres: '',
  // Gerçek bilgiyi buraya yaz
  calismaSaatleri: [],
  // Gerçek bilgilerle değiştir
  hakkimizda: [
    'İkinci el araç satışı yapıyoruz. Her ilanda fiyat, kilometre ve hasar bilgisi açıkça yazılır.',
    'Aracı yalnızca ekranda görüp karar vermenizi istemiyoruz. Uygun bulduğunuzda gelip yerinde incelemenizi öneririz.',
    'Takas ve taksit seçenekleri için iletişime geçebilirsiniz; size dönüş yaparız.',
  ],
  nedenBiz: [
    // Doğru değilse sil ya da aktif: false yap
    {
      baslik: 'Açık bilgi',
      aciklama: 'Fiyat, kilometre ve hasar bilgisi her ilanda net yazılır.',
      ikon: 'info',
      aktif: true,
    },
    // Doğru değilse sil ya da aktif: false yap
    {
      baslik: 'Yerinde inceleme',
      aciklama: 'Aracı görmeden karar verme, randevu alıp gelebilirsin.',
      ikon: 'inspect',
      aktif: true,
    },
    // Doğru değilse sil ya da aktif: false yap
    {
      baslik: 'Takas ve taksit',
      aciklama: 'Takas ve taksit seçenekleri için bizimle görüş.',
      ikon: 'deal',
      aktif: true,
    },
    // Doğru değilse sil ya da aktif: false yap
    {
      baslik: 'Hızlı iletişim',
      aciklama: 'WhatsApp ya da telefonla soruna hızlı dönüş yaparız.',
      ikon: 'chat',
      aktif: true,
    },
  ],
  heroBilgileri: [
    {
      baslik: 'araç stokta',
      aciklama: 'Güncel ilanlarımız',
      ikon: 'car',
      aktif: true,
      dinamikStok: true,
    },
    // Galeri gerçekten ekspertiz yapıyorsa `aktif: true` yap.
    {
      baslik: 'Ekspertiz',
      aciklama: 'her araçta',
      ikon: 'check',
      aktif: false,
    },
    // Galeri gerçekten takas kabul ediyorsa `aktif: true` yap.
    {
      baslik: 'Takas',
      aciklama: 'kabul edilir',
      ikon: 'swap',
      aktif: false,
    },
  ],
  // ÖRNEK DEĞERLER. Gerçek oran ve vadelerle değiştir, müşteriye gösterilen tutarı etkiler.
  taksitPlanlari: [
    {
      ad: 'Taksit planı',
      vadeler: [12, 24, 36, 48],
      minPesinatYuzde: 20,
      maxPesinatYuzde: 60,
      aylikOranYuzde: 3,
    },
  ],
}

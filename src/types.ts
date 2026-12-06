export type Yakit = 'Benzin' | 'Dizel' | 'Hibrit' | 'Elektrik'
export type Vites = 'Manuel' | 'Otomatik'
export type Tip = 'sedan' | 'hb' | 'suv'
export type Durum = 'satilik' | 'rezerve' | 'satildi'
export type SortKey = 'yeni' | 'artan' | 'azalan' | 'km' | 'yil'

export type InfoIconId =
  | 'info'
  | 'inspect'
  | 'deal'
  | 'chat'
  | 'car'
  | 'check'
  | 'swap'

export interface Car {
  id: number
  marka: string
  model: string
  yil: number
  km: number
  yakit: Yakit
  vites: Vites
  fiyat: number
  hp: number
  kasa: string
  tip: Tip
  renk: string
  aciklama: string
  hasarBilgisi: string
  donanim: string[]
  durum: Durum
  fotograflar: string[]
  eklenmeTarihi: string
  /** Varsayılan true. false ise canlıda gizlenir. */
  yayinda?: boolean
}

export interface TaksitPlani {
  ad: string
  vadeler: number[]
  minPesinatYuzde: number
  maxPesinatYuzde: number
  aylikOranYuzde: number
  aciklama?: string
}

export interface NedenBizItem {
  baslik: string
  aciklama: string
  ikon: InfoIconId
  aktif: boolean
}

export interface HeroBilgi {
  baslik: string
  aciklama: string
  ikon: InfoIconId
  aktif: boolean
  /** true ise başlık stok sayısından üretilir; stok 0 iken kart gizlenir. */
  dinamikStok?: boolean
}

export interface GallerySettings {
  galeriAdi: string
  telefon: string
  telefonGosterim: string
  whatsapp: string
  adres: string
  calismaSaatleri: { gunler: string; saat: string }[]
  /** Paragraf listesi; Hakkımızda sayfasında sırayla gösterilir. */
  hakkimizda: string[]
  nedenBiz: NedenBizItem[]
  heroBilgileri: HeroBilgi[]
  taksitPlanlari: TaksitPlani[]
}

export interface FilterState {
  q: string
  marka: string
  yakit: Yakit | ''
  vites: Vites | ''
  max: number
  sort: SortKey
}

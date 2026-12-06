import { settings } from '../data/settings'

function filled(value: string): boolean {
  return value.trim().length > 0
}

export function hasTelefon(): boolean {
  return filled(settings.telefon)
}

export function hasWhatsapp(): boolean {
  return filled(settings.whatsapp)
}

export function hasAdres(): boolean {
  return filled(settings.adres)
}

/** Harita, adres doluysa gösterilir. */
export function hasHarita(): boolean {
  return hasAdres()
}

export function hasCalismaSaatleri(): boolean {
  return settings.calismaSaatleri.length > 0
}

export function hasGaleriAdi(): boolean {
  return filled(settings.galeriAdi)
}

export function hasAnyContactInfo(): boolean {
  return (
    hasAdres() ||
    hasTelefon() ||
    hasWhatsapp() ||
    hasCalismaSaatleri() ||
    filled(settings.telefonGosterim)
  )
}

export function siteTitle(suffix?: string): string {
  const name = hasGaleriAdi() ? settings.galeriAdi.trim() : 'Galeri'
  return suffix ? `${suffix} · ${name}` : name
}

/** Ekranda gösterilecek okunaklı telefon. */
export function telefonGosterim(): string {
  const display = settings.telefonGosterim.trim()
  if (display) return display
  return settings.telefon.trim()
}

export function telHref(): string {
  if (!hasTelefon()) return '#'
  const digits = settings.telefon.replace(/\D/g, '')
  if (!digits) return '#'
  return `tel:+${digits}`
}

export function waHref(text?: string): string {
  if (!hasWhatsapp()) return '#'
  const digits = settings.whatsapp.replace(/\D/g, '')
  if (!digits) return '#'
  const base = `https://wa.me/${digits}`
  if (!text) return base
  return `${base}?text=${encodeURIComponent(text)}`
}

export function mapsEmbedSrc(): string {
  if (!hasAdres()) return ''
  const q = encodeURIComponent(settings.adres.trim())
  return `https://www.google.com/maps?q=${q}&output=embed`
}

export function mapsSearchHref(): string {
  if (!hasAdres()) return '#'
  const q = encodeURIComponent(settings.adres.trim())
  return `https://www.google.com/maps/search/?api=1&query=${q}`
}

export function warnEmptyContactFields(): void {
  if (!import.meta.env.DEV) return
  if (!hasTelefon()) {
    console.warn("Telefon boş, 'Ara' butonları gizlendi.")
  }
  if (!hasWhatsapp()) {
    console.warn("WhatsApp boş, WhatsApp butonu gizlendi.")
  }
  if (!hasAdres()) {
    console.warn('Adres boş, harita ve adres satırı gizlendi.')
  }
  if (!hasCalismaSaatleri()) {
    console.warn('Çalışma saatleri boş, saat tablosu ve açık/kapalı rozeti gizlendi.')
  }
  if (!hasGaleriAdi()) {
    console.warn('Galeri adı boş.')
  }
}

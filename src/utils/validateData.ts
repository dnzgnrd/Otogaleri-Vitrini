import type { Car, TaksitPlani } from '../types'
import { isValidTaksitPlani } from './loan'
import { carPhotoUrl } from './photos'

const REQUIRED: (keyof Car)[] = [
  'id',
  'marka',
  'model',
  'yil',
  'km',
  'yakit',
  'vites',
  'fiyat',
  'hp',
  'kasa',
  'tip',
  'renk',
  'aciklama',
  'hasarBilgisi',
  'donanim',
  'durum',
  'fotograflar',
  'eklenmeTarihi',
]

export async function validateDevData(
  cars: Car[],
  plans: TaksitPlani[],
): Promise<void> {
  if (!import.meta.env.DEV) return

  const seen = new Map<number, number>()
  for (const car of cars) {
    seen.set(car.id, (seen.get(car.id) ?? 0) + 1)
    for (const key of REQUIRED) {
      const val = car[key]
      if (key === 'fotograflar' || key === 'donanim') {
        if (!Array.isArray(val)) {
          console.warn(`[Araç #${car.id}] Zorunlu alan hatalı: ${key}`)
        }
        continue
      }
      if (val === null || val === undefined || (typeof val === 'string' && val.trim() === '')) {
        console.warn(`[Araç #${car.id}] Zorunlu alan eksik: ${key}`)
      }
    }
    for (const file of car.fotograflar) {
      const path = carPhotoUrl(car.id, file)
      try {
        const res = await fetch(path, { method: 'HEAD' })
        if (!res.ok) {
          console.warn(
            `[Araç #${car.id}] Fotoğraf yok: public/cars/${car.id}/${file}`,
          )
        }
      } catch {
        console.warn(
          `[Araç #${car.id}] Fotoğraf kontrol edilemedi: public/cars/${car.id}/${file}`,
        )
      }
    }
  }
  for (const [id, count] of seen) {
    if (count > 1) console.warn(`Aynı id birden fazla: ${id} (${count} kez)`)
  }

  const fotosuz = cars.filter((c) => c.fotograflar.length === 0).length
  if (fotosuz > 0) {
    console.warn(`${fotosuz} araçta fotoğraf yok, canlıda gizlenecek`)
  }

  plans.forEach((plan, i) => {
    const etiket = plan.ad || `#${i + 1}`
    if (!plan.vadeler.length) {
      console.warn(`Taksit planı "${etiket}": vade listesi boş.`)
    }
    if (!isValidTaksitPlani(plan)) {
      console.warn(`Taksit planı "${etiket}": tutarsız, kullanılmayacak.`)
    }
  })
}

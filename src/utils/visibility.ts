import type { Car } from '../types'

export function hasPhotos(car: Car): boolean {
  return car.fotograflar.length > 0
}

export function isPublished(car: Car): boolean {
  return car.yayinda !== false
}

/**
 * Canlıda: fotoğrafı olan ve yayinda !== false araçlar.
 * Geliştirmede: hepsi (fotoğrafsızlar etiketle görünür).
 */
export function isListedForCustomers(car: Car): boolean {
  if (import.meta.env.PROD) {
    return isPublished(car) && hasPhotos(car)
  }
  return true
}

export function getVisibleCars(list: Car[]): Car[] {
  return list.filter(isListedForCustomers)
}

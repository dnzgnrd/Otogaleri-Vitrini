import type { Car } from '../types'

export function carPhotoUrl(carId: number, file: string): string {
  return `${import.meta.env.BASE_URL}cars/${carId}/${file}`
}

export function carCover(car: Car): string | null {
  const first = car.fotograflar[0]
  return first ? carPhotoUrl(car.id, first) : null
}

import { useState } from 'react'
import type { Car } from '../types'
import { carPhotoUrl } from '../utils/photos'
import { CarSvg } from './CarSvg'

interface CarMediaProps {
  car: Car
  file?: string
  spinning?: boolean
  className?: string
  imgClassName?: string
  alt?: string
}

export function CarMedia({
  car,
  file,
  spinning = false,
  className,
  imgClassName = 'h-full w-full object-cover',
  alt,
}: CarMediaProps) {
  const srcFile = file ?? car.fotograflar[0]
  const [broken, setBroken] = useState(false)
  const showPhoto = Boolean(srcFile) && !broken

  if (showPhoto && srcFile) {
    return (
      <img
        src={carPhotoUrl(car.id, srcFile)}
        alt={alt ?? `${car.marka} ${car.model}`}
        className={`${imgClassName} ${className ?? ''}`}
        loading="lazy"
        onError={() => setBroken(true)}
      />
    )
  }

  return (
    <div className={`relative ${className ?? ''}`}>
      {broken ? (
        <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-md bg-navy/80 px-2 py-1 text-[0.7rem] font-semibold text-white">
          Fotoğraf yüklenemedi
        </span>
      ) : null}
      <CarSvg
        tip={car.tip}
        renk={car.renk}
        label={`${car.marka} ${car.model}`}
        spinning={spinning}
      />
    </div>
  )
}

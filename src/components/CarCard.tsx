import { Link } from 'react-router-dom'
import type { Car } from '../types'
import { formatKm, formatTL } from '../utils/format'
import { CarMedia } from './CarMedia'

interface CarCardProps {
  car: Car
  compared?: boolean
  compareDisabled?: boolean
  onToggleCompare?: (id: number, checked: boolean) => void
  showCompare?: boolean
}

export function CarCard({
  car,
  compared = false,
  compareDisabled = false,
  onToggleCompare,
  showCompare = false,
}: CarCardProps) {
  const sold = car.durum === 'satildi'
  const noPhotoDev = import.meta.env.DEV && car.fotograflar.length === 0
  const detailTo = `/arac/${car.id}`
  const detailLabel = `${car.marka} ${car.model} detaylarını aç`

  return (
    <article
      className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-[18px] border border-line bg-card transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(14,27,44,0.18)] focus-within:ring-2 focus-within:ring-amb focus-within:ring-offset-2 focus-within:ring-offset-bg ${sold ? 'opacity-75 grayscale' : ''}`}
    >
      <div className="car-pic relative aspect-[4/3] overflow-hidden">
        {car.yil >= 2022 ? (
          <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-red px-2 py-0.5 text-[0.75rem] font-semibold text-white">
            Yeni model
          </span>
        ) : null}
        {car.durum === 'rezerve' ? (
          <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-amb px-2 py-0.5 text-[0.75rem] font-semibold text-navy">
            Rezerve
          </span>
        ) : null}
        {sold ? (
          <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-muted px-2 py-0.5 text-[0.75rem] font-semibold text-white">
            Satıldı
          </span>
        ) : null}
        {noPhotoDev ? (
          <span className="pointer-events-none absolute bottom-3 left-3 z-10 max-w-[calc(100%-1.5rem)] rounded-md bg-[#B45309] px-2 py-1 text-[0.7rem] font-semibold leading-snug text-white shadow">
            Fotoğraf yok, canlıda gizli
          </span>
        ) : null}
        <CarMedia car={car} imgClassName="h-full w-full object-cover" />
      </div>
      <div className="grid flex-1 content-start gap-1 p-4">
        <h3 className="text-[1.5rem]">
          <Link
            to={detailTo}
            aria-label={detailLabel}
            className="text-ink no-underline after:absolute after:inset-0 focus:outline-none focus-visible:outline-none"
          >
            {car.marka} {car.model}
          </Link>
        </h3>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[0.9rem] text-muted">
          <span>{car.yil}</span>
          <span>{formatKm(car.km)}</span>
          <span>{car.yakit}</span>
          <span>{car.vites}</span>
        </div>
        <div className="font-condensed text-[1.8rem] font-bold">{formatTL(car.fiyat)}</div>
        {showCompare && onToggleCompare ? (
          <label className="relative z-10 flex min-h-11 cursor-pointer items-center gap-2 text-[0.9rem] font-medium">
            <input
              type="checkbox"
              className="h-5 w-5 accent-[var(--red)]"
              checked={compared}
              disabled={!compared && compareDisabled}
              onChange={(e) => onToggleCompare(car.id, e.target.checked)}
              onClick={(e) => e.stopPropagation()}
            />
            Karşılaştır
          </label>
        ) : null}
        <Link
          to={detailTo}
          aria-label={detailLabel}
          className="btn sm relative z-10"
        >
          Detayları gör
        </Link>
      </div>
    </article>
  )
}

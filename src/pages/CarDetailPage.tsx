import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { CarCard } from '../components/CarCard'
import { CarMedia } from '../components/CarMedia'
import { cars } from '../data/cars'
import {
  hasTelefon,
  hasWhatsapp,
  siteTitle,
  telHref,
  waHref,
} from '../utils/contact'
import { formatKm, formatTL } from '../utils/format'
import { getVisibleCars, isListedForCustomers } from '../utils/visibility'
import { NotFoundPage } from './NotFoundPage'

export function CarDetailPage() {
  const { id } = useParams()
  const found = cars.find((c) => c.id === Number(id))
  const car = found && isListedForCustomers(found) ? found : undefined
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const touchX = useRef<number | null>(null)

  const benzer = useMemo(() => {
    if (!car) return []
    return getVisibleCars(cars)
      .filter((c) => c.id !== car.id && (c.tip === car.tip || c.marka === car.marka))
      .slice(0, 3)
  }, [car])

  useEffect(() => {
    if (!car) return
    document.title = siteTitle(`${car.marka} ${car.model}`)
  }, [car])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false)
      if (e.key === 'ArrowRight') setActive((i) => i + 1)
      if (e.key === 'ArrowLeft') setActive((i) => i - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  if (!car) return <NotFoundPage />

  const photos = car.fotograflar.length ? car.fotograflar : [null]
  const idx = ((active % photos.length) + photos.length) % photos.length
  const sold = car.durum === 'satildi'
  const showTelefon = hasTelefon()
  const showWhatsapp = hasWhatsapp()
  const waText = `Merhaba, ${car.yil} ${car.marka} ${car.model} (${formatTL(car.fiyat)}) hakkında bilgi almak istiyorum.`

  return (
    <section className="detail-pad-mobile py-8 md:py-12">
      <div className="wrap">
        <BackButton fallback="/araclar" />
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {car.durum === 'rezerve' ? (
            <span className="rounded-full bg-amb px-3 py-1 text-sm font-semibold text-navy">
              Rezerve
            </span>
          ) : null}
          {sold ? (
            <span className="rounded-full bg-muted px-3 py-1 text-sm font-semibold text-white">
              Satıldı
            </span>
          ) : null}
        </div>
        <h1 className="text-[2rem] uppercase md:text-[2.6rem]">
          {car.marka} {car.model}
        </h1>
        <div className="mb-6 font-condensed text-[2rem] font-bold">{formatTL(car.fiyat)}</div>

        <div className="mb-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <button
              type="button"
              className="car-pic relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-0 p-0"
              onClick={() => setLightbox(true)}
              aria-label="Fotoğrafı büyüt"
            >
              <CarMedia
                car={car}
                file={photos[idx] ?? undefined}
                imgClassName="h-full w-full object-cover"
              />
            </button>
            {car.fotograflar.length > 1 ? (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {car.fotograflar.map((file, i) => (
                  <button
                    key={file}
                    type="button"
                    className={`h-16 w-20 flex-none overflow-hidden rounded-lg border-2 p-0 ${i === idx ? 'border-red' : 'border-transparent'}`}
                    onClick={() => setActive(i)}
                    aria-label={`Fotoğraf ${i + 1}`}
                  >
                    <CarMedia car={car} file={file} imgClassName="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="grid gap-4 content-start">
            <p className="text-muted">{car.aciklama}</p>
            <table className="w-full border-collapse">
              <tbody>
                {(
                  [
                    ['Model yılı', String(car.yil)],
                    ['Kilometre', formatKm(car.km)],
                    ['Yakıt', car.yakit],
                    ['Vites', car.vites],
                    ['Güç', `${car.hp} HP`],
                    ['Kasa tipi', car.kasa],
                  ] as const
                ).map(([k, v]) => (
                  <tr key={k}>
                    <td className="border-b border-line px-1 py-2 text-muted">{k}</td>
                    <td className="border-b border-line px-1 py-2">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div>
              <h2 className="mb-2 text-[1.3rem]">Hasar bilgisi</h2>
              <p className="m-0 text-muted">{car.hasarBilgisi}</p>
            </div>
            <div>
              <h2 className="mb-2 text-[1.3rem]">Donanım</h2>
              <div className="flex flex-wrap gap-1">
                {car.donanim.map((d) => (
                  <span key={d} className="rounded-full bg-bg px-3 py-1 text-sm">
                    {d}
                  </span>
                ))}
              </div>
            </div>
            <div className="hidden flex-col gap-3 sm:flex sm:flex-row sm:flex-wrap">
              {sold ? (
                <span className="text-muted">Bu araç satıldı. İletişim kapalı.</span>
              ) : (
                <>
                  {showWhatsapp ? (
                    <a
                      className="btn wa"
                      href={waHref(waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp’tan sor
                    </a>
                  ) : null}
                  {showTelefon ? (
                    <a className="btn ghost" href={telHref()}>
                      Ara
                    </a>
                  ) : null}
                  <Link className="btn ghost" to={`/taksit?arac=${car.id}`}>
                    Taksit hesapla
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {benzer.length ? (
          <div className="mt-8">
            <h2 className="mb-4 text-[1.8rem] uppercase">Benzer araçlar</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {benzer.map((c) => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {!sold && (showWhatsapp || showTelefon) ? (
        <div className="mobile-cta md:hidden">
          {showWhatsapp ? (
            <a className="btn wa" href={waHref(waText)} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          ) : null}
          {showTelefon ? (
            <a className="btn ghost" href={telHref()}>
              Ara
            </a>
          ) : null}
        </div>
      ) : null}

      {lightbox ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Fotoğraf galerisi"
          onClick={() => setLightbox(false)}
          onTouchStart={(e) => {
            touchX.current = e.changedTouches[0]?.clientX ?? null
          }}
          onTouchEnd={(e) => {
            const start = touchX.current
            const end = e.changedTouches[0]?.clientX
            if (start == null || end == null) return
            const d = end - start
            if (d > 40) setActive((i) => i - 1)
            if (d < -40) setActive((i) => i + 1)
          }}
        >
          <button
            type="button"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white"
            aria-label="Kapat"
            onClick={() => setLightbox(false)}
          >
            ✕
          </button>
          <button
            type="button"
            className="absolute left-3 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white"
            aria-label="Önceki"
            onClick={(e) => {
              e.stopPropagation()
              setActive((i) => i - 1)
            }}
          >
            ‹
          </button>
          <div className="max-h-[80vh] w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <CarMedia
              car={car}
              file={photos[idx] ?? undefined}
              imgClassName="max-h-[80vh] w-full object-contain"
            />
          </div>
          <button
            type="button"
            className="absolute right-3 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white"
            aria-label="Sonraki"
            onClick={(e) => {
              e.stopPropagation()
              setActive((i) => i + 1)
            }}
          >
            ›
          </button>
        </div>
      ) : null}
    </section>
  )
}

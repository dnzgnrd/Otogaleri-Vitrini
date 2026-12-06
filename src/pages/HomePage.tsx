import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { CarCard } from '../components/CarCard'
import { CarSvg } from '../components/CarSvg'
import { EmptyStockMessage } from '../components/EmptyStockMessage'
import { InfoIcon } from '../components/InfoIcon'
import { cars } from '../data/cars'
import { settings } from '../data/settings'
import { siteTitle } from '../utils/contact'
import { getOpenStatus } from '../utils/hours'
import { getVisibleCars } from '../utils/visibility'

export function HomePage() {
  const status = getOpenStatus()
  const visible = getVisibleCars(cars)
  const stok = visible.filter((c) => c.durum !== 'satildi')
  const featured = [...visible]
    .sort((a, b) => b.eklenmeTarihi.localeCompare(a.eklenmeTarihi))
    .slice(0, 3)
  const heroCar = visible.find((c) => c.id === 3) ?? visible[0] ?? cars[0]

  const heroCards = useMemo(() => {
    return settings.heroBilgileri
      .filter((item) => item.aktif)
      .map((item) => {
        if (item.dinamikStok) {
          if (stok.length === 0) return null
          return {
            ...item,
            baslik: `${stok.length} ${item.baslik}`,
          }
        }
        return item
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
  }, [stok.length])

  const nedenAktif = settings.nedenBiz.filter((item) => item.aktif)

  useEffect(() => {
    document.title = siteTitle()
  }, [])

  return (
    <>
      <div className="relative overflow-hidden bg-gradient-to-br from-[#0E1B2C] to-[#16314F] text-white">
        <div className="wrap grid items-center gap-8 py-12 pb-[5.2rem] md:grid-cols-[1.1fr_1fr]">
          <div>
            {status ? (
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[0.9rem]">
                <i
                  className={`inline-block h-[9px] w-[9px] rounded-full ${status.open ? 'bg-[#2ECC71]' : 'bg-red'}`}
                />
                <span>{status.label}</span>
              </div>
            ) : null}
            <h1 className="text-[clamp(2.4rem,7vw,4.6rem)] uppercase">
              Doğru araç.
              <br />
              <em className="not-italic text-amb">Dürüst fiyat.</em>
            </h1>
            <p className="mt-3 max-w-[36ch] text-[1.1rem] text-[#C9D6E6]">
              Ekspertizli ikinci el araçlar, takas ve kredi imkânı. İstediğin aracı filtrele,
              karşılaştır, taksidini hesapla.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link className="btn block sm:inline-flex" to="/araclar">
                Araçları gör
              </Link>
              <Link
                className="btn ghost block sm:inline-flex"
                style={{ color: '#fff', borderColor: '#3A5578' }}
                to="/taksit"
              >
                Taksit hesapla
              </Link>
            </div>

            {heroCards.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 md:grid-cols-3">
                {heroCards.map((item) => (
                  <div
                    key={item.baslik}
                    className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-3.5"
                  >
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-amb/15 text-amb">
                      <InfoIcon name={item.ikon} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <b className="block text-[1rem] font-semibold leading-tight text-white">
                        {item.baslik}
                      </b>
                      <span className="mt-1 block text-[0.85rem] leading-snug text-[#C9D6E6]">
                        {item.aciklama}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          <div className="heroCar">
            {heroCar ? (
              <CarSvg
                tip={heroCar.tip}
                renk="#FFB703"
                label={`${heroCar.marka} ${heroCar.model}`}
                spinning
              />
            ) : null}
          </div>
        </div>
        <div className="road" />
      </div>

      <section className="py-12">
        <div className="wrap">
          {featured.length > 0 ? (
            <>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-[2rem] uppercase md:text-[2.3rem]">Öne çıkan araçlar</h2>
                  <p className="mt-1 text-muted">En son eklenenlerden bir seçki.</p>
                </div>
                <Link className="btn ghost sm" to="/araclar">
                  Tümünü gör
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {featured.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            </>
          ) : (
            <>
              <h2 className="mb-4 text-[2rem] uppercase md:text-[2.3rem]">Öne çıkan araçlar</h2>
              <EmptyStockMessage />
            </>
          )}
        </div>
      </section>

      {nedenAktif.length > 0 ? (
        <section className="pb-12">
          <div className="wrap">
            <h2 className="text-[clamp(1.5rem,4vw,2.3rem)] uppercase">Neden biz</h2>
            <p className="mb-5 mt-1 text-muted">Galerimizi tercih etmeniz için birkaç neden.</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {nedenAktif.map((item) => (
                <div
                  key={item.baslik}
                  className="flex h-full flex-col rounded-2xl border border-line bg-card p-5"
                >
                  <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-amb/15 text-amb">
                    <InfoIcon name={item.ikon} />
                  </span>
                  <b className="mb-2 block font-condensed text-[1.4rem] leading-tight">
                    {item.baslik}
                  </b>
                  <p className="m-0 text-[0.95rem] leading-relaxed text-muted">{item.aciklama}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}

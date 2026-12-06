import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { cars } from '../data/cars'
import { siteTitle } from '../utils/contact'
import { formatTL } from '../utils/format'
import {
  calcLoan,
  clampPesinat,
  kurusToTl,
  pickVade,
} from '../utils/loan'
import { getTaksitPlans } from '../utils/taksitPlans'
import { getVisibleCars } from '../utils/visibility'

const fieldClass =
  'min-h-11 w-full rounded-[10px] border-[1.5px] border-[#2A4468] bg-[#16314F] px-3 py-2 text-base text-white'
const labelClass =
  'grid gap-1 text-[0.8rem] font-semibold uppercase tracking-wide text-[#9FB0C4]'

function formatOran(oran: number): string {
  return oran.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function LoanPage() {
  const [sp] = useSearchParams()
  const plans = useMemo(() => getTaksitPlans(), [])
  const stok = useMemo(
    () => getVisibleCars(cars).filter((c) => c.durum !== 'satildi'),
    [],
  )
  const initialCar = Number(sp.get('arac') ?? 0)

  const [planIndex, setPlanIndex] = useState(0)
  const plan = plans[planIndex] ?? plans[0]
  const [carId, setCarId] = useState(initialCar || stok[0]?.id || 0)
  const [manualFiyat, setManualFiyat] = useState(1_000_000)
  const [pes, setPes] = useState(0)
  const [vade, setVade] = useState(1)

  useEffect(() => {
    document.title = siteTitle('Taksit hesapla')
  }, [])

  useEffect(() => {
    if (!plan) return
    setPes(clampPesinat(plan, plan.minPesinatYuzde))
    setVade(pickVade(plan))
  }, [plan])

  const car = stok.find((c) => c.id === carId) ?? stok[0]
  const fiyat = car?.fiyat ?? manualFiyat

  const result = useMemo(() => {
    if (!plan || !Number.isFinite(fiyat) || fiyat <= 0) return null
    return calcLoan(fiyat, pes, vade, plan.aylikOranYuzde)
  }, [fiyat, plan, pes, vade])

  if (!plan || !result) {
    return (
      <section className="py-8 md:py-12">
        <div className="wrap">
          <BackButton />
          <h1 className="text-[clamp(1.75rem,5vw,2.3rem)] uppercase">Taksit hesapla</h1>
          <p className="mt-3 text-muted">Geçerli bir taksit planı bulunamadı.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-8 md:py-12">
      <div className="wrap">
        <BackButton />
        <h1 className="text-[clamp(1.75rem,5vw,2.3rem)] uppercase">Taksit hesapla</h1>
        <p className="mb-5 mt-1 max-w-[70ch] text-muted">
          Galerimizin sunduğu taksit seçeneklerine göre tahmini hesaplama.
        </p>

        <div className="grid gap-6 rounded-[22px] bg-navy p-5 text-white md:grid-cols-[1.2fr_1fr] md:p-6">
          <div className="grid min-w-0 gap-4">
            {stok.length > 0 ? (
              <label className={labelClass}>
                Araç
                <select
                  className={fieldClass}
                  value={car!.id}
                  onChange={(e) => setCarId(Number(e.target.value))}
                >
                  {stok.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.marka} {c.model} – {formatTL(c.fiyat)}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <label className={labelClass}>
                Araç fiyatı (TL)
                <input
                  type="number"
                  min={1}
                  step={1000}
                  className={fieldClass}
                  value={manualFiyat}
                  onChange={(e) => setManualFiyat(Math.max(1, Number(e.target.value) || 0))}
                />
              </label>
            )}

            {plans.length > 1 ? (
              <label className={labelClass}>
                Taksit planı
                <select
                  className={fieldClass}
                  value={planIndex}
                  onChange={(e) => setPlanIndex(Number(e.target.value))}
                >
                  {plans.map((p, i) => (
                    <option key={`${p.ad}-${i}`} value={i}>
                      {p.ad}
                      {p.aciklama ? ` — ${p.aciklama}` : ''}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}

            <label className={labelClass}>
              Peşinat: <b className="text-white">%{pes}</b>
              <input
                type="range"
                min={plan.minPesinatYuzde}
                max={plan.maxPesinatYuzde}
                step={5}
                value={pes}
                disabled={plan.minPesinatYuzde === plan.maxPesinatYuzde}
                onChange={(e) => setPes(clampPesinat(plan, Number(e.target.value)))}
                className="h-11 w-full accent-[var(--amb)]"
              />
            </label>

            <label className={labelClass}>
              Vade
              <select
                className={fieldClass}
                value={vade}
                onChange={(e) => setVade(Number(e.target.value))}
              >
                {[...plan.vadeler]
                  .sort((a, b) => a - b)
                  .map((v) => (
                    <option key={v} value={v}>
                      {v} ay
                    </option>
                  ))}
              </select>
            </label>
          </div>

          <div
            className="grid min-w-0 content-center gap-2 overflow-hidden rounded-2xl bg-[#16314F] p-5 text-center"
            aria-live="polite"
          >
            <small className="text-[#9FB0C4]">Tahmini aylık taksit</small>
            <div className="break-words font-condensed text-[clamp(1.8rem,6vw,3rem)] leading-none text-amb">
              {formatTL(kurusToTl(result.aylikKurus))}
            </div>
            <small className="break-words text-[#9FB0C4]">
              Kredi tutarı: {formatTL(kurusToTl(result.krediTutariKurus))}
            </small>
            <small className="break-words text-[#9FB0C4]">
              Peşinat: {formatTL(kurusToTl(result.pesinatKurus))}
            </small>
            <small className="break-words text-[#9FB0C4]">
              Toplam geri ödeme: {formatTL(kurusToTl(result.toplamGeriOdemeKurus))}
            </small>
            <small className="break-words text-[#9FB0C4]">
              Toplam maliyet farkı: {formatTL(kurusToTl(result.maliyetFarkiKurus))}
            </small>
            <small className="break-words text-[#9FB0C4]">
              Aylık faiz oranı: %{formatOran(plan.aylikOranYuzde)}
            </small>
          </div>
        </div>

        <p className="mt-4 text-[0.9rem] text-muted">
          Bu hesaplama tahminidir. Kesin faiz, masraf ve vade koşulları başvuru sırasında
          belirlenir.
        </p>
      </div>
    </section>
  )
}

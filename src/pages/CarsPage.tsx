import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { CarCard } from '../components/CarCard'
import { CompareBar } from '../components/CompareBar'
import { CompareDialog } from '../components/CompareDialog'
import { cars } from '../data/cars'
import type { Car, FilterState, Vites, Yakit } from '../types'
import { siteTitle } from '../utils/contact'
import {
  DEFAULT_FILTERS,
  MAX_PRICE_OPTIONS,
  filterAndSortCars,
  filtersFromSearchParams,
  filtersToSearchParams,
} from '../utils/filterCars'
import { EmptyStockMessage } from '../components/EmptyStockMessage'
import { formatTL } from '../utils/format'
import { getVisibleCars } from '../utils/visibility'

export function CarsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(
    () => filtersFromSearchParams(searchParams),
    [searchParams],
  )
  const [cmp, setCmp] = useState<number[]>([])
  const [compareOpen, setCompareOpen] = useState(false)

  useEffect(() => {
    document.title = siteTitle('Araçlar')
  }, [])

  const visible = useMemo(() => getVisibleCars(cars), [])
  const listed = useMemo(() => filterAndSortCars(visible, filters), [visible, filters])
  const markalar = useMemo(
    () => [...new Set(visible.map((c) => c.marka))].sort((a, b) => a.localeCompare(b, 'tr')),
    [visible],
  )
  const yakitlar = useMemo(
    () => [...new Set(visible.map((c) => c.yakit))] as Yakit[],
    [visible],
  )
  const vitesler = useMemo(
    () => [...new Set(visible.map((c) => c.vites))] as Vites[],
    [visible],
  )

  const setFilters = (next: FilterState) => {
    setSearchParams(filtersToSearchParams(next), { replace: true })
  }

  const cmpCars = cmp
    .map((id) => visible.find((c) => c.id === id))
    .filter((c): c is Car => Boolean(c))

  const noStock = visible.length === 0

  return (
    <section className="py-8 md:py-12">
      <div className="wrap">
        <BackButton />
        <h1 className="text-[2rem] uppercase md:text-[2.3rem]">Stoktaki araçlar</h1>
        <p className="mb-5 mt-1 text-muted">Filtrele, sırala, iki aracı yan yana karşılaştır.</p>

        {noStock ? <EmptyStockMessage /> : null}

        {!noStock ? (
          <>
        <div className="mb-5 grid gap-3 rounded-2xl border border-line bg-card p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="grid gap-1 text-[0.8rem] font-semibold uppercase tracking-wide text-muted">
              Ara
              <input
                type="search"
                className="min-h-11 w-full rounded-[10px] border-[1.5px] border-line bg-bg px-3 py-2"
                placeholder="Marka ya da model"
                value={filters.q}
                onChange={(e) => setFilters({ ...filters, q: e.target.value })}
              />
            </label>
            <label className="grid gap-1 text-[0.8rem] font-semibold uppercase tracking-wide text-muted">
              Marka
              <select
                className="min-h-11 w-full rounded-[10px] border-[1.5px] border-line bg-bg px-3 py-2"
                value={filters.marka}
                onChange={(e) => setFilters({ ...filters, marka: e.target.value })}
              >
                <option value="">Tüm markalar</option>
                {markalar.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1 text-[0.8rem] font-semibold uppercase tracking-wide text-muted">
              En yüksek fiyat
              <select
                className="min-h-11 w-full rounded-[10px] border-[1.5px] border-line bg-bg px-3 py-2"
                value={filters.max}
                onChange={(e) => setFilters({ ...filters, max: Number(e.target.value) })}
              >
                <option value={0}>Sınır yok</option>
                {MAX_PRICE_OPTIONS.map((v) => (
                  <option key={v} value={v}>
                    {formatTL(v)}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1 text-[0.8rem] font-semibold uppercase tracking-wide text-muted">
              Sırala
              <select
                className="min-h-11 w-full rounded-[10px] border-[1.5px] border-line bg-bg px-3 py-2"
                value={filters.sort}
                onChange={(e) =>
                  setFilters({ ...filters, sort: e.target.value as FilterState['sort'] })
                }
              >
                <option value="yeni">Önce yeni eklenen</option>
                <option value="artan">Fiyat: düşükten yükseğe</option>
                <option value="azalan">Fiyat: yüksekten düşüğe</option>
                <option value="km">Kilometre: azdan çoğa</option>
                <option value="yil">Model yılı: yeniden eskiye</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <b className="mr-1">Yakıt</b>
            {(['', ...yakitlar] as const).map((v) => (
              <button
                key={v || 'all-y'}
                type="button"
                className="chip"
                aria-pressed={(filters.yakit || '') === v}
                onClick={() => setFilters({ ...filters, yakit: v })}
              >
                {v || 'Hepsi'}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1">
            <b className="mr-1">Vites</b>
            {(['', ...vitesler] as const).map((v) => (
              <button
                key={v || 'all-v'}
                type="button"
                className="chip"
                aria-pressed={(filters.vites || '') === v}
                onClick={() => setFilters({ ...filters, vites: v })}
              >
                {v || 'Hepsi'}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <b>{listed.length} araç listeleniyor</b>
          <button
            type="button"
            className="btn ghost sm"
            onClick={() => setSearchParams(filtersToSearchParams(DEFAULT_FILTERS))}
          >
            Filtreleri temizle
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {listed.length ? (
            listed.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                showCompare
                compared={cmp.includes(car.id)}
                compareDisabled={cmp.length >= 2}
                onToggleCompare={(id, checked) => {
                  setCmp((prev) => {
                    if (checked) {
                      if (prev.length >= 2) return prev
                      return [...prev, id]
                    }
                    return prev.filter((x) => x !== id)
                  })
                }}
              />
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-muted">
              Bu filtrelerle araç bulunamadı. Filtreleri biraz gevşetmeyi dene.
            </div>
          )}
        </div>
          </>
        ) : null}
      </div>

      {!noStock ? (
        <>
          <CompareBar
            count={cmp.length}
            onCompare={() => {
              if (cmp.length >= 2) setCompareOpen(true)
            }}
            onClear={() => setCmp([])}
          />
          <CompareDialog
            a={compareOpen ? (cmpCars[0] ?? null) : null}
            b={compareOpen ? (cmpCars[1] ?? null) : null}
            onClose={() => setCompareOpen(false)}
          />
        </>
      ) : null}
    </section>
  )
}

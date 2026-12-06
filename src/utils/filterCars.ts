import type { Car, FilterState, SortKey } from '../types'
import { includesTr } from './turkish'

const SORT_FN: Record<SortKey, (a: Car, b: Car) => number> = {
  artan: (a, b) => a.fiyat - b.fiyat,
  azalan: (a, b) => b.fiyat - a.fiyat,
  km: (a, b) => a.km - b.km,
  yil: (a, b) => b.yil - a.yil,
  yeni: (a, b) => b.eklenmeTarihi.localeCompare(a.eklenmeTarihi) || b.id - a.id,
}

export function filterAndSortCars(list: Car[], f: FilterState): Car[] {
  const filtered = list.filter((c) => {
    if (f.q && !includesTr(`${c.marka} ${c.model}`, f.q)) return false
    if (f.marka && c.marka !== f.marka) return false
    if (f.yakit && c.yakit !== f.yakit) return false
    if (f.vites && c.vites !== f.vites) return false
    if (f.max > 0 && c.fiyat > f.max) return false
    return true
  })
  return [...filtered].sort(SORT_FN[f.sort])
}

export const DEFAULT_FILTERS: FilterState = {
  q: '',
  marka: '',
  yakit: '',
  vites: '',
  max: 0,
  sort: 'yeni',
}

export const MAX_PRICE_OPTIONS = [800000, 1000000, 1300000, 1600000, 2000000]

export function filtersFromSearchParams(sp: URLSearchParams): FilterState {
  const sort = sp.get('sort')
  const validSort: SortKey[] = ['yeni', 'artan', 'azalan', 'km', 'yil']
  return {
    q: sp.get('q') ?? '',
    marka: sp.get('marka') ?? '',
    yakit: (sp.get('yakit') as FilterState['yakit']) ?? '',
    vites: (sp.get('vites') as FilterState['vites']) ?? '',
    max: Number(sp.get('max') ?? 0) || 0,
    sort: validSort.includes(sort as SortKey) ? (sort as SortKey) : 'yeni',
  }
}

export function filtersToSearchParams(f: FilterState): URLSearchParams {
  const sp = new URLSearchParams()
  if (f.q) sp.set('q', f.q)
  if (f.marka) sp.set('marka', f.marka)
  if (f.yakit) sp.set('yakit', f.yakit)
  if (f.vites) sp.set('vites', f.vites)
  if (f.max > 0) sp.set('max', String(f.max))
  if (f.sort !== 'yeni') sp.set('sort', f.sort)
  return sp
}

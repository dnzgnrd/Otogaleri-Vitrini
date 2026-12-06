import type { TaksitPlani } from '../types'

export interface LoanResult {
  aylikKurus: number
  krediTutariKurus: number
  pesinatKurus: number
  toplamGeriOdemeKurus: number
  maliyetFarkiKurus: number
}

export function kurusToTl(kurus: number): number {
  return kurus / 100
}

export function isValidTaksitPlani(plan: TaksitPlani): boolean {
  if (!plan.ad.trim()) return false
  if (!Array.isArray(plan.vadeler) || plan.vadeler.length === 0) return false
  if (plan.vadeler.some((v) => !Number.isInteger(v) || v <= 0)) return false
  if (
    !Number.isFinite(plan.minPesinatYuzde) ||
    !Number.isFinite(plan.maxPesinatYuzde) ||
    plan.minPesinatYuzde < 0 ||
    plan.maxPesinatYuzde > 100 ||
    plan.minPesinatYuzde > plan.maxPesinatYuzde
  ) {
    return false
  }
  if (!Number.isFinite(plan.aylikOranYuzde) || plan.aylikOranYuzde < 0) return false
  return true
}

export function getValidTaksitPlanlari(plans: TaksitPlani[]): TaksitPlani[] {
  return plans.filter(isValidTaksitPlani)
}

/** Tüm tutarlar kuruş cinsinden tam sayı. */
export function calcLoan(
  fiyatTL: number,
  pesinatYuzde: number,
  vadeAy: number,
  aylikOranYuzde: number,
): LoanResult {
  if (!Number.isFinite(fiyatTL) || fiyatTL < 0) throw new Error('Geçersiz araç fiyatı')
  if (!Number.isFinite(vadeAy) || vadeAy <= 0 || !Number.isInteger(vadeAy)) {
    throw new Error('Geçersiz vade')
  }
  if (!Number.isFinite(pesinatYuzde) || pesinatYuzde < 0 || pesinatYuzde > 100) {
    throw new Error('Geçersiz peşinat')
  }
  if (!Number.isFinite(aylikOranYuzde) || aylikOranYuzde < 0) {
    throw new Error('Geçersiz oran')
  }

  const fiyatKurus = Math.round(fiyatTL * 100)
  const pesinatKurus = Math.round((fiyatKurus * pesinatYuzde) / 100)
  const krediTutariKurus = fiyatKurus - pesinatKurus

  let aylikKurus: number
  if (krediTutariKurus === 0) {
    aylikKurus = 0
  } else if (aylikOranYuzde === 0) {
    aylikKurus = Math.round(krediTutariKurus / vadeAy)
  } else {
    const r = aylikOranYuzde / 100
    const pow = Math.pow(1 + r, vadeAy)
    aylikKurus = Math.round((krediTutariKurus * r * pow) / (pow - 1))
  }

  const toplamGeriOdemeKurus = pesinatKurus + aylikKurus * vadeAy
  return {
    aylikKurus,
    krediTutariKurus,
    pesinatKurus,
    toplamGeriOdemeKurus,
    maliyetFarkiKurus: toplamGeriOdemeKurus - fiyatKurus,
  }
}

export function clampPesinat(plan: TaksitPlani, value: number): number {
  return Math.min(plan.maxPesinatYuzde, Math.max(plan.minPesinatYuzde, value))
}

export function pickVade(plan: TaksitPlani, preferred?: number): number {
  const sorted = [...plan.vadeler].sort((a, b) => a - b)
  if (preferred !== undefined && sorted.includes(preferred)) return preferred
  return sorted[Math.floor((sorted.length - 1) / 2)] ?? sorted[0] ?? 1
}

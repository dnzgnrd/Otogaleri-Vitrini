import { describe, expect, it } from 'vitest'
import { calcLoan, getValidTaksitPlanlari, isValidTaksitPlani } from './loan'
import type { TaksitPlani } from '../types'

describe('calcLoan', () => {
  it('sıfır faiz ve sıfır peşinat', () => {
    const r = calcLoan(1_000_000, 0, 10, 0)
    expect(r.aylikKurus).toBe(10_000_000)
    expect(r.maliyetFarkiKurus).toBe(0)
  })

  it('sıfır faiz + peşinat', () => {
    const r = calcLoan(1_000_000, 20, 8, 0)
    expect(r.pesinatKurus).toBe(20_000_000)
    expect(r.aylikKurus).toBe(10_000_000)
    expect(r.maliyetFarkiKurus).toBe(0)
  })

  it('yüzde 100 peşinat', () => {
    const r = calcLoan(500_000, 100, 12, 2)
    expect(r.aylikKurus).toBe(0)
    expect(r.maliyetFarkiKurus).toBe(0)
  })

  it('faizli kuruş tam sayı', () => {
    const r = calcLoan(1_000_000, 0, 12, 2)
    expect(Number.isInteger(r.aylikKurus)).toBe(true)
    expect(r.toplamGeriOdemeKurus).toBe(r.pesinatKurus + r.aylikKurus * 12)
    expect(r.maliyetFarkiKurus).toBeGreaterThan(0)
  })
})

describe('plan doğrulama', () => {
  const valid: TaksitPlani = {
    ad: 'Plan',
    vadeler: [12, 24],
    minPesinatYuzde: 10,
    maxPesinatYuzde: 40,
    aylikOranYuzde: 1.5,
  }

  it('boş veya geçersiz planı reddeder', () => {
    expect(isValidTaksitPlani({ ...valid, ad: '', vadeler: [] })).toBe(false)
    expect(getValidTaksitPlanlari([{ ...valid, ad: ' ' }])).toEqual([])
  })

  it('geçerli planı kabul eder', () => {
    expect(isValidTaksitPlani(valid)).toBe(true)
  })
})

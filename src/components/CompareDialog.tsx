import { useEffect, useRef } from 'react'
import type { Car } from '../types'
import { formatKm, formatTL } from '../utils/format'
import { CarMedia } from './CarMedia'

interface CompareDialogProps {
  a: Car | null
  b: Car | null
  onClose: () => void
}

export function CompareDialog({ a, b, onClose }: CompareDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const open = Boolean(a && b)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open) {
      if (!el.open) el.showModal()
    } else if (el.open) el.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="w-[min(640px,calc(100%-1.5rem))] max-h-[calc(100%-2rem)] overflow-auto rounded-[22px] border-0 bg-card p-0 text-ink backdrop:bg-[rgba(5,12,22,0.65)]"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      {a && b ? (
        <>
          <div className="flex items-start justify-between gap-4 px-5 pb-1 pt-5">
            <h3 className="text-[2rem]">Karşılaştırma</h3>
            <button
              type="button"
              className="grid h-11 w-11 flex-none place-items-center rounded-full border-0 bg-bg text-[1.2rem]"
              aria-label="Kapat"
              onClick={onClose}
            >
              ✕
            </button>
          </div>
          <div className="grid gap-4 px-5 pb-5">
            <div className="grid grid-cols-2 gap-2">
              <div className="car-pic aspect-[4/3] overflow-hidden rounded-2xl">
                <CarMedia car={a} />
              </div>
              <div className="car-pic aspect-[4/3] overflow-hidden rounded-2xl">
                <CarMedia car={b} />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[280px] border-collapse">
                <thead>
                  <tr>
                    <th className="border-b border-line px-1 py-2 text-left text-muted" />
                    <th className="border-b border-line px-1 py-2 text-left">
                      {a.marka} {a.model}
                    </th>
                    <th className="border-b border-line px-1 py-2 text-left">
                      {b.marka} {b.model}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      ['Fiyat', formatTL(a.fiyat), formatTL(b.fiyat)],
                      ['Model yılı', String(a.yil), String(b.yil)],
                      ['Kilometre', formatKm(a.km), formatKm(b.km)],
                      ['Yakıt', a.yakit, b.yakit],
                      ['Vites', a.vites, b.vites],
                      ['Güç', `${a.hp} HP`, `${b.hp} HP`],
                      ['Kasa', a.kasa, b.kasa],
                    ] as const
                  ).map((row) => (
                    <tr key={row[0]}>
                      <td className="border-b border-line px-1 py-2 text-muted">{row[0]}</td>
                      <td className="border-b border-line px-1 py-2">{row[1]}</td>
                      <td className="border-b border-line px-1 py-2">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : null}
    </dialog>
  )
}

import { settings } from '../data/settings'
import { hasCalismaSaatleri } from './contact'

export function getOpenStatus(): { open: boolean; label: string } | null {
  if (!hasCalismaSaatleri()) return null

  const weekdayHours =
    settings.calismaSaatleri.find((h) => /pzt/i.test(h.gunler)) ??
    settings.calismaSaatleri[0]

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Istanbul',
    weekday: 'short',
    hour: 'numeric',
    hour12: false,
  }).formatToParts(new Date())
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]))
  const hour = Number(map['hour'] ?? 0) % 24
  const weekday = map['weekday'] ?? ''

  let openStart = 9
  let openEnd = 19
  if (weekdayHours && !/kapalı/i.test(weekdayHours.saat)) {
    const segs = weekdayHours.saat.split(/[–-]/)
    const a = segs[0]?.match(/(\d{1,2})/)
    const b = segs[1]?.match(/(\d{1,2})/)
    if (a?.[1]) openStart = Number(a[1])
    if (b?.[1]) openEnd = Number(b[1])
  }

  const open = weekday !== 'Sun' && hour >= openStart && hour < openEnd
  const range = weekdayHours
    ? `${weekdayHours.gunler} ${weekdayHours.saat}`
    : ''

  return {
    open,
    label: open
      ? `Şu an açığız · ${String(openEnd).padStart(2, '0')}:00’a kadar`
      : `Şu an kapalıyız · ${range}`.trim(),
  }
}

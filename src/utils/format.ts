export function formatTL(n: number): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(n)
}

export function formatKm(n: number): string {
  return `${new Intl.NumberFormat('tr-TR').format(n)} km`
}

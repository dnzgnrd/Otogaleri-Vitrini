export function normalizeTr(value: string): string {
  return value
    .replace(/İ/g, 'i')
    .replace(/I/g, 'ı')
    .replace(/Ş/g, 'ş')
    .replace(/Ğ/g, 'ğ')
    .replace(/Ü/g, 'ü')
    .replace(/Ö/g, 'ö')
    .replace(/Ç/g, 'ç')
    .toLocaleLowerCase('tr-TR')
}

export function includesTr(haystack: string, needle: string): boolean {
  const q = normalizeTr(needle).trim()
  if (!q) return true
  return normalizeTr(haystack).includes(q)
}

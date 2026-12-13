// Files in utils/ are auto-imported in every layer: formatDate(s.createdAt) works in any page.
export function formatDate(iso: string | Date, style: 'medium' | 'long' = 'medium') {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: style }).format(new Date(iso))
}

export function formatNumber(n: number) {
  return new Intl.NumberFormat('id-ID').format(n)
}

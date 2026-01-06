// Helper to ensure we have a Date object
function ensureDate(date: Date | string | number): Date {
  if (date instanceof Date) return date
  return new Date(date)
}

// Formatting utilities

export function formatRelativeTime(date: Date | string): string {
  const d = ensureDate(date)
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffSeconds = Math.floor(diffMs / 1000)
  const diffMinutes = Math.floor(diffSeconds / 60)
  const diffHours = Math.floor(diffMinutes / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSeconds < 60) {
    return diffSeconds <= 5 ? 'baru saja' : `${diffSeconds} detik lalu`
  }

  if (diffMinutes < 60) {
    return diffMinutes === 1 ? '1 menit lalu' : `${diffMinutes} menit lalu`
  }

  if (diffHours < 24) {
    return diffHours === 1 ? '1 jam lalu' : `${diffHours} jam lalu`
  }

  if (diffDays === 1) {
    return 'Kemarin'
  }

  if (diffDays < 7) {
    return `${diffDays} hari lalu`
  }

  return formatDate(d)
}

export function formatDate(date: Date | string): string {
  const d = ensureDate(date)
  const day = d.getDate().toString().padStart(2, '0')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
  const month = months[d.getMonth()]
  const year = d.getFullYear()
  return `${day} ${month} ${year}`
}

export function formatShortDate(date: Date | string): string {
  const d = ensureDate(date)
  const day = d.getDate().toString().padStart(2, '0')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
  const month = months[d.getMonth()]
  return `${day} ${month}`
}

export function formatDeadlineItem(
  date: Date | string,
  itemType: 'Project' | 'Maintenance',
  itemName: string
): string {
  return `${formatShortDate(date)} — ${itemType} ${itemName}`
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('id-ID').format(num)
}

export function formatPercentage(value: number): string {
  return `${Math.round(value)}%`
}

// Helper to ensure we have a Date object
function ensureDate(date: Date | string | number): Date {
  if (date instanceof Date) return date
  return new Date(date)
}

// Date helper functions

export function isToday(date: Date | string): boolean {
  const d = ensureDate(date)
  const today = new Date()
  return (
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  )
}

export function isPastDate(date: Date | string): boolean {
  const d = ensureDate(date)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const compareDate = new Date(d)
  compareDate.setHours(0, 0, 0, 0)
  return compareDate < today
}

export function isWithinDays(date: Date | string, days: number): boolean {
  const d = ensureDate(date)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const futureDate = new Date(today)
  futureDate.setDate(futureDate.getDate() + days)
  
  const compareDate = new Date(d)
  compareDate.setHours(0, 0, 0, 0)
  
  return compareDate >= today && compareDate <= futureDate
}

export function isCurrentMonth(date: Date | string): boolean {
  const d = ensureDate(date)
  const today = new Date()
  return (
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  )
}

export function isCurrentWeek(date: Date | string): boolean {
  const d = ensureDate(date)
  const today = new Date()
  const startOfWeek = new Date(today)
  startOfWeek.setDate(today.getDate() - today.getDay())
  startOfWeek.setHours(0, 0, 0, 0)
  
  const endOfWeek = new Date(startOfWeek)
  endOfWeek.setDate(startOfWeek.getDate() + 6)
  endOfWeek.setHours(23, 59, 59, 999)
  
  return d >= startOfWeek && d <= endOfWeek
}

export function daysAgo(date: Date | string): number {
  const d = ensureDate(date)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const compareDate = new Date(d)
  compareDate.setHours(0, 0, 0, 0)
  
  const diffTime = today.getTime() - compareDate.getTime()
  return Math.floor(diffTime / (1000 * 60 * 60 * 24))
}

export function startOfMonth(): Date {
  const date = new Date()
  date.setDate(1)
  date.setHours(0, 0, 0, 0)
  return date
}

export function endOfMonth(): Date {
  const date = new Date()
  date.setMonth(date.getMonth() + 1)
  date.setDate(0)
  date.setHours(23, 59, 59, 999)
  return date
}

const STORAGE_PREFIX = 'projekflow_'

// Date fields yang perlu di-convert
const DATE_FIELDS = ['createdAt', 'updatedAt', 'deadline', 'scheduleDate', 'timestamp']

// Recursive function untuk convert date strings ke Date objects
function convertDates(obj: unknown): unknown {
  if (obj === null || obj === undefined) return obj
  
  if (Array.isArray(obj)) {
    return obj.map(item => convertDates(item))
  }
  
  if (typeof obj === 'object') {
    const result: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
      // Check if this is a date field
      if (DATE_FIELDS.includes(key) && typeof value === 'string') {
        result[key] = new Date(value)
      } 
      // Check for our custom date format
      else if (value && typeof value === 'object' && (value as Record<string, unknown>).__type === 'Date') {
        result[key] = new Date((value as Record<string, unknown>).value as string)
      }
      // Recursively process nested objects
      else if (typeof value === 'object') {
        result[key] = convertDates(value)
      } else {
        result[key] = value
      }
    }
    return result
  }
  
  return obj
}

export const storageService = {
  save<T>(key: string, data: T): void {
    try {
      const serialized = JSON.stringify(data, (_, value) => {
        if (value instanceof Date) {
          return { __type: 'Date', value: value.toISOString() }
        }
        return value
      })
      localStorage.setItem(STORAGE_PREFIX + key, serialized)
    } catch (error) {
      console.error('Storage save error:', error)
    }
  },

  load<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(STORAGE_PREFIX + key)
      if (!item) return null
      
      const parsed = JSON.parse(item)
      // Convert all date fields
      return convertDates(parsed) as T
    } catch (error) {
      console.error('Storage load error:', error)
      return null
    }
  },

  remove(key: string): void {
    localStorage.removeItem(STORAGE_PREFIX + key)
  },

  clear(): void {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(STORAGE_PREFIX))
    keys.forEach(k => localStorage.removeItem(k))
  },
}

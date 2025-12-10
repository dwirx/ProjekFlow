const STORAGE_PREFIX = 'projekflow_'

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
      
      return JSON.parse(item, (_, value) => {
        if (value && typeof value === 'object' && value.__type === 'Date') {
          return new Date(value.value)
        }
        return value
      }) as T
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

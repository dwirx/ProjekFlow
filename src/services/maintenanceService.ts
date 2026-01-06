import type { Maintenance, CreateMaintenanceDTO, UpdateMaintenanceDTO } from '../types'
import { MaintenanceStatus } from '../types'
import { validateMaintenance } from '../utils/validators'
import { isPastDate } from '../utils/dateHelpers'

// Helper to ensure we have a Date object
function ensureDate(date: Date | string | number): Date {
  if (date instanceof Date) return date
  return new Date(date)
}

export function createMaintenanceService(maintenance: Maintenance[]) {
  return {
    getAll(): Maintenance[] {
      return maintenance
    },

    getById(id: string): Maintenance | undefined {
      return maintenance.find(m => m.id === id)
    },

    create(data: CreateMaintenanceDTO): { success: true; maintenance: Maintenance } | { success: false; errors: { field: string; message: string }[] } {
      const validation = validateMaintenance(data)
      if (!validation.success) {
        return { success: false, errors: validation.errors }
      }

      const now = new Date()
      const newMaintenance: Maintenance = {
        id: crypto.randomUUID(),
        clientId: data.clientId,
        description: data.description.trim(),
        status: data.status,
        scheduleDate: ensureDate(data.scheduleDate),
        notes: data.notes?.trim(),
        createdAt: now,
        updatedAt: now,
      }

      return { success: true, maintenance: newMaintenance }
    },

    update(id: string, data: UpdateMaintenanceDTO): Maintenance | undefined {
      const existing = maintenance.find(m => m.id === id)
      if (!existing) return undefined

      return {
        ...existing,
        ...data,
        description: data.description?.trim() ?? existing.description,
        scheduleDate: data.scheduleDate ? ensureDate(data.scheduleDate) : existing.scheduleDate,
        updatedAt: new Date(),
      }
    },

    getByStatus(status: MaintenanceStatus): Maintenance[] {
      return maintenance.filter(m => m.status === status)
    },

    getByClient(clientId: string): Maintenance[] {
      return maintenance.filter(m => m.clientId === clientId)
    },

    getActiveMaintenance(): Maintenance[] {
      return maintenance.filter(m => 
        m.status === MaintenanceStatus.Open || 
        m.status === MaintenanceStatus.Ongoing
      )
    },

    isOverdue(m: Maintenance): boolean {
      return isPastDate(m.scheduleDate) && m.status !== MaintenanceStatus.Closed
    },

    getNearestMaintenance(): Maintenance | undefined {
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      const upcoming = maintenance
        .filter(m => {
          const scheduleDate = ensureDate(m.scheduleDate)
          scheduleDate.setHours(0, 0, 0, 0)
          return scheduleDate >= today && m.status !== MaintenanceStatus.Closed
        })
        .sort((a, b) => {
          const dateA = ensureDate(a.scheduleDate)
          const dateB = ensureDate(b.scheduleDate)
          return dateA.getTime() - dateB.getTime()
        })

      return upcoming[0]
    },

    getUpcomingMaintenance(): Maintenance[] {
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      return maintenance
        .filter(m => {
          const scheduleDate = ensureDate(m.scheduleDate)
          scheduleDate.setHours(0, 0, 0, 0)
          return scheduleDate >= today && m.status !== MaintenanceStatus.Closed
        })
        .sort((a, b) => {
          const dateA = ensureDate(a.scheduleDate)
          const dateB = ensureDate(b.scheduleDate)
          return dateA.getTime() - dateB.getTime()
        })
    },

    sortActiveFirst(maintenanceList: Maintenance[]): Maintenance[] {
      return [...maintenanceList].sort((a, b) => {
        const aActive = a.status !== MaintenanceStatus.Closed
        const bActive = b.status !== MaintenanceStatus.Closed
        if (aActive && !bActive) return -1
        if (!aActive && bActive) return 1
        return 0
      })
    },
  }
}

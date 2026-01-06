import type { Activity } from '../types'
import { ActivityAction, EntityType } from '../types'

// Helper to ensure we have a Date object
function ensureDate(date: Date | string | number): Date {
  if (date instanceof Date) return date
  return new Date(date)
}

export function createActivityService(activities: Activity[]) {
  return {
    getAll(): Activity[] {
      return activities
    },

    getRecent(limit: number): Activity[] {
      return [...activities]
        .sort((a, b) => {
          const dateA = ensureDate(a.timestamp)
          const dateB = ensureDate(b.timestamp)
          return dateB.getTime() - dateA.getTime()
        })
        .slice(0, limit)
    },

    createActivity(
      action: ActivityAction,
      entityType: EntityType,
      entityId: string,
      entityName: string,
      userId?: string
    ): Activity {
      return {
        id: crypto.randomUUID(),
        action,
        entityType,
        entityId,
        entityName,
        userId,
        timestamp: new Date(),
      }
    },
  }
}

// Helper function to create activity log entries
export function logActivity(
  action: ActivityAction,
  entityType: EntityType,
  entityId: string,
  entityName: string,
  userId?: string
): Activity {
  return {
    id: crypto.randomUUID(),
    action,
    entityType,
    entityId,
    entityName,
    userId,
    timestamp: new Date(),
  }
}

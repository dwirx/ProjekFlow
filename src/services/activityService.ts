import type { Activity } from '../types'
import { ActivityAction, EntityType } from '../types'

export function createActivityService(activities: Activity[]) {
  return {
    getAll(): Activity[] {
      return activities
    },

    getRecent(limit: number): Activity[] {
      return [...activities]
        .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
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

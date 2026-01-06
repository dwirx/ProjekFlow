import { useActivities } from '../../hooks/useServices'
import Card from '../common/Card'
import { formatRelativeTime } from '../../utils/formatters'
import { ActivityAction, EntityType } from '../../types'

const actionIcons: Record<ActivityAction, string> = {
  [ActivityAction.Created]: '➕',
  [ActivityAction.Updated]: '✏️',
  [ActivityAction.Deleted]: '🗑️',
  [ActivityAction.StatusChanged]: '🔄',
  [ActivityAction.Completed]: '✅',
}

const entityLabels: Record<EntityType, string> = {
  [EntityType.Client]: 'Klien',
  [EntityType.Project]: 'Proyek',
  [EntityType.Maintenance]: 'Maintenance',
}

export default function ActivityFeed() {
  const { getRecent } = useActivities()
  const recentActivities = getRecent(10)

  const getActivityMessage = (action: ActivityAction, entityType: EntityType, entityName: string) => {
    const entity = entityLabels[entityType]
    switch (action) {
      case ActivityAction.Created:
        return `${entity} "${entityName}" dibuat`
      case ActivityAction.Updated:
        return `${entity} "${entityName}" diperbarui`
      case ActivityAction.Deleted:
        return `${entity} "${entityName}" dihapus`
      case ActivityAction.StatusChanged:
        return `Status ${entity} "${entityName}" berubah`
      case ActivityAction.Completed:
        return `${entity} "${entityName}" selesai`
      default:
        return `${entity} "${entityName}" dimodifikasi`
    }
  }

  return (
    <Card title="Aktivitas Terbaru">
      {recentActivities.length > 0 ? (
        <div className="space-y-3">
          {recentActivities.map(activity => (
            <div key={activity.id} className="flex items-start gap-3 py-2">
              <span className="text-lg flex-shrink-0">{actionIcons[activity.action]}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900 break-words">
                  {getActivityMessage(activity.action, activity.entityType, activity.entityName)}
                </p>
                <p className="text-xs text-gray-500">
                  {formatRelativeTime(activity.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center py-4 text-sm">Belum ada aktivitas</p>
      )}
    </Card>
  )
}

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
  [EntityType.Client]: 'Client',
  [EntityType.Project]: 'Project',
  [EntityType.Maintenance]: 'Maintenance',
}

export default function ActivityFeed() {
  const { getRecent } = useActivities()
  const recentActivities = getRecent(10)

  const getActivityMessage = (action: ActivityAction, entityType: EntityType, entityName: string) => {
    const entity = entityLabels[entityType]
    switch (action) {
      case ActivityAction.Created:
        return `${entity} "${entityName}" was created`
      case ActivityAction.Updated:
        return `${entity} "${entityName}" was updated`
      case ActivityAction.Deleted:
        return `${entity} "${entityName}" was deleted`
      case ActivityAction.StatusChanged:
        return `${entity} "${entityName}" status changed`
      case ActivityAction.Completed:
        return `${entity} "${entityName}" was completed`
      default:
        return `${entity} "${entityName}" was modified`
    }
  }

  return (
    <Card title="Recent Activity">
      {recentActivities.length > 0 ? (
        <div className="space-y-3">
          {recentActivities.map(activity => (
            <div key={activity.id} className="flex items-start gap-3 py-2">
              <span className="text-lg">{actionIcons[activity.action]}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900">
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
        <p className="text-gray-500 text-center py-4">No recent activity</p>
      )}
    </Card>
  )
}

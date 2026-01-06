import { useProjects, useMaintenance } from '../../hooks/useServices'
import Card from '../common/Card'
import { formatShortDate } from '../../utils/formatters'
import { isToday, isCurrentWeek, isPastDate } from '../../utils/dateHelpers'

interface DeadlineItem {
  id: string
  date: Date
  type: 'Project' | 'Maintenance'
  name: string
  isOverdue: boolean
}

export default function DeadlineTracker() {
  const { projects, isOverdue: isProjectOverdue } = useProjects()
  const { maintenance, isOverdue: isMaintenanceOverdue } = useMaintenance()

  const deadlineItems: DeadlineItem[] = [
    ...projects
      .filter(p => p.status !== 'completed')
      .map(p => ({
        id: p.id,
        date: p.deadline,
        type: 'Project' as const,
        name: p.name,
        isOverdue: isProjectOverdue(p),
      })),
    ...maintenance
      .filter(m => m.status !== 'closed')
      .map(m => ({
        id: m.id,
        date: m.scheduleDate,
        type: 'Maintenance' as const,
        name: m.description,
        isOverdue: isMaintenanceOverdue(m),
      })),
  ].sort((a, b) => a.date.getTime() - b.date.getTime())

  const overdueItems = deadlineItems.filter(item => item.isOverdue)
  const todayItems = deadlineItems.filter(item => isToday(item.date) && !item.isOverdue)
  const weekItems = deadlineItems.filter(item => 
    isCurrentWeek(item.date) && !isToday(item.date) && !isPastDate(item.date)
  )

  const renderItem = (item: DeadlineItem) => (
    <div 
      key={`${item.type}-${item.id}`}
      className={`flex flex-col sm:flex-row sm:items-center justify-between py-2 px-3 rounded-lg gap-1 sm:gap-3 ${
        item.isOverdue ? 'bg-red-50' : 'bg-gray-50'
      }`}
    >
      <div className="flex items-center gap-2 sm:gap-3">
        <span className={`text-xs sm:text-sm font-medium whitespace-nowrap ${item.isOverdue ? 'text-red-600' : 'text-gray-600'}`}>
          {formatShortDate(item.date)}
        </span>
        <span className="text-xs px-2 py-0.5 bg-gray-200 text-gray-600 rounded">
          {item.type === 'Project' ? 'Proyek' : 'Maint'}
        </span>
      </div>
      <span className="text-sm text-gray-900 truncate">{item.name}</span>
    </div>
  )

  return (
    <Card title="Deadline Tracker">
      <div className="space-y-4">
        {overdueItems.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-red-600 mb-2">⚠️ Terlambat</h4>
            <div className="space-y-2">
              {overdueItems.slice(0, 3).map(renderItem)}
            </div>
          </div>
        )}

        {todayItems.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">📅 Hari Ini</h4>
            <div className="space-y-2">
              {todayItems.map(renderItem)}
            </div>
          </div>
        )}

        {weekItems.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">📆 Minggu Ini</h4>
            <div className="space-y-2">
              {weekItems.slice(0, 5).map(renderItem)}
            </div>
          </div>
        )}

        {deadlineItems.length === 0 && (
          <p className="text-gray-500 text-center py-4">Tidak ada deadline mendatang</p>
        )}
      </div>
    </Card>
  )
}

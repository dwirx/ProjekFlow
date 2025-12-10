import { useMaintenance, useClients } from '../../hooks/useServices'
import Card from '../common/Card'
import StatusBadge from '../common/StatusBadge'
import { formatShortDate } from '../../utils/formatters'
import { Link } from 'react-router-dom'

export default function MaintenanceSummary() {
  const { getActiveMaintenance, getNearestMaintenance } = useMaintenance()
  const { getById: getClient } = useClients()

  const activeMaintenance = getActiveMaintenance()
  const nearestMaintenance = getNearestMaintenance()

  return (
    <Card title="Maintenance Summary" actions={
      <Link to="/maintenance" className="text-sm text-primary-600 hover:text-primary-700">
        View All
      </Link>
    }>
      <div className="space-y-4">
        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <span className="text-gray-600">Active Maintenance</span>
          <span className="text-xl font-bold text-gray-900">{activeMaintenance.length}</span>
        </div>

        {nearestMaintenance && (
          <div className="py-3 border-b border-gray-100">
            <span className="text-gray-600 block mb-2">Next Scheduled</span>
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-gray-900">{nearestMaintenance.description}</p>
                  <p className="text-sm text-gray-500">
                    {getClient(nearestMaintenance.clientId)?.name || 'Unknown Client'}
                  </p>
                </div>
                <span className="text-sm font-medium text-blue-600">
                  {formatShortDate(nearestMaintenance.scheduleDate)}
                </span>
              </div>
            </div>
          </div>
        )}

        {activeMaintenance.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Active Items</h4>
            <div className="space-y-2">
              {activeMaintenance.slice(0, 3).map(m => (
                <div key={m.id} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-900 truncate max-w-[200px]">{m.description}</span>
                  <StatusBadge status={m.status} size="sm" />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeMaintenance.length === 0 && (
          <p className="text-gray-500 text-center py-4">No active maintenance</p>
        )}
      </div>
    </Card>
  )
}

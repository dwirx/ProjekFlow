import { useClients } from '../../hooks/useServices'
import Card from '../common/Card'
import { Link } from 'react-router-dom'

export default function ClientOverview() {
  const { getMostActiveClients, getNewClientsThisMonth, getInactiveClients } = useClients()

  const activeClients = getMostActiveClients(3)
  const newClients = getNewClientsThisMonth()
  const inactiveClients = getInactiveClients(90)

  return (
    <Card title="Client Overview" actions={
      <Link to="/clients" className="text-sm text-primary-600 hover:text-primary-700">
        View All
      </Link>
    }>
      <div className="space-y-4">
        {activeClients.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">🏆 Most Active</h4>
            <div className="space-y-2">
              {activeClients.map(client => (
                <div key={client.id} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg">
                  <Link 
                    to={`/clients/${client.id}`}
                    className="text-sm font-medium text-gray-900 hover:text-primary-600"
                  >
                    {client.name}
                  </Link>
                  <span className="text-xs text-gray-500">{client.projectCount} projects</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {newClients.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">✨ New This Month</h4>
            <div className="space-y-2">
              {newClients.slice(0, 3).map(client => (
                <div key={client.id} className="py-2 px-3 bg-green-50 rounded-lg">
                  <span className="text-sm text-gray-900">{client.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {inactiveClients.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">💤 Inactive (90+ days)</h4>
            <div className="space-y-2">
              {inactiveClients.slice(0, 3).map(client => (
                <div key={client.id} className="py-2 px-3 bg-yellow-50 rounded-lg">
                  <span className="text-sm text-gray-900">{client.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeClients.length === 0 && newClients.length === 0 && (
          <p className="text-gray-500 text-center py-4">No clients yet</p>
        )}
      </div>
    </Card>
  )
}

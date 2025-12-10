import { useParams, Link, useNavigate } from 'react-router-dom'
import { useClients, useProjects } from '../hooks/useServices'
import Card from '../components/common/Card'
import StatusBadge from '../components/common/StatusBadge'
import ProgressBar from '../components/common/ProgressBar'
import Button from '../components/common/Button'
import { formatCurrency, formatDate } from '../utils/formatters'

export default function ClientDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getById, getClientProjects, getClientMaintenance, getClientRevenue, deleteClient } = useClients()
  const { isAtRisk } = useProjects()

  const client = id ? getById(id) : undefined
  const projects = id ? getClientProjects(id) : []
  const maintenance = id ? getClientMaintenance(id) : []
  const revenue = id ? getClientRevenue(id) : 0

  if (!client) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-4">Client not found</p>
        <Link to="/clients">
          <Button variant="secondary">Back to Clients</Button>
        </Link>
      </div>
    )
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this client?')) {
      deleteClient(client.id)
      navigate('/clients')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <Link to="/clients" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-block">
            ← Back to Clients
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">{client.name}</h1>
          <p className="text-gray-600">{client.email}</p>
        </div>
        <Button variant="danger" onClick={handleDelete}>Delete Client</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Client Information">
          <dl className="space-y-3">
            <div>
              <dt className="text-sm text-gray-500">Email</dt>
              <dd className="text-gray-900">{client.email}</dd>
            </div>
            {client.phone && (
              <div>
                <dt className="text-sm text-gray-500">Phone</dt>
                <dd className="text-gray-900">{client.phone}</dd>
              </div>
            )}
            {client.company && (
              <div>
                <dt className="text-sm text-gray-500">Company</dt>
                <dd className="text-gray-900">{client.company}</dd>
              </div>
            )}
            {client.address && (
              <div>
                <dt className="text-sm text-gray-500">Address</dt>
                <dd className="text-gray-900">{client.address}</dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-gray-500">Client Since</dt>
              <dd className="text-gray-900">{formatDate(client.createdAt)}</dd>
            </div>
          </dl>
        </Card>

        <Card title="Revenue">
          <div className="text-center py-4">
            <p className="text-3xl font-bold text-primary-600">{formatCurrency(revenue)}</p>
            <p className="text-sm text-gray-500 mt-1">Total from {projects.filter(p => p.status === 'completed').length} completed projects</p>
          </div>
        </Card>

        <Card title="Summary">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Projects</span>
              <span className="font-medium">{projects.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Active Projects</span>
              <span className="font-medium">{projects.filter(p => p.status !== 'completed').length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Maintenance</span>
              <span className="font-medium">{maintenance.length}</span>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Projects">
        {projects.length > 0 ? (
          <div className="space-y-3">
            {projects.map(project => (
              <div key={project.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <Link 
                    to={`/projects/${project.id}`}
                    className="font-medium text-gray-900 hover:text-primary-600"
                  >
                    {project.name}
                  </Link>
                  <div className="flex items-center gap-2">
                    {isAtRisk(project) && <StatusBadge status="at_risk" size="sm" />}
                    <StatusBadge status={project.status} size="sm" />
                  </div>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-500 mb-2">
                  <span>{formatCurrency(project.price)}</span>
                  <span>Due: {formatDate(project.deadline)}</span>
                </div>
                <ProgressBar value={project.progress} size="sm" />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">No projects yet</p>
        )}
      </Card>

      {maintenance.length > 0 && (
        <Card title="Maintenance History">
          <div className="space-y-3">
            {maintenance.map(m => (
              <div key={m.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-900">{m.description}</span>
                <StatusBadge status={m.status} size="sm" />
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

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
        <p className="text-gray-500 mb-4">Klien tidak ditemukan</p>
        <Link to="/clients">
          <Button variant="secondary">Kembali ke Klien</Button>
        </Link>
      </div>
    )
  }

  const handleDelete = () => {
    if (confirm('Yakin ingin menghapus klien ini?')) {
      deleteClient(client.id)
      navigate('/clients')
    }
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <Link to="/clients" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-block">
            ← Kembali ke Klien
          </Link>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">{client.name}</h1>
          <p className="text-gray-600 text-sm md:text-base">{client.email}</p>
        </div>
        <Button variant="danger" onClick={handleDelete} className="w-full sm:w-auto">
          🗑️ Hapus Klien
        </Button>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <Card title="Informasi Klien">
          <dl className="space-y-3">
            <div>
              <dt className="text-sm text-gray-500">Email</dt>
              <dd className="text-gray-900 break-all">{client.email}</dd>
            </div>
            {client.phone && (
              <div>
                <dt className="text-sm text-gray-500">Telepon</dt>
                <dd className="text-gray-900">{client.phone}</dd>
              </div>
            )}
            {client.company && (
              <div>
                <dt className="text-sm text-gray-500">Perusahaan</dt>
                <dd className="text-gray-900">{client.company}</dd>
              </div>
            )}
            {client.address && (
              <div>
                <dt className="text-sm text-gray-500">Alamat</dt>
                <dd className="text-gray-900">{client.address}</dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-gray-500">Klien Sejak</dt>
              <dd className="text-gray-900">{formatDate(client.createdAt)}</dd>
            </div>
          </dl>
        </Card>

        <Card title="Revenue">
          <div className="text-center py-4">
            <p className="text-2xl md:text-3xl font-bold text-primary-600">{formatCurrency(revenue)}</p>
            <p className="text-sm text-gray-500 mt-1">
              Total dari {projects.filter(p => p.status === 'completed').length} proyek selesai
            </p>
          </div>
        </Card>

        <Card title="Ringkasan">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Proyek</span>
              <span className="font-medium">{projects.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Proyek Aktif</span>
              <span className="font-medium">{projects.filter(p => p.status !== 'completed').length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Maintenance</span>
              <span className="font-medium">{maintenance.length}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Projects */}
      <Card title="Proyek">
        {projects.length > 0 ? (
          <div className="space-y-3">
            {projects.map(project => (
              <div key={project.id} className="p-3 md:p-4 bg-gray-50 rounded-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-2">
                  <Link 
                    to={`/projects/${project.id}`}
                    className="font-medium text-gray-900 hover:text-primary-600"
                  >
                    {project.name}
                  </Link>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {isAtRisk(project) && <StatusBadge status="at_risk" size="sm" />}
                    <StatusBadge status={project.status} size="sm" />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-sm text-gray-500 mb-2 gap-1">
                  <span>{formatCurrency(project.price)}</span>
                  <span>Deadline: {formatDate(project.deadline)}</span>
                </div>
                <ProgressBar value={project.progress} size="sm" />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">Belum ada proyek</p>
        )}
      </Card>

      {/* Maintenance */}
      {maintenance.length > 0 && (
        <Card title="Riwayat Maintenance">
          <div className="space-y-3">
            {maintenance.map(m => (
              <div key={m.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 p-3 bg-gray-50 rounded-lg">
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

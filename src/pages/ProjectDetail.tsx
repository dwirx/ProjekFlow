import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useProjects, useClients } from '../hooks/useServices'
import Card from '../components/common/Card'
import StatusBadge from '../components/common/StatusBadge'
import ProgressBar from '../components/common/ProgressBar'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import { formatCurrency, formatDate } from '../utils/formatters'

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getById, updateProject, deleteProject, markComplete, isAtRisk, isApproachingDeadline } = useProjects()
  const { getById: getClient } = useClients()

  const project = id ? getById(id) : undefined
  const client = project ? getClient(project.clientId) : undefined

  const [newProgress, setNewProgress] = useState(project?.progress || 0)

  if (!project) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-4">Proyek tidak ditemukan</p>
        <Link to="/projects">
          <Button variant="secondary">Kembali ke Proyek</Button>
        </Link>
      </div>
    )
  }

  const handleDelete = () => {
    if (confirm('Yakin ingin menghapus proyek ini?')) {
      deleteProject(project.id)
      navigate('/projects')
    }
  }

  const handleUpdateProgress = () => {
    updateProject(project.id, { progress: newProgress })
  }

  const handleMarkComplete = () => {
    markComplete(project)
  }

  const atRisk = isAtRisk(project)
  const approaching = isApproachingDeadline(project)

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div>
          <Link to="/projects" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-block">
            ← Kembali ke Proyek
          </Link>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">{project.name}</h1>
            {atRisk && <StatusBadge status="at_risk" size="sm" />}
            {approaching && !atRisk && (
              <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">Segera</span>
            )}
            <StatusBadge status={project.status} size="sm" />
          </div>
          {client && (
            <Link to={`/clients/${client.id}`} className="text-gray-600 hover:text-primary-600 text-sm md:text-base">
              {client.name}
            </Link>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          {project.status !== 'completed' && (
            <Button onClick={handleMarkComplete} className="w-full sm:w-auto">
              ✅ Tandai Selesai
            </Button>
          )}
          <Button variant="danger" onClick={handleDelete} className="w-full sm:w-auto">
            🗑️ Hapus
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <Card title="Detail Proyek" className="lg:col-span-2">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-gray-500">Harga</dt>
              <dd className="text-lg md:text-xl font-bold text-primary-600">{formatCurrency(project.price)}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Deadline</dt>
              <dd className={`text-base md:text-lg font-medium ${atRisk ? 'text-red-600' : 'text-gray-900'}`}>
                {formatDate(project.deadline)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Status</dt>
              <dd><StatusBadge status={project.status} /></dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Dibuat</dt>
              <dd className="text-gray-900">{formatDate(project.createdAt)}</dd>
            </div>
          </dl>
          {project.notes && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <dt className="text-sm text-gray-500 mb-1">Catatan</dt>
              <dd className="text-gray-900">{project.notes}</dd>
            </div>
          )}
        </Card>

        <Card title="Progress">
          <div className="space-y-4">
            <div className="text-center py-4">
              <p className="text-3xl md:text-4xl font-bold text-primary-600">{project.progress}%</p>
              <p className="text-sm text-gray-500">Selesai</p>
            </div>
            <ProgressBar value={project.progress} size="lg" />
            
            {project.status !== 'completed' && (
              <div className="pt-4 border-t border-gray-100">
                <label className="text-sm text-gray-600 block mb-2">Update Progress</label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    value={newProgress}
                    onChange={e => setNewProgress(Number(e.target.value))}
                    className="flex-1"
                  />
                  <Button onClick={handleUpdateProgress}>Update</Button>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

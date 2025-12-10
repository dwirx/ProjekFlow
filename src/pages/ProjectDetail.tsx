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
        <p className="text-gray-500 mb-4">Project not found</p>
        <Link to="/projects">
          <Button variant="secondary">Back to Projects</Button>
        </Link>
      </div>
    )
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this project?')) {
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
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <Link to="/projects" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-block">
            ← Back to Projects
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
            {atRisk && <StatusBadge status="at_risk" />}
            {approaching && !atRisk && (
              <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">Due Soon</span>
            )}
            <StatusBadge status={project.status} />
          </div>
          {client && (
            <Link to={`/clients/${client.id}`} className="text-gray-600 hover:text-primary-600">
              {client.name}
            </Link>
          )}
        </div>
        <div className="flex gap-2">
          {project.status !== 'completed' && (
            <Button onClick={handleMarkComplete}>Mark Complete</Button>
          )}
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Project Details" className="lg:col-span-2">
          <dl className="grid grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-gray-500">Price</dt>
              <dd className="text-xl font-bold text-primary-600">{formatCurrency(project.price)}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Deadline</dt>
              <dd className={`text-lg font-medium ${atRisk ? 'text-red-600' : 'text-gray-900'}`}>
                {formatDate(project.deadline)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Status</dt>
              <dd><StatusBadge status={project.status} /></dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Created</dt>
              <dd className="text-gray-900">{formatDate(project.createdAt)}</dd>
            </div>
          </dl>
          {project.notes && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <dt className="text-sm text-gray-500 mb-1">Notes</dt>
              <dd className="text-gray-900">{project.notes}</dd>
            </div>
          )}
        </Card>

        <Card title="Progress">
          <div className="space-y-4">
            <div className="text-center py-4">
              <p className="text-4xl font-bold text-primary-600">{project.progress}%</p>
              <p className="text-sm text-gray-500">Complete</p>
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

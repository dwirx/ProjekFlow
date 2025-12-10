import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useProjects, useClients } from '../hooks/useServices'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import ProjectForm from '../components/forms/ProjectForm'
import StatusBadge from '../components/common/StatusBadge'
import ProgressBar from '../components/common/ProgressBar'
import Select from '../components/common/Select'
import { formatCurrency, formatDate } from '../utils/formatters'
import { ProjectStatus } from '../types'

export default function Projects() {
  const [showModal, setShowModal] = useState(false)
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [clientFilter, setClientFilter] = useState<string>('')
  const [sortByRevenue, setSortByRevenue] = useState(false)

  const { projects, addProject, deleteProject, filterProjects, sortByRevenue: sortFn, isAtRisk } = useProjects()
  const { clients, getById: getClient } = useClients()

  const handleAddProject = (data: Parameters<typeof addProject>[0]) => {
    const result = addProject(data)
    if (result.success) {
      setShowModal(false)
    }
    return result
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      deleteProject(id)
    }
  }

  let filteredProjects = filterProjects(
    statusFilter as ProjectStatus || undefined,
    clientFilter || undefined
  )

  if (sortByRevenue) {
    filteredProjects = sortFn(filteredProjects)
  }

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: ProjectStatus.Planning, label: 'Planning' },
    { value: ProjectStatus.InProgress, label: 'In Progress' },
    { value: ProjectStatus.Review, label: 'Review' },
    { value: ProjectStatus.Completed, label: 'Completed' },
    { value: ProjectStatus.OnHold, label: 'On Hold' },
  ]

  const clientOptions = [
    { value: '', label: 'All Clients' },
    ...clients.map(c => ({ value: c.id, label: c.name }))
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
        <Button icon="➕" onClick={() => setShowModal(true)}>
          Add Project
        </Button>
      </div>

      <div className="flex gap-4 items-center">
        <Select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          options={statusOptions}
          className="w-40"
        />
        <Select
          value={clientFilter}
          onChange={e => setClientFilter(e.target.value)}
          options={clientOptions}
          className="w-48"
        />
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={sortByRevenue}
            onChange={e => setSortByRevenue(e.target.checked)}
            className="rounded border-gray-300"
          />
          Sort by Revenue
        </label>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid gap-4">
          {filteredProjects.map(project => {
            const client = getClient(project.clientId)
            const atRisk = isAtRisk(project)

            return (
              <div key={project.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <Link 
                      to={`/projects/${project.id}`}
                      className="text-lg font-medium text-gray-900 hover:text-primary-600"
                    >
                      {project.name}
                    </Link>
                    <p className="text-sm text-gray-500">
                      {client?.name || 'Unknown Client'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {atRisk && <StatusBadge status="at_risk" />}
                    <StatusBadge status={project.status} />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-gray-500">Price:</span>
                    <span className="ml-2 font-medium">{formatCurrency(project.price)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Deadline:</span>
                    <span className="ml-2">{formatDate(project.deadline)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Progress:</span>
                    <span className="ml-2">{project.progress}%</span>
                  </div>
                </div>
                <ProgressBar value={project.progress} />
                <div className="flex justify-end mt-4">
                  <Button 
                    variant="danger" 
                    size="sm"
                    onClick={() => handleDelete(project.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <p className="text-gray-500 mb-4">
            {projects.length === 0 ? 'No projects yet' : 'No projects match your filters'}
          </p>
          {projects.length === 0 && (
            <Button icon="➕" onClick={() => setShowModal(true)}>
              Add Your First Project
            </Button>
          )}
        </div>
      )}

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Project"
        size="lg"
      >
        <ProjectForm
          clients={clients}
          onSubmit={handleAddProject}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </div>
  )
}

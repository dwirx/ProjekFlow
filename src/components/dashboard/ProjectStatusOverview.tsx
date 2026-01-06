import { useProjects, useClients } from '../../hooks/useServices'
import Card from '../common/Card'
import ProgressBar from '../common/ProgressBar'
import StatusBadge from '../common/StatusBadge'
import { Link } from 'react-router-dom'

export default function ProjectStatusOverview() {
  const { projects, isAtRisk, isApproachingDeadline } = useProjects()
  const { getById: getClient } = useClients()

  const activeProjects = projects
    .filter(p => p.status !== 'completed')
    .slice(0, 5)

  if (activeProjects.length === 0) {
    return (
      <Card title="Status Proyek">
        <p className="text-gray-500 text-center py-4">Tidak ada proyek aktif</p>
      </Card>
    )
  }

  return (
    <Card title="Status Proyek" actions={
      <Link to="/projects" className="text-sm text-primary-600 hover:text-primary-700">
        Lihat Semua
      </Link>
    }>
      <div className="space-y-3 md:space-y-4">
        {activeProjects.map(project => {
          const client = getClient(project.clientId)
          const atRisk = isAtRisk(project)
          const approaching = isApproachingDeadline(project)

          return (
            <div key={project.id} className="p-3 md:p-4 bg-gray-50 rounded-lg">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-2">
                <div className="flex-1 min-w-0">
                  <Link 
                    to={`/projects/${project.id}`}
                    className="font-medium text-gray-900 hover:text-primary-600 block truncate"
                  >
                    {project.name}
                  </Link>
                  <p className="text-sm text-gray-500 truncate">{client?.name || 'Klien Tidak Diketahui'}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {atRisk && <StatusBadge status="at_risk" size="sm" />}
                  {approaching && !atRisk && (
                    <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full">
                      Segera
                    </span>
                  )}
                  <StatusBadge status={project.status} size="sm" />
                </div>
              </div>
              <ProgressBar value={project.progress} size="sm" />
            </div>
          )
        })}
      </div>
    </Card>
  )
}

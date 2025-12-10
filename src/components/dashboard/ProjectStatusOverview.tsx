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
      <Card title="Project Status">
        <p className="text-gray-500 text-center py-4">No active projects</p>
      </Card>
    )
  }

  return (
    <Card title="Project Status" actions={
      <Link to="/projects" className="text-sm text-primary-600 hover:text-primary-700">
        View All
      </Link>
    }>
      <div className="space-y-4">
        {activeProjects.map(project => {
          const client = getClient(project.clientId)
          const atRisk = isAtRisk(project)
          const approaching = isApproachingDeadline(project)

          return (
            <div key={project.id} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <Link 
                    to={`/projects/${project.id}`}
                    className="font-medium text-gray-900 hover:text-primary-600"
                  >
                    {project.name}
                  </Link>
                  <p className="text-sm text-gray-500">{client?.name || 'Unknown Client'}</p>
                </div>
                <div className="flex items-center gap-2">
                  {atRisk && <StatusBadge status="at_risk" size="sm" />}
                  {approaching && !atRisk && (
                    <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full">
                      Due Soon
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

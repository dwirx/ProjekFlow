import { ProjectStatus, MaintenanceStatus } from '../../types'

type Status = ProjectStatus | MaintenanceStatus | 'at_risk'

interface StatusBadgeProps {
  status: Status
  size?: 'sm' | 'md'
}

const statusConfig: Record<Status, { label: string; className: string }> = {
  [ProjectStatus.Planning]: { 
    label: 'Planning', 
    className: 'bg-gray-100 text-gray-700' 
  },
  [ProjectStatus.InProgress]: { 
    label: 'In Progress', 
    className: 'bg-blue-100 text-blue-700' 
  },
  [ProjectStatus.Review]: { 
    label: 'Review', 
    className: 'bg-purple-100 text-purple-700' 
  },
  [ProjectStatus.Completed]: { 
    label: 'Completed', 
    className: 'bg-green-100 text-green-700' 
  },
  [ProjectStatus.OnHold]: { 
    label: 'On Hold', 
    className: 'bg-yellow-100 text-yellow-700' 
  },
  [MaintenanceStatus.Open]: { 
    label: 'Open', 
    className: 'bg-blue-100 text-blue-700' 
  },
  [MaintenanceStatus.Ongoing]: { 
    label: 'Ongoing', 
    className: 'bg-yellow-100 text-yellow-700' 
  },
  [MaintenanceStatus.Closed]: { 
    label: 'Closed', 
    className: 'bg-gray-100 text-gray-700' 
  },
  'at_risk': { 
    label: 'At Risk', 
    className: 'bg-red-100 text-red-700' 
  },
}

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status]
  
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
  }

  return (
    <span className={`inline-flex items-center font-medium rounded-full ${config.className} ${sizeClasses[size]}`}>
      {config.label}
    </span>
  )
}

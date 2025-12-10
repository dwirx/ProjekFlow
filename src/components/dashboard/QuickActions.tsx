import { Link } from 'react-router-dom'
import Button from '../common/Button'

interface QuickActionsProps {
  onAddProject?: () => void
  onAddClient?: () => void
  onAddMaintenance?: () => void
}

export default function QuickActions({ 
  onAddProject, 
  onAddClient, 
  onAddMaintenance 
}: QuickActionsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="font-semibold text-gray-800 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        <Button 
          variant="primary" 
          icon="➕" 
          onClick={onAddProject}
          className="justify-start"
        >
          New Project
        </Button>
        <Button 
          variant="secondary" 
          icon="👤" 
          onClick={onAddClient}
          className="justify-start"
        >
          Add Client
        </Button>
        <Button 
          variant="secondary" 
          icon="🔧" 
          onClick={onAddMaintenance}
          className="justify-start"
        >
          Add Maintenance
        </Button>
        <Link to="/projects">
          <Button 
            variant="ghost" 
            icon="📋"
            className="w-full justify-start"
          >
            View Projects
          </Button>
        </Link>
      </div>
    </div>
  )
}

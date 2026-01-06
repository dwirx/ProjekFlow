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
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-6">
      <h3 className="font-semibold text-gray-800 mb-4">Aksi Cepat</h3>
      <div className="grid grid-cols-2 gap-2 md:gap-3">
        <Button 
          variant="primary" 
          icon="➕" 
          onClick={onAddProject}
          className="justify-center text-xs md:text-sm"
          size="sm"
        >
          Proyek Baru
        </Button>
        <Button 
          variant="secondary" 
          icon="👤" 
          onClick={onAddClient}
          className="justify-center text-xs md:text-sm"
          size="sm"
        >
          Tambah Klien
        </Button>
        <Button 
          variant="secondary" 
          icon="🔧" 
          onClick={onAddMaintenance}
          className="justify-center text-xs md:text-sm"
          size="sm"
        >
          Maintenance
        </Button>
        <Link to="/projects" className="contents">
          <Button 
            variant="ghost" 
            icon="📋"
            className="justify-center text-xs md:text-sm"
            size="sm"
          >
            Lihat Proyek
          </Button>
        </Link>
      </div>
    </div>
  )
}

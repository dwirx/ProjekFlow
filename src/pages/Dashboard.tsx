import { useState } from 'react'
import StatCards from '../components/dashboard/StatCards'
import ProjectStatusOverview from '../components/dashboard/ProjectStatusOverview'
import DeadlineTracker from '../components/dashboard/DeadlineTracker'
import RevenueStats from '../components/dashboard/RevenueStats'
import ClientOverview from '../components/dashboard/ClientOverview'
import MaintenanceSummary from '../components/dashboard/MaintenanceSummary'
import ActivityFeed from '../components/dashboard/ActivityFeed'
import QuickActions from '../components/dashboard/QuickActions'
import Modal from '../components/common/Modal'
import ClientForm from '../components/forms/ClientForm'
import ProjectForm from '../components/forms/ProjectForm'
import MaintenanceForm from '../components/forms/MaintenanceForm'
import { useClients, useProjects, useMaintenance } from '../hooks/useServices'

type ModalType = 'client' | 'project' | 'maintenance' | null

export default function Dashboard() {
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const { clients, addClient } = useClients()
  const { addProject } = useProjects()
  const { addMaintenance } = useMaintenance()

  const handleAddClient = (data: Parameters<typeof addClient>[0]) => {
    const result = addClient(data)
    if (result.success) {
      setActiveModal(null)
    }
    return result
  }

  const handleAddProject = (data: Parameters<typeof addProject>[0]) => {
    const result = addProject(data)
    if (result.success) {
      setActiveModal(null)
    }
    return result
  }

  const handleAddMaintenance = (data: Parameters<typeof addMaintenance>[0]) => {
    const result = addMaintenance(data)
    if (result.success) {
      setActiveModal(null)
    }
    return result
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">Dashboard</h1>
      </div>

      {/* Stat Cards */}
      <StatCards />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
        <div className="xl:col-span-2 space-y-4 md:space-y-6">
          <ProjectStatusOverview />
          <DeadlineTracker />
        </div>
        <div className="space-y-4 md:space-y-6">
          <QuickActions
            onAddClient={() => setActiveModal('client')}
            onAddProject={() => setActiveModal('project')}
            onAddMaintenance={() => setActiveModal('maintenance')}
          />
          <RevenueStats />
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        <ClientOverview />
        <MaintenanceSummary />
        <ActivityFeed />
      </div>

      {/* Modals */}
      <Modal
        isOpen={activeModal === 'client'}
        onClose={() => setActiveModal(null)}
        title="Tambah Klien Baru"
      >
        <ClientForm
          onSubmit={handleAddClient}
          onCancel={() => setActiveModal(null)}
        />
      </Modal>

      <Modal
        isOpen={activeModal === 'project'}
        onClose={() => setActiveModal(null)}
        title="Tambah Proyek Baru"
      >
        <ProjectForm
          clients={clients}
          onSubmit={handleAddProject}
          onCancel={() => setActiveModal(null)}
        />
      </Modal>

      <Modal
        isOpen={activeModal === 'maintenance'}
        onClose={() => setActiveModal(null)}
        title="Tambah Maintenance Baru"
      >
        <MaintenanceForm
          clients={clients}
          onSubmit={handleAddMaintenance}
          onCancel={() => setActiveModal(null)}
        />
      </Modal>
    </div>
  )
}

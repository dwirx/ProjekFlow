import { useState } from 'react'
import { useMaintenance, useClients } from '../hooks/useServices'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import MaintenanceForm from '../components/forms/MaintenanceForm'
import Select from '../components/common/Select'
import { formatDate } from '../utils/formatters'
import { MaintenanceStatus } from '../types'

export default function Maintenance() {
  const [showModal, setShowModal] = useState(false)
  const [statusFilter, setStatusFilter] = useState<string>('')

  const { maintenance, addMaintenance, deleteMaintenance, updateMaintenance, sortActiveFirst } = useMaintenance()
  const { clients, getById: getClient } = useClients()

  const handleAddMaintenance = (data: Parameters<typeof addMaintenance>[0]) => {
    const result = addMaintenance(data)
    if (result.success) {
      setShowModal(false)
    }
    return result
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this maintenance?')) {
      deleteMaintenance(id)
    }
  }

  const handleStatusChange = (id: string, status: MaintenanceStatus) => {
    updateMaintenance(id, { status })
  }

  let filteredMaintenance = statusFilter
    ? maintenance.filter(m => m.status === statusFilter)
    : maintenance

  filteredMaintenance = sortActiveFirst(filteredMaintenance)

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: MaintenanceStatus.Open, label: 'Open' },
    { value: MaintenanceStatus.Ongoing, label: 'Ongoing' },
    { value: MaintenanceStatus.Closed, label: 'Closed' },
  ]

  const statusChangeOptions = [
    { value: MaintenanceStatus.Open, label: 'Open' },
    { value: MaintenanceStatus.Ongoing, label: 'Ongoing' },
    { value: MaintenanceStatus.Closed, label: 'Closed' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Maintenance</h1>
        <Button icon="➕" onClick={() => setShowModal(true)}>
          Add Maintenance
        </Button>
      </div>

      <div className="flex gap-4 items-center">
        <Select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          options={statusOptions}
          className="w-40"
        />
      </div>

      {filteredMaintenance.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Description</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Client</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Schedule</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Status</th>
                <th className="text-right px-6 py-3 text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredMaintenance.map(m => {
                const client = getClient(m.clientId)
                return (
                  <tr key={m.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className="font-medium text-gray-900">{m.description}</span>
                      {m.notes && (
                        <p className="text-sm text-gray-500 mt-1">{m.notes}</p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{client?.name || 'Unknown'}</td>
                    <td className="px-6 py-4 text-gray-600">{formatDate(m.scheduleDate)}</td>
                    <td className="px-6 py-4">
                      <Select
                        value={m.status}
                        onChange={e => handleStatusChange(m.id, e.target.value as MaintenanceStatus)}
                        options={statusChangeOptions}
                        className="w-32"
                      />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button 
                        variant="danger" 
                        size="sm"
                        onClick={() => handleDelete(m.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <p className="text-gray-500 mb-4">
            {maintenance.length === 0 ? 'No maintenance records yet' : 'No maintenance matches your filter'}
          </p>
          {maintenance.length === 0 && (
            <Button icon="➕" onClick={() => setShowModal(true)}>
              Add Your First Maintenance
            </Button>
          )}
        </div>
      )}

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Maintenance"
      >
        <MaintenanceForm
          clients={clients}
          onSubmit={handleAddMaintenance}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </div>
  )
}

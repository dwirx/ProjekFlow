import { useState } from 'react'
import { useMaintenance, useClients } from '../hooks/useServices'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import MaintenanceForm from '../components/forms/MaintenanceForm'
import Select from '../components/common/Select'
import StatusBadge from '../components/common/StatusBadge'
import { formatDate } from '../utils/formatters'
import { MaintenanceStatus, Maintenance as MaintenanceType } from '../types'

export default function Maintenance() {
  const [showModal, setShowModal] = useState(false)
  const [editingMaintenance, setEditingMaintenance] = useState<MaintenanceType | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>('')

  const { maintenance, addMaintenance, updateMaintenance, deleteMaintenance, sortActiveFirst } = useMaintenance()
  const { clients, getById: getClient } = useClients()

  const handleAddMaintenance = (data: Parameters<typeof addMaintenance>[0]) => {
    const result = addMaintenance(data)
    if (result.success) {
      setShowModal(false)
    }
    return result
  }

  const handleEditMaintenance = (data: Parameters<typeof addMaintenance>[0]) => {
    if (!editingMaintenance) return { success: false, errors: [] }
    const updated = updateMaintenance(editingMaintenance.id, data)
    if (updated) {
      setEditingMaintenance(null)
      return { success: true }
    }
    return { success: false, errors: [] }
  }

  const handleDelete = (id: string) => {
    if (confirm('Yakin ingin menghapus maintenance ini?')) {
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
    { value: '', label: 'Semua Status' },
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
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">Maintenance</h1>
        <Button icon="➕" onClick={() => setShowModal(true)} className="w-full sm:w-auto">
          Tambah Maintenance
        </Button>
      </div>

      {/* Filter */}
      <div className="flex gap-4 items-center">
        <Select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          options={statusOptions}
          className="w-full sm:w-40"
        />
      </div>

      {filteredMaintenance.length > 0 ? (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Deskripsi</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Klien</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Jadwal</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-gray-600">Aksi</th>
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
                      <td className="px-6 py-4 text-right space-x-2">
                        <Button 
                          variant="secondary" 
                          size="sm"
                          onClick={() => setEditingMaintenance(m)}
                        >
                          Edit
                        </Button>
                        <Button 
                          variant="danger" 
                          size="sm"
                          onClick={() => handleDelete(m.id)}
                        >
                          Hapus
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {filteredMaintenance.map(m => {
              const client = getClient(m.clientId)
              return (
                <div key={m.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900">{m.description}</p>
                      <p className="text-sm text-gray-500">{client?.name || 'Unknown'}</p>
                    </div>
                    <StatusBadge status={m.status} size="sm" />
                  </div>
                  
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Jadwal:</span>
                      <span className="text-gray-900">{formatDate(m.scheduleDate)}</span>
                    </div>
                    {m.notes && (
                      <p className="text-gray-500 text-xs">{m.notes}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Select
                      value={m.status}
                      onChange={e => handleStatusChange(m.id, e.target.value as MaintenanceStatus)}
                      options={statusChangeOptions}
                      className="w-full"
                    />
                    <div className="flex gap-2">
                      <Button 
                        variant="secondary" 
                        size="sm"
                        onClick={() => setEditingMaintenance(m)}
                        className="flex-1"
                      >
                        ✏️ Edit
                      </Button>
                      <Button 
                        variant="danger" 
                        size="sm"
                        onClick={() => handleDelete(m.id)}
                        className="flex-1"
                      >
                        🗑️ Hapus
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 md:p-12 text-center">
          <p className="text-gray-500 mb-4">
            {maintenance.length === 0 ? 'Belum ada maintenance' : 'Tidak ada maintenance yang cocok dengan filter'}
          </p>
          {maintenance.length === 0 && (
            <Button icon="➕" onClick={() => setShowModal(true)}>
              Tambah Maintenance Pertama
            </Button>
          )}
        </div>
      )}

      {/* Add Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Tambah Maintenance Baru"
      >
        <MaintenanceForm
          clients={clients}
          onSubmit={handleAddMaintenance}
          onCancel={() => setShowModal(false)}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={!!editingMaintenance}
        onClose={() => setEditingMaintenance(null)}
        title="Edit Maintenance"
      >
        {editingMaintenance && (
          <MaintenanceForm
            clients={clients}
            initialData={{
              clientId: editingMaintenance.clientId,
              description: editingMaintenance.description,
              status: editingMaintenance.status,
              scheduleDate: editingMaintenance.scheduleDate,
              notes: editingMaintenance.notes,
            }}
            onSubmit={handleEditMaintenance}
            onCancel={() => setEditingMaintenance(null)}
            isEdit
          />
        )}
      </Modal>
    </div>
  )
}

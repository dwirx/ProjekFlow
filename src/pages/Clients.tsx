import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useClients } from '../hooks/useServices'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import ClientForm from '../components/forms/ClientForm'
import { formatDate } from '../utils/formatters'
import { Client } from '../types'

export default function Clients() {
  const [showModal, setShowModal] = useState(false)
  const [editingClient, setEditingClient] = useState<Client | null>(null)
  const { clients, addClient, updateClient, deleteClient } = useClients()

  const handleAddClient = (data: Parameters<typeof addClient>[0]) => {
    const result = addClient(data)
    if (result.success) {
      setShowModal(false)
    }
    return result
  }

  const handleEditClient = (data: Parameters<typeof addClient>[0]) => {
    if (!editingClient) return { success: false, errors: [] }
    const updated = updateClient(editingClient.id, data)
    if (updated) {
      setEditingClient(null)
      return { success: true }
    }
    return { success: false, errors: [] }
  }

  const handleDelete = (id: string) => {
    if (confirm('Yakin ingin menghapus klien ini?')) {
      deleteClient(id)
    }
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">Klien</h1>
        <Button icon="➕" onClick={() => setShowModal(true)} className="w-full sm:w-auto">
          Tambah Klien
        </Button>
      </div>

      {clients.length > 0 ? (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Nama</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Email</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Perusahaan</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Dibuat</th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-gray-600">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {clients.map(client => (
                  <tr key={client.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <Link 
                        to={`/clients/${client.id}`}
                        className="font-medium text-gray-900 hover:text-primary-600"
                      >
                        {client.name}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{client.email}</td>
                    <td className="px-6 py-4 text-gray-600">{client.company || '-'}</td>
                    <td className="px-6 py-4 text-gray-500 text-sm">{formatDate(client.createdAt)}</td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Button 
                        variant="secondary" 
                        size="sm"
                        onClick={() => setEditingClient(client)}
                      >
                        Edit
                      </Button>
                      <Button 
                        variant="danger" 
                        size="sm"
                        onClick={() => handleDelete(client.id)}
                      >
                        Hapus
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {clients.map(client => (
              <div key={client.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 min-w-0">
                    <Link 
                      to={`/clients/${client.id}`}
                      className="font-medium text-gray-900 hover:text-primary-600 block truncate"
                    >
                      {client.name}
                    </Link>
                    <p className="text-sm text-gray-500 truncate">{client.email}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm mb-4">
                  {client.company && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Perusahaan:</span>
                      <span className="text-gray-900">{client.company}</span>
                    </div>
                  )}
                  {client.phone && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Telepon:</span>
                      <span className="text-gray-900">{client.phone}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-500">Dibuat:</span>
                    <span className="text-gray-900">{formatDate(client.createdAt)}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="secondary" 
                    size="sm"
                    onClick={() => setEditingClient(client)}
                    className="flex-1"
                  >
                    ✏️ Edit
                  </Button>
                  <Button 
                    variant="danger" 
                    size="sm"
                    onClick={() => handleDelete(client.id)}
                    className="flex-1"
                  >
                    🗑️ Hapus
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 md:p-12 text-center">
          <p className="text-gray-500 mb-4">Belum ada klien</p>
          <Button icon="➕" onClick={() => setShowModal(true)}>
            Tambah Klien Pertama
          </Button>
        </div>
      )}

      {/* Add Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Tambah Klien Baru"
      >
        <ClientForm
          onSubmit={handleAddClient}
          onCancel={() => setShowModal(false)}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={!!editingClient}
        onClose={() => setEditingClient(null)}
        title="Edit Klien"
      >
        {editingClient && (
          <ClientForm
            initialData={{
              name: editingClient.name,
              email: editingClient.email,
              phone: editingClient.phone,
              company: editingClient.company,
              address: editingClient.address,
              notes: editingClient.notes,
            }}
            onSubmit={handleEditClient}
            onCancel={() => setEditingClient(null)}
            isEdit
          />
        )}
      </Modal>
    </div>
  )
}

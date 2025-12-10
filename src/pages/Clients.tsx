import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useClients } from '../hooks/useServices'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import ClientForm from '../components/forms/ClientForm'
import { formatDate } from '../utils/formatters'

export default function Clients() {
  const [showModal, setShowModal] = useState(false)
  const { clients, addClient, deleteClient } = useClients()

  const handleAddClient = (data: Parameters<typeof addClient>[0]) => {
    const result = addClient(data)
    if (result.success) {
      setShowModal(false)
    }
    return result
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this client?')) {
      deleteClient(id)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
        <Button icon="➕" onClick={() => setShowModal(true)}>
          Add Client
        </Button>
      </div>

      {clients.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Name</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Email</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Company</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Created</th>
                <th className="text-right px-6 py-3 text-sm font-medium text-gray-600">Actions</th>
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
                  <td className="px-6 py-4 text-right">
                    <Button 
                      variant="danger" 
                      size="sm"
                      onClick={() => handleDelete(client.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <p className="text-gray-500 mb-4">No clients yet</p>
          <Button icon="➕" onClick={() => setShowModal(true)}>
            Add Your First Client
          </Button>
        </div>
      )}

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Client"
      >
        <ClientForm
          onSubmit={handleAddClient}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </div>
  )
}

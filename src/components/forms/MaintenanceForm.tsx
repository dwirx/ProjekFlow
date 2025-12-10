import { useState } from 'react'
import type { CreateMaintenanceDTO, ValidationError, Client } from '../../types'
import { MaintenanceStatus } from '../../types'
import Input from '../common/Input'
import Select from '../common/Select'
import TextArea from '../common/TextArea'
import Button from '../common/Button'

interface MaintenanceFormProps {
  clients: Client[]
  initialData?: Partial<CreateMaintenanceDTO>
  onSubmit: (data: CreateMaintenanceDTO) => { success: boolean; errors?: ValidationError[] }
  onCancel: () => void
  isEdit?: boolean
}

export default function MaintenanceForm({ clients, initialData, onSubmit, onCancel, isEdit }: MaintenanceFormProps) {
  const [formData, setFormData] = useState<CreateMaintenanceDTO>({
    clientId: initialData?.clientId || '',
    description: initialData?.description || '',
    status: initialData?.status || MaintenanceStatus.Open,
    scheduleDate: initialData?.scheduleDate || new Date(),
    notes: initialData?.notes || '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: keyof CreateMaintenanceDTO, value: string | Date) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const result = onSubmit(formData)
    if (!result.success && result.errors) {
      const errorMap: Record<string, string> = {}
      result.errors.forEach(err => {
        errorMap[err.field] = err.message
      })
      setErrors(errorMap)
    }
  }

  const clientOptions = clients.map(c => ({ value: c.id, label: c.name }))
  const statusOptions = [
    { value: MaintenanceStatus.Open, label: 'Open' },
    { value: MaintenanceStatus.Ongoing, label: 'Ongoing' },
    { value: MaintenanceStatus.Closed, label: 'Closed' },
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Select
        label="Client"
        value={formData.clientId}
        onChange={e => handleChange('clientId', e.target.value)}
        options={clientOptions}
        placeholder="Select a client"
        error={errors.clientId}
        required
      />
      <Input
        label="Description"
        value={formData.description}
        onChange={e => handleChange('description', e.target.value)}
        error={errors.description}
        required
      />
      <Select
        label="Status"
        value={formData.status}
        onChange={e => handleChange('status', e.target.value as MaintenanceStatus)}
        options={statusOptions}
        error={errors.status}
        required
      />
      <Input
        label="Schedule Date"
        type="date"
        value={formData.scheduleDate instanceof Date 
          ? formData.scheduleDate.toISOString().split('T')[0] 
          : formData.scheduleDate}
        onChange={e => handleChange('scheduleDate', new Date(e.target.value))}
        error={errors.scheduleDate}
        required
      />
      <TextArea
        label="Notes"
        value={formData.notes}
        onChange={e => handleChange('notes', e.target.value)}
      />
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {isEdit ? 'Update Maintenance' : 'Add Maintenance'}
        </Button>
      </div>
    </form>
  )
}

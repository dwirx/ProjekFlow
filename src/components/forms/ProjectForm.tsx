import { useState } from 'react'
import type { CreateProjectDTO, ValidationError, Client } from '../../types'
import { ProjectStatus } from '../../types'
import Input from '../common/Input'
import Select from '../common/Select'
import TextArea from '../common/TextArea'
import Button from '../common/Button'

interface ProjectFormProps {
  clients: Client[]
  initialData?: Partial<CreateProjectDTO>
  onSubmit: (data: CreateProjectDTO) => { success: boolean; errors?: ValidationError[] }
  onCancel: () => void
  isEdit?: boolean
}

export default function ProjectForm({ clients, initialData, onSubmit, onCancel, isEdit }: ProjectFormProps) {
  const [formData, setFormData] = useState<CreateProjectDTO>({
    clientId: initialData?.clientId || '',
    name: initialData?.name || '',
    price: initialData?.price || 0,
    status: initialData?.status || ProjectStatus.Planning,
    deadline: initialData?.deadline || new Date(),
    notes: initialData?.notes || '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: keyof CreateProjectDTO, value: string | number | Date) => {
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
    { value: ProjectStatus.Planning, label: 'Planning' },
    { value: ProjectStatus.InProgress, label: 'In Progress' },
    { value: ProjectStatus.Review, label: 'Review' },
    { value: ProjectStatus.Completed, label: 'Completed' },
    { value: ProjectStatus.OnHold, label: 'On Hold' },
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
        label="Project Name"
        value={formData.name}
        onChange={e => handleChange('name', e.target.value)}
        error={errors.name}
        required
      />
      <Input
        label="Price (IDR)"
        type="number"
        value={formData.price}
        onChange={e => handleChange('price', Number(e.target.value))}
        error={errors.price}
        required
      />
      <Select
        label="Status"
        value={formData.status}
        onChange={e => handleChange('status', e.target.value as ProjectStatus)}
        options={statusOptions}
        error={errors.status}
        required
      />
      <Input
        label="Deadline"
        type="date"
        value={formData.deadline instanceof Date 
          ? formData.deadline.toISOString().split('T')[0] 
          : formData.deadline}
        onChange={e => handleChange('deadline', new Date(e.target.value))}
        error={errors.deadline}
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
          {isEdit ? 'Update Project' : 'Add Project'}
        </Button>
      </div>
    </form>
  )
}

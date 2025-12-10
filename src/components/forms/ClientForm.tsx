import { useState } from 'react'
import type { CreateClientDTO, ValidationError } from '../../types'
import Input from '../common/Input'
import TextArea from '../common/TextArea'
import Button from '../common/Button'

interface ClientFormProps {
  initialData?: Partial<CreateClientDTO>
  onSubmit: (data: CreateClientDTO) => { success: boolean; errors?: ValidationError[] }
  onCancel: () => void
  isEdit?: boolean
}

export default function ClientForm({ initialData, onSubmit, onCancel, isEdit }: ClientFormProps) {
  const [formData, setFormData] = useState<CreateClientDTO>({
    name: initialData?.name || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    company: initialData?.company || '',
    address: initialData?.address || '',
    notes: initialData?.notes || '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: keyof CreateClientDTO, value: string) => {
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

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Name"
        value={formData.name}
        onChange={e => handleChange('name', e.target.value)}
        error={errors.name}
        required
      />
      <Input
        label="Email"
        type="email"
        value={formData.email}
        onChange={e => handleChange('email', e.target.value)}
        error={errors.email}
        required
      />
      <Input
        label="Phone"
        value={formData.phone}
        onChange={e => handleChange('phone', e.target.value)}
      />
      <Input
        label="Company"
        value={formData.company}
        onChange={e => handleChange('company', e.target.value)}
      />
      <Input
        label="Address"
        value={formData.address}
        onChange={e => handleChange('address', e.target.value)}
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
          {isEdit ? 'Update Client' : 'Add Client'}
        </Button>
      </div>
    </form>
  )
}

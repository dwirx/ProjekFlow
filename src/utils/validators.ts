import type {
  CreateClientDTO,
  CreateProjectDTO,
  CreateMaintenanceDTO,
  ValidationResult,
  ValidationError,
  Client,
  Project,
  Maintenance,
} from '../types'
import { ProjectStatus, MaintenanceStatus } from '../types'

// Email validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(email: string): boolean {
  return EMAIL_REGEX.test(email)
}

// Progress validation (0-100)
export function validateProgress(progress: number): boolean {
  return Number.isFinite(progress) && progress >= 0 && progress <= 100
}

// Project status validation
export function isValidProjectStatus(status: string): status is ProjectStatus {
  return Object.values(ProjectStatus).includes(status as ProjectStatus)
}

// Maintenance status validation
export function isValidMaintenanceStatus(status: string): status is MaintenanceStatus {
  return Object.values(MaintenanceStatus).includes(status as MaintenanceStatus)
}

// Client validation
export function validateClient(data: CreateClientDTO): ValidationResult<CreateClientDTO> {
  const errors: ValidationError[] = []

  if (!data.name?.trim()) {
    errors.push({ field: 'name', message: 'Name is required' })
  }

  if (!data.email?.trim()) {
    errors.push({ field: 'email', message: 'Email is required' })
  } else if (!validateEmail(data.email)) {
    errors.push({ field: 'email', message: 'Invalid email format' })
  }

  if (errors.length > 0) {
    return { success: false, errors }
  }

  return { success: true, data }
}

// Project validation
export function validateProject(data: CreateProjectDTO): ValidationResult<CreateProjectDTO> {
  const errors: ValidationError[] = []

  if (!data.name?.trim()) {
    errors.push({ field: 'name', message: 'Name is required' })
  }

  if (!data.clientId?.trim()) {
    errors.push({ field: 'clientId', message: 'Client is required' })
  }

  if (data.price === undefined || data.price === null || data.price < 0) {
    errors.push({ field: 'price', message: 'Price must be a positive number' })
  }

  if (!data.status || !isValidProjectStatus(data.status)) {
    errors.push({ field: 'status', message: 'Valid status is required' })
  }

  if (!data.deadline) {
    errors.push({ field: 'deadline', message: 'Deadline is required' })
  }

  if (errors.length > 0) {
    return { success: false, errors }
  }

  return { success: true, data }
}

// Maintenance validation
export function validateMaintenance(data: CreateMaintenanceDTO): ValidationResult<CreateMaintenanceDTO> {
  const errors: ValidationError[] = []

  if (!data.clientId?.trim()) {
    errors.push({ field: 'clientId', message: 'Client is required' })
  }

  if (!data.description?.trim()) {
    errors.push({ field: 'description', message: 'Description is required' })
  }

  if (!data.status || !isValidMaintenanceStatus(data.status)) {
    errors.push({ field: 'status', message: 'Valid status is required' })
  }

  if (!data.scheduleDate) {
    errors.push({ field: 'scheduleDate', message: 'Schedule date is required' })
  }

  if (errors.length > 0) {
    return { success: false, errors }
  }

  return { success: true, data }
}

// Type guards
export function isClient(obj: unknown): obj is Client {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'name' in obj &&
    'email' in obj &&
    'createdAt' in obj
  )
}

export function isProject(obj: unknown): obj is Project {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'clientId' in obj &&
    'name' in obj &&
    'status' in obj &&
    'progress' in obj
  )
}

export function isMaintenance(obj: unknown): obj is Maintenance {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'clientId' in obj &&
    'description' in obj &&
    'status' in obj
  )
}

// Enums
export enum ProjectStatus {
  Planning = 'planning',
  InProgress = 'in_progress',
  Review = 'review',
  Completed = 'completed',
  OnHold = 'on_hold',
}

export enum MaintenanceStatus {
  Open = 'open',
  Ongoing = 'ongoing',
  Closed = 'closed',
}

export enum ActivityAction {
  Created = 'created',
  Updated = 'updated',
  Deleted = 'deleted',
  StatusChanged = 'status_changed',
  Completed = 'completed',
}

export enum EntityType {
  Client = 'client',
  Project = 'project',
  Maintenance = 'maintenance',
}

// Core Entities
export interface Client {
  id: string
  name: string
  email: string
  phone?: string
  company?: string
  address?: string
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface Project {
  id: string
  clientId: string
  name: string
  price: number
  status: ProjectStatus
  deadline: Date
  progress: number
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface Maintenance {
  id: string
  clientId: string
  description: string
  status: MaintenanceStatus
  scheduleDate: Date
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface Activity {
  id: string
  action: ActivityAction
  entityType: EntityType
  entityId: string
  entityName: string
  userId?: string
  timestamp: Date
}

// DTOs
export interface CreateClientDTO {
  name: string
  email: string
  phone?: string
  company?: string
  address?: string
  notes?: string
}

export interface UpdateClientDTO extends Partial<CreateClientDTO> {}

export interface CreateProjectDTO {
  clientId: string
  name: string
  price: number
  status: ProjectStatus
  deadline: Date
  notes?: string
}

export interface UpdateProjectDTO extends Partial<Omit<CreateProjectDTO, 'clientId'>> {
  progress?: number
}

export interface CreateMaintenanceDTO {
  clientId: string
  description: string
  status: MaintenanceStatus
  scheduleDate: Date
  notes?: string
}

export interface UpdateMaintenanceDTO extends Partial<Omit<CreateMaintenanceDTO, 'clientId'>> {}

// Dashboard Stats
export interface DashboardStats {
  totalClients: number
  totalProjects: number
  activeProjects: number
  completedProjects: number
  totalRevenue: number
  monthlyRevenue: number
  activeMaintenance: number
  overdueProjects: number
  upcomingDeadlines: number
}

// App State
export interface AppState {
  clients: Client[]
  projects: Project[]
  maintenance: Maintenance[]
  activities: Activity[]
}

// App Actions
export type AppAction =
  | { type: 'ADD_CLIENT'; payload: Client }
  | { type: 'UPDATE_CLIENT'; payload: Client }
  | { type: 'DELETE_CLIENT'; payload: string }
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: Project }
  | { type: 'DELETE_PROJECT'; payload: string }
  | { type: 'ADD_MAINTENANCE'; payload: Maintenance }
  | { type: 'UPDATE_MAINTENANCE'; payload: Maintenance }
  | { type: 'DELETE_MAINTENANCE'; payload: string }
  | { type: 'ADD_ACTIVITY'; payload: Activity }
  | { type: 'CLEAR_ACTIVITIES' }
  | { type: 'LOAD_STATE'; payload: AppState }

// Validation
export interface ValidationError {
  field: string
  message: string
}

export type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; errors: ValidationError[] }

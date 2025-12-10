import { useMemo, useCallback } from 'react'
import { useAppContext } from '../context/AppContext'
import { createClientService } from '../services/clientService'
import { createProjectService } from '../services/projectService'
import { createMaintenanceService } from '../services/maintenanceService'
import { createActivityService, logActivity } from '../services/activityService'
import { createStatsService } from '../services/statsService'
import type { 
  CreateClientDTO, 
  UpdateClientDTO, 
  CreateProjectDTO, 
  UpdateProjectDTO,
  CreateMaintenanceDTO,
  UpdateMaintenanceDTO,
  Project,
} from '../types'
import { ActivityAction, EntityType } from '../types'

export function useClients() {
  const { state, dispatch } = useAppContext()
  
  const service = useMemo(
    () => createClientService(state.clients, state.projects, state.maintenance),
    [state.clients, state.projects, state.maintenance]
  )

  const addClient = useCallback((data: CreateClientDTO) => {
    const result = service.create(data)
    if (result.success) {
      dispatch({ type: 'ADD_CLIENT', payload: result.client })
      dispatch({ 
        type: 'ADD_ACTIVITY', 
        payload: logActivity(ActivityAction.Created, EntityType.Client, result.client.id, result.client.name)
      })
    }
    return result
  }, [service, dispatch])

  const updateClient = useCallback((id: string, data: UpdateClientDTO) => {
    const updated = service.update(id, data)
    if (updated) {
      dispatch({ type: 'UPDATE_CLIENT', payload: updated })
      dispatch({ 
        type: 'ADD_ACTIVITY', 
        payload: logActivity(ActivityAction.Updated, EntityType.Client, updated.id, updated.name)
      })
    }
    return updated
  }, [service, dispatch])

  const deleteClient = useCallback((id: string) => {
    const client = service.getById(id)
    if (client) {
      dispatch({ type: 'DELETE_CLIENT', payload: id })
      dispatch({ 
        type: 'ADD_ACTIVITY', 
        payload: logActivity(ActivityAction.Deleted, EntityType.Client, id, client.name)
      })
    }
  }, [service, dispatch])

  return {
    clients: state.clients,
    ...service,
    addClient,
    updateClient,
    deleteClient,
  }
}

export function useProjects() {
  const { state, dispatch } = useAppContext()
  
  const service = useMemo(
    () => createProjectService(state.projects),
    [state.projects]
  )

  const addProject = useCallback((data: CreateProjectDTO) => {
    const result = service.create(data)
    if (result.success) {
      dispatch({ type: 'ADD_PROJECT', payload: result.project })
      dispatch({ 
        type: 'ADD_ACTIVITY', 
        payload: logActivity(ActivityAction.Created, EntityType.Project, result.project.id, result.project.name)
      })
    }
    return result
  }, [service, dispatch])

  const updateProject = useCallback((id: string, data: UpdateProjectDTO) => {
    const updated = service.update(id, data)
    if (updated) {
      dispatch({ type: 'UPDATE_PROJECT', payload: updated })
      dispatch({ 
        type: 'ADD_ACTIVITY', 
        payload: logActivity(ActivityAction.Updated, EntityType.Project, updated.id, updated.name)
      })
    }
    return updated
  }, [service, dispatch])

  const deleteProject = useCallback((id: string) => {
    const project = service.getById(id)
    if (project) {
      dispatch({ type: 'DELETE_PROJECT', payload: id })
      dispatch({ 
        type: 'ADD_ACTIVITY', 
        payload: logActivity(ActivityAction.Deleted, EntityType.Project, id, project.name)
      })
    }
  }, [service, dispatch])

  const markComplete = useCallback((project: Project) => {
    const completed = service.markAsCompleted(project)
    dispatch({ type: 'UPDATE_PROJECT', payload: completed })
    dispatch({ 
      type: 'ADD_ACTIVITY', 
      payload: logActivity(ActivityAction.Completed, EntityType.Project, completed.id, completed.name)
    })
    return completed
  }, [service, dispatch])

  return {
    projects: state.projects,
    ...service,
    addProject,
    updateProject,
    deleteProject,
    markComplete,
  }
}

export function useMaintenance() {
  const { state, dispatch } = useAppContext()
  
  const service = useMemo(
    () => createMaintenanceService(state.maintenance),
    [state.maintenance]
  )

  const addMaintenance = useCallback((data: CreateMaintenanceDTO) => {
    const result = service.create(data)
    if (result.success) {
      dispatch({ type: 'ADD_MAINTENANCE', payload: result.maintenance })
      dispatch({ 
        type: 'ADD_ACTIVITY', 
        payload: logActivity(ActivityAction.Created, EntityType.Maintenance, result.maintenance.id, result.maintenance.description)
      })
    }
    return result
  }, [service, dispatch])

  const updateMaintenance = useCallback((id: string, data: UpdateMaintenanceDTO) => {
    const updated = service.update(id, data)
    if (updated) {
      dispatch({ type: 'UPDATE_MAINTENANCE', payload: updated })
      dispatch({ 
        type: 'ADD_ACTIVITY', 
        payload: logActivity(ActivityAction.Updated, EntityType.Maintenance, updated.id, updated.description)
      })
    }
    return updated
  }, [service, dispatch])

  const deleteMaintenance = useCallback((id: string) => {
    const maintenance = service.getById(id)
    if (maintenance) {
      dispatch({ type: 'DELETE_MAINTENANCE', payload: id })
      dispatch({ 
        type: 'ADD_ACTIVITY', 
        payload: logActivity(ActivityAction.Deleted, EntityType.Maintenance, id, maintenance.description)
      })
    }
  }, [service, dispatch])

  return {
    maintenance: state.maintenance,
    ...service,
    addMaintenance,
    updateMaintenance,
    deleteMaintenance,
  }
}

export function useActivities() {
  const { state } = useAppContext()
  
  const service = useMemo(
    () => createActivityService(state.activities),
    [state.activities]
  )

  return {
    activities: state.activities,
    ...service,
  }
}

export function useStats() {
  const { state } = useAppContext()
  
  const service = useMemo(
    () => createStatsService(state.clients, state.projects, state.maintenance),
    [state.clients, state.projects, state.maintenance]
  )

  return service
}

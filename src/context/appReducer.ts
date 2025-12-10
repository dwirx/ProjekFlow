import type { AppState, AppAction } from '../types'

export const initialState: AppState = {
  clients: [],
  projects: [],
  maintenance: [],
  activities: [],
}

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    // Client actions
    case 'ADD_CLIENT':
      return { ...state, clients: [...state.clients, action.payload] }
    case 'UPDATE_CLIENT':
      return {
        ...state,
        clients: state.clients.map(c => 
          c.id === action.payload.id ? action.payload : c
        ),
      }
    case 'DELETE_CLIENT':
      return {
        ...state,
        clients: state.clients.filter(c => c.id !== action.payload),
      }

    // Project actions
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(p => 
          p.id === action.payload.id ? action.payload : p
        ),
      }
    case 'DELETE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter(p => p.id !== action.payload),
      }

    // Maintenance actions
    case 'ADD_MAINTENANCE':
      return { ...state, maintenance: [...state.maintenance, action.payload] }
    case 'UPDATE_MAINTENANCE':
      return {
        ...state,
        maintenance: state.maintenance.map(m => 
          m.id === action.payload.id ? action.payload : m
        ),
      }
    case 'DELETE_MAINTENANCE':
      return {
        ...state,
        maintenance: state.maintenance.filter(m => m.id !== action.payload),
      }

    // Activity actions
    case 'ADD_ACTIVITY':
      return { ...state, activities: [action.payload, ...state.activities] }
    case 'CLEAR_ACTIVITIES':
      return { ...state, activities: [] }

    // Bulk actions
    case 'LOAD_STATE':
      return action.payload

    default:
      return state
  }
}

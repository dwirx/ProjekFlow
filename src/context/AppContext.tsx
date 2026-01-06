import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react'
import type { AppState, AppAction } from '../types'
import { appReducer, initialState } from './appReducer'
import { storageService } from '../services/storageService'

interface AppContextType {
  state: AppState
  dispatch: React.Dispatch<AppAction>
}

const AppContext = createContext<AppContextType | undefined>(undefined)

// Validate and migrate state from storage
function loadAndValidateState(): AppState {
  try {
    const saved = storageService.load<AppState>('appState')
    if (!saved) return initialState

    // Validate that the state has the expected structure
    if (!Array.isArray(saved.clients) || 
        !Array.isArray(saved.projects) || 
        !Array.isArray(saved.maintenance) || 
        !Array.isArray(saved.activities)) {
      console.warn('Invalid state structure, resetting to initial state')
      return initialState
    }

    return saved
  } catch (error) {
    console.error('Error loading state:', error)
    return initialState
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState, loadAndValidateState)

  useEffect(() => {
    storageService.save('appState', state)
  }, [state])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}

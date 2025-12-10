import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react'
import type { AppState, AppAction } from '../types'
import { appReducer, initialState } from './appReducer'
import { storageService } from '../services/storageService'

interface AppContextType {
  state: AppState
  dispatch: React.Dispatch<AppAction>
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState, () => {
    const saved = storageService.load<AppState>('appState')
    return saved || initialState
  })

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

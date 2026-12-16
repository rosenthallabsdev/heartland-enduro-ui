import { createContext, useContext } from 'react'
import type { Race } from './data'

export type RacesState = {
  races: Race[]
  loading: boolean
  error: string | null
}

export const RacesContext = createContext<RacesState | null>(null)

export function useRaces() {
  const context = useContext(RacesContext)
  if (!context) {
    throw new Error('useRaces must be used within a RacesProvider.')
  }

  return context
}

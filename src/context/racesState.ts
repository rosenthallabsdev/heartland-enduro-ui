import { createContext, useContext } from 'react'
import type { RacesState } from '../types/racesState'

export const RacesContext = createContext<RacesState | null>(null)

export function useRaces() {
  const context = useContext(RacesContext)
  if (!context) {
    throw new Error('useRaces must be used within a RacesProvider.')
  }

  return context
}

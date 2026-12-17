import type { Race } from './race'

export type RacesState = {
  races: Race[]
  loading: boolean
  error: string | null
}

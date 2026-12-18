import type { WaiverData } from './waiver'

export type RegistrationForm = {
  name: string
  email: string
  race: string
  category: string
}

export type WaiversState = {
  adult: WaiverData | null
  minor: WaiverData | null
  loading: boolean
  error: string | null
}

export type RegistrationRequest = {
  name: string
  email: string
  race: string
  category: string
  guardianName?: string
  signature: string
  accepted: true
}

export type RegistrationResponse = {
  id: number
  name: string
  email: string
  race: string
  category: string
  guardianName: string | null
  waiverVersion: 'adult-v1' | 'minor-v1'
  accepted: true
  createdAt: string
  confirmationEmailSent: boolean
}

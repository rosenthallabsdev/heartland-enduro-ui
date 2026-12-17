export type WaiverProps = {
  riderName: string
  isMinor?: boolean
  text: string
  guardianName?: string
  signature: string
  accepted: boolean
  onGuardianNameChange?: (guardianName: string) => void
  onSignatureChange: (signature: string) => void
  onAcceptedChange: (accepted: boolean) => void
}

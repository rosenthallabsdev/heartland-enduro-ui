export type WaiverVersion = 'adult-v1' | 'minor-v1'

export type WaiverData = {
  version_identifier: WaiverVersion
  exact_text: string
  effective_date: string
  sha256_hash: string
}

export type Waivers = {
  adult: WaiverData
  minor: WaiverData
}

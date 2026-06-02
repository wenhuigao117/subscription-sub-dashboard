export type Tier = 'Tier 1' | 'Tier 2' | 'Tier 3'
export type Status = 'active' | 'cancelled' | 'expired'

export interface Subscription {
  _id: string
  username: string
  tier: Tier
  status: Status
  startDate: string
  renewalDate: string
  monthlyPrice: number
  gifted: boolean
}

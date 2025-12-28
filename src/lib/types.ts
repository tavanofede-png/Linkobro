export type BudgetStatus = 'enviado' | 'aceptado' | 'cobrado'

export type User = {
  name: string
  email: string
}

export type Budget = {
  id: string
  userEmail: string
  clientName: string
  description: string
  price: number
  estimatedDate: string
  status: BudgetStatus
  createdAt: string
  sentAt?: string
  acceptedAt?: string
}

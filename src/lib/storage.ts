import type { Budget, BudgetStatus, User } from './types'

const LS_SESSION = 'linkobro.session'
const LS_USERS = 'linkobro.users'
const LS_BUDGETS = 'linkobro.budgets'

type StoredUser = User & { password: string }

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback
  try {
    return JSON.parse(value) as T
  } catch {
    return fallback
  }
}

export function getSession(): User | null {
  return safeParse<User | null>(localStorage.getItem(LS_SESSION), null)
}

export function setSession(user: User) {
  localStorage.setItem(LS_SESSION, JSON.stringify(user))
}

export function clearSession() {
  localStorage.removeItem(LS_SESSION)
}

export function registerUser(input: { name: string; email: string; password: string }): {
  ok: boolean
  error?: string
} {
  const users = safeParse<Record<string, StoredUser>>(localStorage.getItem(LS_USERS), {})
  const email = input.email.trim().toLowerCase()

  if (!email.includes('@')) return { ok: false, error: 'Email inválido' }
  if (users[email]) return { ok: false, error: 'Ese email ya existe' }

  users[email] = { name: input.name.trim(), email, password: input.password }
  localStorage.setItem(LS_USERS, JSON.stringify(users))
  setSession({ name: users[email].name, email })
  return { ok: true }
}

export function loginUser(input: { email: string; password: string }): { ok: boolean; error?: string } {
  const users = safeParse<Record<string, StoredUser>>(localStorage.getItem(LS_USERS), {})
  const email = input.email.trim().toLowerCase()
  const user = users[email]
  if (!user || user.password !== input.password) return { ok: false, error: 'Credenciales incorrectas' }
  setSession({ name: user.name, email: user.email })
  return { ok: true }
}

export function listBudgets(userEmail: string): Budget[] {
  const all = safeParse<Budget[]>(localStorage.getItem(LS_BUDGETS), [])
  return all
    .filter((b) => b.userEmail === userEmail)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
}

export function getBudgetById(id: string): Budget | null {
  const all = safeParse<Budget[]>(localStorage.getItem(LS_BUDGETS), [])
  return all.find((b) => b.id === id) ?? null
}

export function createBudget(input: {
  userEmail: string
  clientName: string
  description: string
  price: number
  estimatedDate: string
}): Budget {
  const all = safeParse<Budget[]>(localStorage.getItem(LS_BUDGETS), [])
  const now = new Date().toISOString()
  const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now())

  const budget: Budget = {
    id,
    userEmail: input.userEmail,
    clientName: input.clientName.trim(),
    description: input.description.trim(),
    price: input.price,
    estimatedDate: input.estimatedDate,
    status: 'enviado',
    createdAt: now,
    sentAt: now
  }

  all.push(budget)
  localStorage.setItem(LS_BUDGETS, JSON.stringify(all))
  return budget
}

export function updateBudgetStatus(id: string, status: BudgetStatus): Budget | null {
  const all = safeParse<Budget[]>(localStorage.getItem(LS_BUDGETS), [])
  const idx = all.findIndex((b) => b.id === id)
  if (idx === -1) return null

  const next: Budget = { ...all[idx], status }
  if (status === 'aceptado') next.acceptedAt = new Date().toISOString()

  all[idx] = next
  localStorage.setItem(LS_BUDGETS, JSON.stringify(all))
  return next
}

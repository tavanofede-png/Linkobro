import { useMemo, useState } from 'react'
import TopBar from '../components/TopBar'
import { Badge, BigButton, Container } from '../components/Ui'
import { formatCurrencyARS, formatDateShort } from '../lib/format'
import { getSession, listBudgets } from '../lib/storage'
import type { BudgetStatus } from '../lib/types'

const filters: Array<{ key: 'todos' | BudgetStatus; label: string }> = [
  { key: 'todos', label: 'Todos' },
  { key: 'enviado', label: 'Enviados' },
  { key: 'aceptado', label: 'Aceptados' },
  { key: 'cobrado', label: 'Cobrados' }
]

function statusToBadge(status: BudgetStatus) {
  if (status === 'aceptado') return { color: 'green' as const, text: 'Aceptado' }
  if (status === 'cobrado') return { color: 'blue' as const, text: 'Cobrado' }
  return { color: 'gray' as const, text: 'Enviado' }
}

export default function HistoryPage() {
  const session = getSession()!
  const all = useMemo(() => listBudgets(session.email), [session.email])
  const [filter, setFilter] = useState<'todos' | BudgetStatus>('todos')

  const budgets = filter === 'todos' ? all : all.filter((b) => b.status === filter)

  return (
    <div className="min-h-dvh bg-white">
      <TopBar variant="app" />
      <Container>
        <div className="py-8">
          <div className="text-3xl font-black">Historial</div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {filters.map((f) => {
              const active = f.key === filter
              return (
                <button
                  key={f.key}
                  className={`rounded-2xl px-4 py-4 text-base font-semibold ${
                    active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-900'
                  }`}
                  onClick={() => setFilter(f.key as any)}
                >
                  {f.label}
                </button>
              )
            })}
          </div>

          <div className="mt-6 grid gap-3">
            {budgets.map((b) => {
              const badge = statusToBadge(b.status)
              return (
                <div key={b.id} className="rounded-3xl border border-slate-100 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-lg font-extrabold">{b.clientName}</div>
                      <div className="mt-1 text-base font-semibold text-slate-700">{formatCurrencyARS(b.price)}</div>
                      <div className="mt-1 text-sm font-semibold text-slate-500">{formatDateShort(b.createdAt)}</div>
                    </div>
                    <Badge color={badge.color}>{badge.text}</Badge>
                  </div>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    <BigButton href={`/app/send/${b.id}`} variant="secondary">
                      Enviar por WhatsApp
                    </BigButton>
                    <BigButton href={`/p/${b.id}`} variant="ghost">
                      Ver link público
                    </BigButton>
                  </div>
                </div>
              )
            })}

            {budgets.length === 0 ? (
              <div className="rounded-3xl border border-slate-100 p-6 text-base font-semibold text-slate-700">
                No hay presupuestos para este filtro.
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </div>
  )
}

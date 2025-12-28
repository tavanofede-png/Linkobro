import { Link } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { Badge, BigButton, Container } from '../components/Ui'
import { formatCurrencyARS } from '../lib/format'
import { getSession, listBudgets } from '../lib/storage'

function statusToBadge(status: 'enviado' | 'aceptado' | 'cobrado') {
  if (status === 'aceptado') return { color: 'green' as const, text: 'Aceptado' }
  if (status === 'cobrado') return { color: 'blue' as const, text: 'Cobrado' }
  return { color: 'gray' as const, text: 'Enviado' }
}

export default function DashboardPage() {
  const session = getSession()!
  const budgets = listBudgets(session.email)

  const sent = budgets.filter((b) => b.status === 'enviado').length
  const accepted = budgets.filter((b) => b.status === 'aceptado').length
  const paid = budgets.filter((b) => b.status === 'cobrado').length

  const reachedLimit = budgets.length >= 5

  return (
    <div className="min-h-dvh bg-white">
      <TopBar variant="app" />

      <Container>
        <div className="py-8">
          <div className="text-2xl font-black">Hola, {session.name} 👋</div>

          <div className="mt-6">
            {reachedLimit ? (
              <BigButton href="/app/new" variant="secondary">
                ➕ Nuevo presupuesto
              </BigButton>
            ) : (
              <BigButton href="/app/new">➕ Nuevo presupuesto</BigButton>
            )}
            {reachedLimit ? (
              <div className="mt-3 text-sm font-semibold text-slate-600">
                Plan gratis: te quedan {Math.max(0, 5 - budgets.length)} presupuestos.
              </div>
            ) : null}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-100 p-6">
              <div className="text-sm font-semibold text-slate-600">Presupuestos enviados</div>
              <div className="mt-2 text-4xl font-black">{sent}</div>
            </div>
            <div className="rounded-3xl border border-slate-100 p-6">
              <div className="text-sm font-semibold text-slate-600">Presupuestos aceptados</div>
              <div className="mt-2 text-4xl font-black">{accepted}</div>
            </div>
            <div className="rounded-3xl border border-slate-100 p-6">
              <div className="text-sm font-semibold text-slate-600">Presupuestos cobrados</div>
              <div className="mt-2 text-4xl font-black">{paid}</div>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <div className="text-lg font-extrabold">Últimos presupuestos</div>
            <Link to="/app/history" className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold">
              Ver historial
            </Link>
          </div>

          <div className="mt-4 grid gap-3">
            {budgets.slice(0, 6).map((b) => {
              const badge = statusToBadge(b.status)
              return (
                <div key={b.id} className="rounded-3xl border border-slate-100 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-lg font-extrabold">{b.clientName}</div>
                      <div className="mt-1 text-base font-semibold text-slate-700">{formatCurrencyARS(b.price)}</div>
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
                Todavía no tenés presupuestos. Tocá “Nuevo presupuesto”.
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </div>
  )
}

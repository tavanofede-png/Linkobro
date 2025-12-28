import { useMemo, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { BigButton, Container } from '../components/Ui'
import { formatCurrencyARS, formatDateShort } from '../lib/format'
import { getBudgetById, updateBudgetStatus } from '../lib/storage'

export default function PublicBudgetPage() {
  const params = useParams()
  const navigate = useNavigate()
  const [accepted, setAccepted] = useState(false)

  const budget = useMemo(() => {
    if (!params.id) return null
    return getBudgetById(params.id)
  }, [params.id])

  if (!budget) {
    return (
      <div className="min-h-dvh bg-white">
        <TopBar variant="public" />
        <Container>
          <div className="py-10">
            <div className="text-2xl font-black">No encontré ese presupuesto</div>
          </div>
        </Container>
      </div>
    )
  }

  const statusText = budget.status === 'aceptado' ? 'Aceptado' : budget.status === 'cobrado' ? 'Cobrado' : 'Pendiente'

  if (accepted) {
    return <Navigate to={`/p/${budget.id}/accepted`} replace />
  }

  return (
    <div className="min-h-dvh bg-white">
      <TopBar variant="public" />
      <Container>
        <div className="py-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-2xl font-black">Presupuesto para: {budget.clientName}</div>
              <div className="mt-2 text-base font-semibold text-slate-700">Estado: {statusText}</div>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-100 bg-slate-50 p-6">
            <div className="text-base font-semibold text-slate-700">Trabajo:</div>
            <div className="mt-2 text-lg font-extrabold text-slate-900">{budget.description}</div>

            <div className="mt-6 text-base font-semibold text-slate-700">Precio:</div>
            <div className="mt-2 text-4xl font-black">{formatCurrencyARS(budget.price)}</div>

            <div className="mt-6 text-base font-semibold text-slate-700">Fecha estimada:</div>
            <div className="mt-2 text-lg font-extrabold">{formatDateShort(budget.estimatedDate)}</div>

            <div className="mt-8">
              <BigButton
                onClick={() => {
                  updateBudgetStatus(budget.id, 'aceptado')
                  setAccepted(true)
                }}
                disabled={budget.status !== 'enviado'}
              >
                🟢 Aceptar presupuesto
              </BigButton>
              {budget.status !== 'enviado' ? (
                <div className="mt-3 text-sm font-semibold text-slate-600">Este presupuesto ya fue {statusText.toLowerCase()}.</div>
              ) : null}
            </div>
          </div>

          <div className="mt-8 text-center text-sm font-semibold text-slate-500">Presupuesto generado con Linkobro</div>

          <div className="mt-6">
            <button
              className="w-full rounded-2xl bg-slate-100 px-6 py-4 text-base font-semibold"
              onClick={() => navigate('/')}
            >
              Volver
            </button>
          </div>
        </div>
      </Container>
    </div>
  )
}

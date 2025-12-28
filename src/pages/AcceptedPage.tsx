import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { BigButton, Container } from '../components/Ui'
import { getBudgetById } from '../lib/storage'

export default function AcceptedPage() {
  const params = useParams()

  const budget = useMemo(() => {
    if (!params.id) return null
    return getBudgetById(params.id)
  }, [params.id])

  return (
    <div className="min-h-dvh bg-white">
      <TopBar variant="public" />
      <Container>
        <div className="py-12">
          <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8">
            <div className="text-3xl font-black">✅ Presupuesto aceptado</div>
            <div className="mt-3 text-base font-semibold text-slate-700">El profesional fue notificado</div>

            {budget ? (
              <div className="mt-5 text-sm font-semibold text-slate-600">Presupuesto para: {budget.clientName}</div>
            ) : null}

            <div className="mt-8">
              <BigButton href="/">Volver</BigButton>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

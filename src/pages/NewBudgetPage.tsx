import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { BigButton, Container, Input, Modal, TextArea } from '../components/Ui'
import { createBudget, getSession, listBudgets } from '../lib/storage'

export default function NewBudgetPage() {
  const navigate = useNavigate()
  const session = getSession()!
  const budgets = useMemo(() => listBudgets(session.email), [session.email])

  const [clientName, setClientName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [estimatedDate, setEstimatedDate] = useState('')
  const [error, setError] = useState<string | null>(null)

  const limitReached = budgets.length >= 5

  return (
    <div className="min-h-dvh bg-white">
      <TopBar variant="app" />

      <Modal
        open={limitReached}
        title="Llegaste al límite del plan gratuito"
        onClose={() => navigate('/app', { replace: true })}
        primaryText="Pasar a plan PRO"
        onPrimary={() => window.alert('MVP: acá iría el pago. Precio: USD 5 / mes')}
      >
        <div className="grid gap-2">
          <div>- Presupuestos ilimitados</div>
          <div>- Sin marca</div>
          <div>- Historial completo</div>
          <div className="mt-2 font-extrabold">USD 5 / mes</div>
        </div>
      </Modal>

      <Container>
        <div className="py-8">
          <div className="text-3xl font-black">Crear presupuesto</div>
          <div className="mt-2 text-base font-semibold text-slate-700">Que tarde menos de 1 minuto.</div>

          <div className="mt-8 grid gap-4">
            <Input label="Cliente" value={clientName} onChange={setClientName} placeholder="Carlos" />
            <TextArea
              label="Trabajo / descripción"
              value={description}
              onChange={setDescription}
              placeholder="Instalación eléctrica en cocina"
            />
            <Input label="Precio" value={price} onChange={setPrice} placeholder="35000" />
            <Input label="Fecha estimada" value={estimatedDate} onChange={setEstimatedDate} type="date" />

            {error ? <div className="rounded-2xl bg-rose-50 px-5 py-4 text-base font-semibold text-rose-700">{error}</div> : null}

            <BigButton
              onClick={() => {
                setError(null)

                const p = Number(price)
                if (!clientName.trim()) return setError('Completá el nombre del cliente')
                if (!description.trim()) return setError('Contá brevemente el trabajo')
                if (!Number.isFinite(p) || p <= 0) return setError('Poné un precio válido')
                if (!estimatedDate) return setError('Elegí una fecha estimada')

                const budget = createBudget({
                  userEmail: session.email,
                  clientName,
                  description,
                  price: p,
                  estimatedDate
                })

                navigate(`/app/send/${budget.id}`, { replace: true })
              }}
            >
              Generar presupuesto
            </BigButton>
          </div>
        </div>
      </Container>
    </div>
  )
}

import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { BigButton, Container } from '../components/Ui'
import { getSession } from '../lib/storage'

export default function LandingPage() {
  const navigate = useNavigate()
  const session = useMemo(() => getSession(), [])

  return (
    <div className="min-h-dvh bg-white">
      <TopBar variant="public" />

      <Container>
        <div className="py-10 sm:py-16">
          <div className="text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
            Hacé presupuestos profesionales y cobrá más rápido por WhatsApp
          </div>
          <div className="mt-5 text-lg text-slate-700 sm:text-xl">
            Creá, enviá y gestioná tus presupuestos en minutos. Sin Excel, sin complicaciones.
          </div>

          <div className="mt-8 max-w-md">
            <BigButton
              onClick={() => {
                if (session) navigate('/app')
                else navigate('/auth')
              }}
            >
              Crear mi primer presupuesto gratis
            </BigButton>
          </div>

          <div className="mt-10 grid gap-3 text-base font-semibold text-slate-900">
            <div className="flex items-center gap-3">
              <span className="text-xl">✔</span>
              <span>Presupuestos en 30 segundos</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">✔</span>
              <span>Envío directo por WhatsApp</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">✔</span>
              <span>Gratis hasta 5 presupuestos</span>
            </div>
          </div>

          <div className="mt-14 rounded-3xl border border-slate-100 bg-slate-50 p-6">
            <div className="text-lg font-extrabold">¿Para quién es?</div>
            <div className="mt-2 text-base text-slate-700">
              Para trabajadores independientes: plomeros, electricistas, pintores, albañiles, técnicos, etc.
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

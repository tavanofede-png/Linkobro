import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { BigButton, Container } from '../components/Ui'
import { getBudgetById, getSession } from '../lib/storage'

export default function SendWhatsAppPage() {
  const params = useParams()
  const session = getSession()!

  const budget = useMemo(() => {
    if (!params.id) return null
    const b = getBudgetById(params.id)
    if (!b || b.userEmail !== session.email) return null
    return b
  }, [params.id, session.email])

  const link = `${window.location.origin}/p/${budget?.id ?? ''}`
  const msg = `Hola 👋 Te envío el presupuesto del trabajo.\nPodés verlo y aceptarlo acá: ${link}`
  const wa = `https://wa.me/?text=${encodeURIComponent(msg)}`

  return (
    <div className="min-h-dvh bg-white">
      <TopBar variant="app" />
      <Container>
        <div className="py-8">
          <div className="text-3xl font-black">Enviá este presupuesto por WhatsApp</div>
          <div className="mt-2 text-base font-semibold text-slate-700">Copiá y mandá. Listo.</div>

          {budget ? (
            <div className="mt-8 rounded-3xl border border-slate-100 bg-slate-50 p-6">
              <div className="text-base font-semibold text-slate-700">Mensaje prearmado</div>
              <div className="mt-3 whitespace-pre-wrap rounded-2xl bg-white p-5 text-base font-semibold text-slate-900">
                {msg}
              </div>

              <div className="mt-5 grid gap-3">
                <BigButton
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(msg)
                    } catch {
                      // ignore
                    }
                    window.open(wa, '_blank', 'noopener,noreferrer')
                  }}
                >
                  🟢 Enviar por WhatsApp
                </BigButton>

                <BigButton
                  variant="secondary"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(link)
                      window.alert('Link copiado')
                    } catch {
                      window.alert(link)
                    }
                  }}
                >
                  Copiar link
                </BigButton>
              </div>
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-slate-100 p-6 text-base font-semibold text-slate-700">
              No encontré ese presupuesto.
            </div>
          )}
        </div>
      </Container>
    </div>
  )
}

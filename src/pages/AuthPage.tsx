import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { BigButton, Container, Input } from '../components/Ui'
import { getSession, loginUser, registerUser } from '../lib/storage'

export default function AuthPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const session = useMemo(() => getSession(), [])
  const [mode, setMode] = useState<'register' | 'login'>('register')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const from = (location.state as any)?.from ?? '/app'

  useEffect(() => {
    if (session) navigate('/app', { replace: true })
  }, [navigate, session])

  return (
    <div className="min-h-dvh bg-white">
      <TopBar variant="public" />
      <Container>
        <div className="py-10">
          <div className="text-3xl font-black">{mode === 'register' ? 'Crear cuenta' : 'Entrar'}</div>
          <div className="mt-2 text-base text-slate-700">Cero fricción. Empezá en 1 minuto.</div>

          <div className="mt-8 grid gap-4">
            {mode === 'register' ? <Input label="Nombre" value={name} onChange={setName} placeholder="Juan" /> : null}
            <Input label="Email" value={email} onChange={setEmail} type="email" placeholder="juan@mail.com" />
            <Input label="Contraseña" value={password} onChange={setPassword} type="password" placeholder="••••••••" />

            {error ? <div className="rounded-2xl bg-rose-50 px-5 py-4 text-base font-semibold text-rose-700">{error}</div> : null}

            <BigButton
              type="submit"
              onClick={() => {
                setError(null)

                if (mode === 'register') {
                  const res = registerUser({ name, email, password })
                  if (!res.ok) {
                    setError(res.error ?? 'Error')
                    return
                  }
                  navigate(from, { replace: true })
                  return
                }

                const res = loginUser({ email, password })
                if (!res.ok) {
                  setError(res.error ?? 'Error')
                  return
                }
                navigate(from, { replace: true })
              }}
            >
              {mode === 'register' ? 'Crear cuenta gratis' : 'Entrar'}
            </BigButton>

            <div className="text-center text-sm font-semibold text-slate-700">No pedimos tarjeta de crédito</div>

            <button
              className="mt-2 rounded-2xl bg-slate-100 px-5 py-4 text-base font-semibold"
              onClick={() => {
                setError(null)
                setMode(mode === 'register' ? 'login' : 'register')
              }}
            >
              {mode === 'register' ? 'Ya tengo cuenta' : 'Quiero crear cuenta'}
            </button>
          </div>
        </div>
      </Container>
    </div>
  )
}

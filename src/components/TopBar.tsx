import { Link, useNavigate } from 'react-router-dom'
import { clearSession, getSession } from '../lib/storage'
import { Container } from './Ui'

export default function TopBar(props: { variant: 'public' | 'app' }) {
  const navigate = useNavigate()
  const session = getSession()

  return (
    <div className="border-b border-slate-100 bg-white">
      <Container>
        <div className="flex items-center justify-between py-5">
          <Link to={props.variant === 'app' ? '/app' : '/'} className="text-xl font-black">
            Linkobro
          </Link>

          {props.variant === 'public' ? (
            <Link
              to={session ? '/app' : '/auth'}
              className="rounded-full bg-slate-900 px-5 py-3 text-base font-semibold text-white"
            >
              Entrar
            </Link>
          ) : (
            <button
              className="rounded-full bg-slate-100 px-5 py-3 text-base font-semibold text-slate-900"
              onClick={() => {
                clearSession()
                navigate('/')
              }}
            >
              Salir
            </button>
          )}
        </div>
      </Container>
    </div>
  )
}

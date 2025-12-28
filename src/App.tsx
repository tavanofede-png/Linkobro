import type { ReactElement } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import NewBudgetPage from './pages/NewBudgetPage'
import SendWhatsAppPage from './pages/SendWhatsAppPage'
import HistoryPage from './pages/HistoryPage'
import PublicBudgetPage from './pages/PublicBudgetPage'
import AcceptedPage from './pages/AcceptedPage'
import { getSession } from './lib/storage'

function RequireAuth({ children }: { children: ReactElement }) {
  const location = useLocation()
  const session = getSession()

  if (!session) return <Navigate to="/auth" state={{ from: location.pathname }} replace />

  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />

      <Route
        path="/app"
        element={
          <RequireAuth>
            <DashboardPage />
          </RequireAuth>
        }
      />
      <Route
        path="/app/new"
        element={
          <RequireAuth>
            <NewBudgetPage />
          </RequireAuth>
        }
      />
      <Route
        path="/app/send/:id"
        element={
          <RequireAuth>
            <SendWhatsAppPage />
          </RequireAuth>
        }
      />
      <Route
        path="/app/history"
        element={
          <RequireAuth>
            <HistoryPage />
          </RequireAuth>
        }
      />

      <Route path="/p/:id" element={<PublicBudgetPage />} />
      <Route path="/p/:id/accepted" element={<AcceptedPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

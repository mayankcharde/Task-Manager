import { useEffect, useState } from 'react'
import AuthPage from './components/auth/AuthPage.jsx'
import DashboardPage from './components/dashboard/DashboardPage.jsx'
import { apiRequest } from './lib/api.js'

function App() {
  const [user, setUser] = useState(null)
  const [checkingSession, setCheckingSession] = useState(true)
  const [sessionError, setSessionError] = useState('')

  useEffect(() => {
    let active = true
    apiRequest('/auth/me')
      .then(({ user: currentUser }) => {
        if (active) setUser(currentUser)
      })
      .catch((error) => {
        if (active && error.message !== 'Not authenticated') setSessionError(error.message)
      })
      .finally(() => {
        if (active) setCheckingSession(false)
      })

    return () => { active = false }
  }, [])

  async function logout() {
    await apiRequest('/auth/logout', { method: 'POST' })
    setUser(null)
  }

  if (checkingSession) {
    return (
      <main className="flex min-h-screen items-center justify-center gap-3 bg-slate-50 text-sm text-slate-500">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-violet-200 border-t-violet-600" />
        Getting your space ready…
      </main>
    )
  }

  if (!user) {
    return <AuthPage onAuthenticated={setUser} initialError={sessionError} />
  }

  return <DashboardPage user={user} onLogout={logout} />
}

export default App

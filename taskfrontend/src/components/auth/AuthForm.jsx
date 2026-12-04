import { useState } from 'react'
import { apiRequest } from '../../lib/api.js'
import Brand from '../ui/Brand.jsx'
import Icon from '../ui/Icon.jsx'
import InlineAlert from '../ui/InlineAlert.jsx'

function AuthForm({ onAuthenticated, initialError = '' }) {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(initialError)
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const { user } = await apiRequest(`/auth/${mode}`, {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      })
      onAuthenticated(user)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setBusy(false)
    }
  }

  function switchMode() {
    setMode((current) => current === 'login' ? 'register' : 'login')
    setError('')
  }

  return (
    <main className="grid min-h-screen bg-white md:grid-cols-2">
      <section className="relative hidden flex-col justify-between overflow-hidden bg-slate-950 p-10 text-white md:flex lg:p-16">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative"><Brand light /></div>
        <div className="relative mx-auto max-w-lg">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">A little more focus, every day</p>
          <h1 className="mt-5 text-5xl font-bold leading-tight tracking-tight lg:text-6xl">Make room for<br />what matters.</h1>
          <p className="mt-5 max-w-sm text-base leading-7 text-slate-300">
            One calm place to plan your day, keep your promises, and see how far you’ve come.
          </p>
          <div className="mt-10 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-violet-200"><Icon name="check" size={17} /></span>
            <div><p className="text-sm font-semibold">Small steps add up.</p><p className="text-xs text-slate-400">Your next one starts here.</p></div>
          </div>
        </div>
        <p className="relative text-xs text-slate-400">A clearer day starts with a plan.</p>
      </section>

      <section className="flex min-h-screen flex-col justify-center px-6 py-10 sm:px-12 lg:px-16">
        <div className="mb-12 md:hidden"><Brand /></div>
        <div className="mx-auto w-full max-w-sm">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-600">
            {mode === 'login' ? 'Welcome back' : 'Your next chapter'}
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
            {mode === 'login' ? 'Sign in to your space' : 'Create your account'}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {mode === 'login' ? 'Pick up right where you left off.' : 'A thoughtful plan is just a few details away.'}
          </p>

          <form className="mt-8 space-y-4" onSubmit={submit}>
            {mode === 'register' && (
              <label className="block text-sm font-medium text-slate-700">
                Your name
                <input
                  className="mt-1.5 block h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Alex Morgan"
                  required
                  maxLength={60}
                />
              </label>
            )}
            <label className="block text-sm font-medium text-slate-700">
              Email address
              <input
                className="mt-1.5 block h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
                maxLength={254}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Password
              <input
                className="mt-1.5 block h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={mode === 'register' ? 'At least 8 characters' : 'Enter your password'}
                required
                minLength={mode === 'register' ? 8 : undefined}
                maxLength={72}
              />
            </label>
            <InlineAlert onDismiss={() => setError('')}>{error}</InlineAlert>
            <button
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={busy}
            >
              {busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
              {!busy && <Icon name="arrow" size={17} />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {mode === 'login' ? 'New to Daymark?' : 'Already have an account?'}
            <button className="ml-1 font-semibold text-violet-700 hover:text-violet-800" type="button" onClick={switchMode}>
              {mode === 'login' ? 'Create an account' : 'Sign in'}
            </button>
          </p>
          <p className="mt-12 text-center text-xs text-slate-400">Your tasks are private and only visible to you.</p>
        </div>
      </section>
    </main>
  )
}

export default AuthForm

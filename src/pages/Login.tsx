import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { AuthLayout, AuthLink } from '../components/AuthLayout'
import { resolveLoginEmail } from '../lib/auth'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

export function Login() {
  const navigate = useNavigate()
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)

    if (!isSupabaseConfigured || !supabase) {
      setError('Supabase is not configured. Add your credentials to .env')
      return
    }

    setLoading(true)

    try {
      const email = await resolveLoginEmail(login)

      if (!email) {
        setError('No account found with that email or username')
        return
      }

      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (authError) {
        setError(authError.message)
        return
      }

      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Log into FinPoint"
      footer={
        <>
          Don&apos;t have an account? <AuthLink to="/signup">Sign up</AuthLink>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="login" className="block text-sm font-medium text-slate-300">
            Email or Username:
          </label>
          <input
            id="login"
            type="text"
            required
            autoComplete="username"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-black px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-[#74cc00]/50 focus:outline-none focus:ring-1 focus:ring-[#74cc00]/50"
            placeholder="you@example.com or finpoint_user"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-slate-300">
            Password:
          </label>
          <input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-black px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-[#74cc00]/50 focus:outline-none focus:ring-1 focus:ring-[#74cc00]/50"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#74cc00] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Log in
        </button>
      </form>

      <p className="mt-6 text-center">
        <Link to="/" className="text-sm text-slate-500 transition hover:text-slate-300">
          ← Back to home
        </Link>
      </p>
    </AuthLayout>
  )
}

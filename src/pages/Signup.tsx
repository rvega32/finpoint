import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { AuthLayout, AuthLink } from '../components/AuthLayout'
import { isUsernameAvailable, validateUsername } from '../lib/auth'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

export function Signup() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const usernameError = validateUsername(username)
    if (usernameError) {
      setError(usernameError)
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 10) {
      setError('Password must be at least 10 characters')
      return
    }

    if (!isSupabaseConfigured || !supabase) {
      setError('Supabase is not configured. Add your credentials to .env')
      return
    }

    setLoading(true)

    try {
      const available = await isUsernameAvailable(username)
      if (!available) {
        setError('That username is already taken')
        return
      }

      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username: username.trim(),
          },
        },
      })

      if (authError) {
        setError(authError.message)
        return
      }

      if (data.session) {
        navigate('/')
        return
      }

      setSuccess('Check your email to confirm your account, then log in.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Start building your financial future with FinPoint"
      className="items-start pt-28 md:pt-36"
      footer={
        <>
          Already have an account? <AuthLink to="/login">Log in</AuthLink>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-lg border border-[#74cc00]/30 bg-[#74cc00]/10 px-4 py-3 text-sm text-brand-300">
            {success}
          </div>
        )}

        <div>
          <label htmlFor="username" className="block text-sm font-medium text-slate-300">
            Username:
          </label>
          <input
            id="username"
            type="text"
            required
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-black px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-[#74cc00]/50 focus:outline-none focus:ring-1 focus:ring-[#74cc00]/50"
            placeholder="finpoint_user"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-300">
            Email:
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-black px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-[#74cc00]/50 focus:outline-none focus:ring-1 focus:ring-[#74cc00]/50"
            placeholder="you@example.com"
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
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/10 bg-black px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-[#74cc00]/50 focus:outline-none focus:ring-1 focus:ring-[#74cc00]/50"
            placeholder="••••••••"
          />
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-300">
            Confirm Password:
          </label>
          <input
            id="confirmPassword"
            type="password"
            required
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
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
          Create account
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

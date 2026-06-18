import { Link } from 'react-router-dom'

type AuthLayoutProps = {
  title: string
  subtitle?: string
  children: React.ReactNode
  footer: React.ReactNode
  className?: string
}

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  className,
}: AuthLayoutProps) {
  return (
    <div
      className={`flex min-h-[calc(100vh-4.5rem)] items-center justify-center px-6 py-16 ${className ?? ''}`}
    >
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">{title}</h1>
          {subtitle && <p className="mt-2 text-slate-400">{subtitle}</p>}
        </div>

        <div className="rounded-2xl border border-white/5 p-6 md:p-8">{children}</div>

        <p className="mt-6 text-center text-sm text-slate-400">{footer}</p>
      </div>
    </div>
  )
}

export function AuthLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="font-medium text-[#74cc00] transition hover:text-brand-400">
      {children}
    </Link>
  )
}

import { Link } from 'react-router-dom'

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center">
          <img
            src="/FinPoint.png"
            alt="FinPoint"
            className="h-8 w-auto object-contain md:h-9"
          />
        </Link>

        <ul className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          <li>
            <a href="/#about" className="transition hover:text-white">
              About
            </a>
          </li>
          <li>
            <a href="/#features" className="transition hover:text-white">
              Features
            </a>
          </li>
          <li>
            <a href="/#how-it-works" className="transition hover:text-white">
              How it works
            </a>
          </li>
          <li>
            <a href="/#cta" className="transition hover:text-white">
              Get started
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:text-white sm:inline"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-500"
          >
            Sign up free
          </Link>
        </div>
      </nav>
    </header>
  )
}

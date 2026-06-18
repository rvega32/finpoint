import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  HeartHandshake,
  Loader2,
  MessageCircle,
  PieChart,
  Star,
  Target,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const aboutHighlights: {
  title: string
  description: string
  icon: LucideIcon
}[] = [
  {
    title: 'Built for Real Life',
    description:
      'No Wall Street jargon, just practical guidance for budgeting, saving, investing, and getting out of debt.',
    icon: HeartHandshake,
  },
  {
    title: 'Learn Together',
    description:
      'Educational lessons and community chats so individuals never have to figure out their finances alone.',
    icon: MessageCircle,
  },
  {
    title: 'Plan with Purpose',
    description:
      'Set goals, track progress, and build a roadmap you can actually follow even in a tough economy.',
    icon: Target,
  },
]

const features: {
  title: string
  description: string
  icon: LucideIcon
}[] = [
  {
    title: 'Smart Budgeting',
    description:
      'Track spending, set goals, and see exactly where your money goes each month.',
    icon: PieChart,
  },
  {
    title: 'Investing Basics',
    description:
      'Learn stocks, ETFs, and compound growth with bite-sized lessons built for beginners.',
    icon: TrendingUp,
  },
  {
    title: 'Debt Payoff Plans',
    description:
      'Compare snowball vs. avalanche strategies and build a realistic payoff timeline.',
    icon: CreditCard,
  },
  {
    title: 'Financial Literacy',
    description:
      'Master credit scores, taxes, and emergency funds through interactive guides.',
    icon: GraduationCap,
  },
]

const steps: {
  step: string
  title: string
  description: string
  icon: LucideIcon
}[] = [
  {
    step: '01',
    title: 'Create Your Account',
    description: 'Sign up in seconds and start your financial journey.',
    icon: UserPlus,
  },
  {
    step: '02',
    title: 'Set your goals',
    description: 'Tell us what you want to achieve save, invest, or pay off debt.',
    icon: Target,
  },
  {
    step: '03',
    title: 'Learn and grow',
    description: 'Follow personalized lessons and track your progress over time.',
    icon: BookOpen,
  },
]

const stats: { value: string; label: string; icon: LucideIcon }[] = [
  { value: '20+', label: 'Lessons', icon: BookOpen },
  { value: '10+', label: 'Learners', icon: Users },
  { value: '4.0', label: 'Rating', icon: Star },
]

export function Home() {
  const [connected, setConnected] = useState<boolean | null>(null)

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setConnected(false)
      return
    }

    supabase.auth
      .getSession()
      .then(() => setConnected(true))
      .catch(() => setConnected(false))
  }, [])

  const StatusIcon =
    connected === null ? Loader2 : connected ? CheckCircle2 : AlertCircle

  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-300">
            <StatusIcon
              className={`h-4 w-4 ${connected === null ? 'animate-spin' : ''}`}
            />
            </div>

          <h1 className="mx-auto max-w-4xl text-2xl font-bold tracking-tight  sm:text-3xl md:text-4xl">
           Reshape or Rebuild Your {' '}
            <span className="bg-gradient-to-r from-[#74cc00] to-[#B8860B] bg-clip-text text-transparent">
            Financial Future Today
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 md:text-xl">
            Helping build financial skills, from budgeting and saving, to investing and debt freedom. Through educational lessons, community chats, and planning your financial future. FinPoint is here to help you regain control of your financial future in a terrible economy.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/signup"
              className="w-full rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-500 sm:w-auto"
            >
              Start Learning Free
            </Link>
            <a
              href="#features"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Explore Features
            </a>
          </div>

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-white/10 pt-10">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-2">
                <stat.icon className="h-5 w-5 text-brand-400" />
                <p className="text-2xl font-bold text-white md:text-3xl">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-white/5 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">About FinPoint</h2>
            <p className="mt-4 text-slate-400">
            FinPoint was created to help individuals understand the importance of financial literacy and gain the knowledge needed to take control of their financial future. At FinPoint, we believe financial education is one of the most valuable life skills, yet it is often overlooked in traditional education. Our mission is to provide accessible resources that empower people to make informed financial decisions with confidence. According to google, "Up to 38% to 50% of people earning $100,000 or more a year report living paycheck to paycheck." it just goes to show how no matter how much money an individual makes they can still find themselves struggling financially without proper management.
            </p>
            <p className="mt-4 text-slate-400">
              We combine educational lessons, community support and feedback, and hands on planning tools
              to help individuals reshape or rebuild their financial future, one step at a time. The name FinPoint combines "finance" and "point," inspired by the map pin used to mark a destination. Just as a pin helps guide travelers to where they want to go, FinPoint helps individuals navigate their financial journey and reach their financial goals with confidence.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {aboutHighlights.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/5 p-6 text-center md:text-left"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-brand-600/15 text-[#74cc00] md:mx-0">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-white/5 bg-black py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Everything you need to get ahead
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Practical tools and lessons designed for real life, not Wall Street.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="group rounded-2xl border border-white/5 bg-black p-6 transition hover:border-brand-500/30 hover:bg-white/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-600/15 text-brand-400 transition group-hover:bg-brand-600/25">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-slate-400">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">How it works</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Three simple steps to take control of your financial future.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((item) => (
              <div key={item.step} className="relative text-center md:text-left">
                <div className="mb-4 flex items-center justify-center gap-3 md:justify-start">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/15 text-brand-400">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="text-4xl font-bold tracking-tight text-[#74cc00] md:text-5xl">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="border-t border-white/5 py-10 md:py-12">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            Ready to take the next step?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-300 md:text-base">
            Join thousands of learners building wealth, one lesson at a time. It&apos;s
            free to get started.
          </p>
          <Link
            to="/signup"
            className="mt-5 inline-block rounded-lg bg-[#74cc00] px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-brand-50"
          >
            Create free account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} FinPoint. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-slate-300">
              Privacy
            </a>
            <a href="#" className="transition hover:text-slate-300">
              Terms
            </a>
            <a href="#" className="transition hover:text-slate-300">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

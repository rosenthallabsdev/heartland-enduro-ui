import { useEffect, useState } from 'react'
import {
  Menu,
  Moon,
  Mountain,
  Sun,
  X,
} from 'lucide-react'
import {
  NavLink,
  Outlet,
  useLocation,
} from 'react-router-dom'
import type { Theme } from '../types/layout'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Registration', to: '/registration' },
  { label: 'Results', to: '/results' },
  { label: 'Rules', to: '/rules' },
  { label: 'About', to: '/about' },
]

function getInitialTheme(): Theme {
  const storedTheme =
    localStorage.getItem('heartland-theme') ??
    localStorage.getItem('hearland-theme')
  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme
  }

  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark'
  }

  return 'light'
}

export function Layout() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
    localStorage.setItem('heartland-theme', theme)
    localStorage.removeItem('hearland-theme')
  }, [theme])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3 py-2 text-sm font-semibold transition ${
      isActive
        ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-lime-300'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
    }`

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
          <NavLink to="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-emerald-500 text-slate-950">
              <Mountain size={24} strokeWidth={2.5} />
            </span>
            <span>
              <span className="block text-sm font-black uppercase tracking-wider text-slate-950 dark:text-white">
                Heartland
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                Enduro Series
              </span>
            </span>
          </NavLink>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={linkClass}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-200 px-5 py-4 lg:hidden dark:border-slate-800" aria-label="Mobile navigation">
            <div className="grid gap-1">
              {navigation.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={linkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-3">
              <Mountain size={23} className="text-emerald-500" />
              <span className="font-black uppercase tracking-wider">Heartland Enduro Series</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
              Community-first mountain bike enduro racing across the heartland.
            </p>
          </div>
          <div className="md:text-right">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">2026 Season</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Five races. One champion. All trail.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

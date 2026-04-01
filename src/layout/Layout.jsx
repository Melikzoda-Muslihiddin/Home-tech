import { Link, Outlet, useLocation } from 'react-router-dom'

export default function Layout() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-grid-pattern grid-bg">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <Link to="/" className="text-xl font-black tracking-wide text-white">
              Neon Users Hub
            </Link>
            <p className="mt-1 text-xs text-slate-400">OOP + React + Vite + Tailwind + MUI</p>
          </div>

          <nav className="flex items-center gap-3">
            <Link
              to="/"
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                location.pathname === '/'
                  ? 'bg-indigo-500 text-white shadow-neon'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}

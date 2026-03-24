import { Link, NavLink, Outlet } from 'react-router-dom'

import { Button } from '@/components/ui/button'

const navItems = [
  { label: 'Overview', to: '/company/overview' },
  { label: 'Orders', to: '/company/orders' },
  { label: 'Settings', to: '/company/settings' },
]

export function CompanyLayout() {
  return (
    <div className="min-h-screen bg-white text-foreground">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <Link to="/company/overview" className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-xs font-semibold text-white">
              CA
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-900">Company Admin</p>
              <p className="text-xs text-slate-500">Tenant workspace</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-5 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive ? 'text-slate-900' : 'text-slate-500'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Button size="sm" variant="outline">
            Switch tenant
          </Button>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}

import { Link, NavLink, Outlet } from 'react-router-dom'

import { Button } from '@/components/ui/button'

const navItems = [
  { label: 'Overview', to: '/customer/overview' },
  { label: 'Orders', to: '/customer/orders' },
  { label: 'Settings', to: '/customer/settings' },
]

export function CustomerLayout() {
  return (
    <div className="min-h-screen bg-white text-foreground">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <Link to="/customer/overview" className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-xs font-semibold text-white">
              CU
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-900">Customer</p>
              <p className="text-xs text-slate-500">Personal profile</p>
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
          <Button size="sm" variant="ghost">
            New order
          </Button>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}

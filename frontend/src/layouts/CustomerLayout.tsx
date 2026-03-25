import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Bell, MapPin, Moon, Sun } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { SignOutButton } from '@/components/auth/SignOutButton'

const navItems = [
  { label: 'Discover', to: '/customer/overview' },
  { label: 'Restaurants', to: '/customer/restaurants' },
  { label: 'Promotions', to: '/customer/promotions' },
  { label: 'Orders', to: '/customer/orders' },
  { label: 'Settings', to: '/customer/settings' },
]

export function CustomerLayout() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    return (window.localStorage.getItem('customer_theme') as 'light' | 'dark') ?? 'light'
  })

  useEffect(() => {
    if (typeof document === 'undefined') return
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    window.localStorage.setItem('customer_theme', theme)
  }, [theme])

  return (
    <div className="min-h-screen bg-[#fff5f8] text-[#261421] dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-pink-200/70 bg-[#fff5f8]/90 backdrop-blur dark:border-white/10 dark:bg-slate-950/80">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <Link to="/customer/overview" className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-[#ff4d8d] text-xs font-semibold text-white shadow-sm dark:bg-cyan-500/20 dark:text-cyan-200">
              FP
            </span>
            <div>
              <p className="text-sm font-semibold text-[#3d1b2f] dark:text-white">Foodly</p>
              <p className="text-xs text-[#8d5b72] dark:text-slate-400">Delivering happiness</p>
            </div>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-center gap-2 rounded-full border border-pink-200/70 bg-white px-3 py-1 text-xs text-[#7f4f67] dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#ff4d8d] dark:text-cyan-300" />
              Downtown · 12-14 min
            </div>
          </div>

          <nav className="hidden items-center gap-2 rounded-full bg-white px-2 py-1 shadow-sm md:flex dark:bg-white/5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-1 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#ff4d8d] text-white dark:bg-cyan-400 dark:text-slate-950'
                      : 'text-[#7f4f67] hover:text-[#3d1b2f] dark:text-slate-300 dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button size="sm" className="rounded-full bg-[#ff4d8d] text-white hover:bg-[#ff2f7b] dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300">
              New order
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="rounded-full text-[#7f4f67] dark:text-slate-300"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button size="icon" variant="ghost" className="rounded-full text-[#7f4f67] dark:text-slate-300">
              <Bell className="h-4 w-4" />
            </Button>
            <SignOutButton size="sm" variant="ghost" />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}

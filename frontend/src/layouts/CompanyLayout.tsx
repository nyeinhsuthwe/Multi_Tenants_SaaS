import { Link, NavLink, Outlet } from 'react-router-dom'
import {
  BarChart3,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  Megaphone,
  Package,
  Settings,
  ShoppingBag,
  Tags,
  Users,
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'

import { Button } from '@/components/ui/button'
import { SignOutButton } from '@/components/auth/SignOutButton'
import { API_BASE, api } from '@/lib/api'
import { useAuthStore } from '@/stores/useAuthStore'

const navItems = [
  { label: 'Overview', to: '/company/overview', icon: LayoutDashboard },
  { label: 'Orders', to: '/company/orders', icon: ClipboardList },
  { label: 'Menu / Products', to: '/company/menu', icon: Tags },
  { label: 'Categories', to: '/company/categories', icon: Tags },
  { label: 'Staff', to: '/company/staff', icon: Users },
  { label: 'Customers', to: '/company/customers', icon: ShoppingBag },
  { label: 'Promotions', to: '/company/promotions', icon: Megaphone },
  { label: 'Inventory', to: '/company/inventory', icon: Package },
  { label: 'Reports', to: '/company/reports', icon: BarChart3 },
  { label: 'Settings', to: '/company/settings', icon: Settings },
  { label: 'Billing', to: '/company/billing', icon: CreditCard },
]

export function CompanyLayout() {
  const token = useAuthStore((state) => state.token)
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const { data: profile } = useQuery({
    queryKey: ['tenant-profile'],
    queryFn: () => {
      if (!token) return Promise.resolve(null)
      return api.getTenantProfile(token)
    },
    enabled: Boolean(token),
  })

  return (
    <div className="dark min-h-screen bg-slate-950 text-slate-100">
      <aside className="fixed inset-y-0 left-0 z-40 w-64 border-r border-white/10 bg-slate-950/70 text-slate-100 backdrop-blur">
        <div className="flex items-center gap-3 px-6 py-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/20 text-sm font-semibold text-cyan-300">
            TA
          </div>
          <div>
            <p className="text-sm font-semibold">Tenant Workspace</p>
            <p className="text-xs text-slate-400">Restaurant admin</p>
          </div>
        </div>
        <nav className="mt-4 flex h-[calc(100%-120px)] flex-col gap-1 overflow-y-auto px-3 pb-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="pl-64">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur">
          <div className="flex h-16 items-center justify-between px-6">
            <Link to="/company/overview" className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-cyan-500/20 text-xs font-semibold text-cyan-200">
                {profile?.logoUrl ? (
                  <img
                    src={
                      profile.logoUrl.startsWith('http')
                        ? profile.logoUrl
                        : `${uploadsBase}${profile.logoUrl}`
                    }
                    alt={profile.companyName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  'CA'
                )}
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  {profile?.companyName ?? 'Company Admin'}
                </p>
                <p className="text-xs text-slate-400">Tenant workspace</p>
              </div>
            </Link>
            <div className="flex items-center gap-2">
              <Button size="sm" className="bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                Switch tenant
              </Button>
              <SignOutButton size="sm" variant="ghost" />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-6 py-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

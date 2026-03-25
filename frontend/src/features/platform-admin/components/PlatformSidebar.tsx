import {
  Activity,
  BarChart3,
  ClipboardList,
  CreditCard,
  FileText,
  Flag,
  HeartPulse,
  LayoutDashboard,
  ReceiptText,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Tenants', to: '/tenants', icon: ClipboardList },
  { label: 'Subscriptions', to: '/subscriptions', icon: CreditCard },
  { label: 'Orders', to: '/orders', icon: Activity },
  { label: 'Purchases', to: '/purchases', icon: ReceiptText },
  { label: 'Users', to: '/users', icon: Users },
  { label: 'Reports', to: '/reports', icon: BarChart3 },
  { label: 'Audit Logs', to: '/audit-logs', icon: ShieldCheck },
  { label: 'Settings', to: '/settings', icon: Settings },
  { label: 'Support', to: '/support', icon: FileText },
  { label: 'Feature Flags', to: '/feature-flags', icon: Flag },
  { label: 'Health', to: '/health', icon: HeartPulse },
]

export function PlatformSidebar() {
  return (
    <aside className="group flex h-full w-16 flex-col border-r border-white/10 bg-slate-950/60 px-3 py-6 text-slate-200 transition-all duration-300 md:w-60">
      <div className="flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300">
          <span className="text-sm font-semibold">PA</span>
        </div>
        <div className="hidden flex-col md:flex">
          <span className="text-sm font-semibold text-white">Platform Admin</span>
          <span className="text-xs text-slate-400">Global workspace</span>
        </div>
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-slate-300 hover:bg-white/5'
              }`
            }
          >
            <item.icon className="h-4 w-4" />
            <span className="hidden md:inline">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-slate-300">
        <p className="hidden md:block">System uptime</p>
        <p className="mt-1 text-sm font-semibold text-white">99.98%</p>
      </div>
    </aside>
  )
}

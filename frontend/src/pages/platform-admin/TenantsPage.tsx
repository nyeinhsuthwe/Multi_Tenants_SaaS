import { useMemo, useState } from 'react'
import { ArrowUpRight, Key, PauseCircle, PlayCircle, RefreshCcw, User } from 'lucide-react'

import { Button } from '@/components/ui/button'

type Tenant = {
  id: string
  name: string
  owner: string
  plan: 'Starter' | 'Growth' | 'Premium' | 'Enterprise'
  status: 'Active' | 'Suspended' | 'Pending'
  orders: number
  revenue: string
}

const tenants: Tenant[] = [
  {
    id: 't-1',
    name: 'Golden Spoon',
    owner: 'Lina Perez',
    plan: 'Growth',
    status: 'Active',
    orders: 1280,
    revenue: '$84,200',
  },
  {
    id: 't-2',
    name: 'River Bento',
    owner: 'Kai Chen',
    plan: 'Premium',
    status: 'Suspended',
    orders: 940,
    revenue: '$52,910',
  },
  {
    id: 't-3',
    name: 'Lotus Kitchen',
    owner: 'Avery Tan',
    plan: 'Starter',
    status: 'Active',
    orders: 680,
    revenue: '$38,440',
  },
  {
    id: 't-4',
    name: 'Rice Bowl Co.',
    owner: 'Sofia Park',
    plan: 'Enterprise',
    status: 'Pending',
    orders: 320,
    revenue: '$18,200',
  },
]

const planColors: Record<Tenant['plan'], string> = {
  Starter: 'bg-slate-500/20 text-slate-200',
  Growth: 'bg-cyan-500/20 text-cyan-300',
  Premium: 'bg-fuchsia-500/20 text-fuchsia-300',
  Enterprise: 'bg-emerald-500/20 text-emerald-300',
}

const statusColors: Record<Tenant['status'], string> = {
  Active: 'text-emerald-300',
  Suspended: 'text-rose-300',
  Pending: 'text-amber-300',
}

const drawerTabs = ['Overview', 'Subscription', 'Feature Limits', 'Timeline', 'Actions'] as const

type DrawerTab = (typeof drawerTabs)[number]

export function TenantsPage() {
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(tenants[0])
  const [search, setSearch] = useState('')
  const [planFilter, setPlanFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [activeTab, setActiveTab] = useState<DrawerTab>('Overview')

  const filtered = useMemo(() => {
    return tenants.filter((tenant) => {
      const matchesSearch = tenant.name.toLowerCase().includes(search.toLowerCase())
      const matchesPlan = planFilter === 'All' || tenant.plan === planFilter
      const matchesStatus = statusFilter === 'All' || tenant.status === statusFilter
      return matchesSearch && matchesPlan && matchesStatus
    })
  }, [search, planFilter, statusFilter])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Tenants</p>
          <h2 className="text-2xl font-semibold text-white">Tenant management</h2>
          <p className="text-sm text-slate-400">
            Review onboarding, performance, and subscriptions.
          </p>
        </div>
        <Button className="rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400">
          Invite tenant
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search tenants"
          className="flex-1 rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white outline-none"
        />
        <select
          value={planFilter}
          onChange={(event) => setPlanFilter(event.target.value)}
          className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white"
        >
          <option>All</option>
          <option>Starter</option>
          <option>Growth</option>
          <option>Premium</option>
          <option>Enterprise</option>
        </select>
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white"
        >
          <option>All</option>
          <option>Active</option>
          <option>Suspended</option>
          <option>Pending</option>
        </select>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.map((tenant) => (
          <button
            key={tenant.id}
            onClick={() => {
              setSelectedTenant(tenant)
              setActiveTab('Overview')
            }}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left shadow-sm backdrop-blur-sm transition hover:scale-[1.01]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-lg font-semibold text-white">{tenant.name}</p>
                <p className="text-xs text-slate-400">Owner: {tenant.owner}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
              <span className={`rounded-full px-3 py-1 ${planColors[tenant.plan]}`}>
                {tenant.plan}
              </span>
              <span className={`flex items-center gap-2 ${statusColors[tenant.status]}`}>
                <span className="h-2 w-2 rounded-full bg-current" />
                {tenant.status}
              </span>
              <span className="text-slate-400">{tenant.orders} orders</span>
              <span className="text-white">{tenant.revenue}</span>
            </div>
          </button>
        ))}
      </div>

      {selectedTenant && (
        <aside className="fixed bottom-0 right-0 top-0 z-40 w-full max-w-xl border-l border-white/10 bg-slate-950/95 p-6 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">{selectedTenant.name}</p>
              <p className="text-xs text-slate-400">Owner: {selectedTenant.owner}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSelectedTenant(null)}>
              Close
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            {drawerTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-3 py-1 transition ${
                  activeTab === tab
                    ? 'bg-white/15 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-4 text-sm text-slate-300">
            {activeTab === 'Overview' && (
              <div className="space-y-2">
                <p>Status: {selectedTenant.status}</p>
                <p>Plan: {selectedTenant.plan}</p>
                <p>Total orders: {selectedTenant.orders}</p>
                <p>MTD revenue: {selectedTenant.revenue}</p>
              </div>
            )}
            {activeTab === 'Subscription' && (
              <div className="space-y-2">
                <p>Billing cycle: Monthly</p>
                <p>Next renewal: Apr 21, 2026</p>
                <p>Payment method: Visa •••• 4242</p>
              </div>
            )}
            {activeTab === 'Feature Limits' && (
              <div className="space-y-2">
                <p>Locations: 12</p>
                <p>Active staff: 68</p>
                <p>API requests: 2M / month</p>
              </div>
            )}
            {activeTab === 'Timeline' && (
              <ul className="space-y-2 text-xs text-slate-400">
                <li>Mar 18: Onboarding completed</li>
                <li>Mar 21: Upgraded to Growth</li>
                <li>Mar 23: Added 4 new locations</li>
              </ul>
            )}
            {activeTab === 'Actions' && (
              <div className="grid gap-3">
                <Button variant="outline" className="rounded-xl border-white/10 text-slate-200">
                  <PauseCircle className="mr-2 h-4 w-4" />
                  Suspend
                </Button>
                <Button variant="outline" className="rounded-xl border-white/10 text-slate-200">
                  <PlayCircle className="mr-2 h-4 w-4" />
                  Activate
                </Button>
                <Button variant="outline" className="rounded-xl border-white/10 text-slate-200">
                  <User className="mr-2 h-4 w-4" />
                  Login as owner
                </Button>
                <Button variant="outline" className="rounded-xl border-white/10 text-slate-200">
                  <RefreshCcw className="mr-2 h-4 w-4" />
                  Force sync
                </Button>
                <Button variant="outline" className="rounded-xl border-white/10 text-slate-200">
                  <Key className="mr-2 h-4 w-4" />
                  Reset API key
                </Button>
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  )
}

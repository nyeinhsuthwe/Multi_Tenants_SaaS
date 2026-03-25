import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowUpRight, Key, PauseCircle, PlayCircle, RefreshCcw, User } from 'lucide-react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import { Button } from '@/components/ui/button'
import { API_BASE, api } from '@/lib/api'
import { useAuthStore } from '@/stores/useAuthStore'

type Tenant = {
  id: string
  name: string
  ownerEmail: string
  plan: 'full' | '6months' | '12months' | 'none'
  status: 'active' | 'suspended' | 'pending'
  logoUrl?: string | null
  orders: number
  revenue: string
}

const toTenantCard = (tenant: {
  id: string
  companyName: string
  companyEmail: string
  status: string
  plan: { type: string } | null
  logoUrl?: string | null
}): Tenant => ({
  id: tenant.id,
  name: tenant.companyName,
  ownerEmail: tenant.companyEmail,
  plan: (tenant.plan?.type as Tenant['plan']) ?? 'none',
  status: (tenant.status as Tenant['status']) ?? 'pending',
  logoUrl: tenant.logoUrl ?? null,
  orders: 0,
  revenue: '$0',
})

const planColors: Record<Tenant['plan'], string> = {
  full: 'bg-cyan-500/20 text-cyan-300',
  '6months': 'bg-fuchsia-500/20 text-fuchsia-300',
  '12months': 'bg-emerald-500/20 text-emerald-300',
  none: 'bg-slate-500/20 text-slate-200',
}

const statusColors: Record<Tenant['status'], string> = {
  active: 'text-emerald-300',
  suspended: 'text-rose-300',
  pending: 'text-amber-300',
}

const drawerTabs = ['Overview', 'Subscription', 'Feature Limits', 'Timeline', 'Actions'] as const

type DrawerTab = (typeof drawerTabs)[number]

export function TenantsPage() {
  const token = useAuthStore((state) => state.token)
  const queryClient = useQueryClient()
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const { data: tenantRows = [] } = useQuery({
    queryKey: ['tenants'],
    queryFn: () => {
      if (!token) return Promise.resolve([])
      return api.listTenants(token)
    },
    enabled: Boolean(token),
    refetchInterval: 5000,
  })
  const tenants = useMemo(() => tenantRows.map(toTenantCard), [tenantRows])
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(tenants[0] ?? null)
  const [search, setSearch] = useState('')
  const [planFilter, setPlanFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [activeTab, setActiveTab] = useState<DrawerTab>('Overview')
  const [form, setForm] = useState({
    companyName: '',
    companyEmail: '',
    adminName: '',
    adminEmail: '',
    password: '',
  })
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  const onChange =
    (field: keyof typeof form) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }))
    }

  const onCreateTenant = async (event: FormEvent) => {
    event.preventDefault()
    setFormError(null)
    if (!token) return

    try {
      const payload = new FormData()
      payload.append('companyName', form.companyName.trim())
      payload.append('companyEmail', form.companyEmail.trim())
      payload.append('adminName', form.adminName.trim())
      payload.append('adminEmail', form.adminEmail.trim())
      payload.append('adminPassword', form.password)
      if (logoFile) payload.append('logo', logoFile)

      await api.createTenantByPlatform(token, payload)
      setForm({
        companyName: '',
        companyEmail: '',
        adminName: '',
        adminEmail: '',
        password: '',
      })
      setLogoFile(null)
      setLogoPreview(null)
      queryClient.invalidateQueries({ queryKey: ['tenants'] })
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to create tenant.')
    }
  }

  const filtered = useMemo(() => {
    return tenants.filter((tenant) => {
      const matchesSearch = tenant.name.toLowerCase().includes(search.toLowerCase())
      const matchesPlan = planFilter === 'All' || tenant.plan === planFilter
      const matchesStatus = statusFilter === 'All' || tenant.status === statusFilter
      return matchesSearch && matchesPlan && matchesStatus
    })
  }, [search, planFilter, statusFilter, tenants])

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

      <form
        onSubmit={onCreateTenant}
        className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200 md:grid-cols-5"
      >
        <input
          value={form.companyName}
          onChange={onChange('companyName')}
          placeholder="Company name"
          className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white outline-none"
          required
        />
        <input
          type="email"
          value={form.companyEmail}
          onChange={onChange('companyEmail')}
          placeholder="Company email"
          className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white outline-none"
          required
        />
        <input
          value={form.adminName}
          onChange={onChange('adminName')}
          placeholder="Admin name"
          className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white outline-none"
          required
        />
        <input
          type="email"
          value={form.adminEmail}
          onChange={onChange('adminEmail')}
          placeholder="Admin email"
          className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white outline-none"
          required
        />
        <input
          type="password"
          value={form.password}
          onChange={onChange('password')}
          placeholder="Temp password"
          className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white outline-none"
          required
        />
        <label className="md:col-span-2 flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/10 bg-slate-950/40 px-3 py-2 text-xs text-slate-400">
          <span>{logoFile ? logoFile.name : 'Upload logo (optional)'}</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null
              setLogoFile(file)
              if (file) {
                const reader = new FileReader()
                reader.onload = () =>
                  setLogoPreview(typeof reader.result === 'string' ? reader.result : null)
                reader.readAsDataURL(file)
              } else {
                setLogoPreview(null)
              }
            }}
          />
          <span className="rounded-full bg-white/10 px-2 py-1 text-[10px]">Browse</span>
        </label>
        {logoPreview ? (
          <div className="md:col-span-5 rounded-xl border border-white/10 bg-slate-950/40 p-3">
            <img
              src={logoPreview}
              alt="Logo preview"
              className="max-h-32 w-full rounded-lg object-contain"
            />
          </div>
        ) : null}
        <div className="md:col-span-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            Create a tenant admin account and add it to the platform list.
          </p>
          <Button type="submit" className="rounded-xl bg-emerald-400 text-slate-950 hover:bg-emerald-300">
            Create tenant
          </Button>
        </div>
        {formError ? (
          <div className="md:col-span-5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
            {formError}
          </div>
        ) : null}
      </form>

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
          <option>full</option>
          <option>6months</option>
          <option>12months</option>
          <option>none</option>
        </select>
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white"
        >
          <option>All</option>
          <option>active</option>
          <option>suspended</option>
          <option>pending</option>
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
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                {tenant.logoUrl ? (
                  <img
                    src={`${uploadsBase}${tenant.logoUrl}`}
                    alt={tenant.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                    N/A
                  </div>
                )}
              </div>
              <div>
                <p className="text-lg font-semibold text-white">{tenant.name}</p>
                <p className="text-xs text-slate-400">Admin: {tenant.ownerEmail}</p>
              </div>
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
        <aside className="fixed bottom-0 right-0 top-0 z-40 w-full max-w-xl border-l border-white/10 bg-slate-950/95 shadow-2xl backdrop-blur">
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                  {selectedTenant.logoUrl ? (
                    <img
                      src={`${uploadsBase}${selectedTenant.logoUrl}`}
                      alt={selectedTenant.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                      N/A
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{selectedTenant.name}</p>
                  <p className="text-xs text-slate-400">Admin: {selectedTenant.ownerEmail}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setSelectedTenant(null)}>
                Close
              </Button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Tenant status</p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-200">
                  <span className={`rounded-full px-3 py-1 text-xs ${statusColors[selectedTenant.status]}`}>
                    {selectedTenant.status}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs ${planColors[selectedTenant.plan]}`}>
                    {selectedTenant.plan}
                  </span>
                  <span className="text-slate-400">{selectedTenant.orders} orders</span>
                  <span className="text-white">{selectedTenant.revenue}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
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

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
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
            </div>
          </div>
        </aside>
      )}
    </div>
  )
}

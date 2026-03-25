import { useEffect, useMemo, useRef, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import { Card } from '@/components/ui/card'
import { API_BASE, api } from '@/lib/api'
import { useAuthStore } from '@/stores/useAuthStore'
import {
  PurchaseDrawer,
  PurchaseListCard,
  type PurchaseForm,
  type PurchaseItem,
} from '@/features/platform-admin/components/PurchaseDrawer'

export function PurchasesPage() {
  const queryClient = useQueryClient()
  const token = useAuthStore((state) => state.token)
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const { data: purchases = [] } = useQuery({
    queryKey: ['purchases'],
    queryFn: () => {
      if (!token) return Promise.resolve([])
      return api.listPurchases(token)
    },
    enabled: Boolean(token),
    refetchInterval: 5000,
  })
  const [selected, setSelected] = useState<PurchaseItem | null>(null)
  const didAutoSelect = useRef(false)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [form, setForm] = useState<PurchaseForm>(() => ({
    companyName: '',
    adminName: '',
    adminEmail: '',
    password: '',
  }))
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  const selectPurchase = (purchase: PurchaseItem) => {
    setSelected(purchase)
    setForm({
      companyName: purchase.tenantName,
      adminName: '',
      adminEmail: purchase.ownerEmail ?? '',
      password: '',
    })
    setLogoFile(null)
    setLogoPreview(null)
    setFormError(null)
  }

  useEffect(() => {
    if (!selected && purchases.length > 0 && !didAutoSelect.current) {
      selectPurchase(purchases[0])
      didAutoSelect.current = true
      return
    }
    if (selected) {
      const updated = purchases.find((item) => item.id === selected.id)
      if (updated && updated !== selected) {
        selectPurchase(updated)
      }
    }
  }, [purchases, selected])

  const filtered = useMemo(() => {
    return purchases.filter((purchase) => {
      const matchesSearch =
        purchase.tenantName.toLowerCase().includes(search.toLowerCase()) ||
        purchase.ownerEmail.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'All' || purchase.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [purchases, search, statusFilter])

  const approvePurchase = async () => {
    if (!selected) return
    if (!token) return
    await api.approvePurchase(token, selected.id)
    queryClient.invalidateQueries({ queryKey: ['purchases'] })
  }

  const rejectPurchase = async () => {
    if (!selected) return
    if (!token) return
    await api.rejectPurchase(token, selected.id)
    queryClient.invalidateQueries({ queryKey: ['purchases'] })
  }

  const onCreateTenant = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!selected) return
    if (!token) return
    setFormError(null)

    try {
      const payload = new FormData()
      payload.append('tenantId', selected.tenantId)
      payload.append('companyName', form.companyName.trim())
      payload.append('adminName', form.adminName.trim())
      payload.append('adminEmail', form.adminEmail.trim())
      payload.append('adminPassword', form.password)
      if (logoFile) payload.append('logo', logoFile)

      await api.createTenantByPlatform(token, payload)
      setForm((prev) => ({ ...prev, password: '' }))
      setLogoFile(null)
      setLogoPreview(null)
      queryClient.invalidateQueries({ queryKey: ['purchases'] })
      queryClient.invalidateQueries({ queryKey: ['tenants'] })
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to create tenant.')
    }
  }

  const stats = useMemo(
    () => ({
      pending: purchases.filter((purchase) => purchase.status === 'pending').length,
      approved: purchases.filter((purchase) => purchase.status === 'approved').length,
      rejected: purchases.filter((purchase) => purchase.status === 'rejected').length,
    }),
    [purchases],
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Purchases</p>
          <h2 className="text-2xl font-semibold text-white">Tenant purchase approvals</h2>
          <p className="text-sm text-slate-400">
            Review new purchases, approve payments, and manually create tenant accounts.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
          Manual provisioning enabled
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs uppercase text-slate-500">Pending</p>
          <p className="mt-2 text-2xl font-semibold text-white">{stats.pending}</p>
        </Card>
        <Card className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs uppercase text-slate-500">Approved</p>
          <p className="mt-2 text-2xl font-semibold text-white">{stats.approved}</p>
        </Card>
        <Card className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs uppercase text-slate-500">Rejected</p>
          <p className="mt-2 text-2xl font-semibold text-white">{stats.rejected}</p>
        </Card>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search tenant or email"
          className="flex-1 rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white outline-none"
        />
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white"
        >
          <option>All</option>
          <option>pending</option>
          <option>approved</option>
          <option>rejected</option>
        </select>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.map((purchase) => (
          <PurchaseListCard
            key={purchase.id}
            purchase={purchase}
            uploadsBase={uploadsBase}
            onSelect={selectPurchase}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-slate-400">
          No purchases match the current filters.
        </Card>
      )}

      {selected && (
        <PurchaseDrawer
          purchase={selected}
          uploadsBase={uploadsBase}
          form={form}
          logoFile={logoFile}
          logoPreview={logoPreview}
          formError={formError}
          onClose={() => setSelected(null)}
          onApprove={approvePurchase}
          onReject={rejectPurchase}
          onSubmit={onCreateTenant}
          onFormChange={(updates) => setForm((prev) => ({ ...prev, ...updates }))}
          onLogoChange={(file, preview) => {
            setLogoFile(file)
            setLogoPreview(preview)
          }}
        />
      )}
    </div>
  )
}

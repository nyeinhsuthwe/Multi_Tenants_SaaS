import { CheckCircle2, FileText, XCircle } from 'lucide-react'

import { Button } from '@/components/ui/button'

export type PurchaseItem = {
  id: string
  tenantId: string
  tenantName: string
  ownerEmail: string
  tenantLogoUrl?: string | null
  planType: string
  amount: number
  discountPercent: number
  startDate: string
  endDate: string
  status: 'pending' | 'approved' | 'rejected'
  receiptImageUrl: string
  createdAt: string
  approvedAt: string | null
}

export type PurchaseForm = {
  companyName: string
  adminName: string
  adminEmail: string
  password: string
}

const statusStyles: Record<PurchaseItem['status'], string> = {
  pending: 'text-amber-300',
  approved: 'text-emerald-300',
  rejected: 'text-rose-300',
}

const statusBadge: Record<PurchaseItem['status'], string> = {
  pending: 'bg-amber-500/15 text-amber-200',
  approved: 'bg-emerald-500/15 text-emerald-200',
  rejected: 'bg-rose-500/15 text-rose-200',
}

type PurchaseListCardProps = {
  purchase: PurchaseItem
  uploadsBase: string
  onSelect: (purchase: PurchaseItem) => void
}

export function PurchaseListCard({ purchase, uploadsBase, onSelect }: PurchaseListCardProps) {
  const logoSrc = purchase.tenantLogoUrl
    ? purchase.tenantLogoUrl.startsWith('http')
      ? purchase.tenantLogoUrl
      : `${uploadsBase}${purchase.tenantLogoUrl}`
    : null

  return (
    <button
      onClick={() => onSelect(purchase)}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left shadow-sm transition hover:scale-[1.01]"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
            {logoSrc ? (
              <img src={logoSrc} alt={purchase.tenantName} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                N/A
              </div>
            )}
          </div>
          <div>
            <p className="text-lg font-semibold text-white">{purchase.tenantName}</p>
            <p className="text-xs text-slate-400">{purchase.ownerEmail}</p>
          </div>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs ${statusBadge[purchase.status]}`}>
          {purchase.status}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-300">
        <span className="rounded-full bg-white/10 px-3 py-1">{purchase.planType}</span>
        <span>${purchase.amount}</span>
        <span className="text-slate-500">
          {new Date(purchase.createdAt).toLocaleDateString()}
        </span>
      </div>
    </button>
  )
}

type PurchaseDrawerProps = {
  purchase: PurchaseItem
  uploadsBase: string
  form: PurchaseForm
  logoFile: File | null
  logoPreview: string | null
  formError: string | null
  onClose: () => void
  onApprove: () => void
  onReject: () => void
  onSubmit: (event: React.FormEvent) => void
  onFormChange: (updates: Partial<PurchaseForm>) => void
  onLogoChange: (file: File | null, preview: string | null) => void
}

export function PurchaseDrawer({
  purchase,
  uploadsBase,
  form,
  logoFile,
  logoPreview,
  formError,
  onClose,
  onApprove,
  onReject,
  onSubmit,
  onFormChange,
  onLogoChange,
}: PurchaseDrawerProps) {
  const canEdit = purchase.status === 'approved'
  const receiptSrc = purchase.receiptImageUrl.startsWith('http')
    ? purchase.receiptImageUrl
    : `${uploadsBase}${purchase.receiptImageUrl}`
  const logoSrc = purchase.tenantLogoUrl
    ? purchase.tenantLogoUrl.startsWith('http')
      ? purchase.tenantLogoUrl
      : `${uploadsBase}${purchase.tenantLogoUrl}`
    : null

  return (
    <aside className="fixed bottom-0 right-0 top-0 z-40 w-full max-w-xl border-l border-white/10 bg-slate-950/95 shadow-2xl backdrop-blur">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
              {logoSrc ? (
                <img src={logoSrc} alt={purchase.tenantName} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                  N/A
                </div>
              )}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{purchase.tenantName}</p>
              <p className="text-xs text-slate-400">{purchase.ownerEmail}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Status</p>
                <p className={`mt-2 text-lg font-semibold ${statusStyles[purchase.status]}`}>
                  {purchase.status}
                </p>
              </div>
              <div className="text-right text-xs text-slate-400">
                <p>Submitted</p>
                <p className="text-slate-200">
                  {new Date(purchase.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-2 text-xs text-slate-400 md:grid-cols-2">
              <div>
                <p className="uppercase tracking-[0.2em] text-slate-500">Plan term</p>
                <p className="text-sm text-slate-200">{purchase.planType}</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.2em] text-slate-500">Amount</p>
                <p className="text-sm text-slate-200">${purchase.amount}</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.2em] text-slate-500">Tenant ID</p>
                <p className="text-sm text-slate-200">{purchase.tenantId}</p>
              </div>
              {purchase.approvedAt && (
                <div>
                  <p className="uppercase tracking-[0.2em] text-slate-500">Approved</p>
                  <p className="text-sm text-slate-200">
                    {new Date(purchase.approvedAt).toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </div>

          {purchase.receiptImageUrl ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Receipt</p>
                <span className="text-xs text-slate-400">Transaction proof</span>
              </div>
              <div className="mt-3 rounded-xl border border-white/10 bg-slate-950/40 p-3">
                <img
                  src={receiptSrc}
                  alt={`${purchase.tenantName} receipt`}
                  className="max-h-72 w-full rounded-lg object-contain"
                />
              </div>
            </div>
          ) : null}

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Actions</p>
            <div className="mt-4 grid gap-3">
              <Button
                className="rounded-xl bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                onClick={onApprove}
                disabled={purchase.status !== 'pending'}
              >
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Approve purchase
              </Button>
              <Button
                variant="outline"
                className="rounded-xl border-rose-500/40 text-rose-200"
                onClick={onReject}
                disabled={purchase.status !== 'pending'}
              >
                <XCircle className="mr-2 h-4 w-4" />
                Reject purchase
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-500">
              <FileText className="h-4 w-4" />
              Create tenant account
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Manual provisioning is available after approval.
            </p>

            <form onSubmit={onSubmit} className="mt-4 grid gap-3 text-sm text-slate-200">
              <input
                value={form.companyName}
                onChange={(event) => onFormChange({ companyName: event.target.value })}
                placeholder="Company name"
                className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white outline-none"
                required
                disabled={!canEdit}
              />
              <input
                value={form.adminName}
                onChange={(event) => onFormChange({ adminName: event.target.value })}
                placeholder="Admin name"
                className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white outline-none"
                required
                disabled={!canEdit}
              />
              <input
                type="email"
                value={form.adminEmail}
                onChange={(event) => onFormChange({ adminEmail: event.target.value })}
                placeholder="Admin email"
                className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white outline-none"
                required
                disabled={!canEdit}
              />
              <input
                type="password"
                value={form.password}
                onChange={(event) => onFormChange({ password: event.target.value })}
                placeholder="Temp password"
                className="rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-white outline-none"
                required
                disabled={!canEdit}
              />
              <label className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/10 bg-slate-950/40 px-3 py-2 text-xs text-slate-400">
                <span>{logoFile ? logoFile.name : 'Upload logo (optional)'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0] ?? null
                    if (!file) {
                      onLogoChange(null, null)
                      return
                    }
                    const reader = new FileReader()
                    reader.onload = () =>
                      onLogoChange(file, typeof reader.result === 'string' ? reader.result : null)
                    reader.readAsDataURL(file)
                  }}
                />
                <span className="rounded-full bg-white/10 px-2 py-1 text-[10px]">Browse</span>
              </label>
              {logoPreview ? (
                <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
                  <img
                    src={logoPreview}
                    alt="Logo preview"
                    className="max-h-24 w-full rounded-lg object-contain"
                  />
                </div>
              ) : null}
              <Button
                type="submit"
                className="rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                disabled={!canEdit}
              >
                Create tenant account
              </Button>
            </form>
            {formError ? (
              <div className="mt-3 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                {formError}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </aside>
  )
}

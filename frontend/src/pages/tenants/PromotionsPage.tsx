import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { BadgePercent, Pencil, Plus, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { API_BASE, api } from '@/lib/api'
import { useAuthStore } from '@/stores/useAuthStore'

type PromotionForm = {
  title: string
  description: string
  discountType: 'percent' | 'amount'
  discountValue: string
  minOrderAmount: string
  startAt: string
  endAt: string
  isActive: boolean
  image: File | null
}

export function PromotionsPage() {
  const { token } = useAuthStore()
  const queryClient = useQueryClient()
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const [error, setError] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<PromotionForm>({
    title: '',
    description: '',
    discountType: 'percent',
    discountValue: '',
    minOrderAmount: '',
    startAt: '',
    endAt: '',
    isActive: true,
    image: null,
  })

  const { data: promotions = [] } = useQuery({
    queryKey: ['promotions'],
    queryFn: () => {
      if (!token) return Promise.resolve([])
      return api.listPromotions(token)
    },
    enabled: Boolean(token),
  })

  const resetForm = () => {
    setForm({
      title: '',
      description: '',
      discountType: 'percent',
      discountValue: '',
      minOrderAmount: '',
      startAt: '',
      endAt: '',
      isActive: true,
      image: null,
    })
    setPreview(null)
    setEditingId(null)
    setError(null)
  }

  const buildPayload = () => {
    const payload = new FormData()
    payload.append('title', form.title)
    payload.append('description', form.description)
    payload.append('discountType', form.discountType)
    payload.append('discountValue', form.discountValue)
    payload.append('minOrderAmount', form.minOrderAmount)
    payload.append('startAt', form.startAt)
    payload.append('endAt', form.endAt)
    payload.append('isActive', String(form.isActive))
    if (form.image) payload.append('image', form.image)
    return payload
  }

  const createPromotion = useMutation({
    mutationFn: async () => {
      if (!token) return null
      return api.createPromotion(token, buildPayload())
    },
    onSuccess: () => {
      resetForm()
      queryClient.invalidateQueries({ queryKey: ['promotions'] })
    },
    onError: (err) => setError(err instanceof Error ? err.message : 'Failed to create promotion'),
  })

  const updatePromotion = useMutation({
    mutationFn: async () => {
      if (!token || !editingId) return null
      return api.updatePromotion(token, editingId, buildPayload())
    },
    onSuccess: () => {
      resetForm()
      queryClient.invalidateQueries({ queryKey: ['promotions'] })
    },
    onError: (err) => setError(err instanceof Error ? err.message : 'Failed to update promotion'),
  })

  const deletePromotion = useMutation({
    mutationFn: async (id: string) => {
      if (!token) return null
      return api.deletePromotion(token, id)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['promotions'] }),
  })

  const startEdit = (promotion: any) => {
    setEditingId(promotion._id)
    setForm({
      title: promotion.title ?? '',
      description: promotion.description ?? '',
      discountType: promotion.discountType === 'amount' ? 'amount' : 'percent',
      discountValue: String(promotion.discountValue ?? ''),
      minOrderAmount: String(promotion.minOrderAmount ?? ''),
      startAt: promotion.startAt ? String(promotion.startAt).slice(0, 10) : '',
      endAt: promotion.endAt ? String(promotion.endAt).slice(0, 10) : '',
      isActive: Boolean(promotion.isActive),
      image: null,
    })
    setPreview(promotion.imageUrl ? `${uploadsBase}${promotion.imageUrl}` : null)
  }

  const formatMMK = (value: number) =>
    new Intl.NumberFormat('en-MM', { maximumFractionDigits: 0 }).format(value)

  const formatDate = (value: string | null) =>
    value ? new Date(value).toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' }) : 'Anytime'

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Promotions</p>
          <h2 className="text-3xl font-semibold text-white">Offers & discounts</h2>
          <p className="text-sm text-slate-400">
            Launch promos and limited-time vouchers for your customers.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
          {promotions.length} campaigns
        </div>
      </div>

      {error ? (
        <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
          {error}
        </div>
      ) : null}

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Composer</p>
            <h3 className="text-xl font-semibold text-white">
              {editingId ? 'Edit promotion' : 'Create a promotion'}
            </h3>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-200">
            <BadgePercent className="h-4 w-4" />
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <label className="flex flex-col gap-3 rounded-2xl border border-dashed border-white/15 bg-slate-950/40 p-4 text-sm text-slate-300">
            <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Banner</span>
            <div className="flex-1 rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              {preview ? (
                <img src={preview} alt="Promotion preview" className="h-44 w-full rounded-xl object-cover" />
              ) : (
                <div className="flex h-44 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/10 text-xs text-slate-500">
                  <span>Drop a promo image or click to upload</span>
                  <span className="text-[10px] text-slate-600">PNG/JPG up to 5MB</span>
                </div>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0] ?? null
                setForm((prev) => ({ ...prev, image: file }))
                if (file) {
                  const reader = new FileReader()
                  reader.onload = () =>
                    setPreview(typeof reader.result === 'string' ? reader.result : null)
                  reader.readAsDataURL(file)
                } else {
                  setPreview(editingId ? preview : null)
                }
              }}
            />
          </label>

          <div className="grid gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Details</p>
              <div className="mt-3 grid gap-3">
                <input
                  placeholder="Promotion title"
                  value={form.title}
                  onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                />
                <textarea
                  placeholder="Description"
                  value={form.description}
                  onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
                  className="min-h-[90px] rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <select
                    value={form.discountType}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, discountType: event.target.value as 'percent' | 'amount' }))
                    }
                    className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100"
                  >
                    <option value="percent">Percent discount</option>
                    <option value="amount">Fixed amount</option>
                  </select>
                  <input
                    type="number"
                    placeholder={form.discountType === 'percent' ? 'Discount %' : 'Discount MMK'}
                    value={form.discountValue}
                    onChange={(event) => setForm((prev) => ({ ...prev, discountValue: event.target.value }))}
                    className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                  />
                </div>
                <input
                  type="number"
                  placeholder="Minimum order MMK (optional)"
                  value={form.minOrderAmount}
                  onChange={(event) => setForm((prev) => ({ ...prev, minOrderAmount: event.target.value }))}
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="date"
                    value={form.startAt}
                    onChange={(event) => setForm((prev) => ({ ...prev, startAt: event.target.value }))}
                    className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100"
                  />
                  <input
                    type="date"
                    value={form.endAt}
                    onChange={(event) => setForm((prev) => ({ ...prev, endAt: event.target.value }))}
                    className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100"
                  />
                </div>
                <label className="flex items-center gap-2 text-sm text-slate-300">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(event) => setForm((prev) => ({ ...prev, isActive: event.target.checked }))}
                  />
                  Promotion is active
                </label>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                className="rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                onClick={() => (editingId ? updatePromotion.mutate() : createPromotion.mutate())}
              >
                {editingId ? (
                  <>
                    <Pencil className="mr-2 h-4 w-4" />
                    Update promotion
                  </>
                ) : (
                  <>
                    <Plus className="mr-2 h-4 w-4" />
                    Create promotion
                  </>
                )}
              </Button>
              {editingId ? (
                <Button variant="ghost" className="text-slate-300" onClick={resetForm}>
                  Cancel
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {promotions.map((promotion: any) => (
          <div
            key={promotion._id}
            className="rounded-3xl border border-white/10 bg-slate-950/60 p-5 shadow-lg"
          >
            {promotion.imageUrl ? (
              <img
                src={`${uploadsBase}${promotion.imageUrl}`}
                alt={promotion.title}
                className="h-36 w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="flex h-36 items-center justify-center rounded-2xl border border-dashed border-white/10 text-xs text-slate-500">
                No promo image
              </div>
            )}
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>
                  {promotion.discountType === 'percent'
                    ? `${promotion.discountValue}% off`
                    : `${formatMMK(Number(promotion.discountValue))} MMK off`}
                </span>
                <span className={promotion.isActive ? 'text-emerald-300' : 'text-rose-300'}>
                  {promotion.isActive ? 'Active' : 'Paused'}
                </span>
              </div>
              <h4 className="text-lg font-semibold text-white">{promotion.title}</h4>
              <p className="text-sm text-slate-400">{promotion.description || 'No description'}</p>
              <p className="text-xs text-slate-500">
                {formatDate(promotion.startAt)} · {formatDate(promotion.endAt)}
              </p>
              <p className="text-xs text-slate-500">
                Min order: {promotion.minOrderAmount ? `${formatMMK(Number(promotion.minOrderAmount))} MMK` : 'None'}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                className="text-slate-300"
                onClick={() => startEdit(promotion)}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="text-rose-300 hover:text-rose-200"
                onClick={() => deletePromotion.mutate(promotion._id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

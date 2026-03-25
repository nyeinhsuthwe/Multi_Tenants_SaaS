import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ImagePlus, Pencil, Plus, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { API_BASE, api } from '@/lib/api'
import { useAuthStore } from '@/stores/useAuthStore'

type FoodForm = {
  name: string
  category: string
  price: string
  description: string
  image: File | null
}

export function MenuPage() {
  const { token } = useAuthStore()
  const queryClient = useQueryClient()
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const [error, setError] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<FoodForm>({
    name: '',
    category: '',
    price: '',
    description: '',
    image: null,
  })

  const { data: foods = [] } = useQuery({
    queryKey: ['foods'],
    queryFn: () => {
      if (!token) return Promise.resolve([])
      return api.listFoods(token)
    },
    enabled: Boolean(token),
  })

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => {
      if (!token) return Promise.resolve([])
      return api.listCategories(token)
    },
    enabled: Boolean(token),
  })

  const categoryOptions = useMemo(
    () => categories.map((cat: any) => cat.name),
    [categories],
  )

  const createFood = useMutation({
    mutationFn: async () => {
      if (!token) return null
      const payload = new FormData()
      payload.append('name', form.name)
      payload.append('category', form.category)
      payload.append('price', String(Number(form.price)))
      payload.append('description', form.description)
      if (form.image) payload.append('image', form.image)
      return api.createFood(token, payload)
    },
    onSuccess: () => {
      resetForm()
      queryClient.invalidateQueries({ queryKey: ['foods'] })
    },
    onError: (err) => setError(err instanceof Error ? err.message : 'Failed to create food'),
  })

  const updateFood = useMutation({
    mutationFn: async () => {
      if (!token || !editingId) return null
      const payload = new FormData()
      payload.append('name', form.name)
      payload.append('category', form.category)
      payload.append('price', String(Number(form.price)))
      payload.append('description', form.description)
      if (form.image) payload.append('image', form.image)
      return api.updateFood(token, editingId, payload)
    },
    onSuccess: () => {
      resetForm()
      queryClient.invalidateQueries({ queryKey: ['foods'] })
    },
    onError: (err) => setError(err instanceof Error ? err.message : 'Failed to update food'),
  })

  const deleteFood = useMutation({
    mutationFn: async (id: string) => {
      if (!token) return null
      return api.deleteFood(token, id)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['foods'] }),
  })

  const resetForm = () => {
    setForm({ name: '', category: '', price: '', description: '', image: null })
    setPreview(null)
    setEditingId(null)
    setError(null)
  }

  const startEdit = (food: any) => {
    setEditingId(food._id)
    setForm({
      name: food.name ?? '',
      category: food.category ?? '',
      price: String(food.price ?? ''),
      description: food.description ?? '',
      image: null,
    })
    setPreview(food.imageUrl ? `${uploadsBase}${food.imageUrl}` : null)
  }

  const formatMMK = (value: number) =>
    new Intl.NumberFormat('en-MM', { maximumFractionDigits: 0 }).format(value)

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Menu</p>
          <h2 className="text-3xl font-semibold text-white">Menu items</h2>
          <p className="text-sm text-slate-400">
            Manage dishes, pricing, and product photos.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
          {foods.length} items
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
              {editingId ? 'Edit menu item' : 'Add new menu item'}
            </h3>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-200">
            <ImagePlus className="h-4 w-4" />
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <label className="flex flex-col gap-3 rounded-2xl border border-dashed border-white/15 bg-slate-950/40 p-4 text-sm text-slate-300">
            <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Image</span>
            <div className="flex-1 rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              {preview ? (
                <img src={preview} alt="Food preview" className="h-44 w-full rounded-xl object-cover" />
              ) : (
                <div className="flex h-44 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/10 text-xs text-slate-500">
                  <span>Drop a food photo or click to upload</span>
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
                  placeholder="Food name"
                  value={form.name}
                  onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                />
                <select
                  value={form.category}
                  onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100"
                >
                  <option value="">Select category</option>
                  {categoryOptions.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  placeholder="Price"
                  value={form.price}
                  onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))}
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                />
                <textarea
                  placeholder="Description"
                  value={form.description}
                  onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
                  className="min-h-[90px] rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                onClick={() => (editingId ? updateFood.mutate() : createFood.mutate())}
                disabled={!form.name || !form.category || (editingId ? updateFood.isPending : createFood.isPending)}
                className="rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300"
              >
                {editingId ? (updateFood.isPending ? 'Updating...' : 'Update item') : (createFood.isPending ? 'Saving...' : 'Add item')}
              </Button>
              {editingId ? (
                <Button variant="ghost" onClick={resetForm}>
                  Cancel
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Menu items</p>
            <h3 className="text-lg font-semibold text-white">Your catalog</h3>
          </div>
          <span className="text-xs text-slate-400">{foods.length} total</span>
        </div>
        <div className="mt-4 grid gap-3">
          {foods.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-slate-400">
              No foods yet.
            </div>
          ) : (
            foods.map((food: any) => (
              <div
                key={food._id}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3"
              >
                <div className="h-12 w-12 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                  {food.imageUrl ? (
                    <img src={`${uploadsBase}${food.imageUrl}`} alt={food.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                      No image
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">{food.name}</div>
                  <div className="text-xs text-slate-400">{food.category}</div>
                  {food.description ? (
                    <div className="text-xs text-slate-500">{food.description}</div>
                  ) : null}
                </div>
                <div className="text-sm font-semibold text-white">
                  {formatMMK(Number(food.price))} MMK
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => startEdit(food)}
                    className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300 hover:text-white"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteFood.mutate(food._id)}
                    className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs text-rose-200 hover:text-rose-100"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

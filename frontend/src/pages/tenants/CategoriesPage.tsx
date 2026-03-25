import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus, Tags, Trash2, Pencil } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { API_BASE, api } from '@/lib/api'
import { useAuthStore } from '@/stores/useAuthStore'

type CategoryForm = {
  name: string
  description: string
  image: File | null
}

export function CategoriesPage() {
  const { token } = useAuthStore()
  const queryClient = useQueryClient()
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const [error, setError] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<CategoryForm>({ name: '', description: '', image: null })

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => {
      if (!token) return Promise.resolve([])
      return api.listCategories(token)
    },
    enabled: Boolean(token),
  })

  const createCategory = useMutation({
    mutationFn: async () => {
      if (!token) return null
      const payload = new FormData()
      payload.append('name', form.name)
      payload.append('description', form.description)
      if (form.image) payload.append('image', form.image)
      return api.createCategory(token, payload)
    },
    onSuccess: () => {
      resetForm()
      queryClient.invalidateQueries({ queryKey: ['categories'] })
    },
    onError: (err) => setError(err instanceof Error ? err.message : 'Failed to create category'),
  })

  const updateCategory = useMutation({
    mutationFn: async () => {
      if (!token || !editingId) return null
      const payload = new FormData()
      payload.append('name', form.name)
      payload.append('description', form.description)
      if (form.image) payload.append('image', form.image)
      return api.updateCategory(token, editingId, payload)
    },
    onSuccess: () => {
      resetForm()
      queryClient.invalidateQueries({ queryKey: ['categories'] })
    },
    onError: (err) => setError(err instanceof Error ? err.message : 'Failed to update category'),
  })

  const deleteCategory = useMutation({
    mutationFn: async (id: string) => {
      if (!token) return null
      return api.deleteCategory(token, id)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['categories'] }),
  })

  const resetForm = () => {
    setForm({ name: '', description: '', image: null })
    setPreview(null)
    setEditingId(null)
    setError(null)
  }

  const startEdit = (category: any) => {
    setEditingId(category._id)
    setForm({
      name: category.name ?? '',
      description: category.description ?? '',
      image: null,
    })
    setPreview(category.imageUrl ? `${uploadsBase}${category.imageUrl}` : null)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Categories</p>
          <h2 className="text-3xl font-semibold text-white">Menu categories</h2>
          <p className="text-sm text-slate-400">
            Group items, add visuals, and keep the menu organized.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
          {categories.length} categories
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
              {editingId ? 'Edit category' : 'Add new category'}
            </h3>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-fuchsia-500/20 text-fuchsia-200">
            <Tags className="h-4 w-4" />
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <label className="flex flex-col gap-3 rounded-2xl border border-dashed border-white/15 bg-slate-950/40 p-4 text-sm text-slate-300">
            <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Image</span>
            <div className="flex-1 rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              {preview ? (
                <img src={preview} alt="Category preview" className="h-44 w-full rounded-xl object-cover" />
              ) : (
                <div className="flex h-44 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/10 text-xs text-slate-500">
                  <span>Drop a category image or click to upload</span>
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
                  placeholder="Category name"
                  value={form.name}
                  onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                />
                <textarea
                  placeholder="Description"
                  value={form.description}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, description: event.target.value }))
                  }
                  className="min-h-[110px] rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                onClick={() => (editingId ? updateCategory.mutate() : createCategory.mutate())}
                disabled={!form.name || (editingId ? updateCategory.isPending : createCategory.isPending)}
                className="rounded-xl bg-fuchsia-400 text-slate-950 hover:bg-fuchsia-300"
              >
                {editingId ? (updateCategory.isPending ? 'Updating...' : 'Update category') : (createCategory.isPending ? 'Saving...' : 'Add category')}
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
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Categories</p>
            <h3 className="text-lg font-semibold text-white">Your groups</h3>
          </div>
          <span className="text-xs text-slate-400">{categories.length} total</span>
        </div>
        <div className="mt-4 grid gap-3">
          {categories.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-slate-400">
              No categories yet.
            </div>
          ) : (
            categories.map((category: any) => (
              <div
                key={category._id}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3"
              >
                <div className="h-12 w-12 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                  {category.imageUrl ? (
                    <img src={`${uploadsBase}${category.imageUrl}`} alt={category.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                      No image
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">{category.name}</div>
                  <div className="text-xs text-slate-400">{category.description || '—'}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => startEdit(category)}
                    className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300 hover:text-white"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteCategory.mutate(category._id)}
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

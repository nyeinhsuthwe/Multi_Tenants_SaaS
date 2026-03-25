import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ImagePlus, Plus, Tags } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { API_BASE, api } from '@/lib/api'
import { useAuthStore } from '@/stores/useAuthStore'

export function FoodsPage() {
  const { token } = useAuthStore()
  const queryClient = useQueryClient()
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const [foodForm, setFoodForm] = useState({
    name: '',
    category: '',
    price: '',
    image: null as File | null,
  })
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: '',
    image: null as File | null,
  })
  const [error, setError] = useState<string | null>(null)
  const [preview, setPreview] = useState<{ food?: string; category?: string }>({})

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

  const createCategory = useMutation({
    mutationFn: async () => {
      if (!token) return null
      const formData = new FormData()
      formData.append('name', categoryForm.name)
      formData.append('description', categoryForm.description)
      if (categoryForm.image) {
        formData.append('image', categoryForm.image)
      }
      return api.createCategory(token, formData)
    },
    onSuccess: () => {
      setCategoryForm({ name: '', description: '', image: null })
      setPreview((prev) => ({ ...prev, category: undefined }))
      queryClient.invalidateQueries({ queryKey: ['categories'] })
    },
    onError: (err) => {
      setError(err instanceof Error ? err.message : 'Failed to create category')
    },
  })

  const createFood = useMutation({
    mutationFn: async () => {
      if (!token) return null
      const formData = new FormData()
      formData.append('name', foodForm.name)
      formData.append('category', foodForm.category)
      formData.append('price', String(Number(foodForm.price)))
      if (foodForm.image) {
        formData.append('image', foodForm.image)
      }
      return api.createFood(token, formData)
    },
    onSuccess: () => {
      setFoodForm({ name: '', category: '', price: '', image: null })
      setPreview((prev) => ({ ...prev, food: undefined }))
      queryClient.invalidateQueries({ queryKey: ['foods'] })
    },
    onError: (err) => {
      setError(err instanceof Error ? err.message : 'Failed to create food')
    },
  })

  const categoryOptions = useMemo(
    () => categories.map((cat: any) => cat.name),
    [categories],
  )

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Menu</p>
          <h2 className="text-3xl font-semibold text-white">Menu & categories</h2>
          <p className="text-sm text-slate-400">
            Create beautiful menus with photos, pricing, and structured categories.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
          <span>{foods.length} items</span>
        </div>
      </div>

      {error ? (
        <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
          {error}
        </div>
      ) : null}

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Food builder</p>
                <h3 className="text-xl font-semibold text-white">Compose a new menu item</h3>
                <p className="text-sm text-slate-400">
                  Focus on visuals first, then fill in pricing and category.
                </p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-200">
                <ImagePlus className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <label className="flex flex-col gap-3 rounded-2xl border border-dashed border-white/15 bg-slate-950/40 p-4 text-sm text-slate-300">
                <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Image</span>
                <div className="flex-1 rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                  {preview.food ? (
                    <img
                      src={preview.food}
                      alt="Food preview"
                      className="h-44 w-full rounded-xl object-cover"
                    />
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
                    setFoodForm((prev) => ({ ...prev, image: file }))
                    if (file) {
                      const reader = new FileReader()
                      reader.onload = () =>
                        setPreview((prev) => ({
                          ...prev,
                          food: typeof reader.result === 'string' ? reader.result : undefined,
                        }))
                      reader.readAsDataURL(file)
                    } else {
                      setPreview((prev) => ({ ...prev, food: undefined }))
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
                      value={foodForm.name}
                      onChange={(event) =>
                        setFoodForm((prev) => ({ ...prev, name: event.target.value }))
                      }
                    className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
                    />
                    <select
                      value={foodForm.category}
                      onChange={(event) =>
                        setFoodForm((prev) => ({ ...prev, category: event.target.value }))
                      }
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
                      value={foodForm.price}
                      onChange={(event) =>
                        setFoodForm((prev) => ({ ...prev, price: event.target.value }))
                      }
                      className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
                    />
                  </div>
                </div>
                <Button
                  onClick={() => createFood.mutate()}
                  disabled={!foodForm.name || !foodForm.category || createFood.isPending}
                  className="rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                >
                  {createFood.isPending ? 'Saving...' : 'Add food'}
                </Button>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Menu items</p>
                <h3 className="text-lg font-semibold text-white">Your food catalog</h3>
              </div>
              <span className="text-xs text-slate-400">{foods.length} items</span>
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
                        <img
                          src={`${uploadsBase}${food.imageUrl}`}
                          alt={food.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                          No image
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-white">{food.name}</div>
                      <div className="text-xs text-slate-400">{food.category}</div>
                    </div>
                    <div className="text-sm font-semibold text-white">${food.price}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Categories</p>
                <h3 className="text-lg font-semibold text-white">Visual grouping</h3>
                <p className="text-sm text-slate-400">Use imagery to guide customers.</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-fuchsia-500/20 text-fuchsia-200">
                <Tags className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-4 grid gap-3">
              <input
                placeholder="Category name"
                value={categoryForm.name}
                onChange={(event) =>
                  setCategoryForm((prev) => ({ ...prev, name: event.target.value }))
                }
                className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
              />
              <textarea
                placeholder="Description (optional)"
                value={categoryForm.description}
                onChange={(event) =>
                  setCategoryForm((prev) => ({ ...prev, description: event.target.value }))
                }
                className="min-h-[90px] rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
              />
              <label className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/10 bg-slate-950/40 px-3 py-2 text-xs text-slate-400">
                <span>
                  {categoryForm.image ? categoryForm.image.name : 'Upload category image'}
                </span>
                <Plus className="h-4 w-4" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0] ?? null
                    setCategoryForm((prev) => ({ ...prev, image: file }))
                    if (file) {
                      const reader = new FileReader()
                      reader.onload = () =>
                        setPreview((prev) => ({
                          ...prev,
                          category: typeof reader.result === 'string' ? reader.result : undefined,
                        }))
                      reader.readAsDataURL(file)
                    } else {
                      setPreview((prev) => ({ ...prev, category: undefined }))
                    }
                  }}
                />
              </label>
              {preview.category ? (
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-3">
                  <img
                    src={preview.category}
                    alt="Category preview"
                    className="max-h-44 w-full rounded-xl object-cover"
                  />
                </div>
              ) : null}
              <Button
                onClick={() => createCategory.mutate()}
                disabled={!categoryForm.name || createCategory.isPending}
                className="rounded-xl bg-fuchsia-400 text-slate-950 hover:bg-fuchsia-300"
              >
                {createCategory.isPending ? 'Saving...' : 'Add category'}
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Category list</p>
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
                        <img
                          src={`${uploadsBase}${category.imageUrl}`}
                          alt={category.name}
                          className="h-full w-full object-cover"
                        />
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
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

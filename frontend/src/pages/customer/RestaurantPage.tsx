import { Link, useParams } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, Star } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { API_BASE, api } from '@/lib/api'
import { addRestaurantSearch } from '@/lib/customerHistory'
import { MenuItemCard } from '@/features/customer/components/MenuItemCard'
import { ReviewList } from '@/features/customer/components/ReviewList'
import { SectionHeader } from '@/features/customer/components/SectionHeader'

export function RestaurantPage() {
  const { id } = useParams()
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const { data: tenants = [] } = useQuery({
    queryKey: ['public-tenants'],
    queryFn: () => api.listPublicTenants(),
  })
  const { data: foods = [] } = useQuery({
    queryKey: ['public-foods', id],
    queryFn: () => (id ? api.listFoodsPublic(id) : Promise.resolve([])),
    enabled: Boolean(id),
  })
  const { data: categories = [] } = useQuery({
    queryKey: ['public-categories', id],
    queryFn: () => (id ? api.listCategoriesPublic(id) : Promise.resolve([])),
    enabled: Boolean(id),
  })
  const [activeCategory, setActiveCategory] = useState('all')

  const tenant = tenants.find((item) => item.id === id)
  const rating = 4.4 + ((id?.length ?? 1) % 5) * 0.1
  const reviewCount = 120 + ((id?.length ?? 1) % 7) * 23
  const formatMMK = (value: number) =>
    new Intl.NumberFormat('en-MM', { maximumFractionDigits: 0 }).format(value)

  useEffect(() => {
    if (tenant && id) {
      addRestaurantSearch(id, tenant.companyName)
    }
  }, [tenant, id])

  const categoryOptions = useMemo(() => {
    const names = categories.map((category: any) => category.name).filter(Boolean)
    return ['all', ...names]
  }, [categories])

  const filteredFoods = useMemo(() => {
    if (activeCategory === 'all') return foods
    return foods.filter((food: any) => food.category === activeCategory)
  }, [foods, activeCategory])

  if (!tenant) {
    return (
      <div className="space-y-6">
        <Button asChild variant="ghost" className="rounded-full text-[#7f4f67] dark:text-slate-300">
          <Link to="/customer/overview">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to restaurants
          </Link>
        </Button>
        <div className="rounded-3xl border border-pink-200/70 bg-white p-6 text-sm text-[#7f4f67] shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          Restaurant not found.
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <Button asChild variant="ghost" className="rounded-full text-[#7f4f67] dark:text-slate-300">
        <Link to="/customer/overview">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to restaurants
        </Link>
      </Button>

      <section className="grid gap-6 rounded-3xl border border-pink-200/70 bg-white p-6 shadow-sm lg:grid-cols-[1.2fr_1fr] dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 overflow-hidden rounded-3xl border border-pink-200/70 bg-[#fff5f8] dark:border-white/10 dark:bg-slate-950/40">
            {tenant.logoUrl ? (
              <img
                src={`${uploadsBase}${tenant.logoUrl}`}
                alt={tenant.companyName}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs text-[#b27b95] dark:text-slate-500">
                N/A
              </div>
            )}
          </div>
          <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#b27b95] dark:text-slate-500">Restaurant</p>
              <h2 className="text-3xl font-semibold text-[#3d1b2f] dark:text-white">{tenant.companyName}</h2>
              <div className="mt-2 flex items-center gap-2 text-xs text-[#7f4f67] dark:text-slate-400">
                <Star className="h-3.5 w-3.5 text-[#ff4d8d] dark:text-cyan-300" />
                {rating.toFixed(1)} · {reviewCount} reviews · 15-25 min · MMK 1,500 delivery
              </div>
            </div>
          </div>
        
      </section>

      <section className="rounded-3xl border border-pink-200/70 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#b27b95] dark:text-slate-500">Menu</p>
            <h3 className="text-lg font-semibold text-[#3d1b2f] dark:text-white">Popular items</h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex max-w-[60vw] items-center gap-2 overflow-x-auto rounded-full border border-pink-200/70 bg-white px-2 py-1 text-xs text-[#7f4f67] shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              {categoryOptions.map((name) => {
                const isActive = activeCategory === name
                return (
                  <button
                    key={name}
                    onClick={() => setActiveCategory(name)}
                    className={`whitespace-nowrap rounded-full px-3 py-1 transition ${
                      isActive
                        ? 'bg-[#ff4d8d] text-white dark:bg-cyan-400 dark:text-slate-950'
                        : 'text-[#7f4f67] hover:text-[#3d1b2f] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {name === 'all' ? 'All' : name}
                  </button>
                )
              })}
            </div>
            <Button variant="outline" className="rounded-full border-pink-200 text-[#7f4f67] dark:border-white/10 dark:text-slate-300">
              View full menu
            </Button>
          </div>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {filteredFoods.length === 0 ? (
            <div className="rounded-2xl border border-pink-200/70 bg-[#fff5f8] px-4 py-3 text-sm text-[#7f4f67] dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-300">
              No items in this category.
            </div>
          ) : (
            filteredFoods.slice(0, 6).map((food: any) => (
              <MenuItemCard
                key={food._id}
                name={food.name}
                category={food.category}
                description={food.description}
                price={Number(food.price)}
                imageUrl={food.imageUrl}
                uploadsBase={uploadsBase}
                formatPrice={formatMMK}
              />
            ))
          )}
        </div>
      </section>

      <section className="rounded-3xl border border-pink-200/70 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
        <SectionHeader title="What people say" subtitle="Reviews" />
        <ReviewList
          reviews={[
            'Fast delivery and crispy chicken!',
            'Loved the spicy sauce. Will order again.',
            'Friendly staff and great packaging.',
            'Portions are generous for the price.',
          ]}
        />
      </section>
    </div>
  )
}

import { ArrowUpRight, Search, Truck } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { API_BASE, api } from '@/lib/api'
import { addRestaurantSearch, addSearchTerm } from '@/lib/customerHistory'
import { CategoryPills } from '@/features/customer/components/CategoryPills'
import { RestaurantCard } from '@/features/customer/components/RestaurantCard'
import { SectionHeader } from '@/features/customer/components/SectionHeader'


export function OverviewPage() {
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const [searchTerm, setSearchTerm] = useState('')
  const [activeSearch, setActiveSearch] = useState('')
  const [searchKeywords, setSearchKeywords] = useState<string[]>([])
  const navigate = useNavigate()
  const { data: tenants = [] } = useQuery({
    queryKey: ['public-tenants'],
    queryFn: () => api.listPublicTenants(),
  })
  const { data: foodsIndex = {} } = useQuery({
    queryKey: ['public-foods-index', activeSearch],
    queryFn: async () => {
      if (!activeSearch) return {}
      const results = await Promise.all(
        tenants.map(async (tenant) => {
          const foods = await api.listFoodsPublic(tenant.id)
          return [tenant.id, foods] as const
        }),
      )
      return Object.fromEntries(results)
    },
    enabled: Boolean(activeSearch && tenants.length > 0),
  })
  const { data: promotions = [] } = useQuery({
    queryKey: ['public-promotions'],
    queryFn: () => api.listPromotionsPublic(),
  })

  const filteredTenants = useMemo(() => {
    if (!activeSearch) return tenants
    const query = activeSearch.toLowerCase()
    return tenants.filter((tenant) => {
      if (tenant.companyName.toLowerCase().includes(query)) return true
      const foods = (foodsIndex as Record<string, any[]>)[tenant.id] ?? []
      return foods.some((food) => {
        const name = String(food.name ?? '').toLowerCase()
        const category = String(food.category ?? '').toLowerCase()
        const description = String(food.description ?? '').toLowerCase()
        return (
          name.includes(query) ||
          category.includes(query) ||
          description.includes(query)
        )
      })
    })
  }, [activeSearch, tenants, foodsIndex])

  return (
    <div className="space-y-10">
      <section className="grid gap-6 rounded-3xl border border-pink-200/70 bg-white p-8 shadow-sm lg:grid-cols-[1.2fr_1fr] dark:border-white/10 dark:bg-white/5">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-[#b27b95] dark:text-slate-500">Good evening</p>
          <h2 className="text-3xl font-semibold text-[#3d1b2f] dark:text-white">
            What are we craving tonight?
          </h2>
          <p className="text-sm text-[#7f4f67] dark:text-slate-400">
            Explore top-rated spots nearby and get your favorites delivered fast.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              className="rounded-full bg-[#ff4d8d] text-white hover:bg-[#ff2f7b] dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
              onClick={() => {
                setActiveSearch('')
                setSearchTerm('')
                const section = document.getElementById('customer-restaurants')
                section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
            >
              Explore restaurants
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/customer/promotions')}
              className="rounded-full  border-pink-200 text-[#7f4f67] dark:border-white/10 dark:text-slate-300"
              asChild
            >
              View promotions
              <ArrowUpRight className="ml-2 h-4 w-4" />

            </Button>
          </div>
        </div>
        <div className="rounded-3xl bg-gradient-to-br from-[#ffb1d0] via-[#ffd7e8] to-[#fff5f8] p-6 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950">
          <div className="rounded-2xl bg-white/80 p-4 shadow-sm dark:bg-white/5">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b27b95] dark:text-slate-500">Reward streak</p>
            <p className="mt-3 text-2xl font-semibold text-[#3d1b2f] dark:text-white">1,420 pts</p>
            <p className="text-sm text-[#7f4f67] dark:text-slate-400">2 more orders to unlock a free drink.</p>
            <div className="mt-4 flex items-center gap-2 text-xs text-[#7f4f67] dark:text-slate-400">
              <Truck className="h-4 w-4 text-[#ff4d8d] dark:text-cyan-300" />
              12-18 min delivery window
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-pink-200/70 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#b27b95] dark:text-slate-500">Search</p>
            <h3 className="text-lg font-semibold text-[#3d1b2f] dark:text-white">
              Find restaurants by cravings
            </h3>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              const term = searchTerm.trim()
              if (!term) return
              setActiveSearch(term)
              addSearchTerm(term)
              setSearchKeywords((prev) => {
                const normalized = term.toLowerCase()
                const filtered = prev.filter((item) => item.toLowerCase() !== normalized)
                return [term, ...filtered].slice(0, 8)
              })
            }}
            className="flex w-full max-w-md items-center gap-2 rounded-full border border-pink-200/70 bg-white px-3 py-2 shadow-sm dark:border-white/10 dark:bg-white/5"
          >
            <Search className="h-4 w-4 text-[#b27b95] dark:text-slate-500" />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search chicken, bubble tea..."
              className="w-full bg-transparent text-sm text-[#3d1b2f] placeholder:text-[#b27b95] outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            <Button
              type="submit"
              size="sm"
              className="rounded-full bg-[#ff4d8d] text-white hover:bg-[#ff2f7b] dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
            >
              Search
            </Button>
          </form>
        </div>
        {searchKeywords.length > 0 ? (
          <div className="mt-4 rounded-2xl border border-pink-200/70 bg-[#fff8fb] px-4 py-3 dark:border-white/10 dark:bg-white/5">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b27b95] dark:text-slate-500">Search keywords</p>
            <CategoryPills
              items={searchKeywords}
              activeItem={activeSearch || undefined}
              onRemove={(item) => {
                setSearchKeywords((prev) => prev.filter((entry) => entry !== item))
                if (activeSearch === item) {
                  setActiveSearch('')
                  setSearchTerm('')
                }
              }}
              onSelect={(item) => {
                setActiveSearch(item)
                setSearchTerm(item)
              }}
              layout="wrap"
            />
          </div>
        ) : null}
      </section>

      <section id="customer-promotions">
        <SectionHeader title="Today’s promotions" subtitle="Limited-time offers" />
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {promotions.slice(0, 3).map((promotion: any) => (
            <Card
              key={promotion._id}
              className="rounded-3xl border border-pink-200/70 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-[#b27b95] dark:text-slate-500">Promotion</p>
              <h4 className="mt-2 text-lg font-semibold text-[#3d1b2f] dark:text-white">{promotion.title}</h4>
              <p className="mt-1 text-sm text-[#7f4f67] dark:text-slate-400">
                {promotion.discountType === 'percent'
                  ? `${promotion.discountValue}% off`
                  : `${new Intl.NumberFormat('en-MM', { maximumFractionDigits: 0 }).format(Number(promotion.discountValue))} MMK off`}
              </p>
              <div className="mt-4 flex items-center justify-between text-xs text-[#7f4f67] dark:text-slate-400">
                <span>{promotion.tenantName}</span>
                {promotion.minOrderAmount ? (
                  <span>Min {new Intl.NumberFormat('en-MM', { maximumFractionDigits: 0 }).format(Number(promotion.minOrderAmount))} MMK</span>
                ) : (
                  <span>Any order</span>
                )}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="customer-restaurants">
        <SectionHeader
          title={activeSearch ? `Results for "${activeSearch}"` : 'Restaurants Near You'}
          subtitle={activeSearch ? 'Matched restaurants' : 'Explore all vendors'}
        />
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {filteredTenants.length === 0 ? (
            <Card className="rounded-3xl border border-pink-200/70 bg-white p-6 text-sm text-[#7f4f67] shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              No restaurants match your search.
            </Card>
          ) : (
            filteredTenants.map((tenant) => (
              <RestaurantCard
                key={tenant.id}
                id={tenant.id}
                name={tenant.companyName}
                logoUrl={tenant.logoUrl}
                uploadsBase={uploadsBase}
                onClick={() => addRestaurantSearch(tenant.id, tenant.companyName)}
              />
            ))
          )}
        </div>
      </section>
    </div>
  )
}

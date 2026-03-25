import { useQuery } from '@tanstack/react-query'

import { API_BASE, api } from '@/lib/api'
import { RestaurantCard } from '@/features/customer/components/RestaurantCard'
import { addRestaurantSearch } from '@/lib/customerHistory'
import { SectionHeader } from '@/features/customer/components/SectionHeader'

export function RestaurantsPage() {
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const { data: tenants = [] } = useQuery({
    queryKey: ['public-tenants'],
    queryFn: () => api.listPublicTenants(),
  })

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-[#b27b95] dark:text-slate-500">
          Restaurants
        </p>
        <h2 className="text-3xl font-semibold text-[#3d1b2f] dark:text-white">
          All restaurants
        </h2>
        <p className="text-sm text-[#7f4f67] dark:text-slate-400">
          Browse every tenant available on the platform.
        </p>
      </div>

      <SectionHeader title="All vendors" subtitle={`${tenants.length} total`} />

      {tenants.length === 0 ? (
        <div className="rounded-3xl border border-pink-200/70 bg-white p-6 text-sm text-[#7f4f67] shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          No active tenants yet.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {tenants.map((tenant) => (
            <RestaurantCard
              key={tenant.id}
              id={tenant.id}
              name={tenant.companyName}
              logoUrl={tenant.logoUrl}
              uploadsBase={uploadsBase}
              onClick={() => addRestaurantSearch(tenant.id, tenant.companyName)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

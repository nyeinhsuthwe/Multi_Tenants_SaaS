import { useQuery } from '@tanstack/react-query'

import { API_BASE, api } from '@/lib/api'
import { Card } from '@/components/ui/card'

export function PromotionsPage() {
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const { data: promotions = [] } = useQuery({
    queryKey: ['public-promotions'],
    queryFn: () => api.listPromotionsPublic(),
  })

  const formatMMK = (value: number) =>
    new Intl.NumberFormat('en-MM', { maximumFractionDigits: 0 }).format(value)

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-[#b27b95] dark:text-slate-500">Promotions</p>
        <h2 className="text-3xl font-semibold text-[#3d1b2f] dark:text-white">Today’s promotions</h2>
        <p className="text-sm text-[#7f4f67] dark:text-slate-400">
          Grab limited-time offers from your favorite restaurants.
        </p>
      </div>

      {promotions.length === 0 ? (
        <Card className="rounded-3xl border border-pink-200/70 bg-white p-6 text-sm text-[#7f4f67] shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          No promotions are available right now.
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {promotions.map((promotion: any) => (
            <Card
              key={promotion._id}
              className="overflow-hidden rounded-3xl border border-pink-200/70 bg-white shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              {promotion.imageUrl ? (
                <img
                  src={`${uploadsBase}${promotion.imageUrl}`}
                  alt={promotion.title}
                  className="h-40 w-full object-cover"
                />
              ) : (
                <div className="flex h-40 items-center justify-center bg-[#fff0f6] text-xs text-[#b27b95] dark:bg-white/5 dark:text-slate-400">
                  No promo image
                </div>
              )}
              <div className="space-y-2 p-5">
                <div className="flex items-center gap-3">
                  {promotion.tenantLogoUrl ? (
                    <img
                      src={`${uploadsBase}${promotion.tenantLogoUrl}`}
                      alt={promotion.tenantName}
                      className="h-10 w-10 rounded-2xl object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#ffd7e8] text-xs font-semibold text-[#ff4d8d] dark:bg-white/10 dark:text-cyan-200">
                      {promotion.tenantName?.slice(0, 2)?.toUpperCase() || 'FD'}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-[#3d1b2f] dark:text-white">{promotion.tenantName}</p>
                    <p className="text-xs text-[#b27b95] dark:text-slate-400">
                      {promotion.discountType === 'percent'
                        ? `${promotion.discountValue}% off`
                        : `${formatMMK(Number(promotion.discountValue))} MMK off`}
                    </p>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-[#3d1b2f] dark:text-white">{promotion.title}</h3>
                <p className="text-sm text-[#7f4f67] dark:text-slate-400">
                  {promotion.description || 'Limited-time offer available today.'}
                </p>
                {promotion.minOrderAmount ? (
                  <p className="text-xs text-[#b27b95] dark:text-slate-500">
                    Min order: {formatMMK(Number(promotion.minOrderAmount))} MMK
                  </p>
                ) : null}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

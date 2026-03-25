import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

import { Button } from '@/components/ui/button'

type RestaurantCardProps = {
  id: string
  name: string
  logoUrl?: string | null
  uploadsBase: string
  onClick?: () => void
}

export function RestaurantCard({ id, name, logoUrl, uploadsBase, onClick }: RestaurantCardProps) {
  return (
    <div className="rounded-3xl border border-pink-200/70 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 overflow-hidden rounded-2xl border border-pink-200/70 bg-[#fff5f8] dark:border-white/10 dark:bg-slate-950/40">
          {logoUrl ? (
            <img src={`${uploadsBase}${logoUrl}`} alt={name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-[#b27b95] dark:text-slate-500">
              N/A
            </div>
          )}
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-[#3d1b2f] dark:text-white">{name}</p>
          <div className="mt-1 flex items-center gap-2 text-xs text-[#7f4f67] dark:text-slate-400">
            <Star className="h-3.5 w-3.5 text-[#ff4d8d] dark:text-cyan-300" />
            4.7
            <span className="h-1 w-1 rounded-full bg-[#b27b95] dark:bg-slate-600" />
            15-25 min
          </div>
        </div>
      </div>
      <Button asChild variant="outline" className="mt-4 w-full rounded-full border-pink-200 text-[#7f4f67] dark:border-white/10 dark:text-slate-300">
        <Link to={`/customer/restaurants/${id}`} onClick={onClick}>
          View menu
        </Link>
      </Button>
    </div>
  )
}

type MenuItemCardProps = {
  name: string
  category: string
  description?: string
  price: number
  imageUrl?: string | null
  uploadsBase: string
  formatPrice: (value: number) => string
}

export function MenuItemCard({
  name,
  category,
  description,
  price,
  imageUrl,
  uploadsBase,
  formatPrice,
}: MenuItemCardProps) {
  return (
    <div className="rounded-2xl border border-pink-200/70 bg-[#fff5f8] p-4 text-sm text-[#7f4f67] dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-300">
      <div className="flex items-center gap-4">
        <div className="h-20 w-20 overflow-hidden rounded-2xl border border-pink-200/70 bg-white/80 dark:border-white/10 dark:bg-slate-900">
          {imageUrl ? (
            <img src={`${uploadsBase}${imageUrl}`} alt={name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[10px] text-[#b27b95] dark:text-slate-500">
              No image
            </div>
          )}
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold text-[#3d1b2f] dark:text-white">{name}</div>
          <div className="text-xs text-[#b27b95] dark:text-slate-500">{category}</div>
          {description ? (
            <div className="text-xs text-[#7f4f67] dark:text-slate-400">{description}</div>
          ) : null}
        </div>
        <div className="text-sm font-semibold text-[#3d1b2f] dark:text-white">
          {formatPrice(price)} MMK
        </div>
      </div>
    </div>
  )
}

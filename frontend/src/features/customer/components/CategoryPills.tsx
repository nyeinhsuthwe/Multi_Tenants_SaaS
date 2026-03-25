import { X } from 'lucide-react'

type CategoryPillsProps = {
  items: string[]
  activeItem?: string
  onSelect?: (item: string) => void
  onRemove?: (item: string) => void
  layout?: 'grid' | 'wrap'
}

export function CategoryPills({
  items,
  activeItem,
  onSelect,
  onRemove,
  layout = 'grid',
}: CategoryPillsProps) {
  const isWrap = layout === 'wrap'
  return (
    <div className={isWrap ? 'mt-4 flex flex-wrap gap-2' : 'mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-6'}>
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onSelect?.(item)}
          className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm shadow-sm transition hover:-translate-y-0.5 ${
            activeItem === item
              ? 'border-[#ff4d8d] bg-[#ff4d8d] text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-slate-950'
              : 'border-pink-200/70 bg-white text-[#7f4f67] hover:text-[#3d1b2f] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white'
          }`}
          type="button"
        >
          <span>{item}</span>
          {onRemove ? (
            <span
              role="button"
              tabIndex={0}
              onClick={(event) => {
                event.stopPropagation()
                onRemove(item)
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  event.stopPropagation()
                  onRemove(item)
                }
              }}
              className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-xs transition ${
                activeItem === item
                  ? 'bg-white/20 text-white'
                  : 'bg-pink-100 text-[#7f4f67] hover:bg-pink-200 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20'
              }`}
              aria-label={`Remove ${item}`}
            >
              <X className="h-3 w-3" />
            </span>
          ) : null}
        </button>
      ))}
    </div>
  )
}

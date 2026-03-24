import { Search } from 'lucide-react'

export type CommandItem = {
  id: string
  label: string
  hint?: string
}

type CommandPaletteProps = {
  open: boolean
  items: CommandItem[]
  onClose: () => void
}

export function CommandPalette({ open, items, onClose }: CommandPaletteProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 py-20 backdrop-blur">
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-slate-950/95 shadow-lg">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 text-slate-300">
          <Search className="h-4 w-4" />
          <input
            placeholder="Search tenants, refund orders, suspend user..."
            className="w-full bg-transparent text-sm outline-none"
          />
          <button
            onClick={onClose}
            className="rounded-md border border-white/10 px-2 py-0.5 text-xs text-slate-400"
          >
            Esc
          </button>
        </div>
        <div className="max-h-72 overflow-y-auto">
          {items.map((item) => (
            <button
              key={item.id}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-white/5"
              onClick={onClose}
            >
              <span>{item.label}</span>
              {item.hint && <span className="text-xs text-slate-500">{item.hint}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

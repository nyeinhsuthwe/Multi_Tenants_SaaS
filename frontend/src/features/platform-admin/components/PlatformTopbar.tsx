import { Bell, Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { SignOutButton } from '@/components/auth/SignOutButton'

type PlatformTopbarProps = {
  onToggleNotifications: () => void
  onOpenCommand: () => void
  notificationCount: number
}

export function PlatformTopbar({
  onToggleNotifications,
  onOpenCommand,
  notificationCount,
}: PlatformTopbarProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-slate-950/40 px-6 py-4 backdrop-blur">
      <button
        onClick={onOpenCommand}
        className="flex w-full max-w-xl items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-left text-sm text-slate-300 transition hover:border-cyan-400/40"
      >
        <Search className="h-4 w-4 text-slate-400" />
        <span className="flex-1">Search tenants, orders, reports</span>
        <span className="hidden rounded-md border border-white/10 bg-white/10 px-2 py-0.5 text-xs text-slate-200 md:inline">
          Cmd + K
        </span>
      </button>

      <div className="flex items-center gap-3">
        <SignOutButton
          size="sm"
          variant="ghost"
          className="border border-white/10 bg-white/5 text-slate-200"
        />
        <Button
          variant="ghost"
          size="icon"
          className="relative rounded-xl border border-white/10 bg-white/5 text-slate-200"
          onClick={onToggleNotifications}
        >
          <Bell className="h-4 w-4" />
          {notificationCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-fuchsia-500 text-[10px] text-white">
              {notificationCount}
            </span>
          )}
        </Button>
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-1">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-cyan-400 to-fuchsia-500" />
          <div className="hidden text-xs text-slate-200 md:block">
            <p className="text-sm font-semibold">Avery Tan</p>
            <p className="text-slate-400">Platform Admin</p>
          </div>
        </div>
      </div>
    </div>
  )
}

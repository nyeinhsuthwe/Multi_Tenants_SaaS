import { useState } from 'react'
import { Bell, Check } from 'lucide-react'

import { Button } from '@/components/ui/button'

export type NotificationItem = {
  id: string
  title: string
  description: string
  time: string
  type: 'alert' | 'info' | 'success'
  unread?: boolean
}

type NotificationsPanelProps = {
  open: boolean
  notifications: NotificationItem[]
  onClose: () => void
  onMarkAll: () => void
  onDismiss: (id: string) => void
}

const tabOptions = ['All', 'Unread', 'Alerts'] as const

type TabOption = (typeof tabOptions)[number]

export function NotificationsPanel({
  open,
  notifications,
  onClose,
  onMarkAll,
  onDismiss,
}: NotificationsPanelProps) {
  const [activeTab, setActiveTab] = useState<TabOption>('All')

  const filtered = notifications.filter((item) => {
    if (activeTab === 'Unread') return item.unread
    if (activeTab === 'Alerts') return item.type === 'alert'
    return true
  })

  if (!open) return null

  return (
    <aside className="fixed inset-x-0 bottom-0 z-40 h-[70vh] w-full border-t border-white/10 bg-slate-950/90 p-6 text-slate-100 shadow-2xl backdrop-blur md:inset-y-0 md:right-0 md:left-auto md:h-auto md:w-[380px] md:border-l md:border-t-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-cyan-300" />
          <h3 className="text-lg font-semibold">Notifications</h3>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          Close
        </Button>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {tabOptions.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                activeTab === tab
                  ? 'bg-white/15 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <Button variant="ghost" size="sm" onClick={onMarkAll}>
          Mark all read
        </Button>
      </div>

      <div className="mt-6 space-y-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-xs text-slate-400">{item.description}</p>
                <p className="mt-2 text-xs text-slate-500">{item.time}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                {item.unread && (
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                )}
                <button
                  onClick={() => onDismiss(item.id)}
                  className="text-[10px] text-slate-400 hover:text-white"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-12 flex flex-col items-center justify-center text-center text-sm text-slate-400">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
            <Check className="h-5 w-5" />
          </div>
          <p className="mt-3">No notifications in this tab.</p>
        </div>
      )}
    </aside>
  )
}

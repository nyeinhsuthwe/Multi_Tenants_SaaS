import { useEffect, useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'

import { CommandPalette } from '@/features/platform-admin/components/CommandPalette'
import {
  NotificationsPanel,
  type NotificationItem,
} from '@/features/platform-admin/components/NotificationsPanel'
import { PlatformSidebar } from '@/features/platform-admin/components/PlatformSidebar'
import { PlatformTopbar } from '@/features/platform-admin/components/PlatformTopbar'
import { getNotifications, saveNotifications } from '@/lib/notificationDb'
import { cn } from '@/lib/utils'

export function PlatformLayout() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => getNotifications())
  const [panelOpen, setPanelOpen] = useState(true)
  const [commandOpen, setCommandOpen] = useState(false)

  const unreadCount = notifications.filter((item) => item.unread).length

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen(true)
      }
      if (event.key === 'Escape') {
        setCommandOpen(false)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const commandItems = useMemo(
    () => [
      { id: 'c-1', label: 'Search tenant: Golden Spoon', hint: 'Tenant' },
      { id: 'c-2', label: 'Refund order #D-2041', hint: 'Orders' },
      { id: 'c-3', label: 'Suspend user: lee@riverbento.com', hint: 'Users' },
    ],
    [],
  )

  return (
    <div className="dark min-h-screen bg-slate-950 text-slate-100">
      <div className="min-h-screen">
        <div className="fixed inset-y-0 left-0 z-40">
          <PlatformSidebar />
        </div>

        <div className="flex min-h-screen flex-1 flex-col pl-16 md:pl-60">
          <PlatformTopbar
            onToggleNotifications={() => setPanelOpen((prev) => !prev)}
            onOpenCommand={() => setCommandOpen(true)}
            notificationCount={unreadCount}
          />

          <main
            className={cn(
              'relative flex-1 px-6 py-8 transition-all',
              panelOpen ? 'lg:pr-[420px]' : 'lg:pr-6',
            )}
          >
            <Outlet />
          </main>
        </div>

        <NotificationsPanel
          open={panelOpen}
          notifications={notifications}
          onClose={() => setPanelOpen(false)}
          onMarkAll={() =>
            setNotifications((items) => {
              const updated = items.map((item) => ({ ...item, unread: false }))
              saveNotifications(updated)
              return updated
            })
          }
          onDismiss={(id) =>
            setNotifications((items) => {
              const updated = items.filter((item) => item.id !== id)
              saveNotifications(updated)
              return updated
            })
          }
        />
      </div>

      <CommandPalette
        open={commandOpen}
        items={commandItems}
        onClose={() => setCommandOpen(false)}
      />
    </div>
  )
}

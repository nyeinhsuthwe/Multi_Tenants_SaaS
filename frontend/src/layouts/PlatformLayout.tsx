import { useEffect, useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'

import { CommandPalette } from '@/features/platform-admin/components/CommandPalette'
import {
  NotificationsPanel,
  type NotificationItem,
} from '@/features/platform-admin/components/NotificationsPanel'
import { PlatformSidebar } from '@/features/platform-admin/components/PlatformSidebar'
import { PlatformTopbar } from '@/features/platform-admin/components/PlatformTopbar'
import { cn } from '@/lib/utils'

const initialNotifications: NotificationItem[] = [
  {
    id: 'n-1',
    title: 'New tenant approved',
    description: 'Golden Spoon activated on Growth plan.',
    time: '2m ago',
    type: 'success',
    unread: true,
  },
  {
    id: 'n-2',
    title: 'Payment failed',
    description: 'River Bento billing failed for March.',
    time: '8m ago',
    type: 'alert',
    unread: true,
  },
  {
    id: 'n-3',
    title: 'Order spike',
    description: 'Lotus Kitchen exceeded 50 orders/hour.',
    time: '12m ago',
    type: 'info',
    unread: false,
  },
]

export function PlatformLayout() {
  const [notifications, setNotifications] = useState(initialNotifications)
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
            setNotifications((items) =>
              items.map((item) => ({ ...item, unread: false })),
            )
          }
          onDismiss={(id) =>
            setNotifications((items) => items.filter((item) => item.id !== id))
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

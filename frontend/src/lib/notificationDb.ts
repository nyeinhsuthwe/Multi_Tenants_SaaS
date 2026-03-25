export type NotificationRecord = {
  id: string
  title: string
  description: string
  time: string
  type: 'alert' | 'info' | 'success'
  unread?: boolean
}

const NOTIFICATIONS_KEY = 'mtfd_notifications_v1'

const seedNotifications: NotificationRecord[] = [
  {
    id: 'n-seed-1',
    title: 'New tenant approved',
    description: 'Golden Spoon activated on Growth plan.',
    time: '2m ago',
    type: 'success',
    unread: true,
  },
  {
    id: 'n-seed-2',
    title: 'Payment failed',
    description: 'River Bento billing failed for March.',
    time: '8m ago',
    type: 'alert',
    unread: true,
  },
  {
    id: 'n-seed-3',
    title: 'Order spike',
    description: 'Lotus Kitchen exceeded 50 orders/hour.',
    time: '12m ago',
    type: 'info',
    unread: false,
  },
]

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  const raw = window.localStorage.getItem(key)
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(key, JSON.stringify(value))
}

function formatShortTime(date: Date) {
  const diffMs = Date.now() - date.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  if (diffMin < 1) return 'just now'
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr}h ago`
  return date.toLocaleDateString()
}

export function getNotifications(): NotificationRecord[] {
  const stored = readJson<NotificationRecord[]>(NOTIFICATIONS_KEY, [])
  if (stored.length === 0) {
    writeJson(NOTIFICATIONS_KEY, seedNotifications)
    return seedNotifications
  }
  return stored
}

export function saveNotifications(items: NotificationRecord[]) {
  writeJson(NOTIFICATIONS_KEY, items)
}

export function addNotification(payload: Omit<NotificationRecord, 'id' | 'time' | 'unread'> & { unread?: boolean }) {
  const notifications = getNotifications()
  const record: NotificationRecord = {
    id: `n-${Date.now()}`,
    title: payload.title,
    description: payload.description,
    type: payload.type,
    time: formatShortTime(new Date()),
    unread: payload.unread ?? true,
  }
  const updated = [record, ...notifications]
  saveNotifications(updated)
  return record
}

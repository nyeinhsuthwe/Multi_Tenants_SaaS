import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { api } from '@/lib/api'
import { useAuthStore } from '@/stores/useAuthStore'

export function StaffPage() {
  const { token } = useAuthStore()
  const [staff, setStaff] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', role: '', email: '', phone: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!token) return
    api
      .listStaff(token)
      .then(setStaff)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load staff'))
  }, [token])

  const createStaff = async () => {
    if (!token) return
    setIsSubmitting(true)
    setError(null)
    try {
      const created = await api.createStaff(token, form)
      setStaff((prev) => [created, ...prev])
      setForm({ name: '', role: '', email: '', phone: '' })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create staff')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Staff</p>
        <h2 className="text-3xl font-semibold text-white">Team roster</h2>
        <p className="text-sm text-slate-400">Manage tenant staff access and roles.</p>
      </div>

      <Card className="rounded-2xl border border-white/10 bg-white/5">
        <CardHeader>
          <CardTitle className="text-lg text-white">Add staff member</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <input
              placeholder="Name"
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
            />
            <input
              placeholder="Role"
              value={form.role}
              onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}
              className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
            />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <input
              placeholder="Email"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
            />
            <input
              placeholder="Phone"
              value={form.phone}
              onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
              className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
            />
          </div>
          {error ? (
            <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
              {error}
            </div>
          ) : null}
          <Button
            onClick={createStaff}
            disabled={isSubmitting || !form.name}
            className="rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300"
          >
            {isSubmitting ? 'Saving...' : 'Add staff'}
          </Button>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border border-white/10 bg-white/5">
        <CardHeader>
          <CardTitle className="text-lg text-white">Staff list</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-300">
          {staff.length === 0 ? (
            <div className="rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3">
              No staff yet.
            </div>
          ) : (
            staff.map((person) => (
              <div
                key={person._id}
                className="flex flex-col gap-1 rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3"
              >
                <div className="text-sm font-semibold text-white">{person.name}</div>
                <div className="text-xs text-slate-400">{person.role} · {person.email}</div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}

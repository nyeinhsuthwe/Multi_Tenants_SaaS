import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { api } from '@/lib/api'
import { roleHomePath } from '@/lib/authTypes'
import { useAuthStore } from '@/stores/useAuthStore'

export function LoginPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onChange =
    (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }))
    }

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      const result = await api.login({
        email: form.email.trim(),
        password: form.password,
      })
      setAuth(result.user, result.token)
      navigate(roleHomePath(result.user.role), { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid email or password.')
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="border-slate-200/60 bg-white/90 shadow-xl">
      <CardHeader className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
          Secure access
        </p>
        <CardTitle className="text-2xl text-slate-900">Welcome back</CardTitle>
        <p className="text-sm text-muted-foreground">
          Sign in to manage your platform, tenant, or customer profile.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={onChange('email')}
              placeholder="you@restaurant.com"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={onChange('password')}
              placeholder="••••••••"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
            />
          </div>
          {error ? (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-600">
              {error}
            </div>
          ) : null}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Platform admin seeded by default</span>
            <Link to="/register" className="text-slate-900">
              Create account
            </Link>
          </div>
          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Continue'}
          </Button>
        </form>

        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
          <p className="font-semibold text-slate-700">Platform admin login</p>
          <p>Use the credentials configured in `backend/.env`.</p>
        </div>
      </CardContent>
    </Card>
  )
}

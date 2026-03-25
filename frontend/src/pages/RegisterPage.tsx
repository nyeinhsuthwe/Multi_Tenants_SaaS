import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { api } from '@/lib/api'
import { roleHomePath } from '@/lib/authTypes'
import { useAuthStore } from '@/stores/useAuthStore'

export function RegisterPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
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
      await api.registerCustomer({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      })
      const result = await api.login({
        email: form.email.trim(),
        password: form.password,
      })
      setAuth(result.user, result.token)
      navigate(roleHomePath(result.user.role), { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.')
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="border-slate-200/60 bg-white/90 shadow-xl">
      <CardHeader className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
          Customer access
        </p>
        <CardTitle className="text-2xl text-slate-900">Create your account</CardTitle>
        <p className="text-sm text-muted-foreground">
          Register as a customer to order from all tenants.
        </p>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Full name
            </label>
            <input
              value={form.name}
              onChange={onChange('name')}
              placeholder="Aye Chan"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={onChange('email')}
              placeholder="you@email.com"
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
              placeholder="Minimum 8 characters"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
            />
          </div>
          {error ? (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-600">
              {error}
            </div>
          ) : null}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Already have an account?</span>
            <Link to="/login" className="text-slate-900">
              Sign in
            </Link>
          </div>
          <div className="text-center text-md text-slate-500">
            Registering a restaurant?{' '}
            <Link to="/onboarding/tenant" className="text-slate-900">
              Start tenant onboarding
            </Link>
          </div>
          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account...' : 'Create account'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

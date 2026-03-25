import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { api } from '@/lib/api'
import { useTenantStore } from '@/stores/useTenantStore'

export function TenantRegisterPage() {
  const navigate = useNavigate()
  const { setRegistration } = useTenantStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    companyName: '',
    companyEmail: '',
    adminName: '',
    adminEmail: '',
  })
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)

  const onChange = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('companyName', form.companyName)
      formData.append('companyEmail', form.companyEmail)
      formData.append('adminName', form.adminName)
      formData.append('adminEmail', form.adminEmail)
      if (logoFile) {
        formData.append('logo', logoFile)
      }
      const response = await api.registerTenant(formData)
      setRegistration({
        tenantId: response.tenantId,
        status: response.status,
        companyName: form.companyName,
        companyEmail: form.companyEmail,
        adminName: form.adminName,
        adminEmail: form.adminEmail,
      })
      navigate('/onboarding/pending')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="border-slate-200/60 bg-white/95 shadow-xl">
      <CardHeader className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Tenant registration</p>
        <CardTitle className="text-2xl text-slate-900">Create your restaurant workspace</CardTitle>
        <p className="text-sm text-muted-foreground">
          Register your tenant, create the company admin, and unlock subscription options.
        </p>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Company name
            </label>
            <input
              value={form.companyName}
              onChange={onChange('companyName')}
              placeholder="Golden Spoon Foods"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Company email
            </label>
            <input
              type="email"
              value={form.companyEmail}
              onChange={onChange('companyEmail')}
              placeholder="ops@goldenspoon.com"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                Admin name
              </label>
              <input
                value={form.adminName}
                onChange={onChange('adminName')}
                placeholder="Aye Chan"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                Admin email
              </label>
              <input
                type="email"
                value={form.adminEmail}
                onChange={onChange('adminEmail')}
                placeholder="admin@goldenspoon.com"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Company logo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.target.files?.[0] ?? null
                setLogoFile(file)
                if (file) {
                  const reader = new FileReader()
                  reader.onload = () =>
                    setLogoPreview(typeof reader.result === 'string' ? reader.result : null)
                  reader.readAsDataURL(file)
                } else {
                  setLogoPreview(null)
                }
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
            />
            {logoPreview ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <img
                  src={logoPreview}
                  alt="Company logo preview"
                  className="max-h-32 w-full rounded-lg object-contain"
                />
              </div>
            ) : null}
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            Platform admins will create your account after verifying your purchase.
          </div>
          {error ? (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-600">
              {error}
            </div>
          ) : null}
          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Create tenant'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { API_BASE, api } from '@/lib/api'
import { useAuthStore } from '@/stores/useAuthStore'

export function SettingsPage() {
  const { token } = useAuthStore()
  const queryClient = useQueryClient()
  const uploadsBase = API_BASE.replace(/\/api\/?$/, '')
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [form, setForm] = useState({
    companyName: '',
    companyEmail: '',
    adminName: '',
    adminEmail: '',
    password: '',
  })

  const { data: profile } = useQuery({
    queryKey: ['tenant-profile'],
    queryFn: () => {
      if (!token) return Promise.resolve(null)
      return api.getTenantProfile(token)
    },
    enabled: Boolean(token),
  })

  useEffect(() => {
    if (!profile) return
    setForm({
      companyName: profile.companyName ?? '',
      companyEmail: profile.companyEmail ?? '',
      adminName: profile.adminName ?? '',
      adminEmail: profile.adminEmail ?? '',
      password: '',
    })
  }, [profile])

  const updateProfile = useMutation({
    mutationFn: async () => {
      if (!token) return null
      const payload = new FormData()
      payload.append('companyName', form.companyName)
      payload.append('companyEmail', form.companyEmail)
      payload.append('adminName', form.adminName)
      payload.append('adminEmail', form.adminEmail)
      if (form.password) payload.append('password', form.password)
      if (logoFile) payload.append('logo', logoFile)
      return api.updateTenantProfile(token, payload)
    },
    onSuccess: () => {
      setForm((prev) => ({ ...prev, password: '' }))
      setLogoFile(null)
      setLogoPreview(null)
      queryClient.invalidateQueries({ queryKey: ['tenant-profile'] })
    },
  })

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
          Settings
        </p>
        <h2 className="text-3xl font-semibold text-white">
          Company settings
        </h2>
        <p className="text-sm text-slate-400">
          Update your restaurant profile, hours, and staff access.
        </p>
      </div>

      <Card className="rounded-2xl border border-white/10 bg-white/5">
        <CardHeader>
          <CardTitle className="text-lg text-white">Tenant profile</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Logo</p>
              <div className="mt-3 flex h-32 items-center justify-center rounded-xl border border-dashed border-white/10 bg-slate-950/40">
                {logoPreview ? (
                  <img
                    src={logoPreview}
                    alt="Logo preview"
                    className="h-full w-full rounded-xl object-contain"
                  />
                ) : profile?.logoUrl ? (
                  <img
                    src={`${uploadsBase}${profile.logoUrl}`}
                    alt={profile.companyName}
                    className="h-full w-full rounded-xl object-contain"
                  />
                ) : (
                  <span className="text-xs text-slate-500">No logo uploaded</span>
                )}
              </div>
              <label className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/10 bg-slate-950/40 px-3 py-2 text-xs text-slate-400">
                <span>{logoFile ? logoFile.name : 'Upload new logo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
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
                />
                <span className="rounded-full bg-white/10 px-2 py-1 text-[10px]">Browse</span>
              </label>
            </div>

            <div className="grid gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Company</p>
                <div className="mt-3 grid gap-3">
                  <input
                    value={form.companyName}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, companyName: event.target.value }))
                    }
                    placeholder="Company name"
                    className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                  />
                  <input
                    type="email"
                    value={form.companyEmail}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, companyEmail: event.target.value }))
                    }
                    placeholder="Company email"
                    className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                  />
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Admin</p>
                <div className="mt-3 grid gap-3">
                  <input
                    value={form.adminName}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, adminName: event.target.value }))
                    }
                    placeholder="Admin name"
                    className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                  />
                  <input
                    type="email"
                    value={form.adminEmail}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, adminEmail: event.target.value }))
                    }
                    placeholder="Admin email"
                    className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                  />
                  <input
                    type="password"
                    value={form.password}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, password: event.target.value }))
                    }
                    placeholder="New password"
                    className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-400">
              Changes will update tenant and admin credentials.
            </p>
            <Button
              onClick={() => updateProfile.mutate()}
              className="rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300"
              disabled={updateProfile.isPending}
            >
              {updateProfile.isPending ? 'Saving...' : 'Save changes'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

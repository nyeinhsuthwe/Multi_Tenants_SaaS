import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useTenantStore } from '@/stores/useTenantStore'

export function PendingPage() {
  const navigate = useNavigate()
  const { registration } = useTenantStore()

  return (
    <Card className="border-slate-200/60 bg-white/95 shadow-xl">
      <CardHeader className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Tenant status</p>
        <CardTitle className="text-2xl text-slate-900">Registration received</CardTitle>
        <p className="text-sm text-muted-foreground">
          Your tenant is marked as pending. Continue to choose a plan and upload your receipt.
          Platform admins will review and create your account.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Tenant ID: <span className="font-medium text-slate-900">{registration?.tenantId ?? 'Not found'}</span>
          <span className="ml-3 rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700">
            {registration?.status ?? 'pending'}
          </span>
        </div>
        <div className="flex flex-col gap-3 md:flex-row">
          <Button className="flex-1" onClick={() => navigate('/onboarding/plan')}>
            Choose plan
          </Button>
          <Button variant="outline" className="flex-1" onClick={() => navigate('/login')}>
            Sign in later
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

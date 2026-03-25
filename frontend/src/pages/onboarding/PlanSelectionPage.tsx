import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useTenantStore } from '@/stores/useTenantStore'

const plans = [
  { type: 'full', label: 'Full month', months: 1, price: 120, discount: 0 },
  { type: '6months', label: '6 months', months: 6, price: 120, discount: 10 },
  { type: '12months', label: '12 months', months: 12, price: 120, discount: 20 },
] as const

export function PlanSelectionPage() {
  const navigate = useNavigate()
  const { setPlan } = useTenantStore()

  return (
    <Card className="border-slate-200/60 bg-white/95 shadow-xl">
      <CardHeader className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Subscription</p>
        <CardTitle className="text-2xl text-slate-900">Choose the right plan</CardTitle>
        <p className="text-sm text-muted-foreground">
          Save more with longer commitments. Discounts apply instantly.
        </p>
      </CardHeader>
      <CardContent className="grid gap-4">
        {plans.map((plan) => {
          const total = plan.price * plan.months
          const discounted = Math.round(total * (1 - plan.discount / 100))
          return (
            <div
              key={plan.type}
              className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">{plan.label}</p>
                <p className="text-xs text-slate-500">
                  {plan.months} months · {plan.discount}% discount
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-slate-900">${discounted}</p>
                <p className="text-xs text-slate-500">${total} before discount</p>
              </div>
              <Button
                onClick={() => {
                  setPlan({
                    type: plan.type,
                    price: discounted,
                    discountPercent: plan.discount,
                    startDate: new Date().toISOString(),
                    endDate: new Date().toISOString(),
                  })
                  navigate('/onboarding/payment')
                }}
              >
                Select
              </Button>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

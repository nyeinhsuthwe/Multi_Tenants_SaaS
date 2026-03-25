import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { api } from '@/lib/api'
import { useTenantStore } from '@/stores/useTenantStore'
import { useQueryClient } from '@tanstack/react-query'

export function PaymentPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { registration, plan, setPlan } = useTenantStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [receiptFile, setReceiptFile] = useState<File | null>(null)
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null)

  const onReceiptChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null
    if (!file) {
      setReceiptFile(null)
      setReceiptPreview(null)
      return
    }
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file for the transaction receipt.')
      setReceiptFile(null)
      setReceiptPreview(null)
      return
    }

    setError(null)
    setReceiptFile(file)
    const reader = new FileReader()
    reader.onload = () => {
      setReceiptPreview(typeof reader.result === 'string' ? reader.result : null)
    }
    reader.readAsDataURL(file)
  }

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!registration?.tenantId || !plan?.type) {
      setError('Missing registration or plan selection.')
      return
    }
    if (!receiptFile || !receiptPreview) {
      setError('Please upload the transaction screenshot.')
      return
    }

    setError(null)
    setIsSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('tenantId', registration.tenantId)
      formData.append('planType', plan.type as 'full' | '6months' | '12months')
      formData.append('receipt', receiptFile)
      const response = await api.purchasePlan(formData)
      const resolvedPlan = response.plan ?? plan
      if (resolvedPlan) {
        setPlan({
          type: resolvedPlan.type,
          price: resolvedPlan.price,
          discountPercent: resolvedPlan.discountPercent,
          startDate: resolvedPlan.startDate,
          endDate: resolvedPlan.endDate,
        })
      }
      if (registration?.tenantId && resolvedPlan) {
        queryClient.invalidateQueries({ queryKey: ['purchases'] })
      }
      navigate('/onboarding/pending')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="border-slate-200/60 bg-white/95 shadow-xl">
      <CardHeader className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Payment</p>
        <CardTitle className="text-2xl text-slate-900">Complete your subscription</CardTitle>
        <p className="text-sm text-muted-foreground">
          Secure your plan now. Your tenant activates as soon as payment is confirmed.
        </p>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Selected plan</p>
            <p className="text-xs">{plan?.type ?? 'Plan not selected'}</p>
            <p className="text-xs">Total: ${plan?.price ?? '--'} (discount {plan?.discountPercent ?? 0}%)</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                Card number
              </label>
              <input
                placeholder="4242 4242 4242 4242"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                Expiry
              </label>
              <input
                placeholder="MM/YY"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Transaction screenshot
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={onReceiptChange}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
              required
            />
            {receiptPreview ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <img
                  src={receiptPreview}
                  alt="Transaction receipt preview"
                  className="max-h-48 w-full rounded-lg object-contain"
                />
              </div>
            ) : null}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                CVC
              </label>
              <input
                placeholder="123"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                Cardholder
              </label>
              <input
                placeholder="Aye Chan"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
              />
            </div>
          </div>
          {error ? (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-600">
              {error}
            </div>
          ) : null}
          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Processing...' : 'Confirm payment'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

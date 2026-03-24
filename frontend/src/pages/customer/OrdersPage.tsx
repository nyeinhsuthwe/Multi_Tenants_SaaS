import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
          Orders
        </p>
        <h2 className="text-3xl font-semibold text-slate-900">Your orders</h2>
        <p className="text-sm text-muted-foreground">
          Track your active deliveries and reorder fast.
        </p>
      </div>

      <Card className="border-slate-200/70">
        <CardHeader>
          <CardTitle className="text-lg">Active deliveries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-600">
          {[
            'Order #C-620 on the way - 8 min',
            'Order #C-619 being prepared',
            'Order #C-612 delivered',
          ].map((item) => (
            <div
              key={item}
              className="rounded-lg border border-slate-200/70 bg-white px-4 py-3"
            >
              {item}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

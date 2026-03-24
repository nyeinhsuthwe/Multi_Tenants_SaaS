import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
          Orders
        </p>
        <h2 className="text-3xl font-semibold text-slate-900">
          Company orders
        </h2>
        <p className="text-sm text-muted-foreground">
          Track and manage orders for your restaurant.
        </p>
      </div>

      <Card className="border-slate-200/70">
        <CardHeader>
          <CardTitle className="text-lg">Kitchen queue</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-600">
          {[
            'Order #T-1145 awaiting prep',
            'Order #T-1142 ready for pickup',
            'Order #T-1139 delayed 6 min',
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

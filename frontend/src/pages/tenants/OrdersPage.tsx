import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
          Orders
        </p>
        <h2 className="text-3xl font-semibold text-white">
          Company orders
        </h2>
        <p className="text-sm text-slate-400">
          Track and manage orders for your restaurant.
        </p>
      </div>

      <Card className="rounded-2xl border border-white/10 bg-white/5">
        <CardHeader>
          <CardTitle className="text-lg text-white">Kitchen queue</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-300">
          {[
            'Order #T-1145 awaiting prep',
            'Order #T-1142 ready for pickup',
            'Order #T-1139 delayed 6 min',
          ].map((item) => (
            <div
              key={item}
              className="rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3"
            >
              {item}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

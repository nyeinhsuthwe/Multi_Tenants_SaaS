import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Orders</p>
        <h2 className="text-2xl font-semibold text-white">Live order monitoring</h2>
        <p className="text-sm text-slate-400">
          Track order flow across tenants with real-time alerts.
        </p>
      </div>

      <Card className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-slate-400">
        Live order stream and filters will render here.
      </Card>

      <Card className="rounded-2xl border border-white/10 bg-white/5">
        <CardHeader>
          <CardTitle className="text-sm font-semibold text-white">Recent activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-300">
          {[
            'Order #D-2041 delivered in 24 minutes',
            'Order #D-2038 awaiting prep',
            'Order #D-2033 assigned to driver',
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3"
            >
              {item}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

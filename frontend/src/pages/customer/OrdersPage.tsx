import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-[#b27b95] dark:text-slate-500">
          Orders
        </p>
        <h2 className="text-3xl font-semibold text-[#3d1b2f] dark:text-white">Your orders</h2>
        <p className="text-sm text-[#7f4f67] dark:text-slate-400">
          Track your active deliveries and reorder fast.
        </p>
      </div>

      <Card className="rounded-3xl border border-pink-200/70 bg-white p-2 shadow-sm dark:border-white/10 dark:bg-white/5">
        <CardHeader>
          <CardTitle className="text-lg text-[#3d1b2f] dark:text-white">Active deliveries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-[#7f4f67] dark:text-slate-300">
          {[
            'Order #C-620 on the way - 8 min',
            'Order #C-619 being prepared',
            'Order #C-612 delivered',
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-pink-200/70 bg-[#fff5f8] px-4 py-3 dark:border-white/10 dark:bg-slate-950/40"
            >
              {item}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

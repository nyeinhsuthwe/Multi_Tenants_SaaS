import { ArrowUpRight, TrendingUp } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const tiles = [
  { title: 'Revenue today', value: '$8,420', change: '+6.3%' },
  { title: 'Orders in queue', value: '86', change: '+4.2%' },
  { title: 'Active customers', value: '3,820', change: '+2.1%' },
]

export function OverviewPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
            Company overview
          </p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Restaurant performance at a glance
          </h2>
          <p className="text-sm text-muted-foreground">
            Track menu sales, staff readiness, and delivery flow.
          </p>
        </div>
        <Button className="gap-2">
          Download report
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {tiles.map((tile) => (
          <Card key={tile.title} className="border-slate-200/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-slate-500">
                {tile.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-2xl font-semibold text-slate-900">
                {tile.value}
              </div>
              <div className="flex items-center gap-2 text-sm text-emerald-600">
                <TrendingUp className="h-4 w-4" />
                {tile.change} this week
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-slate-200/70">
        <CardHeader>
          <CardTitle className="text-lg">Priority focus</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          {[
            'Staff coverage at 95%',
            'Prep time down 11%',
            'Top-selling item: Signature Bowl',
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-slate-200/70 bg-slate-50 px-4 py-3 text-sm text-slate-600"
            >
              {item}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

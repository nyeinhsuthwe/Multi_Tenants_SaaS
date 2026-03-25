import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const highlights = [
  { title: 'Platform Admin', copy: 'Operate multi-tenant workflows with full control.' },
  { title: 'Company Admin', copy: 'Manage menus, staff, and daily order operations.' },
  { title: 'Customer', copy: 'Order, track, and reorder with premium UX.' },
]

export function HomePage() {
  return (
    <div className="space-y-12">
      <section className="space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
          <Sparkles className="h-3.5 w-3.5" />
          Multi-tenant food delivery suite
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
          International-grade platform for restaurant networks.
        </h1>
        <p className="max-w-xl text-base text-slate-600">
          One unified system for platform admins, tenant operators, and customers.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button className="gap-2" asChild>
            <Link to="/onboarding/tenant">
              Register as tenant
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/register">Register as customer</Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {highlights.map((item) => (
          <Card key={item.title} className="border-slate-200/70">
            <CardHeader>
              <CardTitle className="text-lg">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {item.copy}
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}

import { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Flame,
  LineChart,
  TrendingUp,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useCountUp } from '@/hooks/useCountUp'

const kpiData = [
  {
    label: 'Total restaurants',
    value: 1280,
    change: 6.4,
    trend: [3, 5, 6, 4, 7, 8, 9],
  },
  {
    label: 'Active restaurants',
    value: 1146,
    change: 4.2,
    trend: [4, 4, 5, 6, 6, 7, 8],
  },
  {
    label: 'Total revenue (MTD)',
    value: 248940,
    change: 12.4,
    trend: [4, 6, 7, 5, 8, 9, 10],
    format: 'currency' as const,
  },
  {
    label: 'Growth rate',
    value: 18.9,
    change: -1.1,
    trend: [9, 8, 7, 6, 6, 5, 5],
    format: 'percent' as const,
  },
]

const revenueLegend = [
  { label: 'Platform commission', color: 'bg-cyan-400' },
  { label: 'Merchant payout', color: 'bg-fuchsia-400' },
  { label: 'Tax', color: 'bg-emerald-400' },
]

const tenantRows = [
  { name: 'Golden Spoon', owner: 'Lina Perez', plan: 'Growth', status: 'Active', orders: 1280, revenue: '$84,200' },
  { name: 'River Bento', owner: 'Kai Chen', plan: 'Premium', status: 'At risk', orders: 940, revenue: '$52,910' },
  { name: 'Lotus Kitchen', owner: 'Avery Tan', plan: 'Starter', status: 'Active', orders: 680, revenue: '$38,440' },
]

const activitySeed = [
  { id: 'a-1', icon: TrendingUp, text: 'Golden Spoon upgraded to Premium', tenant: 'Golden Spoon', time: '4m ago', tone: 'success' as const },
  { id: 'a-2', icon: Flame, text: 'Order spike detected', tenant: 'Lotus Kitchen', time: '8m ago', tone: 'warning' as const },
  { id: 'a-3', icon: Activity, text: 'Payment failed for River Bento', tenant: 'River Bento', time: '12m ago', tone: 'danger' as const },
]

const timeRanges = ['Today', 'Week', 'Month', 'Year'] as const

type ActivityItem = typeof activitySeed[number]

export function DashboardPage() {
  const [activeRange, setActiveRange] = useState<(typeof timeRanges)[number]>('Month')
  const [activity, setActivity] = useState<ActivityItem[]>(activitySeed)

  useEffect(() => {
    const interval = setInterval(() => {
      setActivity((prev) => {
        const next: ActivityItem = {
          id: `a-${Date.now()}`,
          icon: TrendingUp,
          text: 'New tenant signup approved',
          tenant: 'Rice Bowl Co.',
          time: 'just now',
          tone: 'success',
        }
        return [next, ...prev].slice(0, 6)
      })
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const sparkline = useMemo(
    () =>
      (points: number[]) => {
        const max = Math.max(...points)
        const min = Math.min(...points)
        const range = Math.max(max - min, 1)
        return points
          .map((point, index) => {
            const x = (index / (points.length - 1)) * 100
            const y = 100 - ((point - min) / range) * 100
            return `${x},${y}`
          })
          .join(' ')
      },
    [],
  )

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
            Platform dashboard
          </p>
          <h1 className="text-3xl font-semibold text-white">Global operations cockpit</h1>
          <p className="text-sm text-slate-400">
            Monitor revenue, tenants, and live order activity in one place.
          </p>
        </div>
        <Button className="rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400">
          Launch command center
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpiData.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} sparkline={sparkline(kpi.trend)} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">Revenue intelligence</p>
              <p className="text-xs text-slate-400">
                Platform commission vs merchant payout vs tax
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 text-xs text-slate-300">
              {timeRanges.map((range) => (
                <button
                  key={range}
                  onClick={() => setActiveRange(range)}
                  className={`rounded-full px-3 py-1 transition ${
                    activeRange === range
                      ? 'bg-white/15 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 h-64 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <defs>
                <linearGradient id="commission" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(34,211,238,0.6)" />
                  <stop offset="100%" stopColor="rgba(34,211,238,0.05)" />
                </linearGradient>
                <linearGradient id="payout" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(232,121,249,0.5)" />
                  <stop offset="100%" stopColor="rgba(232,121,249,0.05)" />
                </linearGradient>
              </defs>
              <polyline
                fill="url(#commission)"
                stroke="rgba(34,211,238,0.8)"
                strokeWidth="1.5"
                points="0,70 15,58 30,60 45,45 60,40 75,35 90,30 100,28 100,100 0,100"
              />
              <polyline
                fill="url(#payout)"
                stroke="rgba(232,121,249,0.8)"
                strokeWidth="1.5"
                points="0,80 15,75 30,70 45,60 60,55 75,50 90,48 100,46 100,100 0,100"
              />
              <polyline
                fill="none"
                stroke="rgba(16,185,129,0.8)"
                strokeWidth="1.5"
                points="0,85 15,83 30,80 45,72 60,70 75,66 90,62 100,60"
              />
            </svg>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
            {revenueLegend.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${item.color}`} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">Tenant activity feed</p>
              <p className="text-xs text-slate-400">Live updates every 10 seconds</p>
            </div>
            <LineChart className="h-4 w-4 text-cyan-300" />
          </div>

          <div className="mt-6 space-y-4">
            {activity.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-3"
              >
                <div
                  className={`mt-1 flex h-8 w-8 items-center justify-center rounded-xl text-white ${
                    item.tone === 'success'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : item.tone === 'warning'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{item.text}</p>
                  <p className="text-xs text-slate-400">{item.tenant}</p>
                </div>
                <span className="ml-auto text-xs text-slate-500">{item.time}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-white">Top restaurants by revenue</p>
            <p className="text-xs text-slate-400">Ranked by gross order volume</p>
          </div>
          <Button variant="outline" className="rounded-xl border-white/10 text-slate-200">
            View full report
          </Button>
        </div>

        <div className="mt-6 space-y-3">
          {tenantRows.map((row, index) => (
            <div
              key={row.name}
              className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-sm"
            >
              <span className="text-xs text-slate-500">#{index + 1}</span>
              <div className="min-w-[180px]">
                <p className="font-semibold text-white">{row.name}</p>
                <p className="text-xs text-slate-400">Owner: {row.owner}</p>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-200">
                {row.plan}
              </span>
              <span
                className={`flex items-center gap-2 text-xs ${
                  row.status === 'Active' ? 'text-emerald-300' : 'text-amber-300'
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-current" />
                {row.status}
              </span>
              <span className="ml-auto text-xs text-slate-400">
                {row.orders} orders
              </span>
              <span className="text-sm font-semibold text-white">{row.revenue}</span>
              <Button size="sm" className="rounded-xl bg-white/10 text-white hover:bg-white/20">
                Details
              </Button>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <ExpandablePanel title="Operational alerts">
          <p className="text-sm text-slate-400">
            2 tenants are exceeding the 50 orders/hour threshold. Review dispatch
            load to prevent SLA drift.
          </p>
        </ExpandablePanel>
        <ExpandablePanel title="System performance">
          <p className="text-sm text-slate-400">
            API latency trending at 214ms (p95). WebSocket uptime 99.9%.
          </p>
        </ExpandablePanel>
      </div>
    </div>
  )
}

type KpiCardProps = {
  label: string
  value: number
  change: number
  sparkline: string
  format?: 'currency' | 'percent'
}

function KpiCard({ label, value, change, sparkline, format }: KpiCardProps) {
  const animated = useCountUp(value, { duration: 1400, decimals: format === 'percent' ? 1 : 0 })
  const formattedValue =
    format === 'currency'
      ? `$${animated.toLocaleString()}`
      : format === 'percent'
        ? `${animated.toFixed(1)}%`
        : animated.toLocaleString()

  const trendPositive = change >= 0

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur-sm transition hover:scale-[1.01]">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{label}</p>
      <div className="mt-4 flex items-baseline justify-between">
        <span className="text-2xl font-semibold text-white">{formattedValue}</span>
        <span
          className={`flex items-center gap-1 text-xs ${
            trendPositive ? 'text-emerald-300' : 'text-rose-300'
          }`}
        >
          {trendPositive ? (
            <ArrowUpRight className="h-3 w-3" />
          ) : (
            <ArrowDownRight className="h-3 w-3" />
          )}
          {Math.abs(change)}%
        </span>
      </div>
      <svg viewBox="0 0 100 40" className="mt-4 h-10 w-full">
        <polyline
          fill="none"
          stroke="rgba(34,211,238,0.8)"
          strokeWidth="2"
          points={sparkline}
        />
      </svg>
    </div>
  )
}

type ExpandablePanelProps = {
  title: string
  children: React.ReactNode
}

function ExpandablePanel({ title, children }: ExpandablePanelProps) {
  return (
    <details className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur-sm">
      <summary className="cursor-pointer text-sm font-semibold text-white">
        {title}
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  )
}

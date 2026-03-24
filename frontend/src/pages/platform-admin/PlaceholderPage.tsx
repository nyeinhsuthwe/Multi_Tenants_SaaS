import { Card } from '@/components/ui/card'

export function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Platform</p>
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        <p className="text-sm text-slate-400">{description}</p>
      </div>
      <Card className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-slate-400">
        Content is staged here. We can expand this section next.
      </Card>
    </div>
  )
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Settings</p>
        <h2 className="text-2xl font-semibold text-white">Platform settings</h2>
        <p className="text-sm text-slate-400">
          Control global access, subscriptions, and integrations.
        </p>
      </div>

      <Card className="rounded-2xl border border-white/10 bg-white/5">
        <CardHeader>
          <CardTitle className="text-sm font-semibold text-white">Quick actions</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm text-slate-300 md:grid-cols-2">
          {[
            'Update profile details',
            'Manage notification rules',
            'Review billing plan',
            'Control team permissions',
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

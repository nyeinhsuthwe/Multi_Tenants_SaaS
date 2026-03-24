import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
          Settings
        </p>
        <h2 className="text-3xl font-semibold text-slate-900">Account settings</h2>
        <p className="text-sm text-muted-foreground">
          Manage your profile, addresses, and saved cards.
        </p>
      </div>

      <Card className="border-slate-200/70">
        <CardHeader>
          <CardTitle className="text-lg">Quick actions</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm text-slate-600 md:grid-cols-2">
          {[
            'Update delivery address',
            'Manage payment methods',
            'Adjust notification settings',
            'Review order history',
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

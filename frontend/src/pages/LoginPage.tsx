import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function LoginPage() {
  return (
    <Card className="border-slate-200/60 bg-white/90 shadow-xl">
      <CardHeader className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
          Tenant access
        </p>
        <CardTitle className="text-2xl text-slate-900">Welcome back</CardTitle>
        <p className="text-sm text-muted-foreground">
          Sign in with your company email to access your dashboard.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Email
          </label>
          <input
            type="email"
            placeholder="you@restaurant.com"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-900"
          />
        </div>
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Single sign-on available</span>
          <button className="text-slate-900">Forgot password?</button>
        </div>
        <Button className="w-full">Continue</Button>
      </CardContent>
    </Card>
  )
}

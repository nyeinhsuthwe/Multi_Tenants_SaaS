import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 py-16 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.3),_rgba(15,23,42,0.95)_60%)]" />
      <div className="absolute -left-20 top-20 h-40 w-40 rounded-full bg-indigo-500/30 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="relative z-10 w-full max-w-lg">
        <Outlet />
      </div>
    </div>
  )
}

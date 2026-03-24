import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-start justify-center gap-4">
      <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">404</p>
      <h1 className="text-3xl font-semibold">This page does not exist.</h1>
      <Button asChild>
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  )
}

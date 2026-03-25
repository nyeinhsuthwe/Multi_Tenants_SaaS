import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/stores/useAuthStore'

type SignOutButtonProps = {
  variant?: 'ghost' | 'outline' | 'default'
  size?: 'sm' | 'default' | 'lg' | 'icon'
  className?: string
  label?: string
}

export function SignOutButton({
  variant = 'ghost',
  size = 'sm',
  className,
  label = 'Sign out',
}: SignOutButtonProps) {
  const navigate = useNavigate()
  const clearAuth = useAuthStore((state) => state.clearAuth)

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={() => {
        clearAuth()
        navigate('/login', { replace: true })
      }}
    >
      {label}
    </Button>
  )
}

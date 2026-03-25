import { type ReactElement } from 'react'
import { Navigate } from 'react-router-dom'

import { roleHomePath, type AuthRole } from '@/lib/authTypes'
import { useAuthStore } from '@/stores/useAuthStore'

type GuardProps = {
  roles?: AuthRole[]
  children: ReactElement
}

export function RequireAuth({ roles, children }: GuardProps) {
  const { user, isSessionValid, hasRole, clearAuth } = useAuthStore()

  if (!isSessionValid()) {
    clearAuth()
    return <Navigate to="/login" replace />
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (!hasRole(roles)) {
    return <Navigate to={roleHomePath(user.role)} replace />
  }

  return children
}

export function PublicOnly({ children }: { children: ReactElement }) {
  const { user, isSessionValid } = useAuthStore()

  if (user && isSessionValid()) {
    return <Navigate to={roleHomePath(user.role)} replace />
  }

  return children
}

export function AuthRedirect() {
  const { user, isSessionValid } = useAuthStore()

  if (user && isSessionValid()) {
    return <Navigate to={roleHomePath(user.role)} replace />
  }

  return <Navigate to="/login" replace />
}

export type AuthRole = 'platform_admin' | 'tenant' | 'customer'

export type AuthUser = {
  id: string
  name: string
  email: string
  role: AuthRole
  tenantId?: string | null
  tenantName?: string
}

export function roleHomePath(role: AuthRole) {
  if (role === 'platform_admin') return '/dashboard'
  if (role === 'tenant') return '/company/overview'
  return '/customer/overview'
}

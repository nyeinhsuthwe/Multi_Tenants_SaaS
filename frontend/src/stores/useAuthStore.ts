import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import { type AuthRole, type AuthUser } from '@/lib/authTypes'

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000

type AuthState = {
  user: AuthUser | null
  token: string | null
  expiresAt: number | null
  setAuth: (user: AuthUser, token: string) => void
  clearAuth: () => void
  hasRole: (roles?: AuthRole[]) => boolean
  isSessionValid: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      expiresAt: null,
      setAuth: (user, token) =>
        set({
          user,
          token,
          expiresAt: Date.now() + SESSION_TTL_MS,
        }),
      clearAuth: () => set({ user: null, token: null, expiresAt: null }),
      hasRole: (roles) => {
        const current = get().user
        if (!current) return false
        if (!roles || roles.length === 0) return true
        return roles.includes(current.role)
      },
      isSessionValid: () => {
        const { user, token, expiresAt } = get()
        if (!user || !token || !expiresAt) return false
        return Date.now() < expiresAt
      },
    }),
    {
      name: 'mtfd_auth',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (!state) return
        if (state.expiresAt && Date.now() > state.expiresAt) {
          state.clearAuth()
        }
      },
    },
  ),
)

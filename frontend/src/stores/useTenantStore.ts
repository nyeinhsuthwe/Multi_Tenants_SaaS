import { create } from 'zustand'

export type TenantSummary = {
  id: string
  name: string
}

type TenantState = {
  activeTenant: TenantSummary | null
  setActiveTenant: (tenant: TenantSummary) => void
  clearTenant: () => void
}

export const useTenantStore = create<TenantState>((set) => ({
  activeTenant: null,
  setActiveTenant: (tenant) => set({ activeTenant: tenant }),
  clearTenant: () => set({ activeTenant: null }),
}))

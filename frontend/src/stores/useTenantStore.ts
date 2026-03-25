import { create } from 'zustand'

export type TenantSummary = {
  id: string
  name: string
}

export type TenantRegistration = {
  tenantId: string
  status: string
  companyName?: string
  companyEmail?: string
  adminName?: string
  adminEmail?: string
}

export type PlanSelection = {
  type: 'full' | '6months' | '12months'
  price: number
  discountPercent: number
  startDate: string
  endDate: string
}

type TenantState = {
  activeTenant: TenantSummary | null
  registration: TenantRegistration | null
  plan: PlanSelection | null
  setActiveTenant: (tenant: TenantSummary) => void
  clearTenant: () => void
  setRegistration: (payload: TenantRegistration) => void
  clearRegistration: () => void
  setPlan: (payload: PlanSelection) => void
  clearPlan: () => void
}

export const useTenantStore = create<TenantState>((set) => ({
  activeTenant: null,
  registration: null,
  plan: null,
  setActiveTenant: (tenant) => set({ activeTenant: tenant }),
  clearTenant: () => set({ activeTenant: null }),
  setRegistration: (payload) => set({ registration: payload }),
  clearRegistration: () => set({ registration: null }),
  setPlan: (payload) => set({ plan: payload }),
  clearPlan: () => set({ plan: null }),
}))

export const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api'

type RequestOptions = RequestInit & { token?: string }

async function request<T>(path: string, options: RequestOptions = {}) {
  const headers = new Headers(options.headers)
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData
  if (!headers.has('Content-Type') && !isFormData) {
    headers.set('Content-Type', 'application/json')
  }
  if (options.token) {
    headers.set('Authorization', `Bearer ${options.token}`)
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  })

  const text = await response.text()
  const data = text ? JSON.parse(text) : null

  if (!response.ok) {
    throw new Error(data?.message ?? 'Request failed')
  }

  return data as T
}

export const api = {
  registerTenant: (payload: FormData) =>
    request<{ tenantId: string; status: string }>(`/tenants/register`, {
      method: 'POST',
      body: payload,
    }),
  purchasePlan: (payload: FormData) =>
    request<{ status: string; plan: { type: string; startDate: string; endDate: string; price: number; discountPercent: number } }>(
      `/tenants/purchase`,
      {
        method: 'POST',
        body: payload,
      }
    ),
  registerCustomer: (payload: { name: string; email: string; password: string }) =>
    request<{ id: string; name: string; email: string; role: string }>(
      `/auth/register/customer`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    ),
  login: (payload: { email: string; password: string }) =>
    request<{ token: string; user: { id: string; name: string; email: string; role: string; tenantId: string } }>(
      `/auth/login`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    ),
  listTenants: (token: string) =>
    request<
      {
        id: string
        companyName: string
        companyEmail: string
        status: string
        approvedByPlatform: boolean
        plan: { type: string; price: number; discountPercent: number; startDate: string; endDate: string } | null
        logoUrl: string | null
      }[]
    >(`/tenants`, { token }),
  listPublicTenants: () =>
    request<{ id: string; companyName: string; logoUrl: string | null }[]>(`/tenants/public`),
  createTenantByPlatform: (token: string, payload: FormData) =>
    request<{ tenantId: string; status: string; adminUserId: string }>(`/tenants`, {
      method: 'POST',
      body: payload,
      token,
    }),
  listPurchases: (token: string) =>
    request<
      {
        id: string
        tenantId: string
        tenantName: string
        ownerEmail: string
        tenantLogoUrl: string | null
        planType: string
        amount: number
        discountPercent: number
        startDate: string
        endDate: string
        status: string
        receiptImageUrl: string
        createdAt: string
        approvedAt: string | null
      }[]
    >(`/tenants/purchases`, { token }),
  approvePurchase: (token: string, purchaseId: string) =>
    request<{ purchaseId: string; status: string }>(`/tenants/purchases/${purchaseId}/approve`, {
      method: 'PATCH',
      token,
    }),
  rejectPurchase: (token: string, purchaseId: string) =>
    request<{ purchaseId: string; status: string }>(`/tenants/purchases/${purchaseId}/reject`, {
      method: 'PATCH',
      token,
    }),
  getTenantProfile: (token: string) =>
    request<{
      id: string
      companyName: string
      companyEmail: string
      status: string
      plan: {
        type: string
        price: number
        discountPercent: number
        startDate: string
        endDate: string
      } | null
      approvedByPlatform: boolean
      logoUrl: string | null
      adminName: string | null
      adminEmail: string | null
    }>(`/tenants/me`, { token }),
  updateTenantProfile: (token: string, payload: FormData) =>
    request<{ message: string }>(`/tenants/me`, {
      method: 'PATCH',
      body: payload,
      token,
    }),
  listFoods: (token: string) => request<any[]>(`/foods`, { token }),
  listFoodsPublic: (tenantId: string) => request<any[]>(`/foods/public/${tenantId}`),
  createFood: (token: string, payload: FormData) =>
    request(`/foods`, { method: 'POST', body: payload, token }),
  updateFood: (token: string, id: string, payload: FormData) =>
    request(`/foods/${id}`, { method: 'PATCH', body: payload, token }),
  deleteFood: (token: string, id: string) =>
    request(`/foods/${id}`, { method: 'DELETE', token }),
  listStaff: (token: string) => request<any[]>(`/staff`, { token }),
  createStaff: (token: string, payload: any) =>
    request(`/staff`, { method: 'POST', body: JSON.stringify(payload), token }),
  listOrders: (token: string) => request<any[]>(`/orders`, { token }),
  createOrder: (token: string, payload: any) =>
    request(`/orders`, { method: 'POST', body: JSON.stringify(payload), token }),
  listCategories: (token: string) => request<any[]>(`/categories`, { token }),
  listCategoriesPublic: (tenantId: string) => request<any[]>(`/categories/public/${tenantId}`),
  createCategory: (token: string, payload: FormData) =>
    request(`/categories`, { method: 'POST', body: payload, token }),
  updateCategory: (token: string, id: string, payload: FormData) =>
    request(`/categories/${id}`, { method: 'PATCH', body: payload, token }),
  deleteCategory: (token: string, id: string) =>
    request(`/categories/${id}`, { method: 'DELETE', token }),
  listPromotions: (token: string) => request<any[]>(`/promotions`, { token }),
  listPromotionsPublic: () => request<any[]>(`/promotions/public`),
  listPromotionsByTenantPublic: (tenantId: string) =>
    request<any[]>(`/promotions/public/${tenantId}`),
  createPromotion: (token: string, payload: FormData) =>
    request(`/promotions`, { method: 'POST', body: payload, token }),
  updatePromotion: (token: string, id: string, payload: FormData) =>
    request(`/promotions/${id}`, { method: 'PATCH', body: payload, token }),
  deletePromotion: (token: string, id: string) =>
    request(`/promotions/${id}`, { method: 'DELETE', token }),
}

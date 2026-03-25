import { createBrowserRouter } from 'react-router-dom'

import { AppLayout } from '@/layouts/AppLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { CompanyLayout } from '@/layouts/CompanyLayout'
import { CustomerLayout } from '@/layouts/CustomerLayout'
import { PlatformLayout } from '@/layouts/PlatformLayout'
import { HomePage } from '@/pages/HomePage'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { PaymentPage } from '@/pages/onboarding/PaymentPage'
import { PendingPage } from '@/pages/onboarding/PendingPage'
import { PlanSelectionPage } from '@/pages/onboarding/PlanSelectionPage'
import { TenantRegisterPage } from '@/pages/onboarding/TenantRegisterPage'
import { AuditLogsPage } from '@/pages/platform-admin/AuditLogsPage'
import { DashboardPage } from '@/pages/platform-admin/DashboardPage'
import { FeatureFlagsPage } from '@/pages/platform-admin/FeatureFlagsPage'
import { HealthPage } from '@/pages/platform-admin/HealthPage'
import { OrdersPage as PlatformOrdersPage } from '@/pages/platform-admin/OrdersPage'
import { PurchasesPage } from '@/pages/platform-admin/PurchasesPage'
import { ReportsPage } from '@/pages/platform-admin/ReportsPage'
import { SettingsPage as PlatformSettingsPage } from '@/pages/platform-admin/SettingsPage'
import { SubscriptionsPage } from '@/pages/platform-admin/SubscriptionsPage'
import { SupportPage } from '@/pages/platform-admin/SupportPage'
import { TenantsPage } from '@/pages/platform-admin/TenantsPage'
import { UsersPage } from '@/pages/platform-admin/UsersPage'
import { OrdersPage as TenantOrdersPage } from '@/pages/tenants/OrdersPage'
import { OverviewPage as TenantOverviewPage } from '@/pages/tenants/OverviewPage'
import { SettingsPage as TenantSettingsPage } from '@/pages/tenants/SettingsPage'
import { MenuPage } from '@/pages/tenants/MenuPage'
import { CategoriesPage } from '@/pages/tenants/CategoriesPage'
import { StaffPage as TenantStaffPage } from '@/pages/tenants/StaffPage'
import { CustomersPage } from '@/pages/tenants/CustomersPage'
import { PromotionsPage } from '@/pages/tenants/PromotionsPage'
import { InventoryPage } from '@/pages/tenants/InventoryPage'
import { ReportsPage as TenantReportsPage } from '@/pages/tenants/ReportsPage'
import { BillingPage } from '@/pages/tenants/BillingPage'
import { OrdersPage as CustomerOrdersPage } from '@/pages/customer/OrdersPage'
import { OverviewPage as CustomerOverviewPage } from '@/pages/customer/OverviewPage'
import { SettingsPage as CustomerSettingsPage } from '@/pages/customer/SettingsPage'
import { RestaurantPage } from '@/pages/customer/RestaurantPage'
import { RestaurantsPage } from '@/pages/customer/RestaurantsPage'
import { PromotionsPage as CustomerPromotionsPage } from '@/pages/customer/PromotionsPage'
import { AuthRedirect, PublicOnly, RequireAuth } from '@/routes/RouteGuards'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthRedirect />,
  },
  {
    element: <AppLayout />,
    children: [{ path: '/landing', element: <HomePage /> }],
  },
  {
    element: (
      <RequireAuth roles={['platform_admin']}>
        <PlatformLayout />
      </RequireAuth>
    ),
    children: [
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/tenants', element: <TenantsPage /> },
      { path: '/subscriptions', element: <SubscriptionsPage /> },
      { path: '/orders', element: <PlatformOrdersPage /> },
      { path: '/purchases', element: <PurchasesPage /> },
      { path: '/users', element: <UsersPage /> },
      { path: '/reports', element: <ReportsPage /> },
      { path: '/audit-logs', element: <AuditLogsPage /> },
      { path: '/settings', element: <PlatformSettingsPage /> },
      { path: '/support', element: <SupportPage /> },
      { path: '/feature-flags', element: <FeatureFlagsPage /> },
      { path: '/health', element: <HealthPage /> },
    ],
  },
  {
    path: 'company',
    element: (
      <RequireAuth roles={['tenant']}>
        <CompanyLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <TenantOverviewPage /> },
      { path: 'overview', element: <TenantOverviewPage /> },
      { path: 'orders', element: <TenantOrdersPage /> },
      { path: 'menu', element: <MenuPage /> },
      { path: 'categories', element: <CategoriesPage /> },
      { path: 'staff', element: <TenantStaffPage /> },
      { path: 'customers', element: <CustomersPage /> },
      { path: 'promotions', element: <PromotionsPage /> },
      { path: 'inventory', element: <InventoryPage /> },
      { path: 'reports', element: <TenantReportsPage /> },
      { path: 'settings', element: <TenantSettingsPage /> },
      { path: 'billing', element: <BillingPage /> },
    ],
  },
  {
    path: 'customer',
    element: (
      <RequireAuth roles={['customer']}>
        <CustomerLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <CustomerOverviewPage /> },
      { path: 'overview', element: <CustomerOverviewPage /> },
      { path: 'restaurants', element: <RestaurantsPage /> },
      { path: 'restaurants/:id', element: <RestaurantPage /> },
      { path: 'promotions', element: <CustomerPromotionsPage /> },
      { path: 'orders', element: <CustomerOrdersPage /> },
      { path: 'settings', element: <CustomerSettingsPage /> },
    ],
  },
  {
    path: 'login',
    element: (
      <PublicOnly>
        <AuthLayout />
      </PublicOnly>
    ),
    children: [{ index: true, element: <LoginPage /> }],
  },
  {
    path: 'register',
    element: (
      <PublicOnly>
        <AuthLayout />
      </PublicOnly>
    ),
    children: [
      { index: true, element: <RegisterPage /> },
    ],
  },
  {
    path: 'onboarding',
    element: <AuthLayout />,
    children: [
      { path: 'tenant', element: <TenantRegisterPage /> },
      { path: 'plan', element: <PlanSelectionPage /> },
      { path: 'payment', element: <PaymentPage /> },
      { path: 'pending', element: <PendingPage /> },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])

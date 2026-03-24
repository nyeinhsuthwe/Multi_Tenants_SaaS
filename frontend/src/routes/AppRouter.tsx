import { createBrowserRouter } from 'react-router-dom'

import { AppLayout } from '@/layouts/AppLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { CompanyLayout } from '@/layouts/CompanyLayout'
import { CustomerLayout } from '@/layouts/CustomerLayout'
import { PlatformLayout } from '@/layouts/PlatformLayout'
import { HomePage } from '@/pages/HomePage'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { AuditLogsPage } from '@/pages/platform-admin/AuditLogsPage'
import { DashboardPage } from '@/pages/platform-admin/DashboardPage'
import { FeatureFlagsPage } from '@/pages/platform-admin/FeatureFlagsPage'
import { HealthPage } from '@/pages/platform-admin/HealthPage'
import { OrdersPage as PlatformOrdersPage } from '@/pages/platform-admin/OrdersPage'
import { ReportsPage } from '@/pages/platform-admin/ReportsPage'
import { SettingsPage as PlatformSettingsPage } from '@/pages/platform-admin/SettingsPage'
import { SubscriptionsPage } from '@/pages/platform-admin/SubscriptionsPage'
import { SupportPage } from '@/pages/platform-admin/SupportPage'
import { TenantsPage } from '@/pages/platform-admin/TenantsPage'
import { UsersPage } from '@/pages/platform-admin/UsersPage'
import { OrdersPage as TenantOrdersPage } from '@/pages/tenants/OrdersPage'
import { OverviewPage as TenantOverviewPage } from '@/pages/tenants/OverviewPage'
import { SettingsPage as TenantSettingsPage } from '@/pages/tenants/SettingsPage'
import { OrdersPage as CustomerOrdersPage } from '@/pages/customer/OrdersPage'
import { OverviewPage as CustomerOverviewPage } from '@/pages/customer/OverviewPage'
import { SettingsPage as CustomerSettingsPage } from '@/pages/customer/SettingsPage'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [{ index: true, element: <HomePage /> }],
  },
  {
    element: <PlatformLayout />,
    children: [
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/tenants', element: <TenantsPage /> },
      { path: '/subscriptions', element: <SubscriptionsPage /> },
      { path: '/orders', element: <PlatformOrdersPage /> },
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
    element: <CompanyLayout />,
    children: [
      { index: true, element: <TenantOverviewPage /> },
      { path: 'overview', element: <TenantOverviewPage /> },
      { path: 'orders', element: <TenantOrdersPage /> },
      { path: 'settings', element: <TenantSettingsPage /> },
    ],
  },
  {
    path: 'customer',
    element: <CustomerLayout />,
    children: [
      { index: true, element: <CustomerOverviewPage /> },
      { path: 'overview', element: <CustomerOverviewPage /> },
      { path: 'orders', element: <CustomerOrdersPage /> },
      { path: 'settings', element: <CustomerSettingsPage /> },
    ],
  },
  {
    path: 'login',
    element: <AuthLayout />,
    children: [{ index: true, element: <LoginPage /> }],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])

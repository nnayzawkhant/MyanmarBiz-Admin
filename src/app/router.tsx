import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { AdminLayout } from '../layouts/AdminLayout'
import { AuthLayout } from '../layouts/AuthLayout'
import { ProtectedRoute } from '../routes/ProtectedRoute'
import { ForbiddenPage } from '../pages/errors/ForbiddenPage'
import { NotFoundPage } from '../pages/errors/NotFoundPage'
import { PageLoader } from '../components/feedback/PageLoader'
import { PermissionGate } from '../routes/PermissionGate'

const LoginPage = lazy(() => import('../pages/auth/LoginPage').then((module) => ({ default: module.LoginPage })))
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage').then((module) => ({ default: module.DashboardPage })))
const ShopsPage = lazy(() => import('../pages/shops/ShopListPage').then((module) => ({ default: module.ShopListPage })))
const ProductModerationPage = lazy(() => import('../pages/productModeration/ProductModerationPage').then((module) => ({ default: module.ProductModerationPage })))
const ShopDetailPage = lazy(() => import('../pages/shops/ShopDetailPage').then((module) => ({ default: module.ShopDetailPage })))
const ShopCreatePage = lazy(() => import('../pages/shops/ShopCreatePage').then((module) => ({ default: module.ShopCreatePage })))
const ShopEditPage = lazy(() => import('../pages/shops/ShopEditPage').then((module) => ({ default: module.ShopEditPage })))
const UsersPage = lazy(() => import('../pages/users/UserListPage').then((module) => ({ default: module.UserListPage })))
const UserDetailPage = lazy(() => import('../pages/users/UserDetailPage').then((module) => ({ default: module.UserDetailPage })))
const RolesPage = lazy(() => import('../pages/roles/RoleListPage').then((module) => ({ default: module.RoleListPage })))
const RoleCreatePage = lazy(() => import('../pages/roles/RoleCreatePage').then((module) => ({ default: module.RoleCreatePage })))
const RoleDetailPage = lazy(() => import('../pages/roles/RoleDetailPage').then((module) => ({ default: module.RoleDetailPage })))
const RoleEditPage = lazy(() => import('../pages/roles/RoleEditPage').then((module) => ({ default: module.RoleEditPage })))
const SubscriptionsPage = lazy(() => import('../pages/subscriptions/SubscriptionsPage').then((module) => ({ default: module.SubscriptionsPage })))
const DomainsPage = lazy(() => import('../pages/domains/DomainListPage').then((module) => ({ default: module.DomainListPage })))
const DomainCreatePage = lazy(() => import('../pages/domains/DomainCreatePage').then((module) => ({ default: module.DomainCreatePage })))
const DomainDetailPage = lazy(() => import('../pages/domains/DomainDetailPage').then((module) => ({ default: module.DomainDetailPage })))
const PaymentsPage = lazy(() => import('../pages/payments/PaymentListPage').then((module) => ({ default: module.PaymentListPage })))
const PaymentDetailPage = lazy(() => import('../pages/payments/PaymentDetailPage').then((module) => ({ default: module.PaymentDetailPage })))
const ReportsPage = lazy(() => import('../pages/reports/ReportsOverviewPage').then((module) => ({ default: module.ReportsOverviewPage })))
const RevenueReportPage = lazy(() => import('../pages/reports/RevenueReportPage').then((module) => ({ default: module.RevenueReportPage })))
const ShopGrowthReportPage = lazy(() => import('../pages/reports/ShopGrowthReportPage').then((module) => ({ default: module.ShopGrowthReportPage })))
const SubscriptionReportPage = lazy(() => import('../pages/reports/SubscriptionReportPage').then((module) => ({ default: module.SubscriptionReportPage })))
const PaymentReportPage = lazy(() => import('../pages/reports/PaymentReportPage').then((module) => ({ default: module.PaymentReportPage })))
const AuditLogsPage = lazy(() => import('../pages/auditLogs/AuditLogsPage').then((module) => ({ default: module.AuditLogsPage })))
const SettingsPage = lazy(() => import('../pages/settings/SettingsPage').then((module) => ({ default: module.SettingsPage })))

function SuspensePage({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>
}

const router = createBrowserRouter([
  {
    path: '/login',
    element: <AuthLayout />,
    children: [{ index: true, element: <SuspensePage><LoginPage /></SuspensePage>, handle: { title: 'Sign in' } }],
  },
  { path: '/errors/403', element: <ForbiddenPage />, handle: { title: 'Access denied' } },
  { path: '/errors/404', element: <NotFoundPage />, handle: { title: 'Page not found' } },
  {
    path: '/',
    element: <ProtectedRoute><AdminLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <SuspensePage><DashboardPage /></SuspensePage>, handle: { title: 'Dashboard' } },
      { path: 'shops', element: <SuspensePage><ShopsPage /></SuspensePage>, handle: { title: 'Shops' } },
      { path: 'products/moderation', element: <PermissionGate permission="platform.products.moderate"><SuspensePage><ProductModerationPage /></SuspensePage></PermissionGate>, handle: { title: 'Product moderation' } },
      { path: 'shops/create', element: <SuspensePage><ShopCreatePage /></SuspensePage>, handle: { title: 'Create shop' } },
      { path: 'shops/new', element: <Navigate to="/shops/create" replace /> },
      { path: 'shops/:shopId/edit', element: <SuspensePage><ShopEditPage /></SuspensePage>, handle: { title: 'Edit shop' } },
      { path: 'shops/:shopId', element: <SuspensePage><ShopDetailPage /></SuspensePage>, handle: { title: 'Shop details' } },
      { path: 'users', element: <SuspensePage><UsersPage /></SuspensePage>, handle: { title: 'Users' } },
      { path: 'users/:userId', element: <SuspensePage><UserDetailPage /></SuspensePage>, handle: { title: 'User details' } },
      { path: 'roles', element: <SuspensePage><RolesPage /></SuspensePage>, handle: { title: 'Roles & permissions' } },
      { path: 'roles/create', element: <SuspensePage><RoleCreatePage /></SuspensePage>, handle: { title: 'Create role' } },
      { path: 'roles/:roleId/edit', element: <SuspensePage><RoleEditPage /></SuspensePage>, handle: { title: 'Edit role' } },
      { path: 'roles/:roleId', element: <SuspensePage><RoleDetailPage /></SuspensePage>, handle: { title: 'Role details' } },
      { path: 'subscriptions', element: <SuspensePage><SubscriptionsPage /></SuspensePage>, handle: { title: 'Subscriptions' } },
      { path: 'domains', element: <SuspensePage><DomainsPage /></SuspensePage>, handle: { title: 'Domains' } },
      { path: 'domains/create', element: <SuspensePage><DomainCreatePage /></SuspensePage>, handle: { title: 'Add domain' } },
      { path: 'domains/:domainId', element: <SuspensePage><DomainDetailPage /></SuspensePage>, handle: { title: 'Domain details' } },
      { path: 'payments', element: <SuspensePage><PaymentsPage /></SuspensePage>, handle: { title: 'Payments' } },
      { path: 'payments/:paymentId', element: <SuspensePage><PaymentDetailPage /></SuspensePage>, handle: { title: 'Payment details' } },
      { path: 'reports', element: <SuspensePage><ReportsPage /></SuspensePage>, handle: { title: 'Reports' } },
      { path: 'reports/revenue', element: <SuspensePage><RevenueReportPage /></SuspensePage>, handle: { title: 'Revenue report' } },
      { path: 'reports/shops', element: <SuspensePage><ShopGrowthReportPage /></SuspensePage>, handle: { title: 'Shop growth report' } },
      { path: 'reports/subscriptions', element: <SuspensePage><SubscriptionReportPage /></SuspensePage>, handle: { title: 'Subscription report' } },
      { path: 'reports/payments', element: <SuspensePage><PaymentReportPage /></SuspensePage>, handle: { title: 'Payment report' } },
      { path: 'audit-logs', element: <SuspensePage><AuditLogsPage /></SuspensePage>, handle: { title: 'Audit logs' } },
      { path: 'settings', element: <SuspensePage><SettingsPage /></SuspensePage>, handle: { title: 'System settings' } },
      { path: '*', element: <NotFoundPage />, handle: { title: 'Page not found' } },
    ],
  },
  { path: '*', element: <NotFoundPage />, handle: { title: 'Page not found' } },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}

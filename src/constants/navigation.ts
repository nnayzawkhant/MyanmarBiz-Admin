import type { NavigationItem } from '../types/navigation'

export const navigationItems: NavigationItem[] = [
  { label: 'Dashboard', path: '/dashboard', permission: 'platform.dashboard.view' },
  { label: 'Shops', path: '/shops', permission: 'platform.shops.view' },
  { label: 'Users', path: '/users', permission: 'platform.users.view' },
  { label: 'Roles & permissions', path: '/roles', permission: 'platform.roles.manage' },
  { label: 'Product moderation', path: '/products/moderation', permission: 'platform.products.moderate' },
  {
    label: 'Operations',
    path: '/subscriptions',
    children: [
      { label: 'Subscriptions', path: '/subscriptions', permission: 'platform.subscriptions.manage' },
      { label: 'Domains', path: '/domains', permission: 'platform.domains.manage' },
      { label: 'Payments', path: '/payments', permission: 'platform.subscriptions.manage' },
    ],
  },
  {
    label: 'Reports & Analytics',
    path: '/reports',
    permission: 'platform.dashboard.view',
    children: [
      { label: 'Overview', path: '/reports', permission: 'platform.dashboard.view' },
      { label: 'Revenue', path: '/reports/revenue', permission: 'platform.dashboard.view' },
      { label: 'Shop Growth', path: '/reports/shops', permission: 'platform.dashboard.view' },
      { label: 'Subscriptions report', path: '/reports/subscriptions', permission: 'platform.dashboard.view' },
      { label: 'Payments report', path: '/reports/payments', permission: 'platform.dashboard.view' },
    ],
  },
  {
    label: 'Administration',
    path: '/settings',
    children: [
      { label: 'Audit logs', path: '/audit-logs', permission: 'platform.audit-logs.view' },
      { label: 'System settings', path: '/settings', permission: 'platform.settings.manage' },
    ],
  },
]

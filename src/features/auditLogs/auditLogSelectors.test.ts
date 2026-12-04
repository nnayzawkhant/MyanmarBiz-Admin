import { afterEach, describe, expect, it } from 'vitest'
import { store } from '../../app/store'
import { clearPermissions, setPermissions } from '../permissions/permissionSlice'
import { auditLogsPermission } from './auditLogConstants'
import { canViewAuditLogs } from './auditLogSelectors'

afterEach(() => {
  store.dispatch(clearPermissions())
})

describe('audit log permissions', () => {
  it('requires the backend audit-log view permission when claims are available', () => {
    store.dispatch(setPermissions([auditLogsPermission]))
    expect(canViewAuditLogs(store.getState())).toBe(true)

    store.dispatch(setPermissions(['platform.dashboard.view']))
    expect(canViewAuditLogs(store.getState())).toBe(false)
  })
})

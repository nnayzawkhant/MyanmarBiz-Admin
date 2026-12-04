import { afterEach, describe, expect, it } from 'vitest'
import { store } from '../../app/store'
import { clearPermissions, setPermissions } from '../permissions/permissionSlice'
import { reportPermission } from './reportConstants'
import { canViewPlatformReports } from './reportSelectors'

afterEach(() => {
  store.dispatch(clearPermissions())
})

describe('platform report authorization', () => {
  it('uses the existing backend dashboard permission', () => {
    store.dispatch(setPermissions([reportPermission]))
    expect(canViewPlatformReports(store.getState())).toBe(true)

    store.dispatch(setPermissions(['platform.shops.view']))
    expect(canViewPlatformReports(store.getState())).toBe(false)
  })
})

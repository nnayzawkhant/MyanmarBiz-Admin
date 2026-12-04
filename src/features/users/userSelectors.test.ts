import { beforeEach, describe, expect, it } from 'vitest'
import { store } from '../../app/store'
import { clearPermissions, setPermissions } from '../permissions/permissionSlice'
import { canManageUser } from './userSelectors'

describe('platform user permission checks', () => {
  beforeEach(() => {
    store.dispatch(clearPermissions())
  })

  it('allows controls while permission claims are unavailable, leaving authorization to the API', () => {
    expect(canManageUser(store.getState(), 'platform.users.view')).toBe(true)
  })

  it('allows only permissions present in the loaded claim set', () => {
    store.dispatch(setPermissions(['platform.users.view']))
    expect(canManageUser(store.getState(), 'platform.users.view')).toBe(true)
    expect(canManageUser(store.getState(), 'platform.users.delete')).toBe(false)
  })
})

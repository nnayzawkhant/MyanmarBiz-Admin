// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { PermissionTree } from './PermissionTree'
import type { Permission } from '../roleTypes'

const permissions: Permission[] = [
  { id: 1, name: 'View products', slug: 'shop.products.view', module: 'Products', description: 'View products' },
  { id: 2, name: 'Manage products', slug: 'shop.products.manage', module: 'Products', description: 'Manage products' },
  { id: 3, name: 'View users', slug: 'platform.users.view', module: 'Platform users', description: 'View platform users' },
]

afterEach(cleanup)

describe('PermissionTree', () => {
  it('groups the API-provided permissions by module', () => {
    render(<PermissionTree permissions={permissions} selectedIds={[]} onChange={vi.fn()} />)
    expect(screen.getByText('Products')).toBeTruthy()
    expect(screen.getByText('Platform users')).toBeTruthy()
  })

  it('selects only visible non-platform permissions and clears all on request', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn<(permissionIds: number[]) => void>()
    const view = render(<PermissionTree permissions={permissions} selectedIds={[]} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Select visible non-platform permissions' }))
    expect(onChange).toHaveBeenLastCalledWith([1, 2])

    view.rerender(<PermissionTree permissions={permissions} selectedIds={[1, 2]} onChange={onChange} />)
    await user.click(screen.getByRole('button', { name: 'Clear all' }))
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('filters permission groups and supports individual permission selection', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn<(permissionIds: number[]) => void>()
    render(<PermissionTree permissions={permissions} selectedIds={[]} onChange={onChange} />)
    await user.type(screen.getByRole('textbox', { name: 'Search permissions by name, module, or identifier' }), 'manage products')
    expect(screen.getByText('Products')).toBeTruthy()
    expect(screen.queryByText('Platform users')).toBeNull()

    await user.click(screen.getByText('Products'))
    fireEvent.click(await screen.findByRole('checkbox', { name: 'Manage products' }))
    expect(onChange).toHaveBeenLastCalledWith([2])
  })
})

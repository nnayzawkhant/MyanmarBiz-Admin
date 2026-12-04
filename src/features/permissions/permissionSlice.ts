import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface PermissionState {
  permissions: string[] | null
}

const initialState: PermissionState = { permissions: null }

const permissionSlice = createSlice({
  name: 'permissions',
  initialState,
  reducers: {
    setPermissions(state, action: PayloadAction<string[]>) {
      state.permissions = action.payload
    },
    clearPermissions(state) {
      state.permissions = null
    },
  },
})

export const { setPermissions, clearPermissions } = permissionSlice.actions
export default permissionSlice.reducer

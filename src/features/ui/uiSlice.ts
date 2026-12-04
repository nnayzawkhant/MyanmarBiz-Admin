import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface UiState {
  sidebarCollapsed: boolean
  mobileNavigationOpen: boolean
}

const initialState: UiState = { sidebarCollapsed: false, mobileNavigationOpen: false }

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed
    },
    setMobileNavigationOpen(state, action: PayloadAction<boolean>) {
      state.mobileNavigationOpen = action.payload
    },
  },
})

export const { toggleSidebar, setMobileNavigationOpen } = uiSlice.actions
export default uiSlice.reducer

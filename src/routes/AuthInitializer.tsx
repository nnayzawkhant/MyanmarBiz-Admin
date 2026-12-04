import { useEffect, type ReactNode } from 'react'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { getAccessToken } from '../api/tokenVault'
import { useCurrentUserQuery } from '../features/auth/authApi'
import { setAuthInitialized, setAuthenticatedUser } from '../features/auth/authSlice'
import { selectAuthInitialized } from '../features/auth/authSelectors'
import { PageLoader } from '../components/feedback/PageLoader'

export function AuthInitializer({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch()
  const initialized = useAppSelector(selectAuthInitialized)
  const hasToken = Boolean(getAccessToken())
  const currentUser = useCurrentUserQuery(undefined, { skip: !hasToken })

  useEffect(() => {
    if (currentUser.data) dispatch(setAuthenticatedUser(currentUser.data))
    if (!hasToken || currentUser.data || currentUser.isError) {
      dispatch(setAuthInitialized(true))
    }
  }, [currentUser.data, currentUser.isError, dispatch, hasToken])

  if (!initialized && hasToken) return <PageLoader />
  return children
}

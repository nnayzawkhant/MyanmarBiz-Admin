import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { Button, Skeleton, Stack } from '@mui/material'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { ErrorState } from '../../components/feedback/ErrorState'
import { useAppSelector } from '../../app/hooks'
import { ShopForm } from '../../features/shops/components/ShopForm'
import { useGetShopQuery, useUpdateShopMutation } from '../../features/shops/shopApi'
import { canManageShop } from '../../features/shops/shopPermissions'
import { getShopMutationError, type ShopFieldErrors } from '../../features/shops/shopErrors'
import type { ShopFormValues } from '../../features/shops/shopValidation'
import { useState } from 'react'

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

export function ShopEditPage() {
  const { shopId } = useParams()
  const id = Number(shopId)
  const validId = Number.isSafeInteger(id) && id > 0
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const state = useAppSelector((current) => current)
  const [apiError, setApiError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<ShopFieldErrors>()
  const { data: shop, isLoading, isError, error, refetch } = useGetShopQuery(id, { skip: !validId })
  const [updateShop, { isLoading: isSaving }] = useUpdateShopMutation()

  if (!canManageShop(state, 'platform.shops.update')) return <Navigate to="/errors/403" replace />
  if (!validId || (isError && isHttpError(error, 404))) return <Navigate to="/errors/404" replace />
  if (isError && isHttpError(error, 403)) return <Navigate to="/errors/403" replace />

  const handleSubmit = async (values: ShopFormValues) => {
    setApiError(null)
    setFieldErrors(undefined)
    try {
      await updateShop({
        id,
        body: {
          name: values.name.trim(),
          description: values.description || null,
          phone: values.phone || null,
          email: values.email || null,
          address: values.address || null,
          city: values.city || null,
          township: values.township || null,
          state: values.state || null,
          country: values.country,
          timezone: values.timezone,
          currency: values.currency.toUpperCase(),
        },
      }).unwrap()
      enqueueSnackbar('Shop updated successfully.', { variant: 'success' })
      navigate(`/shops/${id}`, { replace: true })
    } catch (mutationError) {
      const result = getShopMutationError(mutationError)
      if (result.status === 403) navigate('/errors/403', { replace: true })
      else if (result.status === 401) navigate('/login', { replace: true })
      else {
        setApiError(result.message)
        setFieldErrors(result.fieldErrors)
      }
    }
  }

  return (
    <PageContainer>
      <PageHeader
        title={shop ? `Edit ${shop.name}` : 'Edit shop'}
        description="Update the shop profile and localization details."
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Shops', to: '/shops' }, { label: shop?.name ?? 'Edit shop' }]}
        action={<Button startIcon={<ArrowBackOutlinedIcon />} onClick={() => navigate(shop ? `/shops/${id}` : '/shops')}>Back</Button>}
      />
      {isLoading
        ? <Stack spacing={2}>{[0, 1, 2].map((item) => <Skeleton key={item} variant="rounded" height={150} />)}</Stack>
        : isError
          ? <ErrorState message="Unable to load this shop." onRetry={() => void refetch()} />
          : shop && <ShopForm key={shop.id} shop={shop} submitting={isSaving} apiError={apiError} fieldErrors={fieldErrors} onSubmit={(values) => void handleSubmit(values)} />}
    </PageContainer>
  )
}

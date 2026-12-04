import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { Button } from '@mui/material'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { useAppSelector } from '../../app/hooks'
import { ShopForm } from '../../features/shops/components/ShopForm'
import { useCreateShopMutation } from '../../features/shops/shopApi'
import { canManageShop } from '../../features/shops/shopPermissions'
import { getShopMutationError, type ShopFieldErrors } from '../../features/shops/shopErrors'
import type { ShopFormValues } from '../../features/shops/shopValidation'

export function ShopCreatePage() {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const state = useAppSelector((current) => current)
  const [createShop, { isLoading }] = useCreateShopMutation()
  const [apiError, setApiError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<ShopFieldErrors>()

  if (!canManageShop(state, 'platform.shops.create')) return <Navigate to="/errors/403" replace />

  const handleSubmit = async (values: ShopFormValues) => {
    setApiError(null)
    setFieldErrors(undefined)
    if (!values.owner_id) {
      setFieldErrors({ owner_id: 'Select an active shop owner.' })
      return
    }

    try {
      const shop = await createShop({
        name: values.name.trim(),
        owner_id: values.owner_id,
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
      }).unwrap()
      enqueueSnackbar('Shop created successfully.', { variant: 'success' })
      navigate(`/shops/${shop.id}`, { replace: true })
    } catch (error) {
      const result = getShopMutationError(error)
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
        title="Create shop"
        description="Register a tenant shop on the MyanmarBiz platform."
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Shops', to: '/shops' }, { label: 'Create shop' }]}
        action={<Button startIcon={<ArrowBackOutlinedIcon />} onClick={() => navigate('/shops')}>Back to shops</Button>}
      />
      <ShopForm submitting={isLoading} apiError={apiError} fieldErrors={fieldErrors} onSubmit={(values) => void handleSubmit(values)} />
    </PageContainer>
  )
}

import { useState } from 'react'
import { Button, Skeleton, Stack, Tab, Tabs } from '@mui/material'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorState } from '../../components/feedback/ErrorState'
import { useAppSelector } from '../../app/hooks'
import { ShopOverview, ShopOwnerCard } from '../../features/shops/components/ShopOverview'
import { ShopActionMenu } from '../../features/shops/components/ShopActionMenu'
import { useGetShopQuery } from '../../features/shops/shopApi'
import { canManageShop } from '../../features/shops/shopPermissions'

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

export function ShopDetailPage() {
  const { shopId } = useParams()
  const id = Number(shopId)
  const validId = Number.isSafeInteger(id) && id > 0
  const navigate = useNavigate()
  const state = useAppSelector((current) => current)
  const [tab, setTab] = useState(0)
  const { data: shop, isLoading, isError, error, refetch } = useGetShopQuery(id, { skip: !validId })

  if (!canManageShop(state, 'platform.shops.view')) return <Navigate to="/errors/403" replace />
  if (!validId || (isError && isHttpError(error, 404))) return <Navigate to="/errors/404" replace />
  if (isError && isHttpError(error, 403)) return <Navigate to="/errors/403" replace />

  return (
    <PageContainer>
      <PageHeader
        title={shop?.name ?? 'Shop details'}
        description="Review the tenant profile and platform status."
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Shops', to: '/shops' }, { label: shop?.name ?? 'Details' }]}
        action={shop ? (
          <Stack direction="row" spacing={1} alignItems="center">
            {canManageShop(state, 'platform.shops.update') && (
              <Button variant="outlined" startIcon={<EditOutlinedIcon />} onClick={() => navigate(`/shops/${id}/edit`)}>
                Edit
              </Button>
            )}
            <ShopActionMenu shop={shop} />
          </Stack>
        ) : <Button startIcon={<ArrowBackOutlinedIcon />} onClick={() => navigate('/shops')}>Back to shops</Button>}
      />
      {isLoading
        ? <Stack spacing={2}><Skeleton variant="rounded" height={100} /><Skeleton variant="rounded" height={320} /></Stack>
        : isError
          ? <ErrorState message="Unable to load this shop." onRetry={() => void refetch()} />
          : shop && (
            <Stack spacing={2.5}>
              <Tabs value={tab} onChange={(_event, value: number) => setTab(value)} variant="scrollable" allowScrollButtonsMobile aria-label="Shop information tabs">
                <Tab label="Overview" />
                <Tab label="Owner" />
                <Tab label="Domains" />
                <Tab label="Subscription" />
                <Tab label="Statistics" />
              </Tabs>
              {tab === 0 && <ShopOverview shop={shop} />}
              {tab === 1 && <ShopOwnerCard shop={shop} />}
              {tab === 2 && <EmptyState title="Domain details unavailable" description="The shop detail endpoint does not include domain data. Use the platform Domains module to review domain records." />}
              {tab === 3 && <EmptyState title="Subscription details unavailable" description="The shop detail endpoint does not include the current subscription summary." />}
              {tab === 4 && <EmptyState title="Shop statistics unavailable" description="Shop statistics are not included in the current shop detail response." />}
            </Stack>
          )}
    </PageContainer>
  )
}

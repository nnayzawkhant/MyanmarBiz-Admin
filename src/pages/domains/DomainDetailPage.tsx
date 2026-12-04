import { Alert, Button, Stack } from '@mui/material'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { ErrorState } from '../../components/feedback/ErrorState'
import { PageLoader } from '../../components/feedback/PageLoader'
import { useAppSelector } from '../../app/hooks'
import { DomainActionMenu } from '../../features/domains/components/DomainActionMenu'
import { DomainOverview } from '../../features/domains/components/DomainOverview'
import { DomainShopCard } from '../../features/domains/components/DomainShopCard'
import { DomainVerificationCard } from '../../features/domains/components/DomainVerificationCard'
import { DnsInstructionsCard } from '../../features/domains/components/DnsInstructionsCard'
import { SslStatusCard } from '../../features/domains/components/SslStatusCard'
import { PrimaryDomainCard } from '../../features/domains/components/PrimaryDomainCard'
import { useGetDomainQuery } from '../../features/domains/domainApi'
import { canManageDomain } from '../../features/domains/domainSelectors'

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

export function DomainDetailPage() {
  const navigate = useNavigate()
  const { domainId: rawId } = useParams()
  const id = Number(rawId)
  const state = useAppSelector((current) => current)
  const allowed = canManageDomain(state)
  const query = useGetDomainQuery(id, { skip: !allowed || !Number.isInteger(id) || id < 1 })

  if (!allowed) return <Navigate to="/errors/403" replace />
  if (!Number.isInteger(id) || id < 1) return <Navigate to="/errors/404" replace />
  if (query.isLoading) return <PageLoader />
  if (query.isError && isHttpError(query.error, 403)) return <Navigate to="/errors/403" replace />
  if (query.isError && isHttpError(query.error, 404)) return <Navigate to="/errors/404" replace />
  if (query.isError || !query.data) return <ErrorState title="Domain unavailable" message="Unable to load this domain." onRetry={() => void query.refetch()} />

  const domain = query.data
  return (
    <PageContainer>
      <PageHeader
        title={domain.domain}
        description={`${domain.shop.name} · ${domain.type === 'subdomain' ? 'Platform subdomain' : 'Custom domain'}`}
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Domains', to: '/domains' }, { label: domain.domain }]}
        action={(
          <Stack direction="row" spacing={1} alignItems="center">
            <Button startIcon={<ArrowBackOutlinedIcon />} onClick={() => navigate('/domains')}>Back to domains</Button>
            <DomainActionMenu domain={domain} />
          </Stack>
        )}
      />
      {query.isFetching && <Alert severity="info" sx={{ mb: 2 }}>Refreshing domain…</Alert>}
      <Stack spacing={2.5}>
        <DomainOverview domain={domain} />
        <DomainShopCard shop={domain.shop} />
        <DomainVerificationCard domain={domain} />
        <DnsInstructionsCard />
        <SslStatusCard />
        <PrimaryDomainCard domain={domain} />
      </Stack>
    </PageContainer>
  )
}

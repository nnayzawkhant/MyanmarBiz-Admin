import { useState } from 'react'
import {
  Alert,
  Button,
  Checkbox,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  MenuItem,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material'
import type { GridPaginationModel } from '@mui/x-data-grid'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import { Navigate } from 'react-router-dom'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorState } from '../../components/feedback/ErrorState'
import { useAppSelector } from '../../app/hooks'
import {
  useCreateSubscriptionPlanMutation,
  useDeleteSubscriptionPlanMutation,
  useGetPlatformSubscriptionsQuery,
  useGetSubscriptionPlansQuery,
  useSetSubscriptionSuspendedMutation,
  useUpdateSubscriptionPlanMutation,
} from '../../features/subscriptions/subscriptionApi'
import type { SubscriptionPlan, SubscriptionPlanPayload } from '../../features/subscriptions/subscriptionTypes'

const planPermission = 'platform.plans.manage'
const subscriptionPermission = 'platform.subscriptions.manage'
const defaultFeatures: SubscriptionPlanPayload['features'] = {
  products_limit: 100,
  users_limit: 3,
  storage_limit: 1024 * 1024 * 1024,
  orders_limit: 1000,
  pos: true,
  crm: true,
  reports: true,
  custom_domain: false,
  advanced_reports: false,
}
const planLimits = [
  { key: 'products_limit', label: 'Products', multiplier: 1, unit: 'items' },
  { key: 'users_limit', label: 'Staff accounts', multiplier: 1, unit: 'people' },
  { key: 'storage_limit', label: 'Storage', multiplier: 1024 * 1024, unit: 'MB' },
  { key: 'orders_limit', label: 'Orders per month', multiplier: 1, unit: 'orders' },
] as const
const planFeatures = [
  { key: 'pos', label: 'Point of sale (POS)' },
  { key: 'crm', label: 'Customer management (CRM)' },
  { key: 'reports', label: 'Reports' },
  { key: 'custom_domain', label: 'Custom domain' },
  { key: 'advanced_reports', label: 'Advanced reports' },
] as const

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

function formatPrice(plan: SubscriptionPlan): string {
  return `${plan.currency} ${Number(plan.price).toLocaleString()} / ${plan.billing_interval === 'yearly' ? 'year' : 'month'}`
}

export function SubscriptionsPage() {
  const permissions = useAppSelector((state) => state.permissions.permissions)
  const canManagePlans = permissions === null || permissions.includes(planPermission)
  const canManageSubscriptions = permissions === null || permissions.includes(subscriptionPermission)
  const [tab, setTab] = useState<'plans' | 'subscriptions'>(canManagePlans ? 'plans' : 'subscriptions')
  const [subscriptionPagination, setSubscriptionPagination] = useState<GridPaginationModel>({ page: 0, pageSize: 20 })
  const activeTab = tab === 'plans' && !canManagePlans ? 'subscriptions' : tab === 'subscriptions' && !canManageSubscriptions ? 'plans' : tab
  const [editing, setEditing] = useState<SubscriptionPlan | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [formError, setFormError] = useState('')
  const [operationError, setOperationError] = useState('')
  const [features, setFeatures] = useState<SubscriptionPlanPayload['features']>(defaultFeatures)
  const [createPlan, createState] = useCreateSubscriptionPlanMutation()
  const [updatePlan, updateState] = useUpdateSubscriptionPlanMutation()
  const [deletePlan] = useDeleteSubscriptionPlanMutation()
  const [setSuspended] = useSetSubscriptionSuspendedMutation()
  const plansQuery = useGetSubscriptionPlansQuery(undefined, { skip: !canManagePlans || activeTab !== 'plans' })
  const subscriptionsQuery = useGetPlatformSubscriptionsQuery({
    page: subscriptionPagination.page + 1,
    per_page: subscriptionPagination.pageSize,
  }, {
    skip: !canManageSubscriptions || activeTab !== 'subscriptions',
  })

  if (!canManagePlans && !canManageSubscriptions) return <Navigate to="/errors/403" replace />
  if ((isHttpError(plansQuery.error, 403) && activeTab === 'plans') || (isHttpError(subscriptionsQuery.error, 403) && activeTab === 'subscriptions')) {
    return <Navigate to="/errors/403" replace />
  }

  const openCreate = () => {
    setEditing(null)
    setFeatures(defaultFeatures)
    setFormError('')
    setDialogOpen(true)
  }
  const openEdit = (plan: SubscriptionPlan) => {
    setEditing(plan)
    setFeatures({ ...defaultFeatures, ...plan.features })
    setFormError('')
    setDialogOpen(true)
  }

  const savePlan = async (formData: FormData) => {
    setFormError('')
    const planFeatureValues = { ...features }
    for (const limit of planLimits) {
      if (formData.get(`unlimited_${limit.key}`) === 'on') {
        planFeatureValues[limit.key] = -1
      } else {
        const displayedValue = Number(formData.get(limit.key))
        if (!Number.isFinite(displayedValue) || displayedValue < 0) {
          setFormError(`Enter a valid ${limit.label.toLowerCase()} limit.`)
          return
        }
        planFeatureValues[limit.key] = Math.round(displayedValue * limit.multiplier)
      }
    }
    const payload: SubscriptionPlanPayload = {
      name: String(formData.get('name') ?? '').trim(),
      slug: String(formData.get('slug') ?? '').trim(),
      description: String(formData.get('description') ?? '').trim() || null,
      price: Number(formData.get('price')),
      currency: String(formData.get('currency') ?? 'MMK').trim().toUpperCase(),
      billing_interval: String(formData.get('billing_interval')) as SubscriptionPlanPayload['billing_interval'],
      trial_days: Number(formData.get('trial_days')),
      is_active: formData.get('is_active') === 'true',
      sort_order: Number(formData.get('sort_order')),
      features: planFeatureValues,
    }
    try {
      if (editing) await updatePlan({ id: editing.id, body: payload }).unwrap()
      else await createPlan(payload).unwrap()
      setDialogOpen(false)
    } catch {
      setFormError('Unable to save this plan. Check the fields and try again.')
    }
  }

  const handleDelete = async (plan: SubscriptionPlan) => {
    if (!window.confirm(`Delete the "${plan.name}" plan?`)) return
    setOperationError('')
    try {
      await deletePlan(plan.id).unwrap()
    } catch {
      setOperationError(`Unable to delete "${plan.name}". It may be assigned to an active subscription.`)
    }
  }

  const handleSubscriptionStatus = async (id: number, suspended: boolean) => {
    setOperationError('')
    try {
      await setSuspended({ id, suspended }).unwrap()
    } catch {
      setOperationError('Unable to update this subscription status. Please try again.')
    }
  }

  const planColumns: GridColDef<SubscriptionPlan>[] = [
    { field: 'name', headerName: 'Plan', flex: 1, minWidth: 150 },
    { field: 'slug', headerName: 'Slug', flex: 1, minWidth: 130 },
    { field: 'price', headerName: 'Price', flex: 1, minWidth: 150, valueGetter: (_value, row) => formatPrice(row) },
    { field: 'trial_days', headerName: 'Trial', width: 90, valueFormatter: (value: number) => `${value} days` },
    { field: 'is_active', headerName: 'Status', width: 110, renderCell: ({ value }) => <Chip size="small" label={value ? 'Active' : 'Inactive'} color={value ? 'success' : 'default'} /> },
    { field: 'actions', headerName: '', sortable: false, width: 110, renderCell: ({ row }) => (
      <Stack direction="row">
        <Button aria-label={`Edit ${row.name}`} size="small" onClick={() => openEdit(row)}><EditOutlinedIcon fontSize="small" /></Button>
        <Button aria-label={`Delete ${row.name}`} size="small" color="error" onClick={() => void handleDelete(row)}><DeleteOutlineRoundedIcon fontSize="small" /></Button>
      </Stack>
    ) },
  ]

  const subscriptionColumns: GridColDef[] = [
    { field: 'shop_name', headerName: 'Shop', flex: 1, minWidth: 160 },
    { field: 'plan_name', headerName: 'Plan', flex: 1, minWidth: 130 },
    { field: 'status', headerName: 'Status', width: 130, renderCell: ({ value }) => <Chip size="small" label={String(value)} color={value === 'active' ? 'success' : value === 'suspended' ? 'error' : 'default'} /> },
    { field: 'next_billing_at', headerName: 'Next billing', flex: 1, minWidth: 150, valueFormatter: (value: string | null) => value ? new Date(value).toLocaleDateString() : '—' },
    { field: 'actions', headerName: '', sortable: false, width: 140, renderCell: ({ row }) => (
      <Button size="small" color={row.status === 'suspended' ? 'success' : 'warning'} onClick={() => void handleSubscriptionStatus(row.id, row.status !== 'suspended')}>
        {row.status === 'suspended' ? 'Activate' : 'Suspend'}
      </Button>
    ) },
  ]

  return (
    <PageContainer>
      <PageHeader
        title="Subscription Management"
        description="Configure subscription plans and manage shop subscriptions."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Subscriptions' }]}
        action={activeTab === 'plans' && canManagePlans
          ? <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={openCreate}>New plan</Button>
          : undefined}
      />
      <Tabs value={activeTab} onChange={(_event, value: 'plans' | 'subscriptions') => setTab(value)} sx={{ mb: 2 }}>
        {canManagePlans && <Tab value="plans" label="Plans" />}
        {canManageSubscriptions && <Tab value="subscriptions" label="Shop subscriptions" />}
      </Tabs>
      {operationError && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setOperationError('')}>{operationError}</Alert>}
      {formError && !dialogOpen && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setFormError('')}>{formError}</Alert>}
      {activeTab === 'plans' && canManagePlans && (
        plansQuery.isError
          ? <ErrorState title="Plans unavailable" message="Unable to load subscription plans." onRetry={() => void plansQuery.refetch()} />
          : plansQuery.data?.length === 0
            ? <EmptyState title="No plans yet" description="Create your first subscription plan to make it available to shops." />
            : <DataGrid rows={plansQuery.data ?? []} columns={planColumns} loading={plansQuery.isLoading || plansQuery.isFetching} autoHeight disableRowSelectionOnClick pageSizeOptions={[10, 25, 50]} initialState={{ pagination: { paginationModel: { pageSize: 10 } } }} />
      )}
      {activeTab === 'subscriptions' && canManageSubscriptions && (
        subscriptionsQuery.isError
          ? <ErrorState title="Subscriptions unavailable" message="Unable to load shop subscriptions." onRetry={() => void subscriptionsQuery.refetch()} />
          : subscriptionsQuery.data?.subscriptions.length === 0 && !subscriptionsQuery.isFetching
            ? <EmptyState title="No shop subscriptions" description="Shop subscriptions will appear here when shops choose a plan." />
            : <DataGrid
              rows={subscriptionsQuery.data?.subscriptions ?? []}
              columns={subscriptionColumns}
              loading={subscriptionsQuery.isLoading || subscriptionsQuery.isFetching}
              autoHeight
              disableRowSelectionOnClick
              paginationMode="server"
              rowCount={subscriptionsQuery.data?.pagination.total ?? 0}
              paginationModel={subscriptionPagination}
              onPaginationModelChange={setSubscriptionPagination}
              pageSizeOptions={[10, 20, 50, 100]}
            />
      )}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editing ? 'Edit subscription plan' : 'Create subscription plan'}</DialogTitle>
        <form action={(data) => void savePlan(data)}>
          <DialogContent>
            <Stack spacing={2} sx={{ pt: 1 }}>
              {formError && <Alert severity="error">{formError}</Alert>}
              <TextField name="name" label="Plan name" defaultValue={editing?.name ?? ''} required />
              <TextField name="slug" label="Slug" defaultValue={editing?.slug ?? ''} helperText="Lowercase letters, numbers, and hyphens." required />
              <TextField name="description" label="Description" defaultValue={editing?.description ?? ''} multiline minRows={2} />
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField name="price" label="Price" type="number" inputProps={{ min: 0, step: 0.01 }} defaultValue={editing?.price ?? 0} required fullWidth />
                <TextField name="currency" label="Currency" defaultValue={editing?.currency ?? 'MMK'} inputProps={{ maxLength: 3 }} required fullWidth />
                <TextField name="billing_interval" label="Interval" select defaultValue={editing?.billing_interval ?? 'monthly'} fullWidth>
                  <MenuItem value="monthly">Monthly</MenuItem>
                  <MenuItem value="yearly">Yearly</MenuItem>
                </TextField>
              </Stack>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField name="trial_days" label="Trial days" type="number" inputProps={{ min: 0, max: 365 }} defaultValue={editing?.trial_days ?? 0} fullWidth />
                <TextField name="sort_order" label="Sort order" type="number" inputProps={{ min: 0 }} defaultValue={editing?.sort_order ?? 0} fullWidth />
                <TextField name="is_active" label="Status" select defaultValue={String(editing?.is_active ?? true)} fullWidth>
                  <MenuItem value="true">Active</MenuItem>
                  <MenuItem value="false">Inactive</MenuItem>
                </TextField>
              </Stack>
              <Typography variant="subtitle2">Usage limits</Typography>
              {planLimits.map((limit) => {
                const currentValue = Number(features[limit.key] ?? 0)
                const unlimited = currentValue < 0
                return (
                  <Stack key={limit.key} direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems={{ sm: 'center' }}>
                    <TextField
                      name={limit.key}
                      label={`${limit.label} (${limit.unit})`}
                      type="number"
                      inputProps={{ min: 0, step: limit.multiplier === 1 ? 1 : 0.1 }}
                      value={unlimited ? '' : currentValue / limit.multiplier}
                      disabled={unlimited}
                      onChange={(event) => {
                        const nextValue = Number(event.target.value)
                        if (Number.isFinite(nextValue) && nextValue >= 0) {
                          setFeatures((current) => ({ ...current, [limit.key]: Math.round(nextValue * limit.multiplier) }))
                        }
                      }}
                      fullWidth
                    />
                    <FormControlLabel
                      control={<Checkbox name={`unlimited_${limit.key}`} value="on" checked={unlimited} onChange={(_event, checked) => {
                        setFeatures((current) => ({ ...current, [limit.key]: checked ? -1 : 0 }))
                      }} />}
                      label="Unlimited"
                    />
                  </Stack>
                )
              })}
              <Typography variant="subtitle2" sx={{ mt: 1 }}>Included features</Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} flexWrap="wrap" columnGap={2}>
                {planFeatures.map((feature) => (
                  <FormControlLabel
                    key={feature.key}
                    control={<Checkbox checked={Boolean(features[feature.key])} onChange={(_event, checked) => {
                      setFeatures((current) => ({ ...current, [feature.key]: checked }))
                    }} />}
                    label={feature.label}
                  />
                ))}
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={createState.isLoading || updateState.isLoading}>Save plan</Button>
          </DialogActions>
        </form>
      </Dialog>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
        Changes to plans may affect which features shops can access.
      </Typography>
    </PageContainer>
  )
}

import { useCallback, useMemo, useState } from 'react'
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import type { GridPaginationModel } from '@mui/x-data-grid'
import { useSearchParams } from 'react-router-dom'
import { useAppSelector } from '../../app/hooks'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorAlert } from '../../components/feedback/ErrorAlert'
import { ErrorState } from '../../components/feedback/ErrorState'
import { ProductModerationTable } from '../../features/productModeration/components/ProductModerationTable'
import {
  useGetModerationProductsQuery,
  useRemoveModeratedProductMutation,
} from '../../features/productModeration/productModerationApi'
import type { ModeratableProductStatus } from '../../features/productModeration/productModerationTypes'
import { getApiErrorMessage } from '../../utils/apiErrors'

const pageSizes = [10, 20, 50, 100]
const statuses: ModeratableProductStatus[] = ['active', 'draft', 'archived']

function readPositiveInt(value: string | null, fallback: number, max = Number.MAX_SAFE_INTEGER): number {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 && parsed <= max ? parsed : fallback
}

export function ProductModerationPage() {
  const permissions = useAppSelector((state) => state.permissions.permissions)
  const mayModerate = permissions === null || permissions.includes('platform.products.moderate')
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') ?? ''
  const rawStatus = searchParams.get('status') ?? ''
  const status = statuses.includes(rawStatus as ModeratableProductStatus) ? rawStatus as ModeratableProductStatus : ''
  const page = readPositiveInt(searchParams.get('page'), 1)
  const requestedPerPage = readPositiveInt(searchParams.get('per_page'), 20, 100)
  const perPage = pageSizes.includes(requestedPerPage) ? requestedPerPage : 20
  const [searchDraft, setSearchDraft] = useState(search)
  const [selectedProduct, setSelectedProduct] = useState<{ id: number; name: string } | null>(null)
  const [reason, setReason] = useState('')
  const [mutationError, setMutationError] = useState<unknown>(null)
  const query = useMemo(() => ({
    page,
    per_page: perPage,
    ...(search ? { search } : {}),
    ...(status ? { status } : {}),
  }), [page, perPage, search, status])
  const { data, isLoading, isFetching, isError, error, refetch } = useGetModerationProductsQuery(query, { skip: !mayModerate })
  const [removeProduct, { isLoading: isRemoving }] = useRemoveModeratedProductMutation()

  const updateParams = useCallback((updates: Record<string, string | undefined>) => {
    const next = new URLSearchParams(searchParams)
    for (const [key, value] of Object.entries(updates)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    setSearchParams(next)
  }, [searchParams, setSearchParams])

  const handlePagination = (model: GridPaginationModel) => {
    updateParams({
      page: model.pageSize !== perPage || model.page === 0 ? undefined : String(model.page + 1),
      per_page: model.pageSize === 20 ? undefined : String(model.pageSize),
    })
  }

  const handleRemove = async () => {
    if (!selectedProduct || reason.trim().length < 5) return
    setMutationError(null)
    try {
      await removeProduct({ productId: selectedProduct.id, reason: reason.trim() }).unwrap()
      setSelectedProduct(null)
      setReason('')
    } catch (error) {
      setMutationError(error)
    }
  }

  if (!mayModerate) {
    return <ErrorState title="Access denied" message="You do not have permission to moderate products." />
  }

  return (
    <PageContainer>
      <PageHeader
        title="Product moderation"
        description="Review shop listings and remove products that violate platform policy."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Product moderation' }]}
      />
      {mutationError !== null && (
        <ErrorAlert message={getApiErrorMessage(mutationError, 'Could not remove the product. Please try again.')} />
      )}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 2 }}>
        <TextField
          key={search}
          label="Search products or shops"
          value={searchDraft}
          onChange={(event) => setSearchDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') updateParams({ search: searchDraft.trim() || undefined, page: undefined })
          }}
          size="small"
          sx={{ minWidth: { sm: 300 } }}
        />
        <Button variant="contained" onClick={() => updateParams({ search: searchDraft.trim() || undefined, page: undefined })}>
          Search
        </Button>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel id="product-status-label">Status</InputLabel>
          <Select
            labelId="product-status-label"
            value={status}
            label="Status"
            onChange={(event) => updateParams({ status: event.target.value || undefined, page: undefined })}
          >
            <MenuItem value="">All statuses</MenuItem>
            {statuses.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
          </Select>
        </FormControl>
      </Stack>
      {isError && data && <ErrorAlert message="Unable to refresh products. Showing the most recently loaded results." onRetry={() => void refetch()} />}
      {isError && !data
        ? <ErrorState title="Products unavailable" message={getApiErrorMessage(error, 'Unable to load products for moderation.')} onRetry={() => void refetch()} />
        : data?.products.length === 0 && !isFetching
          ? <EmptyState title={search || status ? 'No products match your search or filters.' : 'No products found.'} />
          : (
            <Stack spacing={1}>
              {isFetching && !isLoading && <Alert severity="info" sx={{ py: 0 }}>Updating product results…</Alert>}
              <ProductModerationTable
                rows={data?.products ?? []}
                loading={isLoading || isFetching}
                rowCount={data?.pagination.total ?? 0}
                paginationModel={{ page: page - 1, pageSize: perPage }}
                onPaginationModelChange={handlePagination}
                onRemove={(product) => {
                  setMutationError(null)
                  setSelectedProduct({ id: product.id, name: product.name })
                }}
              />
            </Stack>
          )}
      <Dialog
        open={selectedProduct !== null}
        onClose={isRemoving ? undefined : () => setSelectedProduct(null)}
        aria-labelledby="remove-product-title"
      >
        <DialogTitle id="remove-product-title">Remove prohibited product?</DialogTitle>
        <DialogContent>
          <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>{selectedProduct?.name}</Typography>
          <DialogContentText sx={{ mb: 2 }}>
            This product will be removed from its shop catalog. Historical order records will be preserved.
          </DialogContentText>
          <TextField
            autoFocus
            required
            fullWidth
            multiline
            minRows={3}
            label="Reason for removal"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            error={reason.length > 0 && reason.trim().length < 5}
            helperText="A reason of at least 5 characters is required and will be recorded in the audit log."
          />
        </DialogContent>
        <DialogActions sx={{ p: 2.5, pt: 1 }}>
          <Button onClick={() => setSelectedProduct(null)} disabled={isRemoving} color="inherit">Cancel</Button>
          <Button
            onClick={() => void handleRemove()}
            disabled={isRemoving || reason.trim().length < 5}
            variant="contained"
            color="error"
          >
            Remove product
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  )
}

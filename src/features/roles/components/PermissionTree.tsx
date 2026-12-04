import { useMemo, useState } from 'react'
import {
  Accordion, AccordionDetails, AccordionSummary, Box, Button, Checkbox, FormControlLabel,
  Stack, TextField, Typography,
} from '@mui/material'
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined'
import type { Permission } from '../roleTypes'
import { setPermissionGroup, togglePermission } from '../roleSelectors'

interface PermissionTreeProps {
  permissions: Permission[]
  selectedIds: number[]
  disabled?: boolean
  onChange: (permissionIds: number[]) => void
}

function groupPermissions(permissions: Permission[]): Array<[string, Permission[]]> {
  const grouped = new Map<string, Permission[]>()
  for (const permission of permissions) {
    const items = grouped.get(permission.module) ?? []
    items.push(permission)
    grouped.set(permission.module, items)
  }
  return [...grouped.entries()].sort(([left], [right]) => left.localeCompare(right))
}

function labelFor(permission: Permission): string {
  return permission.description || permission.name || permission.slug
}

export function PermissionTree({ permissions, selectedIds, disabled = false, onChange }: PermissionTreeProps) {
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState<string[]>([])
  const groups = useMemo(() => groupPermissions(permissions), [permissions])
  const visibleGroups = useMemo(() => groups.map(([module, entries]) => [
    module,
    entries.filter((permission) => `${permission.name} ${permission.slug} ${permission.module} ${permission.description ?? ''}`.toLowerCase().includes(search.trim().toLowerCase())),
  ] as [string, Permission[]]).filter(([, entries]) => entries.length > 0), [groups, search])
  const selected = new Set(selectedIds)
  const allVisibleIds = visibleGroups.flatMap(([, entries]) => entries.map(({ id }) => id))

  return (
    <Stack spacing={1.5}>
      <TextField
        size="small"
        label="Search permissions"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        inputProps={{ 'aria-label': 'Search permissions by name, module, or identifier' }}
      />
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <Button size="small" disabled={disabled || allVisibleIds.length === 0} onClick={() => onChange(setPermissionGroup(selectedIds, visibleGroups.flatMap(([, entries]) => entries), true))}>
          Select visible non-platform permissions
        </Button>
        <Button size="small" disabled={disabled || selectedIds.length === 0} onClick={() => onChange([])}>Clear all</Button>
        <Button size="small" disabled={disabled || visibleGroups.length === 0} onClick={() => setExpanded(visibleGroups.map(([module]) => module))}>Expand all</Button>
        <Button size="small" disabled={disabled || expanded.length === 0} onClick={() => setExpanded([])}>Collapse all</Button>
      </Stack>
      {visibleGroups.length === 0
        ? <Typography color="text.secondary" variant="body2">No permissions match this search.</Typography>
        : visibleGroups.map(([module, entries]) => {
          const selectable = entries.filter(({ slug }) => !slug.startsWith('platform.'))
          const groupChecked = selectable.length > 0 && selectable.every(({ id }) => selected.has(id))
          const groupIndeterminate = selectable.some(({ id }) => selected.has(id)) && !groupChecked
          return (
            <Accordion
              key={module}
              disableGutters
              expanded={expanded.includes(module)}
              onChange={(_event, isExpanded) => setExpanded((current) =>
                isExpanded ? [...current, module] : current.filter((value) => value !== module),
              )}
            >
              <AccordionSummary expandIcon={<ExpandMoreOutlinedIcon />}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Checkbox
                    size="small"
                    checked={groupChecked}
                    indeterminate={groupIndeterminate}
                    disabled={disabled || selectable.length === 0}
                    onClick={(event) => event.stopPropagation()}
                    onChange={(event) => onChange(setPermissionGroup(selectedIds, selectable, event.target.checked))}
                    inputProps={{ 'aria-label': `Select all ${module} permissions` }}
                  />
                  <Typography fontWeight={650}>{module}</Typography>
                  <Typography variant="caption" color="text.secondary">{entries.length}</Typography>
                </Stack>
              </AccordionSummary>
              <AccordionDetails>
                <Box display="grid" gridTemplateColumns={{ xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }} gap={0.5}>
                  {entries.map((permission) => {
                    const platformPermission = permission.slug.startsWith('platform.')
                    return (
                      <FormControlLabel
                        key={permission.id}
                        disabled={disabled || platformPermission}
                        control={
                          <Checkbox
                            checked={selected.has(permission.id)}
                            onChange={() => onChange(togglePermission(selectedIds, permission.id))}
                            inputProps={{ 'aria-label': labelFor(permission) }}
                          />
                        }
                        label={<Stack><Typography variant="body2">{labelFor(permission)}</Typography><Typography variant="caption" color="text.secondary">{permission.slug}{platformPermission ? ' · Platform-only' : ''}</Typography></Stack>}
                      />
                    )
                  })}
                </Box>
              </AccordionDetails>
            </Accordion>
          )
        })}
    </Stack>
  )
}

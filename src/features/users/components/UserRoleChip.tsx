import { Chip, Stack, Tooltip } from '@mui/material'
import type { UserRole } from '../userTypes'

export function UserRoleChip({ roles }: { roles: UserRole[] }) {
  if (roles.length === 0) return <Chip size="small" label="No roles" variant="outlined" />
  return (
    <Stack direction="row" spacing={0.5} useFlexGap flexWrap="wrap">
      {roles.slice(0, 2).map((role, index) => (
        <Tooltip key={`${role.slug}-${role.shop_id ?? 'global'}-${index}`} title={role.shop_id === null ? 'Global role' : `Shop ID ${role.shop_id}`}>
          <Chip size="small" label={role.name} variant="outlined" />
        </Tooltip>
      ))}
      {roles.length > 2 && <Chip size="small" label={`+${roles.length - 2}`} />}
    </Stack>
  )
}

import { Badge, Button } from '@mui/material'
import FilterListOutlinedIcon from '@mui/icons-material/FilterListOutlined'

interface FilterButtonProps {
  activeCount?: number
  onClick: () => void
}

export function FilterButton({ activeCount = 0, onClick }: FilterButtonProps) {
  return (
    <Button variant="outlined" color="inherit" startIcon={<Badge badgeContent={activeCount} color="primary"><FilterListOutlinedIcon fontSize="small" /></Badge>} onClick={onClick}>
      Filters
    </Button>
  )
}

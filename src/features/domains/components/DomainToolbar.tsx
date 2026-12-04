import { Button } from '@mui/material'
import AddOutlinedIcon from '@mui/icons-material/AddOutlined'

export function DomainToolbar({ onAdd }: { onAdd: () => void }) {
  return <Button variant="contained" startIcon={<AddOutlinedIcon />} onClick={onAdd}>Add Domain</Button>
}

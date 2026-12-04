import { Button } from '@mui/material'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import { useLanguage } from '../../localization/useLanguage'
import { translate } from '../../localization/translations'

export function RowViewButton({
  onClick,
  recordName,
}: {
  onClick: () => void
  recordName: string
}) {
  const { language } = useLanguage()
  const viewLabel = translate('View', language)

  return (
    <Button
      variant="outlined"
      size="small"
      startIcon={<VisibilityOutlinedIcon fontSize="small" />}
      aria-label={`${viewLabel}: ${recordName}`}
      onClick={(event) => {
        event.stopPropagation()
        onClick()
      }}
      sx={{ minWidth: 88, textTransform: 'none', whiteSpace: 'nowrap' }}
    >
      {viewLabel}
    </Button>
  )
}

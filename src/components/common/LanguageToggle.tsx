import { Button, Tooltip } from '@mui/material'
import TranslateOutlinedIcon from '@mui/icons-material/TranslateOutlined'
import { useLanguage } from '../../localization/useLanguage'

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()
  const label = language === 'en' ? 'Switch to Burmese' : 'Switch to English'

  return (
    <Tooltip title={label}>
      <Button
        size="small"
        variant="outlined"
        onClick={toggleLanguage}
        startIcon={<TranslateOutlinedIcon fontSize="small" />}
        aria-label={label}
        sx={{ minWidth: 68, whiteSpace: 'nowrap' }}
      >
        {language === 'en' ? 'မြန်မာ' : 'English'}
      </Button>
    </Tooltip>
  )
}

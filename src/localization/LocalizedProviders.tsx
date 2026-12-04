import type { ReactNode } from 'react'
import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import type { PickersInputLocaleText } from '@mui/x-date-pickers/locales'
import { myanmarDateLocale } from './myanmarDateLocale'
import { useLanguage } from './useLanguage'

export function LocalizedProviders({ children }: { children: ReactNode }) {
  const { language } = useLanguage()
  const localeText: PickersInputLocaleText | undefined = language === 'my'
    ? {
        previousMonth: 'ယခင်လ',
        nextMonth: 'နောက်လ',
        openPreviousView: 'ယခင်မြင်ကွင်းသို့ သွားရန်',
        openNextView: 'နောက်မြင်ကွင်းသို့ သွားရန်',
        calendarViewSwitchingButtonAriaLabel: (view) => `${view} မြင်ကွင်းသို့ ပြောင်းရန်`,
        openDatePickerDialogue: (date) => date ? `${date} ရက်စွဲကို ပြောင်းရန်` : 'ရက်စွဲရွေးရန်',
        openTimePickerDialogue: (time) => time ? `${time} အချိန်ကို ပြောင်းရန်` : 'အချိန်ရွေးရန်',
        cancelButtonLabel: 'မလုပ်တော့ပါ',
        clearButtonLabel: 'ရှင်းလင်းရန်',
        okButtonLabel: 'အတည်ပြုရန်',
        todayButtonLabel: 'ယနေ့',
        datePickerToolbarTitle: 'ရက်စွဲရွေးရန်',
        dateTimePickerToolbarTitle: 'ရက်စွဲနှင့်အချိန်ရွေးရန်',
        timePickerToolbarTitle: 'အချိန်ရွေးရန်',
        fieldYearPlaceholder: () => 'နှစ်',
        fieldMonthPlaceholder: () => 'လ',
        fieldDayPlaceholder: () => 'ရက်',
        year: 'နှစ်',
        month: 'လ',
        day: 'ရက်',
      }
    : undefined

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={language === 'my' ? myanmarDateLocale : undefined} localeText={localeText}>
      {children}
    </LocalizationProvider>
  )
}

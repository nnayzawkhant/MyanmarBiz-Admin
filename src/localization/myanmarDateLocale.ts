import { enUS } from 'date-fns/locale/en-US'
import type { Locale } from 'date-fns'

const months = ['ဇန်နဝါရီ', 'ဖေဖော်ဝါရီ', 'မတ်', 'ဧပြီ', 'မေ', 'ဇွန်', 'ဇူလိုင်', 'ဩဂုတ်', 'စက်တင်ဘာ', 'အောက်တိုဘာ', 'နိုဝင်ဘာ', 'ဒီဇင်ဘာ']
const weekdays = ['တနင်္ဂနွေ', 'တနင်္လာ', 'အင်္ဂါ', 'ဗုဒ္ဓဟူး', 'ကြာသပတေး', 'သောကြာ', 'စနေ']

export const myanmarDateLocale: Locale = {
  ...enUS,
  code: 'my',
  localize: {
    ...enUS.localize,
    month: (month) => months[month] ?? '',
    day: (day) => weekdays[day] ?? '',
  },
}

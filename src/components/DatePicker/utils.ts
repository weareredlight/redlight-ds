import dayjs from 'dayjs'
import { CALENDAR_TYPE_LOCALES } from 'react-calendar/dist/shared/const.js'

import type { DatePickerMode } from './types'
import type { CalendarType } from 'react-calendar'

// The value onChange reports, for each mode
export const VALUE_FORMATS: Record<DatePickerMode, string> = {
  day: 'YYYY-MM-DD',
  week: 'YYYY-MM-DD',
  month: 'YYYY-MM',
  year: 'YYYY',
}

// The most detailed view of the fields and the calendar, which is also the one that picks
export const MAX_DETAILS = {
  day: 'month',
  week: 'month',
  month: 'year',
  year: 'decade',
} as const

export const TODAY_LABELS: Record<DatePickerMode, string> = {
  day: 'Today',
  week: 'This week',
  month: 'This month',
  year: 'This year',
}

// A local midnight. new Date(year, monthIndex, day) and dayjs read the years 0 to 99 as 1900 to
// 1999, so a year typed digit by digit, which passes through the year 2 ('0002-01-01'), became 1902
export const makeDate = (year: number, monthIndex = 0, day = 1) => {
  const date = new Date(2000, 0, 1)
  date.setFullYear(year, monthIndex, day)
  return date
}

// Reads a value: 'YYYY-MM-DD', 'YYYY-MM' or 'YYYY', with any year. Other strings are left to dayjs.
// A 'YYYY-MM-DD' string given to the libraries is read as UTC midnight, which is the previous
// day anywhere west of UTC, so this reads it as local midnight
export const parseValue = (value: string) => {
  const match = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(value)
  if (!match) return dayjs(value).toDate()
  const [, year, month = '01', day = '01'] = match
  return makeDate(Number(year), Number(month) - 1, Number(day))
}

// Removes a field and the separator next to it from a format, e.g. 'd' from 'dd/MM/y' gives 'MM/y'
const dropField = (format: string, field: 'd' | 'M') => format
  .replace(new RegExp(`[^dMy]*${field}+$`), '')
  .replace(new RegExp(`${field}+[^dMy]*`), '')

// A month only has the month and year fields, a year only the year
export const getFieldsFormat = (mode: DatePickerMode, format?: string) => {
  if (!format || mode === 'day' || mode === 'week') return format
  const withoutDay = dropField(format, 'd')
  return mode === 'year' ? dropField(withoutDay, 'M') : withoutDay
}

// A day as the fields show it: in the locale's numeric format, or in the given one
export const formatDay = (day: Date, locale: string, format?: string) => {
  if (!format) return day.toLocaleDateString(locale)
  return format.replace(/d+|M+|y+/g, token => {
    if (token[0] === 'y') return String(day.getFullYear())
    if (token[0] === 'd') return String(day.getDate()).padStart(token.length, '0')
    // MMM and MMMM are the month's name, short and long, like the fields' month select
    if (token.length > 2) {
      return day.toLocaleDateString(locale, { month: token.length === 3 ? 'short' : 'long' })
    }
    return String(day.getMonth() + 1).padStart(token.length, '0')
  })
}

// The same calendar type react-calendar picks for a locale. We pick it ourselves so the week
// picker selects the same week the calendar shows
export const getCalendarType = (locale: string) => (Object.entries(CALENDAR_TYPE_LOCALES)
  .find(([, locales]) => locales?.includes(locale))?.[0] ?? 'iso8601') as CalendarType

// Weekdays in three letters, e.g. "seg" instead of pt-PT's "segunda" and "seg." of pt-BR.
// Only Latin-script names are cut; others, like Arabic, would lose their meaning
export const formatShortWeekday = (locale: string, day: Date) => {
  const name = day.toLocaleDateString(locale, { weekday: 'short' }).replace(/\.$/, '')
  return /^\p{Script=Latin}+$/u.test(name) ? name.slice(0, 3) : name
}

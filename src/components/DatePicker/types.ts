import type { CSSProperties } from 'react'

export type DatePickerMode = 'day' | 'week' | 'month' | 'year'

/** A picked week, as `formatWeek` gets it */
export type DatePickerWeek = {
  number: number
  year: number
  start: Date
  end: Date
}

export type DatePickerProps = {
  name?: string
  label?: string
  error?: string | null
  value?: string
  onChange: (value: string) => void
  mode?: DatePickerMode
  /** @deprecated Use `mode='week'` */
  isWeekSelector?: boolean
  formatWeek?: (week: DatePickerWeek) => string
  locale?: string
  /** Shows the month and weekday names in the locale's language instead of English */
  localizeNames?: boolean
  /** Overrides the locale's field order, e.g. 'dd/MM/y' (Unicode tokens: d, dd, M, MM, y) */
  format?: string
  disabled?: boolean
  fullWidth?: boolean
  className?: string
  style?: CSSProperties
}

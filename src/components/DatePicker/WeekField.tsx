import dayjs from 'dayjs'

import type { DatePickerWeek } from './types'
import type { KeyboardEvent } from 'react'

import styles from './styles.module.scss'
import { formatDay, VALUE_FORMATS } from './utils'

type WeekFieldProps = {
  name?: string
  label?: string
  week: DatePickerWeek | null
  formatWeek?: (week: DatePickerWeek) => string
  locale: string
  format?: string
  disabled: boolean
  onOpen: () => void
}

// A week can't be typed: the field shows it and the calendar picks it. The form gets its first day
const WeekField = ({
  name, label, week, formatWeek, locale, format, disabled, onOpen,
}: WeekFieldProps) => {
  const text = (() => {
    if (!week) return ''
    if (formatWeek) return formatWeek(week)
    return `${formatDay(week.start, locale, format)} – ${formatDay(week.end, locale, format)}`
  })()

  // The field is read-only, so the keys that open a select open the calendar
  const openOnKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (['Enter', ' ', 'ArrowDown'].includes(event.key)) {
      event.preventDefault()
      onOpen()
    }
  }

  return (
    <>
      <input
        id={name}
        data-input
        readOnly
        disabled={disabled}
        className={styles.weekField}
        value={text}
        placeholder='Select a week'
        aria-label={label}
        onKeyDown={openOnKey}
      />
      <input type='hidden' name={name} value={week ? dayjs(week.start).format(VALUE_FORMATS.week) : ''} />
    </>
  )
}

export default WeekField

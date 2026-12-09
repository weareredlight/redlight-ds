import { useState } from 'react'

import type { ReactNode } from 'react'

import DatePicker from 'src/components/DatePicker'
import Toggle from 'src/components/Toggle'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

// Live examples of the v0.3.2 changes, built with the components of this version

const Preview = ({ children, note, className }: {
  children: ReactNode
  note?: ReactNode
  className?: string
}) => (
  <div className={cx('sb-unstyled', styles.preview, className)}>
    {children}
    {note && <p className={styles.note}>{note}</p>}
  </div>
)

// The value the app gets from onChange
const Value = ({ value }: { value: string }) => (
  <p className={styles.readout}>
    <span className={styles.label}>Value</span>
    <code className={styles.chip}>{value ? `'${value}'` : "''"}</code>
  </p>
)

/* ------------------------------- Month and year ------------------------------ */

export const MonthAndYearDemo = () => {
  const [month, setMonth] = useState('2026-12')
  const [year, setYear] = useState('2026')

  return (
    <Preview note='Type in the fields, or open the calendar: it opens on the months, or on the years.'>
      <div className={styles.pickers}>
        <div className={styles.picker}>
          <DatePicker
            name='release-032-month'
            label='Month'
            mode='month'
            locale='en-GB'
            value={month}
            onChange={setMonth}
          />
          <Value value={month} />
        </div>
        <div className={styles.picker}>
          <DatePicker
            name='release-032-year'
            label='Year'
            mode='year'
            locale='en-GB'
            value={year}
            onChange={setYear}
          />
          <Value value={year} />
        </div>
      </div>
    </Preview>
  )
}

/* ------------------------------------ Week ----------------------------------- */

export const WeekDemo = () => {
  const [week, setWeek] = useState('2026-12-07')
  const [showNumber, setShowNumber] = useState(false)

  return (
    <Preview note='Open the calendar and point at a day: its whole week lights up. Click a day, or a week number.'>
      <Toggle
        id='release-032-week-number'
        label='Show the week number (formatWeek)'
        value={showNumber}
        onChange={e => setShowNumber(Boolean(e.target.value))}
      />
      <div className={styles.picker}>
        <DatePicker
          name='release-032-week'
          label='Week'
          mode='week'
          locale='en-GB'
          value={week}
          onChange={setWeek}
          formatWeek={showNumber ? ({ number, year }) => `Week ${number} - ${year}` : undefined}
        />
        <Value value={week} />
      </div>
    </Preview>
  )
}

/* ------------------------------- Typing the year ----------------------------- */

export const TypingDemo = () => {
  const [birthday, setBirthday] = useState('1990-05-20')

  return (
    <Preview note='Click the year, delete it, and type 1985 one digit at a time. On 0.3.1, the first "1" became 1901.'>
      <div className={styles.picker}>
        <DatePicker
          name='release-032-birthday'
          label='Date of birth'
          locale='en-GB'
          value={birthday}
          onChange={setBirthday}
        />
        <Value value={birthday} />
      </div>
    </Preview>
  )
}

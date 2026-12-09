import dayjs from 'dayjs'

import type { DatePickerWeek } from './types'
import type { CalendarType } from 'react-calendar'

import { makeDate } from './utils'

// The first day of the week (0 = Sunday) of each react-calendar calendar type
const FIRST_DAYS: Record<CalendarType, number> = {
  gregory: 0,
  hebrew: 0,
  islamic: 6,
  iso8601: 1,
}

// The midnight the day's week starts at
export const startOfWeek = (day: Date, calendarType: CalendarType) => {
  const offset = (dayjs(day).day() - FIRST_DAYS[calendarType] + 7) % 7
  return dayjs(day).subtract(offset, 'day').startOf('day')
}

// The day's week, with its number and year counted like the calendar's week numbers: week 1 is
// the one with January 1st in the US calendar, and the one with January 4th (ISO 8601) in others
export const getWeek = (day: Date, calendarType: CalendarType): DatePickerWeek => {
  const start = startOfWeek(day, calendarType)
  const dayInWeekOne = calendarType === 'gregory' ? 1 : 4
  const firstWeekStart = (year: number) => (
    startOfWeek(makeDate(year, 0, dayInWeekOne), calendarType)
  )
  // Near New Year, a week can be counted in the year before or after its first day's
  const year = [start.year() + 1, start.year(), start.year() - 1]
    .find(candidate => !start.isBefore(firstWeekStart(candidate)))!
  // Rounded, since a week with a daylight saving change is an hour longer or shorter
  const number = Math.round(start.diff(firstWeekStart(year), 'day', true) / 7) + 1

  return {
    number,
    year,
    start: start.toDate(),
    end: start.add(6, 'day').endOf('day').toDate(),
  }
}

import dayjs from 'dayjs'

import {
  formatDay, getCalendarType, getFieldsFormat, makeDate, parseValue,
} from 'src/components/DatePicker/utils'
import { getWeek, startOfWeek } from 'src/components/DatePicker/week'

// react-calendar ships only ES modules, which this Jest config doesn't transform
jest.mock('react-calendar/dist/shared/const.js', () => ({
  CALENDAR_TYPE_LOCALES: { gregory: ['en-US'] },
}))

const day = (date: Date) => dayjs(date).format('YYYY-MM-DD HH:mm')

describe('DatePicker utils', () => {
  describe('parseValue', () => {
    it('reads a day, a month and a year as local midnight', () => {
      expect(day(parseValue('2024-03-15'))).toBe('2024-03-15 00:00')
      expect(day(parseValue('2024-03'))).toBe('2024-03-01 00:00')
      expect(day(parseValue('2024'))).toBe('2024-01-01 00:00')
    })

    it('keeps the years before 100, which dayjs reads as 1900 to 1999', () => {
      expect(parseValue('0002-03-15').getFullYear()).toBe(2)
      expect(parseValue('0099').getFullYear()).toBe(99)
    })

    it('leaves other strings to dayjs', () => {
      expect(day(parseValue('2024-03-15T10:30'))).toBe('2024-03-15 10:30')
    })
  })

  it('makes a date in any year', () => {
    expect(makeDate(20, 5, 1).getFullYear()).toBe(20)
    expect(day(makeDate(2024))).toBe('2024-01-01 00:00')
  })

  it('leaves the day out of a month\'s format, and the month too out of a year\'s', () => {
    expect(getFieldsFormat('day', 'dd/MM/y')).toBe('dd/MM/y')
    expect(getFieldsFormat('week', 'dd/MM/y')).toBe('dd/MM/y')
    expect(getFieldsFormat('month', 'dd/MM/y')).toBe('MM/y')
    expect(getFieldsFormat('month', 'y-MM-dd')).toBe('y-MM')
    expect(getFieldsFormat('month', 'MM/dd/y')).toBe('MM/y')
    expect(getFieldsFormat('year', 'dd/MM/y')).toBe('y')
    expect(getFieldsFormat('year', 'y-MM-dd')).toBe('y')
    expect(getFieldsFormat('month')).toBeUndefined()
  })

  it('formats a day in the locale, or with the format\'s tokens', () => {
    const date = new Date(2024, 2, 5)
    expect(formatDay(date, 'pt-PT')).toBe('05/03/2024')
    expect(formatDay(date, 'en-US')).toBe('3/5/2024')
    expect(formatDay(date, 'en-US', 'y-MM-dd')).toBe('2024-03-05')
    expect(formatDay(date, 'en-US', 'd/M/y')).toBe('5/3/2024')
    expect(formatDay(date, 'en-US', 'dd MMM y')).toBe('05 Mar 2024')
  })

  it('picks the calendar type react-calendar picks for a locale', () => {
    expect(getCalendarType('en-US')).toBe('gregory')
    expect(getCalendarType('pt-PT')).toBe('iso8601')
  })
})

describe('DatePicker weeks', () => {
  it('starts a week on the calendar type\'s first day', () => {
    // 2024-03-15 is a Friday
    const friday = new Date(2024, 2, 15, 13, 45)
    expect(day(startOfWeek(friday, 'gregory').toDate())).toBe('2024-03-10 00:00')
    expect(day(startOfWeek(friday, 'iso8601').toDate())).toBe('2024-03-11 00:00')
    expect(day(startOfWeek(friday, 'islamic').toDate())).toBe('2024-03-09 00:00')
  })

  it('gives a week\'s number, year, first day and last moment', () => {
    const week = getWeek(new Date(2026, 11, 9), 'iso8601')

    expect(week).toMatchObject({ number: 50, year: 2026 })
    expect([day(week.start), dayjs(week.end).format('YYYY-MM-DD HH:mm:ss.SSS')])
      .toEqual(['2026-12-07 00:00', '2026-12-13 23:59:59.999'])
  })

  it('counts the weeks near New Year in the year the calendar counts them in', () => {
    const weekOf = (date: Date, calendarType: 'iso8601' | 'gregory') => {
      const { number, year } = getWeek(date, calendarType)
      return `${number}/${year}`
    }

    // ISO 8601: week 1 has January 4th, so the days before it end the previous year's weeks
    expect(weekOf(new Date(2026, 11, 30), 'iso8601')).toBe('53/2026')
    expect(weekOf(new Date(2021, 0, 1), 'iso8601')).toBe('53/2020')
    expect(weekOf(new Date(2021, 0, 4), 'iso8601')).toBe('1/2021')
    // US: week 1 has January 1st, so it can start in December
    expect(weekOf(new Date(2026, 11, 30), 'gregory')).toBe('1/2027')
    expect(weekOf(new Date(2026, 11, 26), 'gregory')).toBe('52/2026')
  })

  it('counts the weeks of the years before 100', () => {
    // 0050-06-15 is a Wednesday
    const week = getWeek(makeDate(50, 5, 15), 'iso8601')

    expect(week).toMatchObject({ number: 24, year: 50 })
    expect(day(week.start)).toBe('0050-06-13 00:00')
  })
})

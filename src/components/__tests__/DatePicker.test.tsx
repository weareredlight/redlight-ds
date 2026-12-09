import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import dayjs from 'dayjs'
import { createRef, useState } from 'react'

import type { MouseEvent } from 'react'
import type { CalendarProps } from 'react-calendar'
import type { DatePickerProps } from 'react-date-picker'

import DatePicker from 'src/components/DatePicker'

// react-date-picker and react-calendar ship only ES modules, which this Jest config doesn't
// transform. The mocks record the props our wrapper passes, so we can test how it maps them
const mockDateInput = jest.fn((_props: DatePickerProps) => null)
jest.mock('react-date-picker', () => ({
  DatePicker: (props: DatePickerProps) => mockDateInput(props),
}))

const mockCalendar = jest.fn((_props: CalendarProps) => null)
jest.mock('react-calendar', () => ({
  __esModule: true,
  default: (props: CalendarProps) => mockCalendar(props),
}))
// The locales whose week doesn't start on Monday, which DatePicker reads from react-calendar
jest.mock('react-calendar/dist/shared/const.js', () => ({
  CALENDAR_TYPE_LOCALES: { gregory: ['en-US'] },
}))

const dateInputProps = () => mockDateInput.mock.lastCall![0]
const calendarProps = () => mockCalendar.mock.lastCall![0]
const clickEvent = {} as MouseEvent<HTMLButtonElement>

const openCalendar = async (name = 'Open calendar') => {
  const user = userEvent.setup()
  await user.click(screen.getByRole('button', { name }))
  return user
}

describe('DatePicker', () => {
  beforeEach(() => {
    mockDateInput.mockClear()
    mockCalendar.mockClear()
  })

  it('shows its label and gives the value to the date fields', () => {
    render(<DatePicker name='startDate' label='Start date' value='2024-03-15' onChange={jest.fn()} />)

    expect(screen.getByText('Start date')).toBeInTheDocument()
    expect(dateInputProps().name).toBe('startDate')
  })

  it('gives the date fields the same day in any timezone', () => {
    render(<DatePicker name='startDate' value='2024-03-15' onChange={jest.fn()} />)

    // Read as UTC, a 'YYYY-MM-DD' string is the previous day west of UTC (TZ=America/New_York)
    const value = dateInputProps().value as Date
    expect([value.getFullYear(), value.getMonth(), value.getDate()]).toEqual([2024, 2, 15])
  })

  it('gives each date field and the calendar button an accessible name that includes the label', () => {
    render(<DatePicker name='startDate' label='Start date' onChange={jest.fn()} />)

    expect(dateInputProps()).toMatchObject({
      dayAriaLabel: 'Start date, day',
      monthAriaLabel: 'Start date, month',
      yearAriaLabel: 'Start date, year',
    })
    expect(screen.getByRole('button', { name: 'Start date, open calendar' })).toBeInTheDocument()
  })

  it('reports a typed date as a YYYY-MM-DD string', () => {
    const onChange = jest.fn()
    render(<DatePicker name='startDate' onChange={onChange} />)

    // The fields give local midnight, so this is the same day in any timezone
    act(() => dateInputProps().onChange!(new Date(2024, 2, 15)))

    expect(onChange).toHaveBeenCalledWith('2024-03-15')
  })

  it('keeps a year typed digit by digit, which passes through the years 2, 20 and 202', () => {
    // The parent gives back each value it gets, like a controlled form
    const Controlled = ({ onChange }: { onChange: (value: string) => void }) => {
      const [value, setValue] = useState('')
      return <DatePicker name='birthday' value={value} onChange={next => { setValue(next); onChange(next) }} />
    }
    const onChange = jest.fn()
    render(<Controlled onChange={onChange} />)

    const typedYear = () => (dateInputProps().value as Date).getFullYear()
    const years = [2, 20, 202, 2024]
    years.forEach(year => {
      const typed = new Date(2000, 2, 15)
      typed.setFullYear(year)
      act(() => dateInputProps().onChange!(typed))
      // Read with new Date(y, m, d) or dayjs, the years 0 to 99 are 1900 to 1999: 2 became 1902
      expect(typedYear()).toBe(year)
    })

    expect(onChange.mock.calls.map(([value]) => value))
      .toEqual(['0002-03-15', '0020-03-15', '0202-03-15', '2024-03-15'])
  })

  it('reads the years before 100 in every mode', async () => {
    const { rerender } = render(<DatePicker name='date' value='0002-03-15' onChange={jest.fn()} />)
    expect(dayjs(dateInputProps().value as Date).format('YYYY-MM-DD')).toBe('0002-03-15')

    rerender(<DatePicker name='date' mode='month' value='0020-03' onChange={jest.fn()} />)
    expect(dayjs(dateInputProps().value as Date).format('YYYY-MM-DD')).toBe('0020-03-01')

    rerender(<DatePicker name='date' mode='year' value='0099' onChange={jest.fn()} />)
    expect(dayjs(dateInputProps().value as Date).format('YYYY-MM-DD')).toBe('0099-01-01')

    rerender(
      <DatePicker
        name='date'
        label='Week'
        mode='week'
        value='0050-06-15'
        locale='pt-PT'
        formatWeek={({ number, year, start }) => `${number}/${year} ${dayjs(start).format('YYYY-MM-DD')}`}
        onChange={jest.fn()}
      />,
    )
    expect(screen.getByRole('textbox', { name: 'Week' })).toHaveValue('24/50 0050-06-13')
  })

  it('reports an empty string when the typed date is cleared', () => {
    const onChange = jest.fn()
    render(<DatePicker name='startDate' value='2024-03-15' onChange={onChange} />)

    act(() => dateInputProps().onChange!(null))

    expect(onChange).toHaveBeenCalledWith('')
  })

  it('hides the calendar until its button is clicked', async () => {
    render(<DatePicker name='startDate' value='2024-03-15' onChange={jest.fn()} />)

    expect(mockCalendar).not.toHaveBeenCalled()

    await openCalendar()

    const value = calendarProps().value as Date
    expect([value.getFullYear(), value.getMonth(), value.getDate()]).toEqual([2024, 2, 15])
  })

  it('reports a picked date and closes the calendar', async () => {
    const onChange = jest.fn()
    render(<DatePicker name='startDate' onChange={onChange} />)
    await openCalendar()

    act(() => calendarProps().onChange!(new Date(2024, 2, 15), clickEvent))

    expect(onChange).toHaveBeenCalledWith('2024-03-15')
    expect(screen.queryByRole('button', { name: 'Today' })).not.toBeInTheDocument()
  })

  it('picks today from the footer', async () => {
    const onChange = jest.fn()
    render(<DatePicker name='startDate' onChange={onChange} />)
    const user = await openCalendar()

    await user.click(screen.getByRole('button', { name: 'Today' }))

    expect(onChange).toHaveBeenCalledWith(dayjs().format('YYYY-MM-DD'))
    expect(screen.queryByRole('button', { name: 'Today' })).not.toBeInTheDocument()
  })

  it('clears the date from the footer', async () => {
    const onChange = jest.fn()
    render(<DatePicker name='startDate' value='2024-03-15' onChange={onChange} />)
    const user = await openCalendar()

    await user.click(screen.getByRole('button', { name: 'Clear' }))

    expect(onChange).toHaveBeenCalledWith('')
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument()
  })

  it('disables the footer clear button when there is no date', async () => {
    render(<DatePicker name='startDate' onChange={jest.fn()} />)
    await openCalendar()

    expect(screen.getByRole('button', { name: 'Clear' })).toBeDisabled()
  })

  it('gives the fields the locale, the browser\'s by default', () => {
    const { rerender } = render(<DatePicker name='startDate' onChange={jest.fn()} />)
    expect(dateInputProps().locale).toBe(navigator.language)

    rerender(<DatePicker name='startDate' locale='pt-PT' onChange={jest.fn()} />)
    expect(dateInputProps().locale).toBe('pt-PT')
  })

  it('shows the month and weekday names in English, whatever the locale', async () => {
    render(<DatePicker name='startDate' locale='pt-PT' onChange={jest.fn()} />)
    await openCalendar()

    const { locale, formatMonthYear, formatShortWeekday } = calendarProps()
    expect(locale).toBe('en-US')
    expect(formatMonthYear!('en-US', new Date(2024, 2, 15))).toBe('March 2024')
    expect(formatShortWeekday!('en-US', new Date(2024, 2, 11))).toBe('Mon')
    // Still the locale's first day of the week
    expect(calendarProps().calendarType).toBe('iso8601')
  })

  it('shows the names in the locale\'s language when localized, with 3-letter weekdays', async () => {
    render(<DatePicker name='startDate' locale='pt-PT' localizeNames onChange={jest.fn()} />)
    await openCalendar()

    const { locale, formatMonthYear, formatShortWeekday } = calendarProps()
    expect(locale).toBe('pt-PT')
    expect(formatMonthYear!('pt-PT', new Date(2024, 2, 15))).toBe('março de 2024')
    // pt-PT's short weekday is the whole "segunda"
    expect(formatShortWeekday!('pt-PT', new Date(2024, 2, 11))).toBe('seg')
  })

  it('gives the fields the format', () => {
    render(<DatePicker name='startDate' format='dd/MM/y' onChange={jest.fn()} />)

    expect(dateInputProps().format).toBe('dd/MM/y')
  })

  it('starts the week on the locale\'s first day', async () => {
    const { unmount } = render(<DatePicker name='startDate' locale='en-US' onChange={jest.fn()} />)
    await openCalendar()
    expect(calendarProps().calendarType).toBe('gregory')
    unmount()

    render(<DatePicker name='startDate' locale='pt-PT' onChange={jest.fn()} />)
    await openCalendar()
    expect(calendarProps().calendarType).toBe('iso8601')
  })

  it('shows the error message', () => {
    render(<DatePicker name='startDate' error='Pick a date' onChange={jest.fn()} />)

    expect(screen.getByText('Pick a date')).toBeInTheDocument()
  })

  it('disables the date fields and the calendar button when disabled', () => {
    render(<DatePicker name='startDate' disabled onChange={jest.fn()} />)

    expect(dateInputProps().disabled).toBe(true)
    expect(screen.getByRole('button', { name: 'Open calendar' })).toBeDisabled()
  })

  describe('picking a week', () => {
    const calendarWeek = () => (calendarProps().value as Date[])
      .map(day => dayjs(day).format('YYYY-MM-DD HH:mm'))

    it('selects every day of the value\'s week, as the locale counts it', async () => {
      // 2024-03-15 is a Friday. Its week is Sunday 10 to Saturday 16 in en-US,
      // and Monday 11 to Sunday 17 in pt-PT
      const { unmount } = render(
        <DatePicker name='week' mode='week' value='2024-03-15' locale='en-US' onChange={jest.fn()} />,
      )
      await openCalendar()
      expect(calendarWeek()).toEqual(['2024-03-10 00:00', '2024-03-16 23:59'])
      unmount()

      render(<DatePicker name='week' mode='week' value='2024-03-15' locale='pt-PT' onChange={jest.fn()} />)
      await openCalendar()
      expect(calendarWeek()).toEqual(['2024-03-11 00:00', '2024-03-17 23:59'])
    })

    it('selects no week when there is no value', async () => {
      render(<DatePicker name='week' mode='week' onChange={jest.fn()} />)
      await openCalendar()

      expect(calendarProps().value).toBeNull()
    })

    it('reports the first day of a picked week and closes the calendar', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='week' mode='week' locale='pt-PT' onChange={onChange} />)
      await openCalendar()

      act(() => calendarProps().onChange!(new Date(2024, 2, 15), clickEvent))

      expect(onChange).toHaveBeenCalledWith('2024-03-11')
      expect(screen.queryByRole('button', { name: 'This week' })).not.toBeInTheDocument()
    })

    it('shows the week numbers, and picks a week from its number', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='week' mode='week' locale='pt-PT' onChange={onChange} />)
      await openCalendar()

      expect(calendarProps().showWeekNumbers).toBe(true)
      act(() => calendarProps().onClickWeekNumber!(11, new Date(2024, 2, 11), clickEvent))

      expect(onChange).toHaveBeenCalledWith('2024-03-11')
    })

    it('picks this week from the footer', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='week' mode='week' locale='pt-PT' onChange={onChange} />)
      const user = await openCalendar()

      await user.click(screen.getByRole('button', { name: 'This week' }))

      const monday = dayjs().subtract((dayjs().day() + 6) % 7, 'day')
      expect(onChange).toHaveBeenCalledWith(monday.format('YYYY-MM-DD'))
    })

    it('shows the week in a read-only field and submits its first day', () => {
      const { container } = render(
        <DatePicker name='week' label='Week' mode='week' value='2024-03-15' locale='pt-PT' onChange={jest.fn()} />,
      )

      const field = screen.getByRole('textbox', { name: 'Week' })
      expect(field).toHaveValue('11/03/2024 – 17/03/2024')
      expect(field).toHaveAttribute('readonly')
      expect(mockDateInput).not.toHaveBeenCalled()
      expect(container.querySelector('input[type="hidden"]')).toHaveAttribute('value', '2024-03-11')
    })

    it('shows the week in the given format', () => {
      render(
        <DatePicker name='week' label='Week' mode='week' value='2024-03-15' locale='pt-PT' format='y-MM-dd' onChange={jest.fn()} />,
      )

      expect(screen.getByRole('textbox', { name: 'Week' })).toHaveValue('2024-03-11 – 2024-03-17')
    })

    it('shows the week as formatWeek gives it, with the number the calendar shows', () => {
      const formatWeek = jest.fn(({ number, year }) => `Week ${number} - ${year}`)
      render(
        <DatePicker name='week' label='Week' mode='week' value='2026-12-09' locale='pt-PT' formatWeek={formatWeek} onChange={jest.fn()} />,
      )

      expect(screen.getByRole('textbox', { name: 'Week' })).toHaveValue('Week 50 - 2026')
      const { start, end } = formatWeek.mock.lastCall![0]
      expect([start, end].map(day => dayjs(day).format('YYYY-MM-DD'))).toEqual(['2026-12-07', '2026-12-13'])
    })

    it('opens the calendar from the field with the keyboard', async () => {
      render(<DatePicker name='week' label='Week' mode='week' onChange={jest.fn()} />)
      const user = userEvent.setup()

      await user.click(screen.getByRole('textbox', { name: 'Week' }))
      await user.keyboard('{Enter}')

      expect(mockCalendar).toHaveBeenCalled()
    })

    it('is still picked with the deprecated isWeekSelector', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='week' isWeekSelector locale='pt-PT' onChange={onChange} />)
      await openCalendar()

      act(() => calendarProps().onChange!(new Date(2024, 2, 15), clickEvent))

      expect(onChange).toHaveBeenCalledWith('2024-03-11')
    })
  })

  describe('picking a month', () => {
    it('shows only the month and year fields, and the months in the calendar', async () => {
      render(<DatePicker name='month' label='Month' mode='month' onChange={jest.fn()} />)
      await openCalendar('Month, open calendar')

      expect(dateInputProps().maxDetail).toBe('year')
      expect(calendarProps().maxDetail).toBe('year')
      expect(calendarProps().showWeekNumbers).toBe(false)
    })

    it('reads a YYYY-MM value as that month in any timezone', () => {
      render(<DatePicker name='month' mode='month' value='2024-03' onChange={jest.fn()} />)

      const value = dateInputProps().value as Date
      expect([value.getFullYear(), value.getMonth(), value.getDate()]).toEqual([2024, 2, 1])
    })

    it('reports a typed or picked month as a YYYY-MM string', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='month' mode='month' onChange={onChange} />)

      act(() => dateInputProps().onChange!(new Date(2024, 2, 1)))
      expect(onChange).toHaveBeenLastCalledWith('2024-03')

      await openCalendar()
      act(() => calendarProps().onChange!(new Date(2024, 10, 1), clickEvent))
      expect(onChange).toHaveBeenLastCalledWith('2024-11')
    })

    it('picks this month from the footer', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='month' mode='month' onChange={onChange} />)
      const user = await openCalendar()

      await user.click(screen.getByRole('button', { name: 'This month' }))

      expect(onChange).toHaveBeenCalledWith(dayjs().format('YYYY-MM'))
    })

    it('leaves the day out of the given format', () => {
      const { rerender } = render(<DatePicker name='month' mode='month' format='dd/MM/y' onChange={jest.fn()} />)
      expect(dateInputProps().format).toBe('MM/y')

      rerender(<DatePicker name='month' mode='month' format='y-MM-dd' onChange={jest.fn()} />)
      expect(dateInputProps().format).toBe('y-MM')
    })
  })

  describe('picking a year', () => {
    it('shows only the year field, and the years in the calendar', async () => {
      render(<DatePicker name='year' mode='year' format='dd/MM/y' onChange={jest.fn()} />)
      await openCalendar()

      expect(dateInputProps().maxDetail).toBe('decade')
      expect(dateInputProps().format).toBe('y')
      expect(calendarProps().maxDetail).toBe('decade')
    })

    it('reports a typed or picked year as a YYYY string', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='year' mode='year' value='2024' onChange={onChange} />)

      const value = dateInputProps().value as Date
      expect([value.getFullYear(), value.getMonth(), value.getDate()]).toEqual([2024, 0, 1])

      act(() => dateInputProps().onChange!(new Date(2025, 0, 1)))
      expect(onChange).toHaveBeenLastCalledWith('2025')

      const user = await openCalendar()
      await user.click(screen.getByRole('button', { name: 'This year' }))
      expect(onChange).toHaveBeenLastCalledWith(dayjs().format('YYYY'))
    })
  })

  describe('with the inputs the library renders', () => {
    beforeEach(() => {
      mockDateInput.mockImplementation((() => (
        <>
          <input data-input='true' aria-label='Day' />
          <input data-input='true' aria-label='Month' />
        </>
      )) as unknown as () => null)
    })

    afterEach(() => {
      mockDateInput.mockImplementation(() => null)
    })

    it('forwards the ref to the first input', () => {
      const ref = createRef<HTMLInputElement>()
      render(<DatePicker ref={ref} name='birthday' label='Birthday' onChange={jest.fn()} />)

      expect(ref.current).toBe(screen.getByRole('textbox', { name: 'Day' }))
    })

    it('marks every input invalid and described by the error, until the error is gone', () => {
      const { rerender } = render(
        <DatePicker name='birthday' label='Birthday' error='Invalid date' onChange={jest.fn()} />,
      )

      screen.getAllByRole('textbox').forEach(input => {
        expect(input).toBeInvalid()
        expect(input).toHaveAccessibleDescription('Invalid date')
      })

      rerender(<DatePicker name='birthday' label='Birthday' onChange={jest.fn()} />)

      screen.getAllByRole('textbox').forEach(input => {
        expect(input).not.toBeInvalid()
        expect(input).not.toHaveAttribute('aria-describedby')
      })
    })
  })
})

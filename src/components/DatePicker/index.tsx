import * as Popover from '@radix-ui/react-popover'
import dayjs from 'dayjs'
import { CalendarDaysIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import React, {
  useEffect, useImperativeHandle, useRef, useState,
} from 'react'
import Calendar from 'react-calendar'
import * as DateInput from 'react-date-picker'

import type { DatePickerProps } from './types'

import Button from 'src/components/Button'
import Label from 'src/components/shared/Label'
import Text from 'src/components/Text'
import { ICON_SIZE } from 'src/constants'
import { useField } from 'src/hooks'
import {
  cx, getPickerInputs, resolveLocale, setPickerInputsAria,
} from 'src/utils'

import styles from './styles.module.scss'
import {
  formatShortWeekday,
  getCalendarType,
  getFieldsFormat,
  MAX_DETAILS,
  parseValue,
  TODAY_LABELS,
  VALUE_FORMATS,
} from './utils'
import { getWeek, startOfWeek } from './week'
import WeekField from './WeekField'

import 'react-date-picker/dist/DatePicker.css'

export type { DatePickerMode, DatePickerProps, DatePickerWeek } from './types'

const DatePicker = React.forwardRef(({
  name,
  label,
  error,
  value,
  onChange,
  mode: modeProp,
  isWeekSelector = false,
  formatWeek,
  locale: localeProp,
  localizeNames = false,
  format,
  disabled = false,
  fullWidth = false,
  className,
  style,
}: DatePickerProps, ref: React.Ref<HTMLInputElement>) => {
  const [isOpen, setIsOpen] = useState(false)
  const fieldRef = useRef<HTMLDivElement>(null)
  const { errorId, ariaProps } = useField(name, Boolean(error), Boolean(error))

  useImperativeHandle(ref, () => getPickerInputs(fieldRef.current)[0])
  // After every render, since the library can render its inputs again (e.g. a new format)
  useEffect(() => setPickerInputsAria(fieldRef.current, ariaProps))

  const mode = modeProp ?? (isWeekSelector ? 'week' : 'day')
  const locale = resolveLocale(localeProp)
  // The fields are numbers, so they follow the locale. The names are in English unless asked
  const namesLocale = localizeNames ? locale : 'en-US'
  const calendarType = getCalendarType(locale)

  const date = value ? parseValue(value) : null
  const week = mode === 'week' && date ? getWeek(date, calendarType) : null

  const change = (next: Date | null) => {
    const day = next && mode === 'week' ? startOfWeek(next, calendarType) : dayjs(next)
    onChange(next ? day.format(VALUE_FORMATS[mode]) : '')
  }

  const select = (next: Date | null) => {
    change(next)
    setIsOpen(false)
  }

  return (
    <div
      className={cx(
        styles.datePicker,
        error && styles.hasError,
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        className,
      )}
      style={style}
    >
      {label && <Label id={name} label={label} />}
      <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
        {/* The calendar lines up with the whole field, not only with its button */}
        <Popover.Anchor asChild>
          <div ref={fieldRef} className={cx(styles.field, isOpen && styles.isOpen)}>
            {mode === 'week' ? (
              <WeekField
                name={name}
                label={label}
                week={week}
                formatWeek={formatWeek}
                locale={locale}
                format={format}
                disabled={disabled}
                onOpen={() => setIsOpen(true)}
              />
            ) : (
              <DateInput.DatePicker
                name={name}
                onChange={next => change(next as Date | null)}
                value={date}
                disabled={disabled}
                // The date is split into day, month and year fields. Each one has the field's label
                dayAriaLabel={label ? `${label}, day` : 'Day'}
                monthAriaLabel={label ? `${label}, month` : 'Month'}
                yearAriaLabel={label ? `${label}, year` : 'Year'}
                nativeInputAriaLabel={label}
                // The calendar is ours (below), so it can have a footer and render in a portal
                disableCalendar
                openCalendarOnFocus={false}
                clearIcon={null}
                locale={locale}
                format={getFieldsFormat(mode, format)}
                maxDetail={MAX_DETAILS[mode]}
              />
            )}
            <Popover.Trigger
              className={styles.fieldButton}
              aria-label={label ? `${label}, open calendar` : 'Open calendar'}
              disabled={disabled}
            >
              <CalendarDaysIcon size={ICON_SIZE} />
            </Popover.Trigger>
          </div>
        </Popover.Anchor>

        <Popover.Portal>
          <Popover.Content
            className={cx(styles.calendar, mode === 'week' && styles.weekMode)}
            align='start'
            sideOffset={4}
            collisionPadding={8}
            onOpenAutoFocus={event => {
              // Focus the selected day, or today when there's none, instead of the first button
              event.preventDefault()
              const content = event.currentTarget as HTMLElement
              const tile = content.querySelector<HTMLElement>('.react-calendar__tile--active')
                ?? content.querySelector<HTMLElement>('.react-calendar__tile--now')
              tile?.focus()
            }}
          >
            <Calendar
              // A week is a range, so all its days are selected
              value={week ? [week.start, week.end] : date}
              onChange={next => select(next as Date | null)}
              locale={namesLocale}
              // From the locale, not namesLocale: English names keep the locale's first weekday
              calendarType={calendarType}
              maxDetail={MAX_DETAILS[mode]}
              // A week is also picked from its number
              showWeekNumbers={mode === 'week'}
              onClickWeekNumber={(_, day) => select(day)}
              prevLabel={<ChevronLeftIcon size={ICON_SIZE} />}
              nextLabel={<ChevronRightIcon size={ICON_SIZE} />}
              prevAriaLabel='Previous'
              nextAriaLabel='Next'
              // Years are reached by clicking the month label, so the double arrows aren't needed
              prev2Label={null}
              next2Label={null}
              formatMonthYear={(_, day) => day.toLocaleDateString(namesLocale, {
                month: 'long',
                year: 'numeric',
              })}
              formatShortWeekday={(_, day) => formatShortWeekday(namesLocale, day)}
              formatMonth={(_, day) => day.toLocaleDateString(namesLocale, {
                month: 'long',
              })}
            />
            <div className={styles.footer}>
              <Button
                variant='textOnly'
                className={styles.footerButton}
                disabled={!value}
                onClick={() => select(null)}
              >
                Clear
              </Button>
              <Button
                variant='secondary'
                className={styles.footerButton}
                onClick={() => select(new Date())}
              >
                {TODAY_LABELS[mode]}
              </Button>
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>

      {error && (
        <Text id={errorId} color='danger' variant='microCopy'>
          {String(error)}
        </Text>
      )}
    </div>
  )
})

export default DatePicker

import { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'
import { fn } from 'storybook/test'

import DatePicker, { DatePickerProps } from 'src/components/DatePicker'
import { figmaDesign } from 'src/stories/figma'

const today = new Date().toISOString().split('T')[0]

// Keeps the selected date, so the picker can be used and the "value" control still works
const Template = (args: DatePickerProps) => {
  const [date, setDate] = useState(args.value)
  useEffect(() => setDate(args.value), [args.value])

  return (
    <DatePicker
      {...args}
      value={date}
      onChange={value => {
        setDate(value)
        args.onChange(value)
      }}
    />
  )
}

const meta = {
  title: 'Components/Data Input/Date Picker',
  component: DatePicker,
  render: Template,
  decorators: [
    Story => (
      <div id='date-picker-wrapper' style={{ minHeight: '275px' }}>
        {Story()}
      </div>
    ),
  ],
  parameters: {
    design: figmaDesign('7307:1038'),
    docs: {
      source: {
        excludeDecorators: true,
      },
      description: {
        component: 'Date Picker is a component that allows users to select a day, a week, a month or a year from a calendar.'
      },
    },
  },
  args: {
    name: 'date-picker',
    label: 'Select a date',
    value: today,
    onChange: fn(),
  },
  argTypes: {
    mode: {
      control: 'inline-radio',
      options: ['day', 'week', 'month', 'year'],
    },
    disabled: {
      control: 'boolean',
    },
    fullWidth: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof DatePicker>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: 'By default, the Date Picker component displays a text input field with a calendar icon. Clicking on the calendar icon opens a calendar for selecting a date. Its footer clears the date or picks today.',
      },
    },
  }
}

export const CustomLocale: Story = {
  args: {
    locale: 'pt-PT',
  },
  parameters: {
    docs: {
      description: {
        story: 'The field order and separators and the first day of the week follow the browser\'s locale. Set the `locale` prop to use another one. The month and weekday names stay in English, and the value is always `YYYY-MM-DD`.',
      },
    },
  },
}

export const LocalizedNames: Story = {
  args: {
    locale: 'pt-PT',
    localizeNames: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'With `localizeNames`, the month and weekday names are in the locale\'s language. Weekdays are cut to 3 letters, e.g. `seg`.',
      },
    },
  },
}

export const CustomFormat: Story = {
  args: {
    format: 'y-MM-dd',
  },
  parameters: {
    docs: {
      description: {
        story: 'The `format` prop overrides the locale\'s field order, with the Unicode tokens `d`, `dd`, `M`, `MM` and `y`.',
      },
    },
  },
}

export const WeekSelector: Story = {
  args: {
    label: 'Select a week',
    mode: 'week',
  },
  parameters: {
    docs: {
      description: {
        story: 'With `mode=\'week\'`, the calendar picks a whole week: pointing at a day shows its week, and a week can also be picked from its number. The week starts on the locale\'s first day, the field shows its first and last days, and the value is the first day as `YYYY-MM-DD`. A value on any day of the week selects that week.',
      },
    },
  },
}

export const CustomWeekFormat: Story = {
  args: {
    label: 'Select a week',
    mode: 'week',
    formatWeek: ({ number, year }) => `Week ${number} - ${year}`,
  },
  parameters: {
    docs: {
      description: {
        story: '`formatWeek` sets the text the field shows for a week. It gets the week\'s `number`, as the calendar shows it, the `year` it is counted in, and its `start` and `end` days. The value stays the first day as `YYYY-MM-DD`.',
      },
      // Storybook shows a function prop as `() => {}`, so the example is written out
      source: {
        code: `const [week, setWeek] = useState('2026-12-07')

<DatePicker
  name='week'
  label='Select a week'
  mode='week'
  value={week}
  onChange={setWeek}
  formatWeek={({ number, year }) => \`Week \${number} - \${year}\`}
/>`,
      },
    },
  },
}

export const MonthSelector: Story = {
  args: {
    label: 'Select a month',
    mode: 'month',
    value: today.slice(0, 7),
  },
  parameters: {
    docs: {
      description: {
        story: 'With `mode=\'month\'`, the field has only the month and the year, the calendar opens on the months, and the value is `YYYY-MM`.',
      },
    },
  },
}

export const YearSelector: Story = {
  args: {
    label: 'Select a year',
    mode: 'year',
    value: today.slice(0, 4),
  },
  parameters: {
    docs: {
      description: {
        story: 'With `mode=\'year\'`, the field has only the year, the calendar opens on the years, and the value is `YYYY`.',
      },
    },
  },
}

export const WithError: Story = {
  args: {
    error: 'Invalid date format',
  },
  parameters: {
    docs: {
      description: {
        story: 'You can display an error message by setting the `error` prop to a string.',
      },
    },
  }
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'A disabled Date Picker cannot be opened or edited.',
      },
    },
  }
}

export const FullWidth: Story = {
  args: {
    fullWidth: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'The Date Picker can occupy the full width of the parent container.',
      },
    },
  }
}

import { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useState } from 'react'
import { fn } from 'storybook/test'

import type { TimePickerProps } from 'src/components/TimePicker'

import TimePicker, { PickerTypes } from 'src/components/TimePicker'
import { figmaDesign } from 'src/stories/figma'

// Current local time, as HH:mm
const now = new Date().toTimeString().slice(0, 5)

// Keeps the selected time, so the picker can be used and the "value" control still works
const Template = (args: TimePickerProps) => {
  const [time, setTime] = useState(args.value)
  useEffect(() => setTime(args.value), [args.value])

  return (
    <TimePicker
      {...args}
      value={time}
      onChange={value => {
        setTime(String(value))
        args.onChange(value)
      }}
    />
  )
}

const meta = {
  title: 'Components/Data Input/Time Picker',
  component: TimePicker,
  render: Template,
  parameters: {
    design: [
      figmaDesign('7316:416', 'Time'),
      figmaDesign('7316:467', 'Duration'),
    ],
    docs: {
      source: {
        excludeDecorators: true,
      },
      description: {
        component: 'Time Picker is a component that allows users to select time or duration.'
      },
    },
  },
  args: {
    name: 'time-picker',
    label: 'Select a time',
    value: now,
    onChange: fn(),
  },
  argTypes: {
    type: {
      control: 'radio',
      options: Object.values(PickerTypes),
    },
    fullWidth: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  }
} satisfies Meta<typeof TimePicker>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: 'By default, the Time Picker component displays a text input field with a clock icon. Clicking on the clock icon opens a list of hours and minutes for selecting a time. Its footer clears the time or picks the current one.',
      },
    },
  }
}

export const TwelveHours: Story = {
  name: '12 Hours',
  args: {
    locale: 'en-US',
  },
  parameters: {
    docs: {
      description: {
        story: 'The field and the list show 12 hours (4:00 PM) or 24 hours (16:00) as the browser\'s locale does. Set the `locale` prop to use another one. AM and PM stay in English unless `localizeNames` is set, and the value is always `HH:mm:ss` in 24 hours.',
      },
    },
  },
}

export const CustomFormat: Story = {
  args: {
    locale: 'en-US',
    format: 'HH:mm',
  },
  parameters: {
    docs: {
      description: {
        story: 'The `format` prop overrides the locale. Here `HH:mm` shows 24 hours in an `en-US` locale. Use `h` for 12 hours, with `a` for AM/PM.',
      },
    },
  },
}

export const Duration: Story = {
  args: {
    label: 'Select a duration',
    type: PickerTypes.DURATION,
    value: '01:00',
  },
  parameters: {
    docs: {
      description: {
        story: 'The Time Picker component can be set to display a duration picker instead of a time picker.',
      },
    },
  }
}

export const WithDescription: Story = {
  args: {
    description: 'Opening time of the store',
  },
  parameters: {
    docs: {
      description: {
        story: 'A description can be shown under the label.',
      },
    },
  }
}

export const WithError: Story = {
  args: {
    error: 'This field is required',
  },
  parameters: {
    docs: {
      description: {
        story: 'The Time Picker component can display an error message below the input field.',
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
        story: 'A disabled Time Picker cannot be edited.',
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
        story: 'The Time Picker can occupy the full width of the parent container.',
      },
    },
  }
}

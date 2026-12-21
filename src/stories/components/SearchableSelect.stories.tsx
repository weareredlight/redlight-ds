import { Meta, StoryObj } from '@storybook/react-vite'
import React, { useEffect, useState } from 'react'
import { fn } from 'storybook/test'

import Avatar from 'src/components/Avatar'
import SearchableSelect, { SearchableSelectProps } from 'src/components/SearchableSelect'
import { figmaDesign } from 'src/stories/figma'

const mockOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
  { value: 'option5', label: 'Option 5' },
]

// The stories' args: one shape for both modes, so the "isMulti" control can be switched in a story
type StoryArgs = Omit<SearchableSelectProps, 'isMulti' | 'value' | 'onChange' | 'hasPills'> & {
  isMulti?: boolean
  value: string | string[] | null
  onChange: (value: string | string[] | null) => void
  hasPills?: boolean
}

// One value or several, following isMulti
const toValue = (value: StoryArgs['value'], isMulti?: boolean) => {
  if (isMulti) return Array.isArray(value) ? value : []
  return typeof value === 'string' ? value : null
}

// Keeps the selection, so the select can be used and the "value" control still works. With
// onCreateOption, it also adds the new item to the options and selects it, as an app would
const Template = ({
  isMulti, value: initialValue, onChange, hasPills, options, onCreateOption, ...args
}: StoryArgs) => {
  const [value, setValue] = useState(toValue(initialValue, isMulti))
  const [created, setCreated] = useState<typeof options>([])
  useEffect(() => setValue(toValue(initialValue, isMulti)), [initialValue, isMulti])
  const handleChange = (newValue: string | string[] | null) => {
    setValue(newValue)
    onChange(newValue)
  }
  const handleCreate = onCreateOption && ((inputValue: string) => {
    const item = { value: inputValue.toLowerCase().replace(/\s+/g, '-'), label: inputValue }
    setCreated(current => [...current, item])
    handleChange(isMulti ? [...toValue(value, true) as string[], item.value] : item.value)
    onCreateOption(inputValue)
  })
  const allOptions = [...options, ...created]

  return isMulti ? (
    <SearchableSelect
      {...args}
      options={allOptions}
      onCreateOption={handleCreate}
      isMulti
      hasPills={hasPills}
      value={Array.isArray(value) ? value : []}
      onChange={handleChange}
    />
  ) : (
    <SearchableSelect
      {...args}
      options={allOptions}
      onCreateOption={handleCreate}
      value={typeof value === 'string' ? value : null}
      onChange={handleChange}
    />
  )
}

const meta = {
  title: 'Components/Data Input/Searchable Select',
  // Cast to the stories' args; the docs still read the props from SearchableSelect
  component: SearchableSelect as React.ComponentType<StoryArgs>,
  render: Template,
  decorators: [
    Story => (
      <div style={{ minHeight: '240px' }}>
        {Story()}
      </div>
    ),
  ],
  parameters: {
    design: figmaDesign('2981:1574'),
    layout: 'centered',
    docs: {
      source: {
        excludeDecorators: true,
      },
      description: {
        component: 'SearchableSelect is a dropdown where users type to filter the options. It picks one option, or several with `isMulti`. For a short list with no search, use `Select`.'
      },
    },
  },
  args: {
    name: 'searchable-select',
    label: 'Pick an option',
    options: mockOptions,
    value: null,
    onChange: fn(),
    isMulti: false,
    state: 'null',
  },
  argTypes: {
    isMulti: {
      control: 'boolean',
    },
    hasPills: {
      control: 'boolean',
      if: { arg: 'isMulti' },
    },
    state: {
      control: 'radio',
      options: ['null', 'error', 'dirty', 'disabled'],
    },
    fullWidth: {
      control: 'boolean',
    },
  },
} satisfies Meta<StoryArgs>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: 'By default it picks one option. Type in the field to filter the options.'
      },
      source: {
        code: `
const myOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  ...
]

const [option, setOption] = useState<string | null>(null)

return (
  <SearchableSelect
    name='searchable-select'
    label='Pick an option'
    options={myOptions}
    value={option}
    onChange={setOption}
  />
)
`
      }
    },
  },
}

export const Multiple: Story = {
  args: {
    isMulti: true,
    label: 'Pick some options',
    value: ['option2'],
  },
  parameters: {
    docs: {
      description: {
        story: 'With `isMulti` it picks several options: the menu stays open and a counter shows how many are selected. `value` and `onChange` then use an array.'
      },
      source: {
        code: `
const [options, setOptions] = useState<string[]>(['option2'])

return (
  <SearchableSelect
    isMulti
    name='searchable-select'
    label='Pick some options'
    options={myOptions}
    value={options}
    onChange={setOptions}
  />
)
`
      }
    },
  },
}

export const CreateOption: Story = {
  args: {
    label: 'Pick or add a tag',
    onCreateOption: fn(),
  },
  parameters: {
    docs: {
      description: {
        story: 'With `onCreateOption`, users can add an item that isn\'t in the options: type something that matches no option and pick \'Add "…"\'. The component calls `onCreateOption` with the search, and the app adds the item to `options` and to `value`. Change the text with `createOptionLabel`. It works with `isMulti` too.'
      },
      source: {
        code: `
const [tags, setTags] = useState(myOptions)
const [tag, setTag] = useState<string | null>(null)

return (
  <SearchableSelect
    name='tag'
    label='Pick or add a tag'
    options={tags}
    value={tag}
    onChange={setTag}
    onCreateOption={label => {
      const value = label.toLowerCase()
      setTags([...tags, { value, label }])
      setTag(value)
    }}
  />
)
`
      }
    },
  },
}

export const WithPills: Story = {
  args: {
    isMulti: true,
    hasPills: true,
    label: 'Pick some options',
    value: ['option2', 'option4'],
  },
  parameters: {
    docs: {
      description: {
        story: 'With `isMulti`, `hasPills` shows the selected options as pills below the field, instead of the counter.'
      },
      source: {
        code: `
<SearchableSelect
  isMulti
  hasPills
  name='searchable-select'
  label='Pick some options'
  options={myOptions}
  value={options}
  onChange={setOptions}
/>
`
      }
    },
  },
}

const people = [
  { value: 'ana', label: 'Ana Silva' },
  { value: 'joao', label: 'João Costa' },
  { value: 'rita', label: 'Rita Matos' },
  { value: 'tiago', label: 'Tiago Ferreira' },
]
const photos: Record<string, string> = {
  ana: 'https://picsum.photos/id/64/80/80',
  joao: 'https://picsum.photos/id/91/80/80',
}

export const WithAvatars: Story = {
  args: {
    label: 'Assignee',
    placeholder: 'Search a person...',
    options: people,
    getPrefix: option => (
      <Avatar size='small' width='20px' name={option.label} url={photos[option.value]} />
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'Like in `Select`, `getPrefix` shows something before the label of each option: a small `Avatar` (`width=\'20px\'` fits it in the option) or an icon. It works with `isMulti` too.'
      },
      source: {
        code: `
<SearchableSelect
  name='assignee'
  label='Assignee'
  placeholder='Search a person...'
  options={people}
  value={assignee}
  onChange={setAssignee}
  getPrefix={option => (
    <Avatar size='small' width='20px' name={option.label} url={photos[option.value]} />
  )}
/>
`
      }
    },
  },
}

export const Placeholder: Story = {
  args: {
    placeholder: 'Search a country...',
  },
  parameters: {
    docs: {
      description: {
        story: 'The placeholder shows while nothing is selected. It is "Search..." by default.'
      },
    },
  },
}

export const Error: Story = {
  args: {
    state: 'error',
    errorMsg: 'Pick an option',
  },
  parameters: {
    docs: {
      description: {
        story: 'With `state="error"` the field turns red and shows the `errorMsg` below it.'
      },
    },
  },
}

export const Dirty: Story = {
  args: {
    state: 'dirty',
    value: 'option2',
  },
  parameters: {
    docs: {
      description: {
        story: 'The "dirty" state outlines the field in the accent color, for example to mark a value the user has changed.'
      },
    },
  },
}

export const Disabled: Story = {
  args: {
    state: 'disabled',
    value: 'option2',
  },
  parameters: {
    docs: {
      description: {
        story: 'With `state="disabled"` the selection cannot be changed.'
      },
    },
  },
}

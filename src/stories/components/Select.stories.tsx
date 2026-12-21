import { Meta, StoryObj } from '@storybook/react-vite'
import {
  BriefcaseIcon, CodeIcon, PaletteIcon, UserCheckIcon, UserIcon,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { fn } from 'storybook/test'

import type { ReactNode } from 'react'

import Avatar from 'src/components/Avatar'
import Select, { SelectProps } from 'src/components/Select'
import { figmaDesign } from 'src/stories/figma'

type Option = {
  value: string
  label: string
}

const mockOptions: Option[] = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
  { value: 'option5', label: 'Option 5' },
]

// Keeps the selected value, so the select can be used and the "value" control still works
const Template = (args: SelectProps<Option>) => {
  const [selectedVal, setSelectedVal] = useState(args.value)
  useEffect(() => setSelectedVal(args.value), [args.value])

  return (
    <Select
      {...args}
      value={selectedVal}
      onChange={e => {
        setSelectedVal(e.target.value)
        args.onChange(e)
      }}
    />
  )
}

const meta = {
  title: 'Components/Data Input/Select',
  component: Select<Option>,
  render: Template,
  parameters: {
    design: figmaDesign('1840:119290'),
    docs: {
      description: {
        component:
          'Select inputs present a list of options from which a user can select one option, or several. A selected option can represent a value in a form, or can be used as an action to filter or sort existing content.',
      },
    },
  },
  args: {
    id: 'select',
    name: 'select',
    label: 'This is the label',
    description: 'This is the description',
    placeholder: 'Please select an option',
    value: null,
    state: 'null',
    options: mockOptions,
    getLabel: option => option.label,
    getValue: option => option.value,
    onChange: fn(),
  },
  argTypes: {
    state: {
      control: 'radio',
      options: ['null', 'error', 'dirty', 'disabled'],
    },
    variant: {
      control: 'radio',
      options: ['null', 'simple'],
    },
    type: {
      control: 'radio',
      options: ['string', 'number'],
    },
    fullWidth: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Select<Option>>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: `
const myOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  ...
]

const [selectedVal, setSelectedVal] = useState(null)

return(
  <Select
    id='select'
    name='select'
    label='This is the label'
    description='This is the description'
    placeholder='Please select an option'
    onChange={e => setSelectedVal(e.target.value)}
    value={selectedVal}
    getLabel={option => option.label}
    getValue={option => option.value}
    options={myOptions}
  />
)
  `,
      },
    },
  },
}

export const Simple: Story = {
  args: {
    id: 'select-simple',
    label: 'Sort by',
    description: undefined,
    variant: 'simple',
  },
  parameters: {
    docs: {
      description: {
        story: 'Simple selects can be used to filter or sort inside settings or tables.',
      },
    },
  },
}

export const EmptyOption: Story = {
  args: {
    id: 'select-empty-option',
    value: 'option1',
    emptyOption: 'None',
  },
  parameters: {
    docs: {
      description: {
        story: 'Use "emptyOption" to add an option that clears the selection. Picking it sends `null` to `onChange`.',
      },
    },
  },
}

const optionIcons: Record<string, ReactNode> = {
  option1: <UserIcon />,
  option2: <UserCheckIcon />,
  option3: <BriefcaseIcon />,
  option4: <CodeIcon />,
  option5: <PaletteIcon />,
}

export const WithIcons: Story = {
  args: {
    id: 'select-with-icons',
    getPrefix: option => optionIcons[option.value],
  },
  parameters: {
    docs: {
      description: {
        story: 'Use `getPrefix` to show something before the label of each option in the list, like an icon (14px, as in Figma). The field shows only the label of the selected option.',
      },
      source: {
        code: `
const myOptions = [
  { value: 'user', label: 'User', icon: <UserIcon /> },
  { value: 'admin', label: 'Admin', icon: <UserCheckIcon /> },
]

<Select
  id='role'
  placeholder='Choose a role'
  options={myOptions}
  value={role}
  onChange={e => setRole(e.target.value)}
  getLabel={option => option.label}
  getValue={option => option.value}
  getPrefix={option => option.icon}
/>
`,
      },
    },
  },
}

const users = [
  { value: 'ana', label: 'Ana Silva', photo: 'https://picsum.photos/id/64/80/80' },
  { value: 'joao', label: 'João Costa', photo: 'https://picsum.photos/id/91/80/80' },
  { value: 'rita', label: 'Rita Matos' },
  { value: 'tiago', label: 'Tiago Ferreira' },
]

export const WithAvatars: Story = {
  args: {
    id: 'select-with-avatars',
    label: 'Assignee',
    description: undefined,
    placeholder: 'Choose a person',
    options: users,
    getPrefix: option => (
      <Avatar
        size='small'
        width='20px'
        name={option.label}
        url={users.find(user => user.value === option.value)?.photo}
      />
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'The prefix can also be a small `Avatar`, for a list of people: `width=\'20px\'` fits it in the option. Without a photo, it shows the initials.',
      },
      source: {
        code: `
<Select
  id='assignee'
  label='Assignee'
  placeholder='Choose a person'
  options={users}
  value={assignee}
  onChange={e => setAssignee(e.target.value)}
  getLabel={user => user.name}
  getValue={user => user.id}
  getPrefix={user => <Avatar size='small' width='20px' name={user.name} url={user.photo} />}
/>
`,
      },
    },
  },
}

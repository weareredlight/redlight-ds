import { Meta, StoryObj } from '@storybook/react-vite'
import { ChevronLeftIcon, ChevronRightIcon, PlusIcon } from 'lucide-react'

import Button from 'src/components/Button'
import Flex from 'src/elements/Flex'

const meta = {
  title: 'Components/General/Button',
  component: Button,
  parameters: {
    // The Button component set in Figma, shown in the Design tab (@storybook/addon-designs)
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/DnBNWstPfeVtmJNqI29ORj/Design-System?node-id=1840-117364',
    },
    docs: {
      description: {
        component: 'Buttons are clickable elements that are used to trigger actions. They communicate calls to action to the user and allow users to interact with pages in a variety of ways. Button labels express what action will occur when the user interacts with it.'
      },
    },
  },
  args: {
    children: 'Button',
    fullWidth: false,
    disabled: false,
    isLoading: false,
    iconComponent: undefined,
  },
  argTypes: {
    children: {
      control: 'text',
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'neutral', 'textOnly', 'danger', 'success'],
    },
    type: {
      control: 'radio',
      options: ['submit', 'button'],
    },
    size: {
      control: 'radio',
      options: ['small', 'normal', 'large']
    },
    onClick: {
      control: false,
    },
    // booleans
    disabled: {
      control: 'boolean',
    },
    isLoading: {
      control: 'boolean',
    },
    fullWidth: {
      control: 'boolean',
    },
    // icon
    iconComponent: {
      table: {
        disable: true,
      },
    },
    iconPosition: {
      if: { arg: 'iconComponent', exists: true },
      control: 'radio',
      options: ['left', 'right', 'iconOnly']
    },
  },
} satisfies Meta<typeof Button>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithIcon: Story = {
  args: {
    iconComponent: () => <ChevronRightIcon />,
    iconPosition: 'right'
  },
  parameters: {
    docs: {
      description: {
        story: 'The icon can be loaded as a custom component.'
      },
      source: {
        code: `
<Button
  iconComponent={() => <IconFromPackage />}
>
  Button
</Button>
  `
      }
    }
  }
}

export const WithIconLeft: Story = {
  args: {
    iconComponent: () => <ChevronLeftIcon />,
    iconPosition: 'left'
  },
  parameters: {
    docs: {
      description: {
        story: 'You can change the position of the icon.'
      },
      source: {
        code: `
<Button
  iconComponent={() => <IconFromPackage />}
  iconPosition='left'
>
  Button
</Button>
  `
      }
    }
  }
}

export const WithIconOnly: Story = {
  args: {
    iconComponent: () => <PlusIcon />,
    iconPosition: 'iconOnly'
  },
  parameters: {
    docs: {
      description: {
        story: 'You can have just the icon.'
      },
      source: {
        code: `
<Button
  iconComponent={() => <IconFromPackage />}
  iconPosition='iconOnly'
/>
  `
      }
    }
  }
}

export const FullWidth: Story = {
  args: {
    fullWidth: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'The button can occupy the full width of the parent container.'
      },
      source: {
        code: `
<Button
  fullWidth
>
  Button
</Button>
  `
      }
    }
  }
}

export const Loading: Story = {
  args: {
    isLoading: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows a spinning icon next to the content while an action is in progress.'
      },
      source: {
        code: `
<Button
  isLoading={isSubmitting}
>
  Button
</Button>
  `
      }
    }
  }
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled buttons cannot be clicked.'
      },
      source: {
        code: `
<Button
  disabled
>
  Button
</Button>
  `
      }
    }
  }
}

export const AllVariants: Story = {
  parameters: {
    docs: {
      description: {
        story: 'These are all the available variants.'
      },
      source: {
        code: null
      }
    },
  },
  render: () => (
    <Flex direction='column' align='start' gap='lg' wrap>
      <Flex gap='xxsm' justify='start'>
        <Button variant='primary' size='small'>Button</Button>
        <Button variant='secondary' size='small'>Button</Button>
        <Button variant='tertiary' size='small'>Button</Button>
        <Button variant='neutral' size='small'>Button</Button>
        <Button variant='danger' size='small'>Button</Button>
        <Button variant='success' size='small'>Button</Button>
        <Button variant='textOnly' size='small'>Button</Button>
      </Flex>
      <Flex gap='xxsm' justify='start'>
        <Button variant='primary'>Button</Button>
        <Button variant='secondary'>Button</Button>
        <Button variant='tertiary'>Button</Button>
        <Button variant='neutral'>Button</Button>
        <Button variant='danger'>Button</Button>
        <Button variant='success'>Button</Button>
        <Button variant='textOnly'>Button</Button>
      </Flex>
      <Flex gap='xxsm'>
        <Button variant='primary' size='large'>Button</Button>
        <Button variant='secondary' size='large'>Button</Button>
        <Button variant='tertiary' size='large'>Button</Button>
        <Button variant='neutral' size='large'>Button</Button>
        <Button variant='danger' size='large'>Button</Button>
        <Button variant='success' size='large'>Button</Button>
        <Button variant='textOnly' size='large'>Button</Button>
      </Flex>
    </Flex>
  )
}

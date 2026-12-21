import {
  act, render, screen, within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import type { SearchableSelectProps } from 'src/components/SearchableSelect'

import MultiSelect from 'src/components/MultiSelect'
import SearchableSelect from 'src/components/SearchableSelect'

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
]

const getLabel = (value: string) => fruits.find(fruit => fruit.value === value)?.label ?? value

type MultiProps = Extract<SearchableSelectProps, { isMulti: true }>
type SingleProps = Exclude<SearchableSelectProps, MultiProps>

const renderMultiSelect = (props: Partial<MultiProps> = {}) => render(
  <SearchableSelect
    isMulti
    name='fruits'
    label='Fruits'
    value={[]}
    onChange={jest.fn()}
    options={fruits}
    getLabel={getLabel}
    {...props}
  />,
)

const renderSingleSelect = (props: Partial<SingleProps> = {}) => render(
  <SearchableSelect
    name='fruit'
    label='Fruit'
    value={null}
    onChange={jest.fn()}
    options={fruits}
    {...props}
  />,
)

describe('SearchableSelect', () => {
  it('filters the options by what is typed', async () => {
    const user = userEvent.setup()
    renderSingleSelect()

    await user.type(screen.getByRole('combobox'), 'an')

    expect(screen.getByRole('option', { name: 'Banana' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'Apple' })).not.toBeInTheDocument()
  })

  it('shows "Search..." while nothing is selected', () => {
    renderSingleSelect()

    expect(screen.getByText('Search...')).toBeInTheDocument()
  })

  it('picks one option, calls onChange with its value and closes the menu', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    renderSingleSelect({ onChange })

    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByRole('option', { name: 'Cherry' }))

    expect(onChange).toHaveBeenCalledWith('cherry')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('shows the label of the selected value in the field, from the options by default', () => {
    renderSingleSelect({ value: 'banana' })

    expect(screen.getByText('Banana')).toBeInTheDocument()
    expect(screen.queryByText('Search...')).not.toBeInTheDocument()
  })
})

describe('SearchableSelect with isMulti', () => {
  it('shows its label and lists the options when opened', async () => {
    const user = userEvent.setup()
    renderMultiSelect()

    await user.click(screen.getByRole('combobox'))

    expect(screen.getByText('Fruits')).toBeInTheDocument()
    expect(await screen.findByRole('option', { name: 'Apple' })).toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(fruits.length)
  })

  it('calls onChange with every selected value when an option is picked', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    renderMultiSelect({ value: ['apple'], onChange })

    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByRole('option', { name: 'Banana' }))

    expect(onChange).toHaveBeenCalledWith(['apple', 'banana'])
  })

  it('shows how many values are selected', () => {
    renderMultiSelect({ value: ['apple', 'cherry'] })

    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('with hasPills, shows a pill per value and removes a value when its pill is closed', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    renderMultiSelect({ value: ['apple', 'cherry'], onChange, hasPills: true })

    await user.click(within(screen.getByText('Apple')).getByRole('button', { name: 'Remove' }))

    expect(screen.getByText('Cherry')).toBeInTheDocument()
    expect(onChange).toHaveBeenCalledWith(['cherry'])
  })

  it('shows the error message in the error state', () => {
    renderMultiSelect({ state: 'error', errorMsg: 'Pick at least one fruit' })

    expect(screen.getByText('Pick at least one fruit')).toBeInTheDocument()
  })

  it('cannot be used in the disabled state', () => {
    renderMultiSelect({ state: 'disabled' })

    // react-select hides its input (visibility: hidden) while disabled
    expect(screen.getByRole('combobox', { hidden: true })).toBeDisabled()
  })

  it('is linked to its label', () => {
    renderMultiSelect()

    expect(screen.getByRole('combobox', { name: 'Fruits' })).toBeInTheDocument()
  })

  it('forwards the ref to the input, so the field can be focused', () => {
    const ref = createRef<HTMLInputElement>()
    render(
      <SearchableSelect
        isMulti
        ref={ref}
        name='fruits'
        label='Fruits'
        value={[]}
        onChange={jest.fn()}
        options={fruits}
        getLabel={getLabel}
      />,
    )

    act(() => ref.current?.focus())

    expect(screen.getByRole('combobox')).toHaveFocus()
  })

  it('calls onBlur when the field loses the focus', async () => {
    const user = userEvent.setup()
    const onBlur = jest.fn()
    renderMultiSelect({ onBlur })

    await user.click(screen.getByRole('combobox'))
    await user.tab()

    expect(onBlur).toHaveBeenCalled()
  })

  it('is invalid and points to its error message in the error state', () => {
    renderMultiSelect({ state: 'error', errorMsg: 'Pick one' })

    const field = screen.getByRole('combobox')
    expect(field).toBeInvalid()
    expect(field).toHaveAccessibleErrorMessage('Pick one')
  })

  it('marks the field with its state, which the styles color', () => {
    const { container } = renderMultiSelect({ state: 'error', errorMsg: 'Pick one' })

    expect(container.querySelector('.wrapper')).toHaveClass('stateError')
  })

  it('styles its parts with the module classes instead of the react-select styles', async () => {
    const user = userEvent.setup()
    const { container } = renderMultiSelect()

    await user.click(screen.getByRole('combobox'))
    await user.keyboard('{ArrowDown}')

    expect(container.querySelector('.control')).toHaveClass('isFocused')
    expect(container.querySelector('.menu')).toBeInTheDocument()
    const options = screen.getAllByRole('option')
    options.forEach(option => expect(option).toHaveClass('option'))
    // The option reached with the arrow keys is highlighted
    expect(options.filter(option => option.classList.contains('isFocused'))).toHaveLength(1)
  })
})

describe('MultiSelect (deprecated)', () => {
  it('is a SearchableSelect with isMulti and keeps its "Select..." placeholder', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(
      <MultiSelect
        name='fruits'
        label='Fruits'
        value={['apple']}
        onChange={onChange}
        options={fruits}
        getLabel={getLabel}
        placeholder={undefined}
      />,
    )

    expect(screen.getByText('Select...')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()

    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByRole('option', { name: 'Banana' }))

    expect(onChange).toHaveBeenCalledWith(['apple', 'banana'])
  })
})

describe('SearchableSelect with onCreateOption', () => {
  it('offers to add what was typed when no option matches, and calls onCreateOption with it', async () => {
    const user = userEvent.setup()
    const onCreateOption = jest.fn()
    renderSingleSelect({ onCreateOption })

    // A space in an empty field picks the focused option (react-select), so it only trails here
    await user.type(screen.getByRole('combobox'), 'Mango ')
    await user.click(screen.getByRole('option', { name: 'Add "Mango"' }))

    expect(onCreateOption).toHaveBeenCalledWith('Mango')
  })

  it('does not offer to add an option that already exists', async () => {
    const user = userEvent.setup()
    renderSingleSelect({ onCreateOption: jest.fn() })

    await user.type(screen.getByRole('combobox'), 'apple')

    expect(screen.getByRole('option', { name: 'Apple' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: /^Add/ })).not.toBeInTheDocument()
  })

  it('takes another text for the option that adds an item, also with isMulti', async () => {
    const user = userEvent.setup()
    const onCreateOption = jest.fn()
    renderMultiSelect({ onCreateOption, createOptionLabel: input => `Adicionar "${input}"` })

    await user.type(screen.getByRole('combobox'), 'Kiwi')
    await user.click(screen.getByRole('option', { name: 'Adicionar "Kiwi"' }))

    expect(onCreateOption).toHaveBeenCalledWith('Kiwi')
  })

  it('without onCreateOption, only says there are no options', async () => {
    const user = userEvent.setup()
    renderSingleSelect()

    await user.type(screen.getByRole('combobox'), 'Mango')

    expect(screen.queryByRole('option')).not.toBeInTheDocument()
    expect(screen.getByText('No options')).toBeInTheDocument()
  })
})

describe('SearchableSelect with getPrefix', () => {
  it('shows the prefix of each option in the list, and screen readers read only the label', async () => {
    const user = userEvent.setup()
    const people = [{ value: 'ana', label: 'Ana' }, { value: 'rui', label: 'Rui' }]
    const photos: Record<string, string> = { ana: 'ana.jpg', rui: 'rui.jpg' }
    render(
      <SearchableSelect
        name='person'
        label='Person'
        value={null}
        onChange={jest.fn()}
        options={people}
        getPrefix={option => <img alt='' src={photos[option.value]} />}
      />,
    )

    await user.click(screen.getByRole('combobox'))

    const ana = screen.getByRole('option', { name: 'Ana' })
    expect(ana.querySelector('img')).toHaveAttribute('src', 'ana.jpg')
    expect(screen.getByRole('option', { name: 'Rui' }).querySelector('img')).toHaveAttribute('src', 'rui.jpg')
  })

  it('shows a plus before the option that adds an item', async () => {
    const user = userEvent.setup()
    renderSingleSelect({ onCreateOption: jest.fn() })

    await user.type(screen.getByRole('combobox'), 'Mango')

    expect(screen.getByRole('option', { name: 'Add "Mango"' }).querySelector('svg')).toBeInTheDocument()
  })
})

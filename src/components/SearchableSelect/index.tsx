import {
  CheckIcon, ChevronDownIcon, ChevronUpIcon, PlusIcon,
} from 'lucide-react'
import React, {
  createContext, useContext, useImperativeHandle, useRef,
} from 'react'
import Select, { components } from 'react-select'
import CreatableSelect from 'react-select/creatable'

import type { CSSProperties, ReactNode } from 'react'
import type {
  ClassNamesConfig,
  DropdownIndicatorProps,
  InputProps,
  MultiValue,
  OptionProps,
  SelectInstance,
  SingleValue,
} from 'react-select'

import Pill from 'src/components/Pill'
import Label from 'src/components/shared/Label'
import SelectOption from 'src/components/shared/SelectOption'
import Text from 'src/components/Text'
import { ICON_SIZE } from 'src/constants'
import Flex from 'src/elements/Flex'
import { useField } from 'src/hooks'
import { capitalize, cx } from 'src/utils'

import styles from './styles.module.scss'

type OptionType = { label: string; value: string }

type CommonProps = {
  name: string
  label?: string
  options: OptionType[]
  /** Shown while nothing is selected. Defaults to "Search..." */
  placeholder?: string
  /** The label of a selected value. Defaults to the label of its option */
  getLabel?: (value: string) => string
  /**
   * Shown before the label of an option, in the list: an icon (`option => option.icon`, with
   * `icon: <UserIcon />`) or a small avatar (`user => <Avatar size='small' width='20px' ... />`)
   */
  getPrefix?: (option: OptionType) => ReactNode
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  /**
   * Lets users add an item that isn't in the options: when the search matches no option, the list
   * ends with 'Add "search"'. Picking it calls this with the search; add the item to `options` and
   * to `value` there. Without it, only the options can be picked
   */
  onCreateOption?: (inputValue: string) => void
  /** The text of the option that adds an item. Defaults to 'Add "search"' */
  createOptionLabel?: (inputValue: string) => string
  state?: 'error' | 'dirty' | 'disabled' | 'null'
  errorMsg?: string
  fullWidth?: boolean
  className?: string
  style?: CSSProperties
}

type SingleProps = CommonProps & {
  /** Pick one option (the default) or several */
  isMulti?: false
  value: string | null
  onChange: (value: string | null) => void
  hasPills?: never
}

type MultiProps = CommonProps & {
  /** Pick one option (the default) or several */
  isMulti: true
  value: string[]
  onChange: (value: string[]) => void
  /** Shows the selected options as pills below the field, instead of a counter */
  hasPills?: boolean
}

export type SearchableSelectProps = SingleProps | MultiProps

// The counter is accent when the theme has one, primary otherwise (an empty accent is unset).
const countTextStyle = { '--text-color': 'var(--colors-onAccent, var(--colors-onPrimary))' } as CSSProperties

const DropdownIndicator = (props: DropdownIndicatorProps<OptionType, boolean>) => {
  const { menuIsOpen } = props.selectProps

  return (
    <components.DropdownIndicator {...props}>
      {menuIsOpen ? <ChevronUpIcon size={ICON_SIZE} /> : <ChevronDownIcon size={ICON_SIZE} />}
    </components.DropdownIndicator>
  )
}

// react-select renders unstyled and each part takes a class from styles.module.scss
const classNames: ClassNamesConfig<OptionType, boolean> = {
  control: ({ isFocused }) => cx(styles.control, isFocused && styles.isFocused),
  valueContainer: () => styles.valueContainer,
  placeholder: () => styles.placeholder,
  input: () => styles.input,
  singleValue: () => styles.singleValue,
  dropdownIndicator: () => styles.indicator,
  menu: () => styles.menu,
  menuList: () => styles.menuList,
  option: ({ isFocused, isDisabled }) => cx(
    styles.option,
    isFocused && styles.isFocused,
    isDisabled && styles.isDisabled,
  ),
  noOptionsMessage: () => styles.noOptions,
}

// react-select keeps aria-describedby for its placeholder: the error message is added to it, so
// screen readers read it with the field. Its id comes in as aria-errormessage
const DescribedInput = (props: InputProps<OptionType, boolean>) => {
  const errorId = props.selectProps['aria-errormessage']
  const describedBy = [props['aria-describedby'], errorId].filter(Boolean).join(' ')
  return <components.Input {...props} aria-describedby={describedBy || undefined} />
}

// getPrefix reaches the options through a context: an Option component made in the render
// would be a new component each time, and react-select would mount the options again
const PrefixContext = createContext<CommonProps['getPrefix']>(undefined)

// react-select marks the option that adds an item with __isNew__: its prefix is a plus
const CustomOption = (props: OptionProps<OptionType, boolean>) => {
  const getPrefix = useContext(PrefixContext)
  const isNew = (props.data as OptionType & { __isNew__?: boolean }).__isNew__
  return (
    <components.Option {...props}>
      <SelectOption prefix={isNew ? <PlusIcon /> : getPrefix?.(props.data)}>
        {props.data.label}
      </SelectOption>
      {props.isSelected && <CheckIcon size={ICON_SIZE} />}
    </components.Option>
  )
}

const defaultCreateOptionLabel = (inputValue: string) => `Add "${inputValue}"`

const SearchableSelect = React.forwardRef((
  props: SearchableSelectProps,
  ref: React.Ref<HTMLInputElement>,
) => {
  const {
    name,
    label,
    options,
    placeholder = 'Search...',
    onBlur,
    getPrefix,
    onCreateOption,
    createOptionLabel = defaultCreateOptionLabel,
    state = 'null',
    errorMsg,
    fullWidth = false,
    className,
    style,
  } = props
  const getLabel = props.getLabel
    ?? ((value: string) => options.find(option => option.value === value)?.label ?? value)
  const toOption = (value: string): OptionType => ({ value, label: getLabel(value) })

  const { errorId, ariaProps } = useField(name, state === 'error', Boolean(errorMsg))
  const selectRef = useRef<SelectInstance<OptionType, boolean>>(null)
  useImperativeHandle(ref, () => selectRef.current?.inputRef as HTMLInputElement)

  const selected = props.isMulti ? props.value ?? [] : []
  const showCount = props.isMulti && !props.hasPills && selected.length > 0
  const showPills = props.isMulti && props.hasPills && selected.length > 0

  const handleChange = (newValue: MultiValue<OptionType> | SingleValue<OptionType>) => {
    if (props.isMulti) {
      props.onChange((newValue as MultiValue<OptionType>).map(option => option.value))
    } else {
      props.onChange((newValue as SingleValue<OptionType>)?.value ?? null)
    }
  }

  const handleRemove = (removed: string) => {
    if (props.isMulti) props.onChange(selected.filter(value => value !== removed))
  }

  // The same for Select and CreatableSelect, which adds the option that creates an item
  const selectProps = {
    ref: selectRef,
    inputId: name,
    onBlur,
    'aria-invalid': ariaProps['aria-invalid'],
    'aria-errormessage': ariaProps['aria-describedby'],
    value: props.isMulti
      ? selected.map(toOption)
      : (props.value ? toOption(props.value) : null),
    onChange: handleChange,
    isMulti: props.isMulti ?? false,
    options,
    placeholder,
    // Picking several options keeps the menu open; their values show as a counter or pills
    closeMenuOnSelect: !props.isMulti,
    controlShouldRenderValue: !props.isMulti,
    hideSelectedOptions: false,
    isClearable: false,
    unstyled: true,
    classNames,
    isDisabled: state === 'disabled',
    components: {
      DropdownIndicator,
      Input: DescribedInput,
      // Unstyled, the separator is still a 1px-wide empty column
      IndicatorSeparator: null,
      Option: CustomOption,
    },
  }

  return (
    <Flex
      direction='column'
      align='start'
      gap='xxxsm'
      className={className}
      style={{ width: fullWidth ? '100%' : 'fit-content', ...style }}
    >
      {label && <Label id={name} label={label} />}
      <div className={cx(styles.wrapper, styles[`state${capitalize(state)}`])}>
        <PrefixContext.Provider value={getPrefix}>
          {onCreateOption ? (
            <CreatableSelect<OptionType, boolean>
              {...selectProps}
              onCreateOption={inputValue => onCreateOption(inputValue.trim())}
              formatCreateLabel={inputValue => createOptionLabel(inputValue.trim())}
            />
          ) : <Select<OptionType, boolean> {...selectProps} />}
        </PrefixContext.Provider>
        {showCount && (
          <Flex className={styles.optionsCount}>
            <Text variant='subHeadingSmall' style={countTextStyle}>
              {selected.length}
            </Text>
          </Flex>
        )}
      </div>
      {(state === 'error' && errorMsg) && (
        <Text id={errorId} color='danger' variant='microCopy'>
          {errorMsg}
        </Text>
      )}
      {showPills && (
        <Flex
          align='start'
          justify='start'
          gap='xxxsm'
          style={{ flexWrap: 'wrap', maxWidth: '256px' }}
        >
          {selected.map(value => (
            <Pill key={value} onClose={() => handleRemove(value)}>
              {getLabel(value)}
            </Pill>
          ))}
        </Flex>
      )}
    </Flex>
  )
})

export default SearchableSelect

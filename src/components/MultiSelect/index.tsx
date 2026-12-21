import React from 'react'

import type { CSSProperties } from 'react'

import SearchableSelect from 'src/components/SearchableSelect'

type OptionType = { label: string; value: string }

/** @deprecated Use `SearchableSelectProps` with `isMulti`. */
export type MultiSelectProps = {
  name: string
  label?: string
  value: string[]
  onChange: (event: string[]) => void
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  options: OptionType[]
  placeholder?: string
  hasPills?: boolean
  getLabel: (value: string) => string
  state?: 'error' | 'dirty' | 'disabled' | 'null'
  errorMsg?: string
  fullWidth?: boolean
  className?: string
  style?: CSSProperties
}

/**
 * @deprecated Use `<SearchableSelect isMulti />`, which takes the same props. MultiSelect will be
 * removed in 0.4.0.
 */
const MultiSelect = React.forwardRef((
  { placeholder = 'Select...', ...props }: MultiSelectProps,
  ref: React.Ref<HTMLInputElement>,
) => <SearchableSelect ref={ref} isMulti placeholder={placeholder} {...props} />)

export default MultiSelect

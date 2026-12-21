// Global styles first: the font @import must come before any other CSS rule.
import './styles/global.scss'
import 'virtual:rl-tokens.css'

import type { AccordionProps, AccordionGroupProps } from 'src/components/Accordion'
import type { AvatarProps } from 'src/components/Avatar'
import type { ButtonProps } from 'src/components/Button'
import type { CheckboxProps } from 'src/components/Checkbox'
import type { DatePickerMode, DatePickerProps, DatePickerWeek } from 'src/components/DatePicker'
import type { DialogProps } from 'src/components/Dialog'
import type { GroupButtonsProps } from 'src/components/GroupButtons'
import type { InputProps } from 'src/components/Input'
import type { LinkProps } from 'src/components/Link'
import type { ModalProps } from 'src/components/Modal'
import type { MultiSelectProps } from 'src/components/MultiSelect'
import type { PaginationProps } from 'src/components/Pagination'
import type { PillProps } from 'src/components/Pill'
import type { PopOverProps } from 'src/components/PopOver'
import type { RadioProps } from 'src/components/Radio'
import type { SearchableSelectProps } from 'src/components/SearchableSelect'
import type { SelectProps } from 'src/components/Select'
import type { LabelProps } from 'src/components/shared/Label'
import type {
  TableProps,
  ColumnDef,
  SortingState,
  ColumnSort,
} from 'src/components/Table'
import type { TabsProps } from 'src/components/Tabs'
import type { TagProps } from 'src/components/Tag'
import type { TextProps } from 'src/components/Text'
import type { TextAreaProps } from 'src/components/TextArea'
import type { TimePickerProps } from 'src/components/TimePicker'
import type { ToggleProps } from 'src/components/Toggle'
import type { TooltipProps } from 'src/components/Tooltip'
import type { UploadProps } from 'src/components/Upload'
import type { ColorMode, ColorType } from 'src/theme'

import Accordion, { AccordionGroup } from 'src/components/Accordion'
import alert, { ToastContainer } from 'src/components/Alert'
import Avatar from 'src/components/Avatar'
import Button from 'src/components/Button'
import Checkbox from 'src/components/Checkbox'
import DatePicker from 'src/components/DatePicker'
import Dialog from 'src/components/Dialog'
import GroupButtons from 'src/components/GroupButtons'
import Input from 'src/components/Input'
import Link from 'src/components/Link'
import Modal from 'src/components/Modal'
import MultiSelect from 'src/components/MultiSelect'
import Pagination from 'src/components/Pagination'
import Pill from 'src/components/Pill'
import PopOver from 'src/components/PopOver'
import Radio from 'src/components/Radio'
import SearchableSelect from 'src/components/SearchableSelect'
import Select from 'src/components/Select'
import Label from 'src/components/shared/Label'
import Table, {
  defaultColumnOptions,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  createColumnHelper,
} from 'src/components/Table'
import Tabs from 'src/components/Tabs'
import Tag from 'src/components/Tag'
import Text from 'src/components/Text'
import TextArea from 'src/components/TextArea'
import TimePicker from 'src/components/TimePicker'
import Toggle from 'src/components/Toggle'
import Tooltip from 'src/components/Tooltip'
import Upload from 'src/components/Upload'
import Flex from 'src/elements/Flex'
import {
  accordionSelector,
  avatarSelector,
  buttonSelector,
  checkboxSelector,
  datePickerSelector,
  flexSelector,
  groupButtonsSelector,
  inputSelector,
  labelSelector,
  linkSelector,
  paginationSelector,
  pillSelector,
  popOverSelector,
  radioSelector,
  selectSelector,
  tableSelector,
  tabsSelector,
  tagSelector,
  textAreaSelector,
  textSelector,
  timePickerSelector,
  toggleSelector,
  uploadSelector,
} from 'src/selectors'
import {
  setupTheme,
  theme,
  defaultScales,
  colorOptions,
  getColor,
  useColorMode,
} from 'src/theme'

export type {
  AccordionProps,
  AccordionGroupProps,
  AvatarProps,
  ButtonProps,
  CheckboxProps,
  DatePickerMode,
  DatePickerProps,
  DatePickerWeek,
  DialogProps,
  GroupButtonsProps,
  InputProps,
  LinkProps,
  ModalProps,
  MultiSelectProps,
  PaginationProps,
  PillProps,
  PopOverProps,
  RadioProps,
  SearchableSelectProps,
  SelectProps,
  LabelProps,
  TableProps,
  TabsProps,
  TagProps,
  TextProps,
  TextAreaProps,
  TimePickerProps,
  ToggleProps,
  TooltipProps,
  UploadProps,
  ColorType,
  ColorMode,
}

export {
  setupTheme,
  theme,
  defaultScales,
  colorOptions,
  getColor,
}

// Light / dark mode (the dark tokens are in style.css, behind `data-rl-color-mode`)
export { useColorMode }

export {
  // Alert imports
  alert,
  ToastContainer,
  // Components imports
  Accordion,
  AccordionGroup,
  Avatar,
  Button,
  Checkbox,
  DatePicker,
  Dialog,
  GroupButtons,
  Input,
  Link,
  Modal,
  MultiSelect,
  Pagination,
  Pill,
  PopOver,
  Radio,
  SearchableSelect,
  Select,
  // Table imports
  Table,
  defaultColumnOptions,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  createColumnHelper,
  ColumnDef,
  SortingState,
  ColumnSort,
  //
  Tabs,
  Tag,
  TextArea,
  TimePicker,
  Toggle,
  Tooltip,
  Upload,
  Text,
  Label,
  Flex,
}

// Root-element selectors, to style components from the outside (`${buttonSelector} { ... }`).
export {
  accordionSelector,
  avatarSelector,
  buttonSelector,
  checkboxSelector,
  datePickerSelector,
  flexSelector,
  groupButtonsSelector,
  inputSelector,
  labelSelector,
  linkSelector,
  paginationSelector,
  pillSelector,
  popOverSelector,
  radioSelector,
  selectSelector,
  tableSelector,
  tabsSelector,
  tagSelector,
  textAreaSelector,
  textSelector,
  timePickerSelector,
  toggleSelector,
  uploadSelector,
}

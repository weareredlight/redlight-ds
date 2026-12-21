import type { ReactNode } from 'react'

import styles from './styles.module.scss'

type SelectOptionProps = {
  /** Before the label: an icon (shown at 14px, as in Figma) or a small avatar */
  prefix?: ReactNode
  /** The label of the option */
  children: ReactNode
}

/**
 * The content of an option in Select and SearchableSelect: what `getPrefix` returns, then the
 * label. The prefix is hidden from screen readers, which read only the label.
 */
const SelectOption = ({ prefix, children }: SelectOptionProps) => (
  <span className={styles.selectOption}>
    {prefix && <span className={styles.prefix} aria-hidden>{prefix}</span>}
    {children}
  </span>
)

export default SelectOption

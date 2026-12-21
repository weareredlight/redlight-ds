import React from 'react'

import type { CSSProperties, ReactNode } from 'react'

import { cx } from 'src/utils'

import styles from './styles.module.scss'

type LinkOwnProps = {
  href: string,
  children: ReactNode,
  openInNewTab?: boolean
  size?: 'regular' | 'small',
  danger?: boolean,
  darkBackground?: boolean,
  /** Shows the link greyed out: it has no address, so it can't be followed or focused */
  disabled?: boolean,
  className?: string
  style?: CSSProperties
}

export type LinkProps = LinkOwnProps
  & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkOwnProps>

const Link = React.forwardRef(({
  href,
  children,
  openInNewTab = true,
  size = 'regular',
  danger = false,
  darkBackground = false,
  disabled = false,
  className,
  style,
  ...props
}: LinkProps, ref: React.Ref<HTMLAnchorElement>) => (
  <a
    ref={ref}
    target={openInNewTab ? '_blank' : undefined}
    rel='noreferrer'
    className={cx(
      styles.link,
      styles[size],
      danger && styles.danger,
      darkBackground && styles.darkBackground,
      disabled && styles.disabled,
      className,
    )}
    style={style}
    {...props}
    // Without href an <a> isn't a link: role and aria-disabled keep it announced as a disabled one
    {...(disabled ? { role: 'link', 'aria-disabled': true, onClick: undefined } : { href })}
  >
    {children}
  </a>
))

export default Link

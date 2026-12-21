import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{c as t,o as n}from"./blocks-Dg4IttFa.js";import{t as r}from"./jsx-runtime-ATHzeHXA.js";import{i,r as ee}from"./react-Dyi61YEg.js";import{a as te,c as ne,d as re,i as ie,l as ae,r as oe,s as se,t as a,u as ce}from"./CodeBlock-CQbDidjz.js";import{n as le,t as o}from"./Flex-E_iIe-3y.js";import{n as ue,t as de}from"./shadows-EYhrqLqk.js";import{n as s,t as fe}from"./sizes-CHr0IoFs.js";var c,l,u;function d(){return(d=e((()=>{c=`.card {
  display: flex;
  flex-direction: column;
  gap: var(--space-xxsm);
  padding: var(--space-xxlg);
  border-radius: var(--radii-sm);
  box-shadow: var(--shadows-cardShadow);
}

.card-icon {
  width: var(--sizes-xlg);
  height: var(--sizes-xlg);
}`,l=`import { Flex, theme } from '@weareredlight/design-system'

<Flex direction='column' gap='xxsm'>...</Flex>

<div style={{ padding: theme.space.xxlg, borderRadius: theme.radii.sm }} />
// theme.space.xxlg === 'var(--space-xxlg)'`,u=`/* theme.css, imported after style.css */
:root {
  --space-xxlg: 1.75rem;
  --radii-xsm: 6px;
  --radii-sm: 12px;
  --shadows-cardShadow: 0px 1px 4px rgba(0, 0, 0, 0.12);
}`})))()}var f;function p(){return(p=e((()=>{f=`import * as Collapsible from '@radix-ui/react-collapsible'
import { ChevronDownIcon } from 'lucide-react'
import {
  createContext,
  useContext,
  useId,
  useMemo,
  useState,
} from 'react'

import type { ComponentProps, CSSProperties, ReactNode } from 'react'

import Flex from 'src/elements/Flex'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

// =============================================================================
// GROUP
// =============================================================================

type AccordionGroupContextValue = {
  openId: string | null | undefined
  setOpenId: (id: string | null) => void
}

const AccordionGroupContext = createContext<AccordionGroupContextValue | null>(null)

export type AccordionGroupProps = {
  children: ReactNode
  closeOthers?: boolean
  gap?: ComponentProps<typeof Flex>['gap']
  className?: string
  style?: CSSProperties
}

export const AccordionGroup = ({
  children,
  closeOthers = true,
  gap,
  className,
  style,
}: AccordionGroupProps) => {
  const [openId, setOpenId] = useState<string | null>()
  const value = useMemo(() => ({ openId, setOpenId }), [openId])

  return (
    <Flex direction='column' align='stretch' gap={gap} className={className} style={style}>
      {closeOthers
        ? <AccordionGroupContext.Provider value={value}>{children}</AccordionGroupContext.Provider>
        : children}
    </Flex>
  )
}

// =============================================================================
// ACCORDION
// =============================================================================

export type AccordionProps = {
  header: ReactNode
  children: ReactNode
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  className?: string
  headerClassName?: string
  bodyClassName?: string
  style?: CSSProperties
}

const Accordion = ({
  header,
  children,
  defaultOpen,
  open,
  onOpenChange,
  disabled,
  className,
  headerClassName,
  bodyClassName,
  style,
}: AccordionProps) => {
  const id = useId()
  const group = useContext(AccordionGroupContext)
  const grouped = group && open === undefined

  let isOpen = open
  if (grouped) {
    isOpen = group.openId === undefined ? Boolean(defaultOpen) : group.openId === id
  }

  const handleOpenChange = (value: boolean) => {
    if (grouped) group.setOpenId(value ? id : null)
    onOpenChange?.(value)
  }

  return (
    <Collapsible.Root
      defaultOpen={defaultOpen}
      open={isOpen}
      onOpenChange={handleOpenChange}
      disabled={disabled}
      className={cx(styles.accordion, className)}
      style={style}
    >
      <Collapsible.Trigger className={cx(styles.header, headerClassName)}>
        <span className={styles.headerContent}>{header}</span>
        <ChevronDownIcon className={styles.icon} aria-hidden />
      </Collapsible.Trigger>
      <Collapsible.Content className={styles.content}>
        <div className={cx(styles.body, bodyClassName)}>{children}</div>
      </Collapsible.Content>
    </Collapsible.Root>
  )
}

export default Accordion
`;try{AccordionGroup.displayName=`AccordionGroup`,AccordionGroup.__docgenInfo={description:``,displayName:`AccordionGroup`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Accordion/index.tsx`,methods:[],props:{closeOthers:{defaultValue:{value:`true`},declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`closeOthers`,required:!1,tags:{},type:{name:`boolean | undefined`}},gap:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`gap`,required:!1,tags:{},type:{name:`"xxxsm" | "xxsm" | "xsm" | "sm" | "lg" | "xlg" | "xxlg" | "xxxlg" | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}try{Accordion.displayName=`Accordion`,Accordion.__docgenInfo={description:``,displayName:`Accordion`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Accordion/index.tsx`,methods:[],props:{header:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`header`,required:!0,tags:{},type:{name:`ReactNode`}},defaultOpen:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`defaultOpen`,required:!1,tags:{},type:{name:`boolean | undefined`}},open:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`open`,required:!1,tags:{},type:{name:`boolean | undefined`}},onOpenChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`onOpenChange`,required:!1,tags:{},type:{name:`((open: boolean) => void) | undefined`}},disabled:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},headerClassName:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`headerClassName`,required:!1,tags:{},type:{name:`string | undefined`}},bodyClassName:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`bodyClassName`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Accordion/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var m;function h(){return(h=e((()=>{m=`// =============================================================================
// ACCORDION
// -----------------------------------------------------------------------------
// Built on Radix Collapsible: .accordion > .header (.headerContent + .icon)
//                                       + .content > .body
// Radix sets data-state="open|closed" on the root, header and content.
// =============================================================================

@use 'styles/typography';

.accordion {
  width: 100%;
  background-color: var(--colors-neutral100);
  color: var(--colors-neutral800);
}

// =============================================================================
// HEADER
// =============================================================================

.header {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  width: 100%;
  padding: var(--space-xxlg) var(--space-xlg);
  border-bottom: 1px solid var(--colors-neutral200);
  @include typography.heading5;
  color: inherit;
  cursor: pointer;
  user-select: none;

  &:hover {
    background-color: var(--colors-neutral200);
  }

  &:focus-visible {
    outline: 2px solid var(--colors-primary);
    outline-offset: -2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: var(--accordion-disabled-opacity, 0.5);

    &:hover {
      background-color: transparent;
    }
  }
}

// Fills the row so custom headers can lay out their own columns
.headerContent {
  flex: 1;
  min-width: 0;
  text-align: left;
}

.icon {
  flex-shrink: 0;
  width: var(--sizes-xxlg);
  height: var(--sizes-xxlg);
  color: var(--colors-neutral700);
  transition: transform 200ms ease;

  .header[data-state="open"] & {
    transform: rotate(180deg);
  }
}

// =============================================================================
// BODY
// =============================================================================

.content {
  overflow: hidden;

  &[data-state="open"] {
    animation: slideDown 200ms ease-out;
  }

  &[data-state="closed"] {
    animation: slideUp 200ms ease-out;
  }
}

.body {
  padding: var(--space-xxlg) var(--space-xlg);
  @include typography.paragraph;
  color: var(--colors-neutral600);
}

@keyframes slideDown {
  from {
    height: 0;
  }

  to {
    height: var(--radix-collapsible-content-height);
  }
}

@keyframes slideUp {
  from {
    height: var(--radix-collapsible-content-height);
  }

  to {
    height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .content[data-state] {
    animation: none;
  }

  .icon {
    transition: none;
  }
}`})))()}var g;function _(){return(_=e((()=>{g=`import { CircleCheckIcon, CircleXIcon, InfoIcon } from 'lucide-react'
import 'react-toastify/dist/ReactToastify.css'
import { toast as toastOG, Slide } from 'react-toastify'

import type { ToastOptions } from 'react-toastify'

import Text from 'src/components/Text'
import Flex from 'src/elements/Flex'

export { ToastContainer } from 'react-toastify'

const defaultOptions: ToastOptions = {
  position: 'top-right',
  autoClose: 3000,
  transition: Slide,
  draggable: false,
  pauseOnHover: false,
  icon: false,
  closeButton: false,
  hideProgressBar: false,
  style: {
    position: 'relative',
    borderRadius: 'var(--radii-sm)',
    padding: 'var(--space-xxsm) var(--space-lg)',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-xxsm)',
    maxHeight: 'unset',
    backdropFilter: 'blur(2px)',
  },
  bodyStyle: {
    position: 'relative',
    paddingRight: 'var(--space-xxxlg)',
  },
  progressStyle: {
    height: '5px'
  },
}

const successOptions: ToastOptions = {
  ...defaultOptions,
  style: {
    ...defaultOptions.style,
    background: 'var(--colors-success100)',
  },
  bodyStyle: {
    ...defaultOptions.bodyStyle,
  },
  progressStyle: {
    ...defaultOptions.progressStyle,
    background: 'var(--colors-success)'
  },
}
const errorOptions: ToastOptions = {
  ...defaultOptions,
  style: {
    ...defaultOptions.style,
    background: 'var(--colors-danger100)',
  },
  bodyStyle: {
    ...defaultOptions.bodyStyle,
  },
  progressStyle: {
    ...defaultOptions.progressStyle,
    background: 'var(--colors-danger)'
  },
}
const infoOptions: ToastOptions = {
  ...defaultOptions,
  style: {
    ...defaultOptions.style,
    background: 'var(--colors-primary200)',
  },
  bodyStyle: {
    ...defaultOptions.bodyStyle,
  },
  progressStyle: {
    ...defaultOptions.progressStyle,
    background: 'var(--colors-primary)'
  },
}

const alert = {
  success: (title: string, description?: string, options?: ToastOptions) => toastOG(
    <>
      <Flex direction='column' justify='start' align='start' gap='xxsm'>
        <Text variant='h6' color='success500'>{title}</Text>
        <Text variant='microCopy' color='success'>{description}</Text>
      </Flex>
      <CircleCheckIcon
        style={{
          color: 'var(--colors-success500)',
          position: 'absolute',
          right: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 16,
          height: 16,
        }}
      />
    </>,
    { ...successOptions, ...options, type: 'success' }
  ),
  error: (title: string, description?: string, options?: ToastOptions) => toastOG(
    <>
      <Flex direction='column' justify='start' align='start' gap='xxsm'>
        <Text variant='h6' color='danger500'>{title}</Text>
        <Text variant='microCopy' color='danger'>{description}</Text>
      </Flex>
      <CircleXIcon
        style={{
          color: 'var(--colors-danger500)',
          position: 'absolute',
          right: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 16,
          height: 16,
        }}
      />
    </>,
    { ...errorOptions, ...options, type: 'error' }
  ),
  info: (title: string, description?: string, options?: ToastOptions) => toastOG(
    <>
      <Flex direction='column' justify='start' align='start' gap='xxsm'>
        <Text variant='h6' color='primary600'>{title}</Text>
        <Text variant='microCopy' color='primary'>{description}</Text>
      </Flex>
      <InfoIcon
        style={{
          color: 'var(--colors-primary600)',
          position: 'absolute',
          right: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 16,
          height: 16,
        }}
      />
    </>,
    { ...infoOptions, ...options, type: 'info' }
  ),
}
export default alert
`;try{alert.displayName=`ToastContainer`,alert.__docgenInfo={description:``,displayName:`ToastContainer`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Alert/index.tsx`,methods:[],props:{},tags:{}}}catch{}})))()}var v;function y(){return(y=e((()=>{v=`import React from 'react'

import type { CSSProperties } from 'react'

import Label from 'src/components/shared/Label'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

type AvatarOwnProps = {
  size?: 'normal' | 'small',
  name: string,
  displayLabel?: boolean,
  description?: string,
  online?: boolean,
  url?: string
  width?: string
  className?: string
  style?: CSSProperties
}

export type AvatarProps = AvatarOwnProps
  & Omit<React.HTMLAttributes<HTMLDivElement>, keyof AvatarOwnProps>

const Avatar = React.forwardRef(({
  size = 'normal',
  name,
  displayLabel = false,
  description,
  online = false,
  url,
  width,
  className,
  style,
  ...props
}: AvatarProps, ref: React.Ref<HTMLDivElement>) => {
  const initials = name.split(' ').map(text => text.charAt(0)).join('')

  return (
    <div ref={ref} className={cx(styles.avatar, className)} style={style} {...props}>
      <div className={cx(styles.placeholder, styles[size])} style={{ width, height: width }}>
        {url ? <img src={url} alt={displayLabel ? '' : name} /> : (
          <span
            role={displayLabel ? undefined : 'img'}
            aria-label={displayLabel ? undefined : name}
            aria-hidden={displayLabel || undefined}
          >
            {initials}
          </span>
        )}
        {online && <div className={styles.status} />}
      </div>
      {displayLabel
        && (
          <Label
            label={name}
            description={description}
            className={styles.label}
            size={size}
          />
        )}
    </div>
  )
})

export default Avatar
`;try{Avatar.displayName=`Avatar`,Avatar.__docgenInfo={description:``,displayName:`Avatar`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Avatar/index.tsx`,methods:[],props:{size:{defaultValue:{value:`normal`},declarations:[{fileName:`redlight-ds/src/components/Avatar/index.tsx`,name:`TypeLiteral`}],description:``,name:`size`,required:!1,tags:{},type:{name:`"small" | "normal" | undefined`}},name:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Avatar/index.tsx`,name:`TypeLiteral`}],description:``,name:`name`,required:!0,tags:{},type:{name:`string`}},displayLabel:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Avatar/index.tsx`,name:`TypeLiteral`}],description:``,name:`displayLabel`,required:!1,tags:{},type:{name:`boolean | undefined`}},description:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Avatar/index.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`string | undefined`}},online:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Avatar/index.tsx`,name:`TypeLiteral`}],description:``,name:`online`,required:!1,tags:{},type:{name:`boolean | undefined`}},url:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Avatar/index.tsx`,name:`TypeLiteral`}],description:``,name:`url`,required:!1,tags:{},type:{name:`string | undefined`}},width:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Avatar/index.tsx`,name:`TypeLiteral`}],description:``,name:`width`,required:!1,tags:{},type:{name:`string | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Avatar/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Avatar/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var b;function x(){return(x=e((()=>{b=`// =============================================================================
// AVATAR
// -----------------------------------------------------------------------------
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/typography';

.avatar {
  width: fit-content;
  display: flex;
  align-items: center;
  gap: var(--space-xxsm);
}

// =============================================================================
// ONLINE STATUS
// =============================================================================

.status {
  background-color: var(--colors-success);
  border-radius: var(--radii-full);
  position: absolute;
  border: 1px solid var(--colors-white);
}

// =============================================================================
// PICTURE / INITIALS
// =============================================================================

.placeholder {
  text-transform: uppercase;
  background-color: var(--colors-primary200);
  color: var(--colors-primary600);
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  outline: 1px solid var(--colors-white);
  border-radius: var(--radii-full);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: var(--radii-full);
  }

  // ===========================================================================
  // SIZE
  // ===========================================================================

  :where(&).normal {
    @include typography.subHeading;
    width: 52px;
    height: 52px;

    .status {
      width: 14px;
      height: 14px;
      bottom: 2px;
      right: 2px;
    }
  }

  :where(&).small {
    @include typography.subHeadingSmall;
    width: 32px;
    height: 32px;

    .status {
      width: 8px;
      height: 8px;
      bottom: 1px;
      right: 1px;
    }
  }
}`})))()}var S;function C(){return(C=e((()=>{S=`import { RefreshCwIcon } from 'lucide-react'
import React from 'react'

import type { ReactNode } from 'react'

import { cx } from 'src/utils'

import styles from './styles.module.scss'

type ButtonVariant = 'neutral' | 'primary' | 'secondary' | 'tertiary' | 'textOnly' | 'danger' | 'success'
type ButtonSize = 'small' | 'normal' | 'large'
type ButtonIconPosition = 'left' | 'right' | 'iconOnly' | 'null'

type ButtonOwnProps = {
  children?: ReactNode
  iconComponent?: React.ElementType
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  iconPosition?: ButtonIconPosition
  isLoading?: boolean
  type?: 'submit' | 'button',
  disabled?: boolean,
  className?: string
  style?: React.CSSProperties
}

export type ButtonProps = ButtonOwnProps
  & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps>

const iconPositionClasses: Record<ButtonIconPosition, string> = {
  left: styles.iconLeft,
  right: styles.iconRight,
  iconOnly: styles.iconOnly,
  null: styles.noIcon,
}

const Button = React.forwardRef(({
  children,
  iconComponent: Icon,
  onClick,
  variant = 'primary',
  size = 'normal',
  fullWidth = false,
  iconPosition = 'right',
  isLoading = false,
  type = 'button',
  disabled = false,
  className,
  style,
  ...props
}: ButtonProps, ref: React.Ref<HTMLButtonElement>) => {
  const getIconAndText = () => {
    if (!Icon || !iconPosition) return children
    switch (iconPosition) {
      case 'left': return (
        <>
          <Icon />
          {children}
        </>
      )
      case 'right': return (
        <>
          {children}
          <Icon />
        </>
      )
      case 'iconOnly': return <Icon />
      default: return children
    }
  }

  const resolvedIconPosition: ButtonIconPosition = (Icon && !children)
    ? 'iconOnly'
    : (Icon && iconPosition) || 'null'

  const classes = cx(
    styles.button,
    styles[size],
    fullWidth && styles.fullWidth,
    styles[variant],
    iconPositionClasses[resolvedIconPosition],
    isLoading && styles.loading,
    className,
  )

  return (
    <button
      // eslint-disable-next-line react/button-has-type
      type={type || 'button'}
      disabled={disabled}
      aria-busy={isLoading || undefined}
      aria-disabled={isLoading || undefined}
      onClick={isLoading ? undefined : onClick}
      className={classes}
      style={style}
      ref={ref}
      {...props}
    >
      {getIconAndText()}
      {isLoading && <RefreshCwIcon className='loading-icon' />}
    </button>
  )
})

export default Button
`;try{Button.displayName=`Button`,Button.__docgenInfo={description:``,displayName:`Button`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Button/index.tsx`,methods:[],props:{iconComponent:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Button/index.tsx`,name:`TypeLiteral`}],description:``,name:`iconComponent`,required:!1,tags:{},type:{name:`ElementType<any, keyof IntrinsicElements> | undefined`}},onClick:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Button/index.tsx`,name:`TypeLiteral`}],description:``,name:`onClick`,required:!1,tags:{},type:{name:`((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void) | undefined`}},variant:{defaultValue:{value:`primary`},declarations:[{fileName:`redlight-ds/src/components/Button/index.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`ButtonVariant | undefined`}},size:{defaultValue:{value:`normal`},declarations:[{fileName:`redlight-ds/src/components/Button/index.tsx`,name:`TypeLiteral`}],description:``,name:`size`,required:!1,tags:{},type:{name:`ButtonSize | undefined`}},fullWidth:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Button/index.tsx`,name:`TypeLiteral`}],description:``,name:`fullWidth`,required:!1,tags:{},type:{name:`boolean | undefined`}},iconPosition:{defaultValue:{value:`right`},declarations:[{fileName:`redlight-ds/src/components/Button/index.tsx`,name:`TypeLiteral`}],description:``,name:`iconPosition`,required:!1,tags:{},type:{name:`ButtonIconPosition | undefined`}},isLoading:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Button/index.tsx`,name:`TypeLiteral`}],description:``,name:`isLoading`,required:!1,tags:{},type:{name:`boolean | undefined`}},type:{defaultValue:{value:`button`},declarations:[{fileName:`redlight-ds/src/components/Button/index.tsx`,name:`TypeLiteral`}],description:``,name:`type`,required:!1,tags:{},type:{name:`"button" | "submit" | undefined`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Button/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Button/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Button/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var w;function T(){return(T=e((()=>{w=`// =============================================================================
// BUTTON
// -----------------------------------------------------------------------------
// Tokens are the CSS variables emitted by the theme (\`--colors-*\`, \`--space-*\`, ...),
// so \`setupTheme\` and theme classes keep working.
//
// Modifiers are written as \`:where(&).modifier\` (compiles to \`:where(.button).modifier\`):
// they only apply to the button but keep single-class specificity, so parent
// components (Pill, Tag, Pagination, ...) can still override them.
// =============================================================================

@use 'styles/typography';

// Filled button: solid background that darkens on hover/active, with its
// \`on\` color for the text and icons.
@mixin filled($bg, $on, $hover, $active, $focus: null) {
  --button-on-color: #{$on};

  background-color: $bg;
  color: var(--button-on-color);

  &:hover {
    background-color: $hover;
  }

  &:active {
    background-color: $active;
  }

  @if $focus {
    &:focus {
      --button-shadow-color: #{$focus};
    }
  }
}

@keyframes rotateIcon {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(359deg);
  }
}

.button {
  --button-shadow-color: var(--colors-primary300);

  appearance: none;
  border: none;
  outline: none;
  background-color: transparent;
  border-radius: var(--radii-xsm);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-xxsm);
  cursor: pointer;

  &:focus {
    box-shadow: 0 0 0 2px var(--button-shadow-color);
  }

  &:disabled {
    pointer-events: none;
    opacity: var(--button-disabled-opacity, 0.5);
  }

  // No icon: default padding. Comes before SIZE so the size paddings win
  // (large buttons get the wider padding).
  :where(&).noIcon {
    padding: var(--space-xxsm) var(--space-lg);
  }

  // ===========================================================================
  // SIZE
  // ===========================================================================

  :where(&).small {
    @include typography.microCopy;
    padding: var(--space-xxxsm) var(--space-xxsm);
    gap: var(--space-xxxsm);

    svg {
      width: 14px;
      height: 14px;
    }
  }

  :where(&).normal {
    @include typography.heading7;
    padding: var(--space-xxsm) var(--space-lg);

    svg {
      width: 16px;
      height: 16px;
    }
  }

  :where(&).large {
    @include typography.heading5;
    padding: var(--space-xxsm) var(--space-xxlg);
    min-height: 42px;

    svg {
      width: 18px;
      height: 18px;
    }
  }

  // ===========================================================================
  // FULL WIDTH
  // ===========================================================================

  :where(&).fullWidth {
    width: 100%;
  }

  // ===========================================================================
  // VARIANT
  // ===========================================================================

  // --- neutral ---------------------------------------------------------------
  :where(&).neutral {
    border: 1px solid var(--colors-neutral400);
    background-color: transparent;
    color: var(--colors-neutral700);

    &:hover {
      background-color: var(--colors-neutral100);
      border-color: var(--colors-neutral700);
      color: var(--colors-neutral700);
    }

    &:active {
      border-color: var(--colors-neutral800);
      color: var(--colors-neutral900);
    }
  }

  // --- primary ---------------------------------------------------------------
  :where(&).primary {
    @include filled($bg: var(--colors-primary),
      $on: var(--colors-onPrimary),
      $hover: var(--colors-primary600),
      $active: var(--colors-primary700),
    );
  }

  // --- secondary -------------------------------------------------------------
  :where(&).secondary {
    border: 1px solid var(--colors-primary);
    background-color: transparent;
    color: var(--colors-primary);

    &:hover {
      background-color: var(--colors-primary100);
      border-color: var(--colors-primary600);
      color: var(--colors-primary600);
    }

    &:active {
      border-color: var(--colors-primary700);
      color: var(--colors-primary700);
    }
  }

  // --- tertiary --------------------------------------------------------------
  // Uses the accent palette when the theme has one, neutral otherwise (an empty accent is unset).
  :where(&).tertiary {
    @include filled($bg: var(--colors-accent, var(--colors-neutral)),
      $on: var(--colors-onAccent, var(--colors-onNeutral)),
      $hover: var(--colors-accent600, var(--colors-neutral600)),
      $active: var(--colors-accent700, var(--colors-neutral700)),
      $focus: var(--colors-accent200, var(--colors-neutral200)),
    );
  }

  // --- textOnly --------------------------------------------------------------
  :where(&).textOnly {
    border: 1px solid transparent;
    background-color: transparent;
    color: var(--colors-neutral700);

    &:hover {
      background-color: var(--colors-neutral200);
    }

    &:active {
      background-color: var(--colors-neutral300);
    }
  }

  // --- danger ----------------------------------------------------------------
  :where(&).danger {
    @include filled($bg: var(--colors-danger),
      $on: var(--colors-onDanger),
      $hover: var(--colors-danger500),
      $active: var(--colors-danger600),
      $focus: var(--colors-danger200),
    );
  }

  // --- success ---------------------------------------------------------------
  :where(&).success {
    @include filled($bg: var(--colors-success),
      $on: var(--colors-onSuccess),
      $hover: var(--colors-success500),
      $active: var(--colors-success600),
      $focus: var(--colors-success200),
    );
  }

  // ===========================================================================
  // ICON POSITION
  // ===========================================================================

  :where(&).iconLeft {
    padding-left: var(--space-xxsm);
  }

  :where(&).iconRight {
    padding-right: var(--space-xxsm);
  }

  :where(&).iconOnly {
    padding: var(--space-xxsm);
    width: 32px;
    height: 32px;
  }

  // ===========================================================================
  // LOADING
  // ===========================================================================

  :where(&).loading {
    color: transparent !important;
    position: relative;
    pointer-events: none;
    user-select: none;
    text-align: center;

    :global(.loading-icon) {
      position: absolute;
      transform: translate(-50%, -50%);
      animation: rotateIcon 2s infinite linear;
    }

    svg:not(:global(.loading-icon)) {
      color: transparent;
    }
  }

  // ===========================================================================
  // COMBINATIONS
  // \`&:where(...)\` keeps these at single-class specificity too.
  // ===========================================================================

  // --- small + icon ----------------------------------------------------------
  :where(&).small {
    &:where(.iconLeft) {
      padding-left: var(--space-xxxsm);
    }

    &:where(.iconRight) {
      padding-right: var(--space-xxxsm);
    }

    &:where(.iconOnly) {
      padding: var(--space-xxxsm);
      width: 26px;
      height: 26px;
    }
  }

  // --- large + icon ----------------------------------------------------------
  :where(&).large {
    &:where(.iconLeft) {
      padding-left: var(--space-lg);
    }

    &:where(.iconRight) {
      padding-right: var(--space-lg);
    }

    &:where(.iconOnly) {
      padding: var(--space-xxsm) var(--space-xsm);
      width: 42px;
      height: 42px;
    }
  }

  // --- loading + variant / icon ----------------------------------------------
  :where(&).loading {
    &:where(.neutral, .textOnly) svg {
      color: var(--colors-neutral700);
    }

    &:where(.primary, .tertiary, .danger, .success) svg {
      color: var(--button-on-color);
    }

    &:where(.secondary) svg {
      color: var(--colors-primary);
    }

    &:where(.iconLeft) :global(.loading-icon) {
      margin-left: var(--space-xxsm);
    }

    &:where(.iconRight) :global(.loading-icon) {
      margin-right: var(--space-xxsm);
    }
  }
}`})))()}var E;function D(){return(D=e((()=>{E=`import { CheckIcon } from 'lucide-react'
import React from 'react'

import type { CSSProperties } from 'react'

import Label from 'src/components/shared/Label'
import Text from 'src/components/Text'
import { ICON_SIZE } from 'src/constants'
import { useField } from 'src/hooks'
import { capitalize, cx } from 'src/utils'

import styles from './styles.module.scss'

type CheckboxOwnProps = {
  label?: string
  description?: string
  id: string
  value?: string
  checked?: boolean
  disabled?: boolean
  state?: 'error' | 'dirty' | 'null'
  errorMsg?: string
  labelPosition?: 'left' | 'right'
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  className?: string
  style?: CSSProperties
}

export type CheckboxProps = CheckboxOwnProps
  & Omit<React.InputHTMLAttributes<HTMLInputElement>, keyof CheckboxOwnProps | 'type'>

const Checkbox = React.forwardRef(({
  id,
  value,
  label,
  description,
  checked,
  disabled = false,
  state = 'null',
  errorMsg,
  labelPosition = 'right',
  onChange,
  className,
  style,
  ...props
}: CheckboxProps, ref: React.Ref<HTMLInputElement>) => {
  const { errorId, ariaProps } = useField(id, state === 'error', Boolean(errorMsg))

  const labelElement = (
    <Label
      id={id}
      label={label}
      description={description}
      className={styles.label}
    />
  )

  return (
    <>
      <div className={cx(styles.checkbox, disabled && styles.disabled, className)} style={style}>
        {labelPosition === 'left' && labelElement}
        {/* The input is transparent, over the box: it takes the clicks, focus and keyboard */}
        <span className={styles.control}>
          <input
            ref={ref}
            className={cx(
              styles.trigger,
              state !== 'null' && styles[\`state\${capitalize(state)}\`],
              disabled && styles.disabled,
            )}
            type='checkbox'
            id={id}
            value={value}
            checked={checked}
            disabled={disabled}
            onChange={onChange}
            {...ariaProps}
            {...props}
          />
          <span className={styles.indicator} aria-hidden='true'>
            <CheckIcon size={ICON_SIZE} />
          </span>
        </span>
        {labelPosition !== 'left' && labelElement}
      </div>
      {state === 'error' && errorMsg && (
        <Text id={errorId} color='danger' variant='microCopy'>
          {errorMsg}
        </Text>
      )}
    </>
  )
})

export default Checkbox
`;try{Checkbox.displayName=`Checkbox`,Checkbox.__docgenInfo={description:``,displayName:`Checkbox`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Checkbox/index.tsx`,methods:[],props:{label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},description:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`string | undefined`}},id:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`string`}},value:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!1,tags:{},type:{name:`string | undefined`}},checked:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`checked`,required:!1,tags:{},type:{name:`boolean | undefined`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},state:{defaultValue:{value:`null`},declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`state`,required:!1,tags:{},type:{name:`"null" | "error" | "dirty" | undefined`}},errorMsg:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`errorMsg`,required:!1,tags:{},type:{name:`string | undefined`}},labelPosition:{defaultValue:{value:`right`},declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`labelPosition`,required:!1,tags:{},type:{name:`"left" | "right" | undefined`}},onChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!1,tags:{},type:{name:`((e: ChangeEvent<HTMLInputElement>) => void) | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Checkbox/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var O;function k(){return(k=e((()=>{O=`// =============================================================================
// CHECKBOX
// -----------------------------------------------------------------------------
// The native input sits on top of the visible box (.indicator), transparent: it keeps the focus,
// the keyboard (Space) and screen readers, and its state drives the box through \`+ .indicator\`.
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

.checkbox {
  width: fit-content;
  display: flex;
  gap: var(--space-xxsm);

  * {
    cursor: pointer;
  }

  .label {
    padding: 0;
    margin-top: 1.5px;
  }

  // ===========================================================================
  // DISABLED
  // ===========================================================================

  :where(&).disabled {
    pointer-events: none;

    * {
      cursor: default;
    }
  }
}

// =============================================================================
// CONTROL: the native input over the visible box
// =============================================================================

.control {
  position: relative;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
}

.trigger {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  z-index: 1;

  &:hover + .indicator {
    background-color: var(--colors-neutral100);
    border-color: var(--colors-neutral600);
  }

  // Keyboard focus only: a click doesn't leave a ring
  &:focus-visible + .indicator {
    border-color: var(--colors-neutral700);
    box-shadow: 0 0 0 2px var(--colors-primary300);
  }

  &:checked + .indicator {
    background-color: var(--colors-primary);
    border-color: var(--colors-primary);

    svg {
      visibility: visible;
    }
  }

  &:checked:hover + .indicator {
    background-color: var(--colors-primary600);
  }

  &:checked:focus-visible + .indicator {
    background-color: var(--colors-primary700);
  }

  // ===========================================================================
  // STATE
  // ===========================================================================

  :where(&).stateError + .indicator {
    border-color: var(--colors-danger);
  }

  :where(&).stateDirty + .indicator {
    border-color: var(--colors-accent);
  }

  // ===========================================================================
  // DISABLED
  // ===========================================================================

  :where(&).disabled {
    + .indicator,
    &:checked + .indicator {
      background-color: var(--colors-neutral300);
      border-color: var(--colors-neutral300);
    }
  }
}

// =============================================================================
// VISIBLE BOX
// =============================================================================

.indicator {
  width: 16px;
  height: 16px;
  border-radius: var(--radii-xxsm);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--colors-neutral500);
  background-color: transparent;
  color: var(--colors-onPrimary);

  svg {
    visibility: hidden;
  }
}
`})))()}var A;function j(){return(j=e((()=>{A=`import dayjs from 'dayjs'

import type { DatePickerWeek } from './types'
import type { KeyboardEvent } from 'react'

import styles from './styles.module.scss'
import { formatDay, VALUE_FORMATS } from './utils'

type WeekFieldProps = {
  name?: string
  label?: string
  week: DatePickerWeek | null
  formatWeek?: (week: DatePickerWeek) => string
  locale: string
  format?: string
  disabled: boolean
  onOpen: () => void
}

// A week can't be typed: the field shows it and the calendar picks it. The form gets its first day
const WeekField = ({
  name, label, week, formatWeek, locale, format, disabled, onOpen,
}: WeekFieldProps) => {
  const text = (() => {
    if (!week) return ''
    if (formatWeek) return formatWeek(week)
    return \`\${formatDay(week.start, locale, format)} – \${formatDay(week.end, locale, format)}\`
  })()

  // The field is read-only, so the keys that open a select open the calendar
  const openOnKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (['Enter', ' ', 'ArrowDown'].includes(event.key)) {
      event.preventDefault()
      onOpen()
    }
  }

  return (
    <>
      <input
        id={name}
        data-input
        readOnly
        disabled={disabled}
        className={styles.weekField}
        value={text}
        placeholder='Select a week'
        aria-label={label}
        onKeyDown={openOnKey}
      />
      <input type='hidden' name={name} value={week ? dayjs(week.start).format(VALUE_FORMATS.week) : ''} />
    </>
  )
}

export default WeekField
`;try{WeekField.displayName=`WeekField`,WeekField.__docgenInfo={description:``,displayName:`WeekField`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/DatePicker/WeekField.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/WeekField.tsx`,name:`TypeLiteral`}],description:``,name:`name`,required:!1,tags:{},type:{name:`string | undefined`}},label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/WeekField.tsx`,name:`TypeLiteral`}],description:``,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},week:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/WeekField.tsx`,name:`TypeLiteral`}],description:``,name:`week`,required:!0,tags:{},type:{name:`DatePickerWeek | null`}},formatWeek:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/WeekField.tsx`,name:`TypeLiteral`}],description:``,name:`formatWeek`,required:!1,tags:{},type:{name:`((week: DatePickerWeek) => string) | undefined`}},locale:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/WeekField.tsx`,name:`TypeLiteral`}],description:``,name:`locale`,required:!0,tags:{},type:{name:`string`}},format:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/WeekField.tsx`,name:`TypeLiteral`}],description:``,name:`format`,required:!1,tags:{},type:{name:`string | undefined`}},disabled:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/WeekField.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!0,tags:{},type:{name:`boolean`}},onOpen:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/WeekField.tsx`,name:`TypeLiteral`}],description:``,name:`onOpen`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}var M;function N(){return(N=e((()=>{M=`import * as Popover from '@radix-ui/react-popover'
import dayjs from 'dayjs'
import { CalendarDaysIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import React, {
  useEffect, useImperativeHandle, useRef, useState,
} from 'react'
import Calendar from 'react-calendar'
import * as DateInput from 'react-date-picker'

import type { DatePickerProps } from './types'

import Button from 'src/components/Button'
import Label from 'src/components/shared/Label'
import Text from 'src/components/Text'
import { ICON_SIZE } from 'src/constants'
import { useField } from 'src/hooks'
import {
  cx, getPickerInputs, resolveLocale, setPickerInputsAria,
} from 'src/utils'

import styles from './styles.module.scss'
import {
  formatShortWeekday,
  getCalendarType,
  getFieldsFormat,
  MAX_DETAILS,
  parseValue,
  TODAY_LABELS,
  VALUE_FORMATS,
} from './utils'
import { getWeek, startOfWeek } from './week'
import WeekField from './WeekField'

import 'react-date-picker/dist/DatePicker.css'

export type { DatePickerMode, DatePickerProps, DatePickerWeek } from './types'

const DatePicker = React.forwardRef(({
  name,
  label,
  error,
  value,
  onChange,
  mode: modeProp,
  isWeekSelector = false,
  formatWeek,
  locale: localeProp,
  localizeNames = false,
  format,
  disabled = false,
  fullWidth = false,
  className,
  style,
}: DatePickerProps, ref: React.Ref<HTMLInputElement>) => {
  const [isOpen, setIsOpen] = useState(false)
  const fieldRef = useRef<HTMLDivElement>(null)
  const { errorId, ariaProps } = useField(name, Boolean(error), Boolean(error))

  useImperativeHandle(ref, () => getPickerInputs(fieldRef.current)[0])
  // After every render, since the library can render its inputs again (e.g. a new format)
  useEffect(() => setPickerInputsAria(fieldRef.current, ariaProps))

  const mode = modeProp ?? (isWeekSelector ? 'week' : 'day')
  const locale = resolveLocale(localeProp)
  // The fields are numbers, so they follow the locale. The names are in English unless asked
  const namesLocale = localizeNames ? locale : 'en-US'
  const calendarType = getCalendarType(locale)

  const date = value ? parseValue(value) : null
  const week = mode === 'week' && date ? getWeek(date, calendarType) : null

  const change = (next: Date | null) => {
    const day = next && mode === 'week' ? startOfWeek(next, calendarType) : dayjs(next)
    onChange(next ? day.format(VALUE_FORMATS[mode]) : '')
  }

  const select = (next: Date | null) => {
    change(next)
    setIsOpen(false)
  }

  return (
    <div
      className={cx(
        styles.datePicker,
        error && styles.hasError,
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        className,
      )}
      style={style}
    >
      {label && <Label id={name} label={label} />}
      <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
        {/* The calendar lines up with the whole field, not only with its button */}
        <Popover.Anchor asChild>
          <div ref={fieldRef} className={cx(styles.field, isOpen && styles.isOpen)}>
            {mode === 'week' ? (
              <WeekField
                name={name}
                label={label}
                week={week}
                formatWeek={formatWeek}
                locale={locale}
                format={format}
                disabled={disabled}
                onOpen={() => setIsOpen(true)}
              />
            ) : (
              <DateInput.DatePicker
                name={name}
                onChange={next => change(next as Date | null)}
                value={date}
                disabled={disabled}
                // The date is split into day, month and year fields. Each one has the field's label
                dayAriaLabel={label ? \`\${label}, day\` : 'Day'}
                monthAriaLabel={label ? \`\${label}, month\` : 'Month'}
                yearAriaLabel={label ? \`\${label}, year\` : 'Year'}
                nativeInputAriaLabel={label}
                // The calendar is ours (below), so it can have a footer and render in a portal
                disableCalendar
                openCalendarOnFocus={false}
                clearIcon={null}
                locale={locale}
                format={getFieldsFormat(mode, format)}
                maxDetail={MAX_DETAILS[mode]}
              />
            )}
            <Popover.Trigger
              className={styles.fieldButton}
              aria-label={label ? \`\${label}, open calendar\` : 'Open calendar'}
              disabled={disabled}
            >
              <CalendarDaysIcon size={ICON_SIZE} />
            </Popover.Trigger>
          </div>
        </Popover.Anchor>

        <Popover.Portal>
          <Popover.Content
            className={cx(styles.calendar, mode === 'week' && styles.weekMode)}
            align='start'
            sideOffset={4}
            collisionPadding={8}
            onOpenAutoFocus={event => {
              // Focus the selected day, or today when there's none, instead of the first button
              event.preventDefault()
              const content = event.currentTarget as HTMLElement
              const tile = content.querySelector<HTMLElement>('.react-calendar__tile--active')
                ?? content.querySelector<HTMLElement>('.react-calendar__tile--now')
              tile?.focus()
            }}
          >
            <Calendar
              // A week is a range, so all its days are selected
              value={week ? [week.start, week.end] : date}
              onChange={next => select(next as Date | null)}
              locale={namesLocale}
              // From the locale, not namesLocale: English names keep the locale's first weekday
              calendarType={calendarType}
              maxDetail={MAX_DETAILS[mode]}
              // A week is also picked from its number
              showWeekNumbers={mode === 'week'}
              onClickWeekNumber={(_, day) => select(day)}
              prevLabel={<ChevronLeftIcon size={ICON_SIZE} />}
              nextLabel={<ChevronRightIcon size={ICON_SIZE} />}
              prevAriaLabel='Previous'
              nextAriaLabel='Next'
              // Years are reached by clicking the month label, so the double arrows aren't needed
              prev2Label={null}
              next2Label={null}
              formatMonthYear={(_, day) => day.toLocaleDateString(namesLocale, {
                month: 'long',
                year: 'numeric',
              })}
              formatShortWeekday={(_, day) => formatShortWeekday(namesLocale, day)}
              formatMonth={(_, day) => day.toLocaleDateString(namesLocale, {
                month: 'long',
              })}
            />
            <div className={styles.footer}>
              <Button
                variant='textOnly'
                className={styles.footerButton}
                disabled={!value}
                onClick={() => select(null)}
              >
                Clear
              </Button>
              <Button
                variant='secondary'
                className={styles.footerButton}
                onClick={() => select(new Date())}
              >
                {TODAY_LABELS[mode]}
              </Button>
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>

      {error && (
        <Text id={errorId} color='danger' variant='microCopy'>
          {String(error)}
        </Text>
      )}
    </div>
  )
})

export default DatePicker
`;try{DatePickerWeek.displayName=`DatePickerWeek`,DatePickerWeek.__docgenInfo={description:"A picked week, as `formatWeek` gets it",displayName:`DatePickerWeek`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/DatePicker/index.tsx`,methods:[],props:{},tags:{}}}catch{}try{DatePicker.displayName=`DatePicker`,DatePicker.__docgenInfo={description:``,displayName:`DatePicker`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/DatePicker/index.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`name`,required:!1,tags:{},type:{name:`string | undefined`}},label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},error:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`error`,required:!1,tags:{},type:{name:`string | null | undefined`}},value:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`value`,required:!1,tags:{},type:{name:`string | undefined`}},onChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!0,tags:{},type:{name:`(value: string) => void`}},mode:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`mode`,required:!1,tags:{},type:{name:`DatePickerMode | undefined`}},isWeekSelector:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`isWeekSelector`,required:!1,tags:{deprecated:"Use `mode='week'`"},type:{name:`boolean | undefined`}},formatWeek:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`formatWeek`,required:!1,tags:{},type:{name:`((week: DatePickerWeek) => string) | undefined`}},locale:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`locale`,required:!1,tags:{},type:{name:`string | undefined`}},localizeNames:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:`Shows the month and weekday names in the locale's language instead of English`,name:`localizeNames`,required:!1,tags:{},type:{name:`boolean | undefined`}},format:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:`Overrides the locale's field order, e.g. 'dd/MM/y' (Unicode tokens: d, dd, M, MM, y)`,name:`format`,required:!1,tags:{},type:{name:`string | undefined`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},fullWidth:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`fullWidth`,required:!1,tags:{},type:{name:`boolean | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/DatePicker/types.ts`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var P;function F(){return(F=e((()=>{P=`// =============================================================================
// DATE PICKER
// -----------------------------------------------------------------------------
// Styles the third-party react-date-picker (typed fields) and react-calendar
// (dropdown) markup, so their classes are wrapped in :global(...).
// The field, the popover and its footer are shared with TimePicker (styles/picker).
// The calendar renders in a portal, outside \`.datePicker\`, so it has its own
// root class (.calendar).
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/picker';

.datePicker {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xxxsm);

  @include picker.field('react-date-picker');

  // The read-only field of a week picker. Below the button's click area, so a click opens the
  // calendar; it takes focus from the keyboard
  .weekField {
    flex-grow: 1;
    min-width: 0;
    width: 196px;
    height: 100%;
    padding: 0;
    border: none;
    outline: none;
    background-color: transparent;
    font: inherit;
    color: inherit;

    &::placeholder {
      color: var(--colors-neutral);
      opacity: 1;
    }
  }
}

// =============================================================================
// CALENDAR
// =============================================================================

.calendar {
  // --highlight (today and the weekdays) comes from picker.popover
  @include picker.popover;

  // 7 columns of 36px squares
  :global(.react-calendar) {
    width: 252px;
  }

  // Only the calendar's own buttons; the footer uses Button
  :global(.react-calendar) button {
    appearance: none;
    border: 1px solid transparent;
    outline: none;
    padding: 0;
    background-color: transparent;
    border-radius: var(--radii-xsm);
    font: inherit;
    color: inherit;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;

    &:focus-visible {
      box-shadow: 0 0 0 2px var(--colors-primary300);
    }

    &:disabled {
      color: var(--colors-neutral400);
      cursor: default;
    }
  }

  // ===========================================================================
  // HEADER
  // ===========================================================================

  :global(.react-calendar__navigation) {
    display: flex;
    align-items: center;
    gap: var(--space-xxxsm);
    margin-bottom: var(--space-xxsm);

    button {
      height: var(--sizes-xxxlg);
      min-width: var(--sizes-xxxlg);

      &:hover {
        background-color: var(--colors-neutral200);
      }

      &:active {
        background-color: var(--colors-neutral300);
      }
    }

    :global(.react-calendar__navigation__label) {
      color: var(--colors-primary);
      font-weight: var(--fontWeights-md);
    }
  }

  // ===========================================================================
  // WEEKDAYS
  // ===========================================================================

  :global(.react-calendar__month-view__weekdays) {
    padding-bottom: var(--space-xxxsm);
  }

  :global(.react-calendar__month-view__weekdays__weekday) {
    text-align: center;
    font-size: var(--fontSizes-xsm);

    abbr {
      text-decoration: none;
      color: var(--highlight);
    }
  }

  // ===========================================================================
  // TILES
  // ===========================================================================

  button:global(.react-calendar__tile) {
    &:hover {
      background-color: var(--colors-neutral200);
    }

    &:active {
      background-color: var(--colors-neutral300);
    }
  }

  // Days are squares; months, years and decades fill a 3-column grid of about the same height
  button:global(.react-calendar__month-view__days__day) {
    aspect-ratio: 1;
  }

  button:global(.react-calendar__year-view__months__month),
  button:global(.react-calendar__decade-view__years__year),
  button:global(.react-calendar__century-view__decades__decade) {
    height: 50px;
  }

  // days from the previous and next month
  button:global(.react-calendar__month-view__days__day--neighboringMonth) {
    color: var(--colors-neutral);
  }

  // today: outlined, so it doesn't compete with the selected day
  button:global(.react-calendar__tile--now) {
    border-color: var(--highlight);
    color: var(--highlight);
    font-weight: var(--fontWeights-md);
  }

  // the selected day, month or year, and every day of the selected week
  button:global(.react-calendar__tile--active) {
    background-color: var(--colors-primary);
    border-color: var(--colors-primary);
    color: var(--colors-onPrimary);

    &:hover {
      background-color: var(--colors-primary600);
    }

    &:active {
      background-color: var(--colors-primary700);
    }
  }
}

// =============================================================================
// WEEK PICKER
// -----------------------------------------------------------------------------
// The days are rows of 7 buttons in one container, so the nth row is the
// buttons 7n - 6 to 7n. A week is drawn as one band: square inside, rounded at
// both ends. Pointing at, or focusing, a day or a week number shows its week.
// =============================================================================

$week-rows: 6;

@function week-row($row) {
  @return ':nth-child(n + #{7 * $row - 6}):nth-child(-n + #{7 * $row})';
}

:where(.calendar).weekMode {
  // 8 columns: the week numbers and the 7 days
  :global(.react-calendar) {
    width: 288px;
  }

  button:global(.react-calendar__month-view__days__day) {
    border-radius: 0;

    &:nth-child(7n + 1) {
      border-start-start-radius: var(--radii-xsm);
      border-end-start-radius: var(--radii-xsm);
    }

    &:nth-child(7n) {
      border-start-end-radius: var(--radii-xsm);
      border-end-end-radius: var(--radii-xsm);
    }
  }

  // The week numbers, quieter than the days. Squares, like the days, so each lines up with its row
  :global(.react-calendar__month-view__weekNumbers) button {
    aspect-ratio: 1;
    font-size: var(--fontSizes-xsm);
    color: var(--colors-neutral);

    &:hover {
      color: var(--colors-neutral700);
    }
  }

  @for $row from 1 through $week-rows {
    $days: ':global(.react-calendar__month-view__days)';
    $week-number: ':global(.react-calendar__month-view__weekNumbers) > :nth-child(#{$row})';
    $day: 'button#{week-row($row)}';

    #{$days}:has(> #{$day}:is(:hover, :focus-visible)) > #{$day},
    :global(.react-calendar__month-view):has(#{$week-number}:is(:hover, :focus-visible)) #{$days} > #{$day} {
      background-color: var(--colors-neutral200);

      &:global(.react-calendar__tile--active) {
        background-color: var(--colors-primary600);
      }
    }
  }
}
`})))()}var I;function L(){return(L=e((()=>{I=`import * as AlertDialog from '@radix-ui/react-alert-dialog'
import React from 'react'

import type { CSSProperties } from 'react'

import Button from 'src/components/Button'
import Flex from 'src/elements/Flex'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

export type DialogProps = {
  open: boolean
  variant?: 'confirm' | 'success' | 'danger'
  confirmButtonText?: string
  cancelButtonText?: string
  closeFn: () => void
  title: string
  description?: string
  children?: React.ReactNode
  onConfirm: () => void
  className?: string
  style?: CSSProperties
}

const Dialog = ({
  open = false,
  variant = 'confirm',
  confirmButtonText,
  cancelButtonText,
  closeFn,
  title,
  description,
  children,
  onConfirm,
  className,
  style,
}: DialogProps) => {
  const handleConfirm = () => {
    onConfirm()
    closeFn()
  }

  return (
    <AlertDialog.Root open={open}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className={styles.overlay} />
        <AlertDialog.Content
          className={cx(styles.content, className)}
          style={style}
          onEscapeKeyDown={closeFn}
          onOpenAutoFocus={event => event.preventDefault()}
        >
          <AlertDialog.Title className={styles.title}>
            {title}
          </AlertDialog.Title>
          {description && (
            <AlertDialog.Description className={styles.description}>
              {description}
            </AlertDialog.Description>
          )}
          {children}
          <Flex justify='end' gap='xxsm'>
            <AlertDialog.Cancel asChild>
              <Button variant='neutral' onClick={closeFn}>
                {cancelButtonText || 'Cancel'}
              </Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action asChild>
              <Button
                variant={variant === 'success' ? 'success' : variant === 'danger' ? 'danger' : 'primary'}
                onClick={handleConfirm}
              >
                {confirmButtonText || 'Confirm'}
              </Button>
            </AlertDialog.Action>
          </Flex>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}

export default Dialog
`;try{Dialog.displayName=`Dialog`,Dialog.__docgenInfo={description:``,displayName:`Dialog`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Dialog/index.tsx`,methods:[],props:{open:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Dialog/index.tsx`,name:`TypeLiteral`}],description:``,name:`open`,required:!1,tags:{},type:{name:`boolean`}},variant:{defaultValue:{value:`confirm`},declarations:[{fileName:`redlight-ds/src/components/Dialog/index.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`"danger" | "success" | "confirm" | undefined`}},confirmButtonText:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Dialog/index.tsx`,name:`TypeLiteral`}],description:``,name:`confirmButtonText`,required:!1,tags:{},type:{name:`string | undefined`}},cancelButtonText:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Dialog/index.tsx`,name:`TypeLiteral`}],description:``,name:`cancelButtonText`,required:!1,tags:{},type:{name:`string | undefined`}},closeFn:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Dialog/index.tsx`,name:`TypeLiteral`}],description:``,name:`closeFn`,required:!0,tags:{},type:{name:`() => void`}},title:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Dialog/index.tsx`,name:`TypeLiteral`}],description:``,name:`title`,required:!0,tags:{},type:{name:`string`}},description:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Dialog/index.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`string | undefined`}},onConfirm:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Dialog/index.tsx`,name:`TypeLiteral`}],description:``,name:`onConfirm`,required:!0,tags:{},type:{name:`() => void`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Dialog/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Dialog/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var R;function z(){return(z=e((()=>{R=`// =============================================================================
// DIALOG
// =============================================================================

@use 'styles/typography';

@keyframes overlayShow {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@keyframes contentShow {
  0% { opacity: 0; transform: translate(-50%, -48%) scale(0.96); }
  100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}

// =============================================================================
// OVERLAY
// =============================================================================

.overlay {
  z-index: 100;
  background-color: rgba(0, 0, 0, 0.4);
  position: fixed;
  inset: 0;
  animation: overlayShow 150ms cubic-bezier(0.16, 1, 0.3, 1);
}

// =============================================================================
// CONTENT
// =============================================================================

.content {
  display: flex;
  flex-direction: column;
  gap: var(--space-xxxlg);
  z-index: 101;
  background-color: var(--colors-white);
  border-radius: var(--radii-sm);
  box-shadow: var(--shadows-mainShadow);
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 90vw;
  min-width: 300px;
  max-width: 500px;
  max-height: 85vh;
  padding: var(--space-xxlg);
  animation: contentShow 150ms cubic-bezier(0.16, 1, 0.3, 1);

  &:focus { outline: none; }
}

.title {
  margin: 0;
  @include typography.heading3;
  color: var(--colors-neutral800);
}

.description {
  @include typography.paragraph;
  color: var(--colors-neutral600);
}
`})))()}var B;function V(){return(V=e((()=>{B=`import type { CSSProperties } from 'react'

import Button from 'src/components/Button'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

type OptionType = { label: string; value: string }

export type GroupButtonsProps = {
  buttons: OptionType[]
  selectedButton: string
  onButtonSelect: (button: string) => void
  className?: string
  style?: CSSProperties
}

const GroupButtons = ({
  buttons,
  selectedButton,
  onButtonSelect,
  className,
  style,
}: GroupButtonsProps) => (
  <div className={cx(styles.groupButtons, className)} style={style}>
    {buttons.map((button, index) => (
      <Button
        key={button.value + Number(index)}
        onClick={() => onButtonSelect(button.value)}
        variant={button.value === selectedButton ? 'primary' : 'secondary'}
        aria-pressed={button.value === selectedButton}
        className={styles.button}
      >
        {button.label}
      </Button>
    ))}
  </div>
)

export default GroupButtons
`;try{GroupButtons.displayName=`GroupButtons`,GroupButtons.__docgenInfo={description:``,displayName:`GroupButtons`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/GroupButtons/index.tsx`,methods:[],props:{buttons:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/GroupButtons/index.tsx`,name:`TypeLiteral`}],description:``,name:`buttons`,required:!0,tags:{},type:{name:`OptionType[]`}},selectedButton:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/GroupButtons/index.tsx`,name:`TypeLiteral`}],description:``,name:`selectedButton`,required:!0,tags:{},type:{name:`string`}},onButtonSelect:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/GroupButtons/index.tsx`,name:`TypeLiteral`}],description:``,name:`onButtonSelect`,required:!0,tags:{},type:{name:`(button: string) => void`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/GroupButtons/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/GroupButtons/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var H;function U(){return(U=e((()=>{H=`// =============================================================================
// GROUP BUTTONS
// =============================================================================

.groupButtons {
  display: flex;
  overflow: hidden;
  border-radius: var(--radii-xsm);
  border: 1px solid var(--colors-primary);

  // Each button in the group
  .button {
    position: relative;
    min-width: 72px;
    flex: 1 1 0px;
    border-radius: 0;
    border: 0;

    &:focus {
      box-shadow: none;
    }

    // divider between buttons
    &:before {
      content: "";
      display: block;
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      width: 1px;
      background-color: var(--colors-primary);
    }

    &:first-child:before {
      display: none;
    }
  }
}
`})))()}var W;function G(){return(G=e((()=>{W=`import React from 'react'

import type { ChangeEvent } from 'react'

import Button from 'src/components/Button'
import Label from 'src/components/shared/Label'
import Text from 'src/components/Text'
import Flex from 'src/elements/Flex'
import { useField } from 'src/hooks'
import { capitalize, cx } from 'src/utils'

import styles from './styles.module.scss'

type IconPosition = 'left' | 'right' | 'null'

const iconPositionClasses: Record<IconPosition, string> = {
  left: styles.iconLeft,
  right: styles.iconRight,
  null: styles.noIcon,
}

export type InputProps = {
  id?: string
  type?: string
  name?: string
  label?: string
  value?: string
  placeholder?: string
  description?: string
  iconComponent?: React.ElementType
  errorMsg?: string
  variant?: 'simple' | 'null'
  state?: 'error' | 'dirty' | 'disabled' | 'null'
  iconPosition?: IconPosition
  required?: boolean
  onClickIcon?: () => void
  // Accessible name of the icon button, e.g. 'Show password'. Needed together with onClickIcon
  iconLabel?: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  containerProps?: React.HTMLAttributes<HTMLDivElement>
  fullWidth?: boolean
  disabled?: boolean,
} & React.InputHTMLAttributes<HTMLInputElement>

const Input = React.forwardRef(({
  id,
  type = 'text',
  name,
  label,
  value,
  placeholder,
  description,
  iconComponent: Icon,
  errorMsg,
  state = 'null',
  iconPosition = 'right',
  onClickIcon,
  iconLabel,
  onChange,
  className,
  variant = 'null',
  required = false,
  containerProps,
  fullWidth = false,
  disabled = false,
  ...props
}: InputProps, ref: React.Ref<HTMLInputElement>) => {
  const { fieldId, errorId, ariaProps } = useField(id || name, state === 'error', Boolean(errorMsg))

  const renderIcon = () => {
    if (!Icon) return null
    if (onClickIcon) {
      return (
        <Button
          onClick={onClickIcon}
          iconComponent={Icon}
          iconPosition='iconOnly'
          variant='textOnly'
          className={styles.iconButton}
          aria-label={iconLabel}
        />
      )
    }
    return (
      <Flex style={{ padding: 'var(--space-xxsm)' }}>
        <Icon />
      </Flex>
    )
  }
  const iconPos = Icon ? iconPosition : 'null'

  return (
    <div
      className={cx(
        styles.wrapper,
        variant === 'simple' && styles.simple,
        fullWidth ? styles.fullWidth : styles.notFullWidth,
      )}
      {...containerProps}
    >
      <div className={cx(styles.input, iconPositionClasses[iconPos])}>
        {label || description ? (
          <Label
            id={fieldId}
            label={label}
            description={description}
            className={styles.label}
          />
        ) : null}
        <input
          className={cx(
            styles.field,
            variant === 'simple' && styles.simple,
            state && state !== 'null' && styles[\`state\${capitalize(state)}\`],
            className,
          )}
          id={fieldId}
          ref={ref}
          name={name}
          value={value}
          type={type}
          placeholder={placeholder}
          required={required}
          disabled={disabled || state === 'disabled'}
          {...ariaProps}
          onChange={e => {
            const { value: rawValue } = e.target
            // An empty field is null for every type. Converting first would turn it into 0
            let finalValue: string | null = rawValue === '' ? null : rawValue
            if (type === 'number' && finalValue !== null) {
              finalValue = Number(finalValue) as unknown as string
            }
            const target = {
              value: finalValue, name: name || id
            } as (EventTarget & HTMLInputElement)
            const event = { target } as ChangeEvent<HTMLInputElement>
            onChange(event)
          }}
          {...props}
        />
        <div className={cx(styles.iconWrapper, iconPositionClasses[iconPos])}>
          {Icon && iconPos === 'left' && renderIcon()}
          {Icon && iconPos === 'right' && renderIcon()}
        </div>
      </div>
      {state === 'error' && errorMsg && (
        <Text id={errorId} color='danger' variant='microCopy'>
          {errorMsg}
        </Text>
      )}
    </div>
  )
})

export default Input
`;try{Input.displayName=`Input`,Input.__docgenInfo={description:``,displayName:`Input`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Input/index.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`HTMLAttributes`}],description:``,name:`id`,required:!1,tags:{},type:{name:`string | undefined`}},type:{defaultValue:{value:`text`},declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`InputHTMLAttributes`}],description:``,name:`type`,required:!1,tags:{},type:{name:`string | undefined`}},name:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`InputHTMLAttributes`}],description:``,name:`name`,required:!1,tags:{},type:{name:`string | undefined`}},label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`}],description:``,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},value:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`InputHTMLAttributes`}],description:``,name:`value`,required:!1,tags:{},type:{name:`string | (string & readonly string[]) | undefined`}},placeholder:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`InputHTMLAttributes`}],description:``,name:`placeholder`,required:!1,tags:{},type:{name:`string | undefined`}},description:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`string | undefined`}},iconComponent:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`}],description:``,name:`iconComponent`,required:!1,tags:{},type:{name:`ElementType<any, keyof IntrinsicElements> | undefined`}},errorMsg:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`}],description:``,name:`errorMsg`,required:!1,tags:{},type:{name:`string | undefined`}},variant:{defaultValue:{value:`null`},declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`"null" | "simple" | undefined`}},state:{defaultValue:{value:`null`},declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`}],description:``,name:`state`,required:!1,tags:{},type:{name:`"disabled" | "null" | "error" | "dirty" | undefined`}},iconPosition:{defaultValue:{value:`right`},declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`}],description:``,name:`iconPosition`,required:!1,tags:{},type:{name:`IconPosition | undefined`}},required:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`InputHTMLAttributes`}],description:``,name:`required`,required:!1,tags:{},type:{name:`boolean | undefined`}},onClickIcon:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`}],description:``,name:`onClickIcon`,required:!1,tags:{},type:{name:`(() => void) | undefined`}},iconLabel:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`}],description:``,name:`iconLabel`,required:!1,tags:{},type:{name:`string | undefined`}},onChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`InputHTMLAttributes`}],description:``,name:`onChange`,required:!1,tags:{},type:{name:`((event: ChangeEvent<HTMLInputElement>) => void) & ChangeEventHandler<HTMLInputElement>`}},containerProps:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`}],description:``,name:`containerProps`,required:!1,tags:{},type:{name:`HTMLAttributes<HTMLDivElement> | undefined`}},fullWidth:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`}],description:``,name:`fullWidth`,required:!1,tags:{},type:{name:`boolean | undefined`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Input/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`InputHTMLAttributes`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}}},tags:{}}}catch{}})))()}var K;function q(){return(q=e((()=>{K=`// =============================================================================
// INPUT
// -----------------------------------------------------------------------------
// .wrapper > .input (label + field + icon) + error message
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/typography';

.wrapper {
  min-width: 256px;
  max-width: 100%;
  width: fit-content;
  display: flex;
  flex-direction: column;

  span {
    margin-top: var(--space-xxxsm);
  }

  // ===========================================================================
  // VARIANT
  // ===========================================================================

  :where(&).simple {
    width: 100%;
  }

  // ===========================================================================
  // FULL WIDTH
  // ===========================================================================

  :where(&).fullWidth {
    width: 100%;
  }

  :where(&).notFullWidth {
    width: fit-content;

    input {
      min-width: 256px;
    }
  }
}

// =============================================================================
// ICON
// =============================================================================

.iconWrapper {
  position: absolute;
  bottom: 0;

  svg {
    width: 16px;
    height: 16px;
  }

  .iconButton {
    pointer-events: all;

    &:hover {
      background: transparent;
    }

    &:focus {
      box-shadow: none;
    }
  }

  // ===========================================================================
  // ICON POSITION
  // ===========================================================================

  :where(&).iconLeft {
    justify-content: flex-start;
    left: 0;
  }

  :where(&).iconRight {
    justify-content: flex-end;
    right: 0;
  }

  :where(&).noIcon {
    display: none;
  }
}

// =============================================================================
// FIELD
// =============================================================================

.field {
  position: relative;
  height: 32px;
  width: 100%;
  padding: var(--space-xxsm);
  border-radius: var(--radii-xsm);
  appearance: none;
  outline: none;
  background-color: transparent;
  @include typography.microCopy;
  color: var(--colors-neutral800);
  border: 1px solid var(--colors-neutral400);
  display: inline-flex;
  align-items: center;
  justify-content: space-between;

  &::placeholder {
    color: var(--colors-neutral);
  }

  &:hover {
    background-color: var(--colors-neutral100);
    border-color: var(--colors-neutral600);
  }

  &:focus {
    border-color: var(--colors-primary);
  }

  &:disabled {
    background-color: var(--colors-neutral200);
    border-color: var(--colors-neutral200);
    color: var(--colors-neutral);
    pointer-events: none;
  }

  // ===========================================================================
  // VARIANT
  // ===========================================================================

  :where(&).simple {
    min-width: 80px;
    border: none;
    border-bottom: 1px solid var(--colors-neutral200);
    border-radius: 0;
    border-color: transparent;

    &::placeholder {
      color: var(--colors-neutral400);
      opacity: 1;
    }

    &:hover {
      background: var(--colors-primary200);
    }

    &:focus {
      border-color: var(--colors-primary);
    }
  }

  // ===========================================================================
  // STATE
  // ===========================================================================

  :where(&).stateError {
    border-color: var(--colors-danger);

    &:focus {
      border-color: var(--colors-danger);
    }
  }

  :where(&).stateDirty {
    border-color: var(--colors-accent);
  }

  :where(&).stateDisabled {
    background-color: var(--colors-neutral200);
    border-color: var(--colors-neutral200);
    color: var(--colors-neutral);
    pointer-events: none;
  }
}

// =============================================================================
// LABEL + FIELD + ICON
// =============================================================================

.input {
  width: 100%;
  display: inline-block;
  position: relative;

  .label {
    padding-bottom: var(--space-xxxsm);
  }

  // ===========================================================================
  // ICON POSITION (room for the icon inside the field)
  // ===========================================================================

  :where(&).iconLeft .field {
    padding-left: var(--space-xxxlg);
  }

  :where(&).iconRight .field {
    padding-right: var(--space-xxxlg);
  }
}`})))()}var pe;function me(){return(me=e((()=>{pe=`import React from 'react'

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
`;try{Link.displayName=`Link`,Link.__docgenInfo={description:``,displayName:`Link`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Link/index.tsx`,methods:[],props:{href:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Link/index.tsx`,name:`TypeLiteral`}],description:``,name:`href`,required:!0,tags:{},type:{name:`string`}},openInNewTab:{defaultValue:{value:`true`},declarations:[{fileName:`redlight-ds/src/components/Link/index.tsx`,name:`TypeLiteral`}],description:``,name:`openInNewTab`,required:!1,tags:{},type:{name:`boolean | undefined`}},size:{defaultValue:{value:`regular`},declarations:[{fileName:`redlight-ds/src/components/Link/index.tsx`,name:`TypeLiteral`}],description:``,name:`size`,required:!1,tags:{},type:{name:`"small" | "regular" | undefined`}},danger:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Link/index.tsx`,name:`TypeLiteral`}],description:``,name:`danger`,required:!1,tags:{},type:{name:`boolean | undefined`}},darkBackground:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Link/index.tsx`,name:`TypeLiteral`}],description:``,name:`darkBackground`,required:!1,tags:{},type:{name:`boolean | undefined`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Link/index.tsx`,name:`TypeLiteral`}],description:`Shows the link greyed out: it has no address, so it can't be followed or focused`,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Link/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Link/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var he;function ge(){return(ge=e((()=>{he=`// =============================================================================
// LINK
// -----------------------------------------------------------------------------
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/typography';

.link {
  color: var(--colors-primary);
  text-decoration: underline;
  cursor: pointer;
  padding: var(--space-xxxsm);

  &:hover {
    color: var(--colors-primary600);
    text-decoration: none;
  }

  &:active {
    color: var(--colors-primary700);
    text-decoration: underline;
  }

  &:focus {
    color: var(--colors-primary600);
    text-decoration: none;
    border-radius: var(--radii-xsm);
    outline: 1px solid var(--colors-primary200);
  }

  // ===========================================================================
  // SIZE
  // ===========================================================================

  :where(&).regular { @include typography.paragraph; }
  :where(&).small { @include typography.textBlock; }

  // ===========================================================================
  // DANGER
  // ===========================================================================

  :where(&).danger {
    color: var(--colors-danger);

    &:hover { color: var(--colors-danger500); }
    &:active { color: var(--colors-danger600); }

    &:focus {
      color: var(--colors-danger600);
      outline: 1px solid var(--colors-danger100);
    }
  }

  // ===========================================================================
  // DARK BACKGROUND
  // ===========================================================================

  :where(&).darkBackground {
    color: var(--colors-white);

    &:hover { color: var(--colors-primary200); }
    &:active { color: var(--colors-primary200); }

    &:focus {
      color: var(--colors-primary200);
      outline: 1px solid var(--colors-primary600);
    }
  }

  // ===========================================================================
  // DISABLED (last, so it wins over danger and darkBackground)
  // ===========================================================================

  :where(&).disabled {
    &, &:hover, &:active, &:focus {
      color: var(--colors-neutral400);
      text-decoration: none;
      outline: none;
      cursor: default;
    }
  }
}
`})))()}var _e;function ve(){return(ve=e((()=>{_e=`import * as RadixDialog from '@radix-ui/react-dialog'
import { XIcon } from 'lucide-react'
import React, { ReactElement } from 'react'

import { cx } from 'src/utils'

import styles from './styles.module.scss'

export type ModalProps = {
  open: boolean
  openFn?: () => void
  closeFn: () => void
  renderTrigger?: () => ReactElement
  title?: string
  description?: string
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

const Modal = ({
  open = false,
  openFn,
  closeFn,
  renderTrigger,
  title,
  description,
  children,
  className,
  style,
}: ModalProps) => (
  // Radix reports every open and close here: the trigger, the close button, Escape and a click
  // outside. Without it, clicking the trigger did nothing, because \`open\` is controlled
  <RadixDialog.Root open={open} onOpenChange={isOpen => (isOpen ? openFn?.() : closeFn())}>
    <RadixDialog.Trigger asChild>
      {renderTrigger && renderTrigger()}
    </RadixDialog.Trigger>
    <RadixDialog.Portal>
      <RadixDialog.Overlay className={styles.overlay} />
      <RadixDialog.Content
        style={style}
        className={cx(styles.content, className)}
        onOpenAutoFocus={event => event.preventDefault()}
      >
        {title && (
          <RadixDialog.Title className={styles.title}>
            {title}
          </RadixDialog.Title>
        )}
        {description && (
          <RadixDialog.Description className={styles.description}>
            {description}
          </RadixDialog.Description>
        )}
        {children}
        <RadixDialog.Close className={styles.close} aria-label='Close'>
          <XIcon />
        </RadixDialog.Close>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  </RadixDialog.Root>
)

export default Modal
`;try{Modal.displayName=`Modal`,Modal.__docgenInfo={description:``,displayName:`Modal`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Modal/index.tsx`,methods:[],props:{open:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Modal/index.tsx`,name:`TypeLiteral`}],description:``,name:`open`,required:!1,tags:{},type:{name:`boolean`}},openFn:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Modal/index.tsx`,name:`TypeLiteral`}],description:``,name:`openFn`,required:!1,tags:{},type:{name:`(() => void) | undefined`}},closeFn:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Modal/index.tsx`,name:`TypeLiteral`}],description:``,name:`closeFn`,required:!0,tags:{},type:{name:`() => void`}},renderTrigger:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Modal/index.tsx`,name:`TypeLiteral`}],description:``,name:`renderTrigger`,required:!1,tags:{},type:{name:`(() => ReactElement<any, string | JSXElementConstructor<any>>) | undefined`}},title:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Modal/index.tsx`,name:`TypeLiteral`}],description:``,name:`title`,required:!1,tags:{},type:{name:`string | undefined`}},description:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Modal/index.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`string | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Modal/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Modal/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var ye;function be(){return(be=e((()=>{ye=`// =============================================================================
// MODAL
// =============================================================================

@use 'styles/typography';

@keyframes overlayShow {
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}

@keyframes contentShow {
  0% {
    opacity: 0;
    transform: translate(-50%, -48%) scale(0.96);
  }

  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

// =============================================================================
// OVERLAY
// =============================================================================

.overlay {
  z-index: 100;
  background-color: rgba(0, 0, 0, 0.4);
  position: fixed;
  inset: 0;
  animation: overlayShow 150ms cubic-bezier(0.16, 1, 0.3, 1);
}

// =============================================================================
// CONTENT
// =============================================================================

.content {
  display: flex;
  flex-direction: column;
  gap: var(--space-xxxlg);
  z-index: 101;
  background-color: var(--colors-white);
  border-radius: var(--radii-sm);
  box-shadow: var(--shadows-cardShadow);
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  min-width: 300px;
  max-width: 600px;
  max-height: 85vh;
  overflow-y: auto;
  padding: var(--space-xxlg);
  animation: contentShow 150ms cubic-bezier(0.16, 1, 0.3, 1);

  &:focus {
    outline: none;
  }
}

// close button
.close {
  all: unset;
  cursor: pointer;
  position: absolute;
  top: var(--space-xxlg);
  right: var(--space-xlg);
  display: flex;
  border-radius: var(--radii-xsm);
  color: var(--colors-neutral900);

  svg {
    width: 24px;
    height: 24px;
  }

  &:focus-visible {
    outline: 2px solid var(--colors-primary);
  }
}

.title {
  margin: 0;
  @include typography.heading3;
  color: var(--colors-neutral800);
}

.description {
  @include typography.paragraph;
  color: var(--colors-neutral600);
}`})))()}var xe;function Se(){return(Se=e((()=>{xe=`import React from 'react'

import type { CSSProperties } from 'react'

import SearchableSelect from 'src/components/SearchableSelect'

type OptionType = { label: string; value: string }

/** @deprecated Use \`SearchableSelectProps\` with \`isMulti\`. */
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
 * @deprecated Use \`<SearchableSelect isMulti />\`, which takes the same props. MultiSelect will be
 * removed in 0.4.0.
 */
const MultiSelect = React.forwardRef((
  { placeholder = 'Select...', ...props }: MultiSelectProps,
  ref: React.Ref<HTMLInputElement>,
) => <SearchableSelect ref={ref} isMulti placeholder={placeholder} {...props} />)

export default MultiSelect
`;try{MultiSelect.displayName=`MultiSelect`,MultiSelect.__docgenInfo={description:``,displayName:`MultiSelect`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/MultiSelect/index.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},value:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!0,tags:{},type:{name:`string[]`}},onChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!0,tags:{},type:{name:`(event: string[]) => void`}},onBlur:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`onBlur`,required:!1,tags:{},type:{name:`((event: FocusEvent<HTMLInputElement, Element>) => void) | undefined`}},options:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`options`,required:!0,tags:{},type:{name:`OptionType[]`}},placeholder:{defaultValue:{value:`Select...`},declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`placeholder`,required:!1,tags:{},type:{name:`string | undefined`}},hasPills:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`hasPills`,required:!1,tags:{},type:{name:`boolean | undefined`}},getLabel:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`getLabel`,required:!0,tags:{},type:{name:`(value: string) => string`}},state:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`state`,required:!1,tags:{},type:{name:`"disabled" | "null" | "error" | "dirty" | undefined`}},errorMsg:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`errorMsg`,required:!1,tags:{},type:{name:`string | undefined`}},fullWidth:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`fullWidth`,required:!1,tags:{},type:{name:`boolean | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/MultiSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{deprecated:"Use `<SearchableSelect isMulti />`, which takes the same props. MultiSelect will be\nremoved in 0.4.0."}}}catch{}})))()}var Ce;function we(){return(we=e((()=>{Ce=`/* eslint-disable no-plusplus */
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'

import type { CSSProperties } from 'react'

import Button from 'src/components/Button'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

export type PaginationProps = {
  currentPage?: number
  totalPages: number
  onPageChange: (page: number) => void
  variant?: 'default' | 'minimal'
  className?: string
  style?: CSSProperties
}

const LeftArrow = () => <ChevronLeftIcon />
const RightArrow = () => <ChevronRightIcon />

const Pagination: React.FC<PaginationProps> = ({
  currentPage = 1,
  totalPages,
  onPageChange,
  variant = 'default',
  className,
  style,
}) => {
  const [page, setPage] = useState(currentPage)

  // Keep in sync when the parent changes the page (e.g. resets to 1 after filtering)
  useEffect(() => {
    setPage(currentPage)
  }, [currentPage])

  const getPageNumbers = () => {
    const pageNumbers = []
    const maxVisiblePages = 4

    // Calculate the range of visible page numbers
    let start = Math.max(page - Math.floor(maxVisiblePages / 2), 1)
    let end = start + maxVisiblePages - 1

    // Adjust the range if it exceeds the total number of pages
    if (end > totalPages) {
      end = totalPages
      start = Math.max(end - maxVisiblePages + 1, 1)
    }

    // Generate the page numbers
    for (let i = start; i <= end; i++) {
      pageNumbers.push(i)
    }

    // Add three dots if there are more pages
    if (end < totalPages) {
      pageNumbers.push('...')
      pageNumbers.push(totalPages)
    }

    return pageNumbers
  }

  const handlePageChange = (pageNumber: number | string) => {
    if (typeof pageNumber === 'number' && pageNumber !== page && onPageChange) {
      setPage(pageNumber)
      onPageChange(pageNumber)
    }
  }

  const renderPageNumbers = () => {
    const pageNumbers = getPageNumbers()

    return (
      <>
        {pageNumbers.map(pageNumber => (
          typeof pageNumber === 'number' ? (
            <Button
              key={pageNumber}
              className={cx(styles.button, pageNumber === page ? styles.currentPage : styles.page)}
              variant='textOnly'
              aria-label={\`Page \${pageNumber}\`}
              aria-current={pageNumber === page ? 'page' : undefined}
              onClick={() => handlePageChange(pageNumber)}
            >
              {pageNumber}
            </Button>
          ) : (
            <span key={pageNumber} className={cx(styles.button, styles.ellipsis)} aria-hidden>
              {pageNumber}
            </span>
          )
        ))}
      </>
    )
  }

  return (
    <div className={cx(styles.pagination, className)} style={style}>
      <Button
        variant='textOnly'
        // href='#'
        onClick={() => handlePageChange(page - 1)}
        iconComponent={LeftArrow}
        iconPosition='iconOnly'
        className={styles.button}
        disabled={page <= 1}
        aria-label='Previous page'
      />
      {variant === 'default' && (
        renderPageNumbers()
      )}
      <Button
        variant='textOnly'
        // href='#'
        onClick={() => handlePageChange(page + 1)}
        iconComponent={RightArrow}
        iconPosition='iconOnly'
        className={styles.button}
        disabled={page >= totalPages}
        aria-label='Next page'
      />
    </div>
  )
}

export default Pagination
`;try{Pagination.displayName=`Pagination`,Pagination.__docgenInfo={description:``,displayName:`Pagination`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Pagination/index.tsx`,methods:[],props:{currentPage:{defaultValue:{value:`1`},declarations:[{fileName:`redlight-ds/src/components/Pagination/index.tsx`,name:`TypeLiteral`}],description:``,name:`currentPage`,required:!1,tags:{},type:{name:`number | undefined`}},totalPages:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Pagination/index.tsx`,name:`TypeLiteral`}],description:``,name:`totalPages`,required:!0,tags:{},type:{name:`number`}},onPageChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Pagination/index.tsx`,name:`TypeLiteral`}],description:``,name:`onPageChange`,required:!0,tags:{},type:{name:`(page: number) => void`}},variant:{defaultValue:{value:`default`},declarations:[{fileName:`redlight-ds/src/components/Pagination/index.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`"default" | "minimal" | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Pagination/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Pagination/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var Te;function Ee(){return(Ee=e((()=>{Te=`// =============================================================================
// PAGINATION
// =============================================================================

.pagination {
  display: flex;
  align-items: center;
  font-size: var(--fontSizes-sm);

  // Every button (arrows and page numbers)
  .button {
    width: 32px;
    height: 32px;
    padding: 0;

    svg {
      width: 16px;
      height: 16px;
    }
  }
}

// =============================================================================
// PAGE NUMBER
// -----------------------------------------------------------------------------
// Single class on purpose: the button's own :hover/:active states still apply.
// =============================================================================

.page {
  background-color: initial;
}

.currentPage {
  background-color: var(--colors-primary200);
  color: var(--colors-primary);
}

.ellipsis {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--colors-neutral700);
}`})))()}var De;function Oe(){return(Oe=e((()=>{De=`import { XIcon } from 'lucide-react'
import React from 'react'

import type { CSSProperties, ReactNode } from 'react'

import Button from 'src/components/Button'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

type PillOwnProps = {
  children: ReactNode
  variant?: 'default' | 'error' | 'success'
  onClose?: () => void
  className?: string
  style?: CSSProperties
}

export type PillProps = PillOwnProps
  & Omit<React.HTMLAttributes<HTMLSpanElement>, keyof PillOwnProps>

const Pill = React.forwardRef(({
  children,
  variant = 'default',
  onClose,
  className,
  style,
  ...props
}: PillProps, ref: React.Ref<HTMLSpanElement>) => (
  <span ref={ref} className={cx(styles.pill, styles[variant], className)} style={style} {...props}>
    {children}
    {onClose && (
      <Button
        onClick={onClose}
        iconComponent={XIcon}
        iconPosition='iconOnly'
        variant='textOnly'
        className={styles.closeButton}
        aria-label='Remove'
      />
    )}
  </span>
))

export default Pill
`;try{Pill.displayName=`Pill`,Pill.__docgenInfo={description:``,displayName:`Pill`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Pill/index.tsx`,methods:[],props:{variant:{defaultValue:{value:`default`},declarations:[{fileName:`redlight-ds/src/components/Pill/index.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`"success" | "default" | "error" | undefined`}},onClose:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Pill/index.tsx`,name:`TypeLiteral`}],description:``,name:`onClose`,required:!1,tags:{},type:{name:`(() => void) | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Pill/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Pill/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var ke;function Ae(){return(Ae=e((()=>{ke=`// =============================================================================
// PILL
// -----------------------------------------------------------------------------
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/typography';

.pill {
  @include typography.microCopy;
  display: flex;
  align-items: center;
  width: fit-content;
  padding: var(--space-xxxsm) var(--space-xxsm);
  gap: var(--space-xxsm);
  border-radius: var(--radii-full);

  // Close button
  .closeButton {
    padding: 0;
    width: 14px;
    height: 14px;

    &:hover { background: transparent; }
    &:focus { box-shadow: none; }
  }

  // ===========================================================================
  // VARIANT
  // ===========================================================================

  :where(&).default {
    background: var(--colors-primary200);
    color: var(--colors-primary);

    .closeButton { color: var(--colors-primary); }
  }

  :where(&).error {
    background: var(--colors-danger100);
    color: var(--colors-danger500);

    .closeButton { color: var(--colors-danger500); }
  }

  :where(&).success {
    background: var(--colors-success100);
    color: var(--colors-success500);

    .closeButton { color: var(--colors-success500); }
  }
}
`})))()}var je;function Me(){return(Me=e((()=>{je=`import * as Popover from '@radix-ui/react-popover'
import { XIcon } from 'lucide-react'
import React, { useId } from 'react'

import type { CSSProperties } from 'react'

import { ICON_SIZE } from 'src/constants'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

export type PopOverProps = {
  trigger?: React.ReactNode
  children: React.ReactNode
  /**
   * The popover's name for screen readers, e.g. 'Project options'. Without it, the trigger names
   * it (if the trigger has its own \`id\`, pass a label)
   */
  label?: string
  side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'
  sideOffset?: number
  className?: string
  style?: CSSProperties
}

const PopOver = ({
  trigger,
  children,
  label,
  side = 'right',
  align = 'center',
  sideOffset = 5,
  className,
  style,
}: PopOverProps) => {
  const triggerId = useId()

  return (
    <Popover.Root>
      <Popover.Trigger asChild id={triggerId}>
        {trigger}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          // The content is a dialog: it needs a name, its label or else its trigger's text
          aria-label={label}
          aria-labelledby={label ? undefined : triggerId}
          className={cx(styles.content, className)}
          style={style}
          side={side}
          sideOffset={sideOffset}
          align={align}
          onOpenAutoFocus={event => event.preventDefault()}
        >
          {children}
          <Popover.Close className={styles.close} aria-label='Close'>
            <XIcon size={ICON_SIZE} />
          </Popover.Close>
          <Popover.Arrow className={styles.arrow} />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

export default PopOver
`;try{PopOver.displayName=`PopOver`,PopOver.__docgenInfo={description:``,displayName:`PopOver`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/PopOver/index.tsx`,methods:[],props:{trigger:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/PopOver/index.tsx`,name:`TypeLiteral`}],description:``,name:`trigger`,required:!1,tags:{},type:{name:`ReactNode`}},label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/PopOver/index.tsx`,name:`TypeLiteral`}],description:"The popover's name for screen readers, e.g. 'Project options'. Without it, the trigger names\nit (if the trigger has its own `id`, pass a label)",name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},side:{defaultValue:{value:`right`},declarations:[{fileName:`redlight-ds/src/components/PopOver/index.tsx`,name:`TypeLiteral`}],description:``,name:`side`,required:!1,tags:{},type:{name:`"left" | "right" | "top" | "bottom" | undefined`}},align:{defaultValue:{value:`center`},declarations:[{fileName:`redlight-ds/src/components/PopOver/index.tsx`,name:`TypeLiteral`}],description:``,name:`align`,required:!1,tags:{},type:{name:`"center" | "start" | "end" | undefined`}},sideOffset:{defaultValue:{value:`5`},declarations:[{fileName:`redlight-ds/src/components/PopOver/index.tsx`,name:`TypeLiteral`}],description:``,name:`sideOffset`,required:!1,tags:{},type:{name:`number | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/PopOver/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/PopOver/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var Ne;function Pe(){return(Pe=e((()=>{Ne=`// =============================================================================
// POPOVER
// =============================================================================

@keyframes slideUpAndFade {
  0% { opacity: 0; transform: translateY(2px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes slideRightAndFade {
  0% { opacity: 0; transform: translateX(-2px); }
  100% { opacity: 1; transform: translateX(0); }
}

@keyframes slideDownAndFade {
  0% { opacity: 0; transform: translateY(-2px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes slideLeftAndFade {
  0% { opacity: 0; transform: translateX(2px); }
  100% { opacity: 1; transform: translateX(0); }
}

// =============================================================================
// CONTENT
// =============================================================================

.content {
  border-radius: var(--radii-xsm);
  padding: var(--space-xxsm);
  margin-right: var(--space-xxxsm);
  margin-left: var(--space-xxxsm);
  min-width: 260px;
  background-color: var(--colors-white);
  box-shadow: var(--shadows-cardShadow);
  animation-duration: 400ms;
  animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform, opacity;

  &[data-state="open"] {
    &[data-side="top"] { animation-name: slideDownAndFade; }
    &[data-side="right"] { animation-name: slideLeftAndFade; }
    &[data-side="bottom"] { animation-name: slideUpAndFade; }
    &[data-side="left"] { animation-name: slideRightAndFade; }
  }
}

// =============================================================================
// CLOSE BUTTON
// =============================================================================

.close {
  all: unset;
  font-family: inherit;
  border-radius: 100%;
  height: 25px;
  width: 25px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--colors-neutral);
  position: absolute;
  top: 5px;
  right: 5px;
  cursor: pointer;

  &:hover { background-color: var(--colors-neutral200); }
}

// =============================================================================
// ARROW
// =============================================================================

.arrow {
  fill: var(--colors-white);
}
`})))()}var Fe;function Ie(){return(Ie=e((()=>{Fe=`import React from 'react'

import type { CSSProperties } from 'react'

import Label from 'src/components/shared/Label'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

type RadioOwnProps = {
  label?: string,
  description?: string,
  name?: string,
  id: string,
  value?: string
  checked?: boolean,
  disabled?: boolean
  labelPosition?: 'left' | 'right',
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void,
  className?: string
  style?: CSSProperties
}

export type RadioProps = RadioOwnProps
  & Omit<React.InputHTMLAttributes<HTMLInputElement>, keyof RadioOwnProps | 'type'>

const Radio = React.forwardRef(({
  id,
  name,
  value,
  label,
  description,
  checked,
  disabled = false,
  labelPosition = 'right',
  onChange,
  className,
  style,
  ...props
}: RadioProps, ref: React.Ref<HTMLInputElement>) => {
  const labelElement = (
    <Label
      label={label}
      description={description}
      id={id}
      className={styles.label}
    />
  )

  return (
    <div
      className={cx(styles.radio, disabled && styles.disabled, className)}
      style={style}
    >
      {labelPosition === 'left' && labelElement}
      {/* The input is transparent, over the circle: it takes the clicks, focus and keyboard */}
      <span className={styles.control}>
        <input
          ref={ref}
          className={cx(styles.trigger, disabled && styles.disabled)}
          type='radio'
          name={name}
          id={id}
          value={value}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          {...props}
        />
        <span className={styles.indicator} aria-hidden='true' />
      </span>
      {labelPosition !== 'left' && labelElement}
    </div>
  )
})

export default Radio
`;try{Radio.displayName=`Radio`,Radio.__docgenInfo={description:``,displayName:`Radio`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Radio/index.tsx`,methods:[],props:{label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},description:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`string | undefined`}},name:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`name`,required:!1,tags:{},type:{name:`string | undefined`}},id:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`string`}},value:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!1,tags:{},type:{name:`string | undefined`}},checked:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`checked`,required:!1,tags:{},type:{name:`boolean | undefined`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},labelPosition:{defaultValue:{value:`right`},declarations:[{fileName:`redlight-ds/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`labelPosition`,required:!1,tags:{},type:{name:`"left" | "right" | undefined`}},onChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!1,tags:{},type:{name:`((e: ChangeEvent<HTMLInputElement>) => void) | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Radio/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var Le;function Re(){return(Re=e((()=>{Le=`// =============================================================================
// RADIO
// -----------------------------------------------------------------------------
// The native input sits on top of the visible circle (.indicator), transparent: it keeps the focus,
// the keyboard (arrow keys) and screen readers, and its state drives the circle through
// \`+ .indicator\`. Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

.radio {
  width: fit-content;
  display: flex;
  gap: var(--space-xxsm);
  cursor: pointer;

  * {
    cursor: pointer;
  }

  .label {
    padding: 0;
    margin-top: 1.5px;
  }

  // ===========================================================================
  // DISABLED
  // ===========================================================================

  :where(&).disabled {
    pointer-events: none;

    * {
      cursor: default;
    }
  }
}

// =============================================================================
// CONTROL: the native input over the visible circle
// =============================================================================

.control {
  position: relative;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
}

.trigger {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  z-index: 1;

  &:hover + .indicator {
    background-color: var(--colors-neutral100);
    border-color: var(--colors-neutral600);
  }

  // Keyboard focus only: a click doesn't leave a ring
  &:focus-visible + .indicator {
    border-color: var(--colors-neutral700);
    box-shadow: 0 0 0 2px var(--colors-primary300);
  }

  &:checked + .indicator {
    background-color: var(--colors-primary);
    border-color: var(--colors-primary);

    // inner dot
    &::after {
      content: "";
      position: absolute;
      width: 8px;
      height: 8px;
      border-radius: var(--radii-full);
      background: var(--colors-onPrimary);
    }
  }

  &:checked:hover + .indicator { background-color: var(--colors-primary600); }
  &:checked:focus-visible + .indicator { background-color: var(--colors-primary700); }

  // ===========================================================================
  // DISABLED
  // ===========================================================================

  :where(&).disabled {
    + .indicator,
    &:checked + .indicator {
      background-color: var(--colors-neutral300);
      border-color: var(--colors-neutral300);
    }
  }
}

// =============================================================================
// VISIBLE CIRCLE
// =============================================================================

.indicator {
  width: 16px;
  height: 16px;
  border-radius: var(--radii-full);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  border: 1px solid var(--colors-neutral500);
  background-color: transparent;
}
`})))()}var ze;function Be(){return(Be=e((()=>{ze=`import {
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
   * Shown before the label of an option, in the list: an icon (\`option => option.icon\`, with
   * \`icon: <UserIcon />\`) or a small avatar (\`user => <Avatar size='small' width='20px' ... />\`)
   */
  getPrefix?: (option: OptionType) => ReactNode
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  /**
   * Lets users add an item that isn't in the options: when the search matches no option, the list
   * ends with 'Add "search"'. Picking it calls this with the search; add the item to \`options\` and
   * to \`value\` there. Without it, only the options can be picked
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

const defaultCreateOptionLabel = (inputValue: string) => \`Add "\${inputValue}"\`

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
      <div className={cx(styles.wrapper, styles[\`state\${capitalize(state)}\`])}>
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
`;try{SearchableSelect.displayName=`SearchableSelect`,SearchableSelect.__docgenInfo={description:``,displayName:`SearchableSelect`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/SearchableSelect/index.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`name`,required:!0,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},options:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`options`,required:!0,tags:{},type:{name:`OptionType[]`}},placeholder:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:`Shown while nothing is selected. Defaults to "Search..."`,name:`placeholder`,required:!1,tags:{},type:{name:`string | undefined`}},getLabel:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:`The label of a selected value. Defaults to the label of its option`,name:`getLabel`,required:!1,tags:{},type:{name:`((value: string) => string) | undefined`}},getPrefix:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:"Shown before the label of an option, in the list: an icon (`option => option.icon`, with\n`icon: <UserIcon />`) or a small avatar (`user => <Avatar size='small' width='20px' ... />`)",name:`getPrefix`,required:!1,tags:{},type:{name:`((option: OptionType) => ReactNode) | undefined`}},onBlur:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`onBlur`,required:!1,tags:{},type:{name:`((event: FocusEvent<HTMLInputElement, Element>) => void) | undefined`}},onCreateOption:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:`Lets users add an item that isn't in the options: when the search matches no option, the list
ends with 'Add "search"'. Picking it calls this with the search; add the item to \`options\` and
to \`value\` there. Without it, only the options can be picked`,name:`onCreateOption`,required:!1,tags:{},type:{name:`((inputValue: string) => void) | undefined`}},createOptionLabel:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:`The text of the option that adds an item. Defaults to 'Add "search"'`,name:`createOptionLabel`,required:!1,tags:{},type:{name:`((inputValue: string) => string) | undefined`}},state:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`state`,required:!1,tags:{},type:{name:`"disabled" | "null" | "error" | "dirty" | undefined`}},errorMsg:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`errorMsg`,required:!1,tags:{},type:{name:`string | undefined`}},fullWidth:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`fullWidth`,required:!1,tags:{},type:{name:`boolean | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}},isMulti:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:`Pick one option (the default) or several`,name:`isMulti`,required:!1,tags:{},type:{name:`boolean | undefined`}},value:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!0,tags:{},type:{name:`string | string[] | null`}},onChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!0,tags:{},type:{name:`((value: string | null) => void) | ((value: string[]) => void)`}},hasPills:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/src/components/SearchableSelect/index.tsx`,name:`TypeLiteral`}],description:`Shows the selected options as pills below the field, instead of a counter`,name:`hasPills`,required:!1,tags:{},type:{name:`boolean | undefined`}}},tags:{}}}catch{}})))()}var Ve;function He(){return(He=e((()=>{Ve=`// =============================================================================
// SEARCHABLE SELECT
// -----------------------------------------------------------------------------
// Built on react-select with \`unstyled\`: react-select keeps only its layout
// (flex, positions) and each part gets a class from this file through
// \`classNames\` (.control, .menu, .option, ...).
// react-select injects that layout at runtime, after this stylesheet, so the
// parts are nested in .wrapper: two classes win the few properties both set
// (the control's min-height, the option's display, the menu's z-index).
// The states are \`:where(&).modifier\` on .wrapper; the parts' own modifiers
// (isFocused, isDisabled) are \`&.modifier\`, so they win over the part's rule.
// =============================================================================

@use 'styles/typography';

.wrapper {
  position: relative;
  width: 100%;

  // ===========================================================================
  // CONTROL (the closed select)
  // ===========================================================================

  .control {
    min-width: 256px;
    width: 100%;
    height: var(--sizes-xxxlg);
    min-height: var(--sizes-xxxlg);
    padding-left: var(--space-xxsm);
    border: 1px solid var(--colors-neutral400);
    border-radius: var(--radii-xsm);
    background-color: var(--colors-white);

    &:hover {
      border-color: var(--colors-neutral600);
      background-color: var(--colors-neutral100);
    }

    // Like the Select: the border shows where the focus is
    &.isFocused {
      border-color: var(--colors-primary);
    }
  }

  .valueContainer {
    font-size: var(--fontSizes-xsm);
  }

  .placeholder {
    color: var(--colors-neutral);
  }

  .input,
  .singleValue {
    color: var(--colors-neutral800);
  }

  .indicator {
    padding: var(--space-xxsm);
    color: var(--colors-neutral400);
  }

  // Selected options counter, over the indicator area
  .optionsCount {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    right: calc(var(--space-sm) * 2);
    top: 50%;
    transform: translateY(-50%);
    width: 18px;
    height: 18px;
    background-color: var(--colors-accent, var(--colors-primary));
    border-radius: var(--radii-full);
  }

  // ===========================================================================
  // MENU
  // ===========================================================================

  .menu {
    z-index: 3;
    margin-block: var(--space-xxsm);
    border-radius: var(--radii-xsm);
    background-color: var(--colors-white);
    box-shadow: 0 2px 8px var(--colors-neutral200);
  }

  .menuList {
    border-radius: var(--radii-xsm);
    background-color: var(--colors-white);
  }

  .option {
    display: flex;
    align-items: center;
    gap: var(--space-xxsm);
    height: var(--sizes-xxxlg);
    padding: var(--sizes-xxxsm) var(--sizes-xxsm);
    font-size: var(--fontSizes-xsm);
    line-height: 1;
    color: var(--colors-neutral800);
    background-color: var(--colors-white);
    cursor: pointer;

    // The option under the mouse or reached with the arrow keys
    &.isFocused {
      background-color: var(--colors-primary100);
      color: var(--colors-primary);
    }

    &.isDisabled {
      color: var(--colors-neutral400);
      background-color: var(--colors-white);
      cursor: default;
    }
  }

  .noOptions {
    padding: var(--space-xxsm) var(--space-xsm);
    text-align: center;
    font-size: var(--fontSizes-xsm);
    color: var(--colors-neutral);
  }

  // ===========================================================================
  // STATE
  // ===========================================================================

  :where(&).stateError {
    .control, .control:hover { border-color: var(--colors-danger); }
    .indicator { color: var(--colors-danger); }
  }

  :where(&).stateDirty {
    .control, .control:hover { border-color: var(--colors-accent, var(--colors-primary)); }
    .indicator { color: var(--colors-accent, var(--colors-primary)); }
  }

  :where(&).stateDisabled {
    .control, .control:hover {
      border-color: var(--colors-neutral200);
      background-color: var(--colors-neutral200);
    }

    .indicator { color: var(--colors-neutral); }
  }
}
`})))()}var Ue;function We(){return(We=e((()=>{Ue=`import * as SelectInput from '@radix-ui/react-select'
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import React, { useMemo, useState } from 'react'

import type {
  ChangeEvent, CSSProperties, ReactElement, Ref,
} from 'react'

import Label from 'src/components/shared/Label'
import SelectOption from 'src/components/shared/SelectOption'
import Text from 'src/components/Text'
import { useField } from 'src/hooks'
import { capitalize, cx } from 'src/utils'

import styles from './styles.module.scss'

export type SelectProps<T> = {
  id: string
  name?: string
  label?: string
  value: string | null
  type?: 'number' | 'string'
  placeholder: string
  description?: string
  emptyOption?: string
  errorMsg?: string
  state?: 'error' | 'dirty' | 'disabled' | 'null'
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void
  options: T[]
  getLabel: (option: T) => string
  getValue: (option: T) => string
  /**
   * Shown before the label of an option, in the list: an icon (\`option => option.icon\`, with
   * \`icon: <UserIcon />\`) or a small avatar (\`user => <Avatar size='small' width='20px' ... />\`)
   */
  getPrefix?: (option: T) => React.ReactNode
  className?: string
  style?: CSSProperties
  variant?: 'simple' | 'null'
  fullWidth?: boolean
}

const SelectInner = <T extends object>({
  id,
  name,
  label,
  value,
  type = 'string',
  placeholder,
  description,
  errorMsg,
  state = 'null',
  onChange,
  options,
  getLabel,
  getValue,
  getPrefix,
  emptyOption,
  variant,
  className,
  style,
  fullWidth = false,
  ...props
}: SelectProps<T>, ref: Ref<HTMLButtonElement>) => {
  const { errorId, ariaProps } = useField(id, state === 'error', Boolean(errorMsg))
  const [viewContent, setViewContent] = useState(false)
  const selectedOption = options.find(o => getValue(o) === value)
  const ChevronToShow = viewContent ? ChevronUpIcon : ChevronDownIcon

  const valueToDisplay = useMemo(() => {
    if (selectedOption) {
      return getLabel(selectedOption)
    } if (emptyOption) {
      return emptyOption
    }
    return placeholder
  }, [selectedOption, emptyOption, getLabel, placeholder])

  return (
    <div
      className={cx(styles.select, fullWidth ? styles.fullWidth : styles.notFullWidth, className)}
      style={style}
    >
      {label || description ? (
        <Label id={id} label={label} description={description} className={styles.label} />
      ) : null}

      <SelectInput.Root
        {...props}
        name={name}
        disabled={state === 'disabled'}
        value={value || valueToDisplay}
        onOpenChange={() => setViewContent(!viewContent)}
        onValueChange={value => {
          let finalValue: string | null = value
          if (emptyOption && value === '-1') {
            finalValue = null
          } else if (type === 'number') {
            finalValue = Number(value) as unknown as string
          }
          const target = {
            value: finalValue, name: name || id
          } as unknown as (EventTarget & HTMLSelectElement)
          const event = { target } as unknown as ChangeEvent<HTMLSelectElement>
          if (onChange) onChange(event)
        }}
      >
        <SelectInput.Trigger
          ref={ref}
          id={id}
          {...ariaProps}
          className={cx(
            styles.trigger,
            variant === 'simple' && styles.simple,
            styles[\`state\${capitalize(state)}\`],
          )}
        >
          <SelectInput.Value>
            {valueToDisplay}
          </SelectInput.Value>
          <SelectInput.Icon className={styles.chevron}>
            <ChevronToShow />
          </SelectInput.Icon>
        </SelectInput.Trigger>

        <SelectInput.Portal>
          <SelectInput.Content className={styles.content}>
            <SelectInput.ScrollUpButton className={styles.scrollButton}>
              <ChevronUpIcon />
            </SelectInput.ScrollUpButton>
            <SelectInput.Viewport className={styles.viewport}>
              {emptyOption && (
                <SelectInput.Item className={styles.item} value='-1'>
                  <SelectInput.ItemText>
                    {emptyOption}
                  </SelectInput.ItemText>
                  <SelectInput.ItemIndicator className={styles.check}>
                    <CheckIcon />
                  </SelectInput.ItemIndicator>
                </SelectInput.Item>
              )}
              {options.map(option => (
                <SelectInput.Item
                  className={styles.item}
                  key={getValue(option)}
                  value={getValue(option)}
                >
                  {/* The prefix is outside ItemText: the field shows only the selected label */}
                  <SelectOption prefix={getPrefix?.(option)}>
                    <SelectInput.ItemText>
                      {getLabel(option)}
                    </SelectInput.ItemText>
                  </SelectOption>
                  <SelectInput.ItemIndicator className={styles.check}>
                    <CheckIcon />
                  </SelectInput.ItemIndicator>
                </SelectInput.Item>
              ))}
            </SelectInput.Viewport>
            <SelectInput.ScrollDownButton className={styles.scrollButton}>
              <ChevronDownIcon />
            </SelectInput.ScrollDownButton>
          </SelectInput.Content>
        </SelectInput.Portal>
      </SelectInput.Root>
      {state === 'error' && errorMsg && (
        <>
          <br />
          <Text id={errorId} color='danger' variant='microCopy'>
            {errorMsg}
          </Text>
        </>
      )}
    </div>
  )
}

const Select = React.forwardRef(SelectInner) as (<T extends object>(
  props: SelectProps<T> & { ref?: Ref<HTMLButtonElement> },
) => ReactElement) & { displayName?: string }

export default Select
`;try{Select.displayName=`Select`,Select.__docgenInfo={description:``,displayName:`Select`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Select/index.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`string`}},name:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`name`,required:!1,tags:{},type:{name:`string | undefined`}},label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},value:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!0,tags:{},type:{name:`string | null`}},type:{defaultValue:{value:`string`},declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`type`,required:!1,tags:{},type:{name:`"string" | "number" | undefined`}},placeholder:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`placeholder`,required:!0,tags:{},type:{name:`string`}},description:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`string | undefined`}},emptyOption:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`emptyOption`,required:!1,tags:{},type:{name:`string | undefined`}},errorMsg:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`errorMsg`,required:!1,tags:{},type:{name:`string | undefined`}},state:{defaultValue:{value:`null`},declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`state`,required:!1,tags:{},type:{name:`"disabled" | "null" | "error" | "dirty" | undefined`}},onChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!0,tags:{},type:{name:`(event: ChangeEvent<HTMLSelectElement>) => void`}},options:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`options`,required:!0,tags:{},type:{name:`T[]`}},getLabel:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`getLabel`,required:!0,tags:{},type:{name:`(option: T) => string`}},getValue:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`getValue`,required:!0,tags:{},type:{name:`(option: T) => string`}},getPrefix:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:"Shown before the label of an option, in the list: an icon (`option => option.icon`, with\n`icon: <UserIcon />`) or a small avatar (`user => <Avatar size='small' width='20px' ... />`)",name:`getPrefix`,required:!1,tags:{},type:{name:`((option: T) => ReactNode) | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}},variant:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`"null" | "simple" | undefined`}},fullWidth:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`fullWidth`,required:!1,tags:{},type:{name:`boolean | undefined`}},ref:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Select/index.tsx`,name:`TypeLiteral`}],description:``,name:`ref`,required:!1,tags:{},type:{name:`Ref<HTMLButtonElement> | undefined`}}},tags:{}}}catch{}})))()}var Ge;function Ke(){return(Ke=e((()=>{Ge=`// =============================================================================
// SELECT
// -----------------------------------------------------------------------------
// Built on Radix Select: .select > label + .trigger, and a portaled .content list.
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/typography';

// =============================================================================
// TRIGGER (the closed select)
// =============================================================================

.trigger {
  appearance: none;
  outline: none;
  all: unset;
  @include typography.microCopy;
  border: 1px solid var(--colors-neutral400);
  color: var(--colors-neutral800);
  height: 32px;
  min-width: 256px;
  max-width: 100%;
  padding: var(--space-xxsm);
  border-radius: var(--radii-xsm);
  box-sizing: border-box;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;

  :global(.placeholder) {
    color: var(--colors-neutral);
  }

  &:hover {
    background-color: var(--colors-neutral100);
    border-color: var(--colors-neutral600);

    svg {
      color: var(--colors-neutral600);
    }
  }

  &:focus {
    border-color: var(--colors-primary);

    svg {
      color: var(--colors-neutral600);
    }
  }

  // ===========================================================================
  // VARIANT
  // ===========================================================================

  :where(&).simple {
    min-width: 128px;
    width: 100%;
  }

  // ===========================================================================
  // STATE
  // ===========================================================================

  :where(&).stateError {
    border-color: var(--colors-danger);

    svg {
      color: var(--colors-danger);
    }
  }

  :where(&).stateDirty {
    border-color: var(--colors-accent, var(--colors-primary));

    svg {
      color: var(--colors-accent, var(--colors-primary));
    }
  }

  :where(&).stateDisabled {
    background-color: var(--colors-neutral200);
    border-color: var(--colors-neutral200);
    color: var(--colors-neutral);
    pointer-events: none;

    svg {
      color: var(--colors-neutral);
    }
  }

  :where(&).stateNull {
    border-color: var(--colors-neutral400);

    svg {
      color: var(--colors-neutral400);
    }
  }
}

// =============================================================================
// ROOT (label + trigger)
// =============================================================================

.select {
  .label {
    padding-bottom: var(--space-xxxsm);
    pointer-events: none;
  }

  // ===========================================================================
  // FULL WIDTH
  // ===========================================================================

  :where(&).fullWidth {
    width: 100%;

    .trigger {
      width: 100%;
    }
  }

  :where(&).notFullWidth {
    width: fit-content;
  }
}

// =============================================================================
// DROPDOWN
// =============================================================================

.content {
  z-index: 200;
  overflow: hidden;
  background-color: var(--colors-white);
  border-radius: var(--radii-xsm);
  filter: drop-shadow(0px 4px 20px rgba(149, 157, 165, 0.15));
  width: 100%;
}

.viewport {
  background: var(--colors-white);
  box-shadow: var(--shadows-cardShadow);
  width: 100%;
}

.chevron {
  padding-top: var(--space-xxxsm);
  color: var(--colors-primary);

  svg {
    width: var(--sizes-xlg);
    height: var(--sizes-xlg);
  }
}

.scrollButton {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 25px;
  background-color: var(--colors-white);
  color: var(--colors-primary);
  cursor: default;

  svg {
    width: var(--sizes-xlg);
    height: var(--sizes-xlg);
  }
}

// =============================================================================
// OPTION
// =============================================================================

.item {
  all: unset;
  @include typography.microCopy;
  line-height: 1;
  color: var(--colors-neutral800);
  display: flex;
  align-items: center;
  padding: var(--space-xxxsm) var(--space-xxsm);
  position: relative;
  user-select: none;
  height: var(--sizes-xxlg);

  &[data-disabled] {
    color: var(--colors-neutral400);
    pointer-events: none;
  }

  &:focus {
    background-color: var(--colors-primary100);
    color: var(--colors-primary);
  }
}

.check {
  padding-left: var(--space-xxsm);

  svg {
    width: var(--sizes-xsm);
    height: var(--sizes-xsm);
  }
}`})))()}var qe;function Je(){return(Je=e((()=>{qe=`/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  createColumnHelper
} from '@tanstack/react-table'
import {
  ChevronDownIcon,
  ChevronsUpDownIcon,
  ChevronUpIcon,
  SearchIcon
} from 'lucide-react'
import {
  useCallback, useEffect, useRef, useState, ReactElement
} from 'react'

import type {
  ColumnDef,
  SortingState,
  ColumnSort,
} from '@tanstack/react-table'
import type { CSSProperties, KeyboardEvent } from 'react'

import Input from 'src/components/Input'
import Text from 'src/components/Text'
import { ICON_SIZE } from 'src/constants'
import Flex from 'src/elements/Flex'
import { cx } from 'src/utils'

import styles from './styles.module.scss'
import { defaultColumnOptions, globalFilter, globalSort } from './utils'

export type TableProps<T> = {
  data: T[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<T, any>[]
  sortees?: ColumnSort[]
  renderOptions?: (data: T) => ReactElement
  scrollable?: boolean
  className?: string
  style?: CSSProperties
}

const Table = <T extends object>({
  data,
  columns,
  sortees = [],
  renderOptions,
  scrollable = false,
  className,
  style,
}: TableProps<T>) => {
  const [sorting, setSorting] = useState<SortingState>(sortees)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [overflow, setOverflow] = useState({ left: false, right: false })

  const updateOverflow = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    const left = scrollLeft > 0
    const right = Math.ceil(scrollLeft + clientWidth) < scrollWidth
    setOverflow(prev => (prev.left === left && prev.right === right ? prev : { left, right }))
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!scrollable || !el) return undefined
    updateOverflow()
    const observer = new ResizeObserver(updateOverflow)
    observer.observe(el)
    if (el.firstElementChild) observer.observe(el.firstElementChild)
    return () => observer.disconnect()
  }, [scrollable, updateOverflow])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    // Filtering
    enableFilters: true,
    getFilteredRowModel: getFilteredRowModel(),
    filterFns: { globalFilter: globalFilter<T> },
    // Sorting
    enableSorting: true,
    state: { sorting },
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    sortDescFirst: false,
    sortingFns: { globalSort: globalSort<T> },
  })

  const tableElement = (
    <table className={cx(styles.table, className)} style={style}>
      <thead className={styles.head}>
        {table.getHeaderGroups().map(headerGroup => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map(header => {
              const { column } = header
              const columnFilterValue = column.getFilterValue()
              const isSortable = column.getCanSort()

              const columnWidth = (column.columnDef.meta as { width?: string })?.width ?? 'auto'
              const sorted = column.getIsSorted()
              const headerText = typeof column.columnDef.header === 'string'
                ? column.columnDef.header
                : column.id

              return (
                <th
                  key={header.id}
                  style={{ width: columnWidth }}
                  className={cx(!isSortable && styles.disabled)}
                  // Tells screen readers how the table is sorted by this column
                  aria-sort={isSortable
                    ? ({ asc: 'ascending', desc: 'descending' } as const)[sorted as string] ?? 'none'
                    : undefined}
                >
                  <div
                    className={cx(styles.columnHeader, isSortable && styles.sortable)}
                    // eslint-disable-next-line no-mixed-operators
                    onClick={isSortable && column.getToggleSortingHandler() || undefined}
                    // Sortable headers are buttons: reachable with Tab, sorted with Enter or Space
                    {...(isSortable && {
                      role: 'button',
                      tabIndex: 0,
                      onKeyDown: (event: KeyboardEvent) => {
                        if (event.key !== 'Enter' && event.key !== ' ') return
                        event.preventDefault()
                        column.toggleSorting()
                      },
                    })}
                  >
                    <Text variant='subHeading' color='neutral800'>
                      {flexRender(column.columnDef.header, header.getContext())}
                    </Text>
                    {(isSortable && {
                      asc: <ChevronDownIcon size={ICON_SIZE} />,
                      desc: <ChevronUpIcon size={ICON_SIZE} />,
                    }[column.getIsSorted() as string])
                      ?? <ChevronsUpDownIcon size={ICON_SIZE} />}
                  </div>
                  {header.column.getCanFilter() ? (
                    <Input
                      type='text'
                      id={\`\${column.id}list\`}
                      variant='simple'
                      value={(columnFilterValue ?? '') as string}
                      placeholder='Filter by'
                      aria-label={\`Filter by \${headerText}\`}
                      iconPosition='left'
                      iconComponent={() => <SearchIcon />}
                      onChange={({ target: { value } }) => (
                        column.setFilterValue(value || undefined)
                      )}
                      fullWidth
                    />
                  ) : null}
                </th>
              )
            })}
          </tr>
        ))}
      </thead>
      <tbody className={styles.body}>
        {table.getRowModel().rows.length ? (
          table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => {
                const data = cell.row.original
                let toRender
                if (renderOptions && cell.column.id === 'actions') {
                  toRender = <Flex>{renderOptions(data)}</Flex>
                } else {
                  toRender = flexRender(cell.column.columnDef.cell, cell.getContext())
                }
                return <td key={cell.id}>{toRender}</td>
              })}
            </tr>
          ))
        ) : (
          <tr>
            <td className={styles.emptyRow} colSpan={1000}>
              <Text variant='textBlock' color='neutral'>
                Nothing was found...
              </Text>
            </td>
          </tr>
        )}
      </tbody>
    </table>
  )

  if (!scrollable) return tableElement

  return (
    <div
      className={cx(
        styles.scrollContainer,
        overflow.left && styles.shadowLeft,
        overflow.right && styles.shadowRight,
      )}
    >
      <div ref={scrollRef} className={styles.scrollArea} onScroll={updateOverflow}>
        {tableElement}
      </div>
    </div>
  )
}

export default Table
export {
  defaultColumnOptions,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  createColumnHelper
}
export type {
  ColumnDef,
  SortingState,
  ColumnSort,
}
`;try{Table.displayName=`Table`,Table.__docgenInfo={description:``,displayName:`Table`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Table/index.tsx`,methods:[],props:{data:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Table/index.tsx`,name:`TypeLiteral`}],description:``,name:`data`,required:!0,tags:{},type:{name:`T[]`}},columns:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Table/index.tsx`,name:`TypeLiteral`}],description:``,name:`columns`,required:!0,tags:{},type:{name:`ColumnDef<T, any>[]`}},sortees:{defaultValue:{value:`[]`},declarations:[{fileName:`redlight-ds/src/components/Table/index.tsx`,name:`TypeLiteral`}],description:``,name:`sortees`,required:!1,tags:{},type:{name:`ColumnSort[] | undefined`}},renderOptions:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Table/index.tsx`,name:`TypeLiteral`}],description:``,name:`renderOptions`,required:!1,tags:{},type:{name:`((data: T) => ReactElement<any, string | JSXElementConstructor<any>>) | undefined`}},scrollable:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Table/index.tsx`,name:`TypeLiteral`}],description:``,name:`scrollable`,required:!1,tags:{},type:{name:`boolean | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Table/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Table/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}try{flexRender.displayName=`flexRender`,flexRender.__docgenInfo={description:"If rendering headers, cells, or footers with custom markup, use flexRender instead of `cell.getValue()` or `cell.renderValue()`.",displayName:`flexRender`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Table/index.tsx`,methods:[],props:{},tags:{}}}catch{}try{useReactTable.displayName=`useReactTable`,useReactTable.__docgenInfo={description:``,displayName:`useReactTable`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Table/index.tsx`,methods:[],props:{filterFns:{defaultValue:null,declarations:[{fileName:`redlight-ds/node_modules/@tanstack/table-core/build/lib/features/ColumnFiltering.d.ts`,name:`TypeLiteral`}],description:``,name:`filterFns`,required:!1,tags:{},type:{name:`Record<string, FilterFn<any>> | undefined`}},sortingFns:{defaultValue:null,declarations:[{fileName:`redlight-ds/node_modules/@tanstack/table-core/build/lib/features/RowSorting.d.ts`,name:`TypeLiteral`}],description:``,name:`sortingFns`,required:!1,tags:{},type:{name:`Record<string, SortingFn<any>> | undefined`}},aggregationFns:{defaultValue:null,declarations:[{fileName:`redlight-ds/node_modules/@tanstack/table-core/build/lib/features/ColumnGrouping.d.ts`,name:`TypeLiteral`}],description:``,name:`aggregationFns`,required:!1,tags:{},type:{name:`Record<string, AggregationFn<any>> | undefined`}}},tags:{}}}catch{}})))()}var Ye;function Xe(){return(Xe=e((()=>{Ye=`// =============================================================================
// TABLE
// =============================================================================

@use 'styles/typography';

.table {
  width: 100%;
  border-collapse: collapse;
  margin-top: var(--space-sm);
  border-radius: var(--radii-sm);
  overflow: hidden;
}

// =============================================================================
// HEADER
// =============================================================================

.head tr th {
  background: var(--colors-neutral100);
  padding: var(--space-xxsm);
  text-align: left;
  vertical-align: top;
  @include typography.subHeading;
  color: var(--colors-neutral800);
  cursor: default;

  &:first-child {
    border-top-left-radius: var(--radii-sm);
  }

  &:last-child {
    border-top-right-radius: var(--radii-sm);
  }

  &:hover {
    background: var(--colors-primary100);
  }

  &:active,
  &:focus {
    background: var(--colors-primary100);
    outline: 1px solid var(--colors-primary300);
    outline-offset: -1px;
  }

  // not sortable
  &.disabled {
    pointer-events: none;
  }

  // title + sort icon
  >div.columnHeader {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--space-xxsm);
    gap: var(--space-xxsm);

    &.sortable {
      cursor: pointer;
    }
  }
}

// =============================================================================
// BODY
// =============================================================================

.body tr {
  border-bottom: 1px solid var(--colors-neutral200);

  td {
    padding: var(--space-xsm);
    text-align: left;
    vertical-align: top;
    @include typography.textBlock;
    color: var(--colors-neutral700);
  }

  &:hover {
    background-color: var(--colors-primary100);
  }
}

// "Nothing was found" row
.emptyRow {
  width: 100%;
  text-align: center;
  background: var(--colors-white);
  padding: var(--space-xxxlg) 0;
}

// =============================================================================
// SCROLLABLE
// =============================================================================

.scrollContainer {
  position: relative;
  width: 100%;
  margin-top: var(--space-sm);
  overflow: hidden;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: var(--space-xxsm);
    box-shadow: var(--shadows-cardShadow);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s ease;
    z-index: 1;
  }

  &::before {
    left: calc(-1 * var(--space-xxsm));
  }

  &::after {
    right: calc(-1 * var(--space-xxsm));
  }

  &.shadowLeft::before,
  &.shadowRight::after {
    opacity: 1;
  }
}

.scrollArea {
  width: 100%;
  overflow-x: auto;

  >.table {
    margin-top: 0;
  }
}`})))()}var Ze;function Qe(){return(Qe=e((()=>{Ze=`/* eslint-disable react/no-array-index-key */
import * as RadixTabs from '@radix-ui/react-tabs'
import React from 'react'

import type { CSSProperties } from 'react'

import { capitalize, cx } from 'src/utils'

import styles from './styles.module.scss'

export type TabsProps = {
  /** A disabled tab shows but can't be opened */
  tabs: { label: string | React.ReactNode, disabled?: boolean }[],
  children: React.ReactNode | React.ReactNode[],
  align?: 'left' | 'right' | 'null'
  className?: string
  style?: CSSProperties
}

const Tabs = ({
  tabs,
  children,
  align,
  className,
  style,
}: TabsProps) => (
  <RadixTabs.Root
    defaultValue='tab0'
    className={cx(styles.tabs, align && styles[\`align\${capitalize(align)}\`], className)}
    style={style}
  >
    <RadixTabs.List className={styles.list}>
      {tabs.map((tab, index) => (
        <RadixTabs.Trigger
          key={\`tab\${index}\`}
          value={\`tab\${index}\`}
          disabled={tab.disabled}
          className={styles.trigger}
        >
          {tab.label}
        </RadixTabs.Trigger>
      ))}
    </RadixTabs.List>
    {(Array.isArray(children) ? children : [children]).map((child, index) => (
      <RadixTabs.Content key={\`tab\${index}\`} value={\`tab\${index}\`} className={styles.content}>
        {child}
      </RadixTabs.Content>
    ))}
  </RadixTabs.Root>
)

export default Tabs
`;try{Tabs.displayName=`Tabs`,Tabs.__docgenInfo={description:``,displayName:`Tabs`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Tabs/index.tsx`,methods:[],props:{tabs:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Tabs/index.tsx`,name:`TypeLiteral`}],description:`A disabled tab shows but can't be opened`,name:`tabs`,required:!0,tags:{},type:{name:`{ label: ReactNode; disabled?: boolean | undefined; }[]`}},align:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Tabs/index.tsx`,name:`TypeLiteral`}],description:``,name:`align`,required:!1,tags:{},type:{name:`"left" | "right" | "null" | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Tabs/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Tabs/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var $e;function et(){return(et=e((()=>{$e=`// =============================================================================
// TABS
// -----------------------------------------------------------------------------
// Built on Radix Tabs: .tabs > .list (.trigger...) + .content
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/typography';

.list {
  display: flex;
  z-index: 1;
}

.trigger {
  all: unset;
  @include typography.heading7;
  background-color: var(--colors-white);
  padding: 0 var(--space-xxlg);
  height: 45px;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--colors-neutral700);
  user-select: none;
  cursor: pointer;
  border-bottom: 1px solid transparent;
  text-wrap: nowrap;

  &:first-child { border-top-left-radius: var(--radii-sm); }
  &:last-child { border-top-right-radius: var(--radii-sm); }
  &:hover { background-color: var(--colors-primary100); }

  &[data-state="active"] {
    color: var(--colors-primary);
    background-color: var(--colors-primary100);
    border-color: var(--colors-primary);
  }

  &:focus { background-color: var(--colors-primary300); }

  // Last, so it wins over hover and focus: a disabled tab doesn't react
  &[data-disabled] {
    color: var(--colors-neutral400);
    background-color: var(--colors-white);
    cursor: default;

    &[data-state="active"] {
      color: var(--colors-primary400);
      border-color: var(--colors-primary400);
    }
  }
}

.content {
  flex-grow: 1;
  padding: var(--space-xxsm);
  background-color: var(--colors-white);
  border-bottom-left-radius: var(--radii-sm);
  border-bottom-right-radius: var(--radii-sm);
  outline: none;
}

.tabs {
  width: 100%;
  display: flex;
  flex-grow: 1;
  flex-direction: column;

  // ===========================================================================
  // ALIGN
  // ===========================================================================

  :where(&).alignLeft {
    .list {
      width: fit-content;
      align-self: flex-start;
    }

    .content {
      box-shadow: var(--shadows-cardShadow);
      border-top-right-radius: var(--radii-sm);
    }
  }

  :where(&).alignRight {
    .list {
      width: fit-content;
      align-self: flex-end;
    }

    .content {
      box-shadow: var(--shadows-cardShadow);
      border-top-left-radius: var(--radii-sm);
    }
  }

  :where(&).alignNull {
    .list {
      width: 100%;
      align-self: unset;
      border-top-right-radius: none;
      border-top-left-radius: none;
    }

    .content {
      box-shadow: none;
    }
  }
}
`})))()}var tt;function nt(){return(nt=e((()=>{tt=`import { XIcon } from 'lucide-react'
import React from 'react'

import type { ReactNode, CSSProperties } from 'react'

import Button from 'src/components/Button'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

type TagOwnProps = {
  children: ReactNode
  variant?: 'default' | 'error'
  disabled?: boolean
  onClose?: () => void
  className?: string
  style?: CSSProperties
}

export type TagProps = TagOwnProps
  & Omit<React.HTMLAttributes<HTMLSpanElement>, keyof TagOwnProps>

const Tag = React.forwardRef(({
  children,
  variant = 'default',
  onClose,
  disabled = false,
  className,
  style,
  ...props
}: TagProps, ref: React.Ref<HTMLSpanElement>) => {
  const closable = onClose && variant !== 'error'

  return (
    <span
      ref={ref}
      className={cx(
        styles.tag,
        styles[variant],
        disabled && styles.disabled,
        closable && styles.closable,
        className,
      )}
      style={style}
      {...props}
    >
      {children}
      {closable && (
        <Button
          onClick={onClose}
          iconComponent={XIcon}
          iconPosition='iconOnly'
          variant='textOnly'
          className={styles.closeButton}
          aria-label='Remove'
        />
      )}
    </span>
  )
})

export default Tag
`;try{Tag.displayName=`Tag`,Tag.__docgenInfo={description:``,displayName:`Tag`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Tag/index.tsx`,methods:[],props:{variant:{defaultValue:{value:`default`},declarations:[{fileName:`redlight-ds/src/components/Tag/index.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`"default" | "error" | undefined`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Tag/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},onClose:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Tag/index.tsx`,name:`TypeLiteral`}],description:``,name:`onClose`,required:!1,tags:{},type:{name:`(() => void) | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Tag/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Tag/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var rt;function it(){return(it=e((()=>{rt=`// =============================================================================
// TAG
// -----------------------------------------------------------------------------
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/typography';

.tag {
  @include typography.microCopy;
  display: flex;
  align-items: center;
  width: fit-content;
  padding: var(--space-xxxsm) var(--space-xxsm);
  gap: var(--space-xxsm);
  border-radius: var(--radii-xsm);

  // ===========================================================================
  // CLOSABLE
  // ===========================================================================

  &.closable {
    &:hover {
      background: var(--colors-neutral400);
    }

    .closeButton {
      padding: 0;
      width: 14px;
      height: 14px;
      cursor: pointer;

      &:hover { background: transparent; }
      &:focus { box-shadow: none; }
    }
  }

  // ===========================================================================
  // VARIANT
  // ===========================================================================

  :where(&).default {
    background: var(--colors-neutral300);
    color: var(--colors-neutral800);
  }

  :where(&).error {
    background: var(--colors-danger100);
    color: var(--colors-danger500);
  }

  // ===========================================================================
  // DISABLED
  // ===========================================================================

  :where(&).disabled {
    pointer-events: none;
    background: var(--colors-neutral200);
    color: var(--colors-neutral400);

    .closeButton { color: var(--colors-neutral400); }
  }
}
`})))()}var at;function ot(){return(ot=e((()=>{at=`import React from 'react'

import type { CSSProperties, ReactNode } from 'react'
import type { ColorType } from 'src/theme'

import { cx } from 'src/utils'

import styles from './styles.module.scss'

export type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'h7'
  | 'subHeading' | 'subHeadingSmall' | 'paragraph' | 'textBlock' | 'microCopy'

const variantElements: Record<TextVariant, React.ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  h7: 'p',
  subHeading: 'p',
  subHeadingSmall: 'p',
  paragraph: 'p',
  textBlock: 'p',
  microCopy: 'span',
}

type TextOwnProps = {
  variant?: TextVariant
  color?: ColorType
  className?: string
  style?: CSSProperties
  children?: string | ReactNode
}

export type TextProps = TextOwnProps
  & Omit<React.HTMLAttributes<HTMLElement>, keyof TextOwnProps>

const Text = React.forwardRef(({
  variant = 'paragraph',
  color = 'black',
  className,
  style,
  children,
  ...props
}: TextProps, ref: React.Ref<HTMLElement>) => {
  const Component = variantElements[variant]

  return (
    <Component
      ref={ref}
      className={cx(styles.text, styles[variant], className)}
      style={{ '--text-color': \`var(--colors-\${color})\`, ...style } as CSSProperties}
      {...props}
    >
      {children}
    </Component>
  )
})

export default Text
`;try{Text.displayName=`Text`,Text.__docgenInfo={description:``,displayName:`Text`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Text/index.tsx`,methods:[],props:{variant:{defaultValue:{value:`paragraph`},declarations:[{fileName:`redlight-ds/src/components/Text/index.tsx`,name:`TypeLiteral`}],description:``,name:`variant`,required:!1,tags:{},type:{name:`TextVariant | undefined`}},color:{defaultValue:{value:`black`},declarations:[{fileName:`redlight-ds/src/components/Text/index.tsx`,name:`TypeLiteral`}],description:``,name:`color`,required:!1,tags:{},type:{name:`"neutral" | "primary" | "danger" | "success" | "black" | "white" | "onPrimary" | "onAccent" | "onNeutral" | "onSuccess" | "onDanger" | "primary100" | "primary200" | "primary300" | ... 37 more ... | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Text/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Text/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var st;function ct(){return(ct=e((()=>{st=`// =============================================================================
// TEXT
// -----------------------------------------------------------------------------
// The \`color\` prop sets \`--text-color\` inline, so parent components can still
// override the color with a normal rule.
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/typography';

.text {
  cursor: default;
  color: var(--text-color);

  :where(&) {
    margin: 0;
  }

  // ===========================================================================
  // VARIANT
  // ===========================================================================

  :where(&).h1 {
    @include typography.heading1;
  }

  :where(&).h2 {
    @include typography.heading2;
  }

  :where(&).h3 {
    @include typography.heading3;
  }

  :where(&).h4 {
    @include typography.heading4;
  }

  :where(&).h5 {
    @include typography.heading5;
  }

  :where(&).h6 {
    @include typography.heading6;
  }

  :where(&).h7 {
    @include typography.heading7;
  }

  :where(&).subHeading {
    @include typography.subHeading;
  }

  :where(&).subHeadingSmall {
    @include typography.subHeadingSmall;
  }

  :where(&).paragraph {
    @include typography.paragraph;
  }

  :where(&).textBlock {
    @include typography.textBlock;
  }

  :where(&).microCopy {
    @include typography.microCopy;
  }
}`})))()}var lt;function ut(){return(ut=e((()=>{lt=`import React from 'react'

import type { ChangeEvent } from 'react'

import Label from 'src/components/shared/Label'
import Text from 'src/components/Text'
import { useField } from 'src/hooks'
import { capitalize, cx } from 'src/utils'

import styles from './styles.module.scss'

export type TextAreaProps = {
  id?: string
  name?: string
  value?: string
  label?: string
  placeholder?: string
  description?: string
  state?: 'error' | 'dirty' | 'disabled' | 'null'
  fullWidth?: boolean
  errorMsg?: string
  rows?: number
  required?: boolean
  maxLength?: number
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>

const TextArea = React.forwardRef(({
  id,
  name,
  value,
  label,
  placeholder,
  description,
  state = 'null',
  fullWidth = false,
  errorMsg,
  rows = 5,
  required = false,
  maxLength,
  disabled,
  className,
  onChange,
  ...props
}: TextAreaProps, ref: React.Ref<HTMLTextAreaElement>) => {
  const { fieldId, errorId, ariaProps } = useField(id || name, state === 'error', Boolean(errorMsg))

  return (
    <div className={cx(styles.wrapper, fullWidth && styles.fullWidth)}>
      <div className={styles.textArea}>
        {label || description ? (
          <Label
            id={fieldId}
            label={label}
            description={description}
            className={styles.label}
          />
        ) : null}
        <textarea
          className={cx(styles.field, state && state !== 'null' && styles[\`state\${capitalize(state)}\`], className)}
          id={fieldId}
          ref={ref}
          name={name}
          value={value}
          placeholder={placeholder}
          rows={rows}
          required={required}
          maxLength={maxLength}
          disabled={disabled || state === 'disabled'}
          onChange={onChange}
          {...ariaProps}
          {...props}
        />
      </div>
      {state === 'error' && errorMsg && (
        <Text id={errorId} color='danger' variant='microCopy'>
          {errorMsg}
        </Text>
      )}
    </div>
  )
})

export default TextArea
`;try{TextArea.displayName=`TextArea`,TextArea.__docgenInfo={description:``,displayName:`TextArea`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/TextArea/index.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`HTMLAttributes`}],description:``,name:`id`,required:!1,tags:{},type:{name:`string | undefined`}},name:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`TextareaHTMLAttributes`}],description:``,name:`name`,required:!1,tags:{},type:{name:`string | undefined`}},value:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`TextareaHTMLAttributes`}],description:``,name:`value`,required:!1,tags:{},type:{name:`string | (string & readonly string[]) | undefined`}},label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`}],description:``,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},placeholder:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`TextareaHTMLAttributes`}],description:``,name:`placeholder`,required:!1,tags:{},type:{name:`string | undefined`}},description:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`string | undefined`}},state:{defaultValue:{value:`null`},declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`}],description:``,name:`state`,required:!1,tags:{},type:{name:`"disabled" | "null" | "error" | "dirty" | undefined`}},fullWidth:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`}],description:``,name:`fullWidth`,required:!1,tags:{},type:{name:`boolean | undefined`}},errorMsg:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`}],description:``,name:`errorMsg`,required:!1,tags:{},type:{name:`string | undefined`}},rows:{defaultValue:{value:`5`},declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`TextareaHTMLAttributes`}],description:``,name:`rows`,required:!1,tags:{},type:{name:`number | undefined`}},required:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`TextareaHTMLAttributes`}],description:``,name:`required`,required:!1,tags:{},type:{name:`boolean | undefined`}},maxLength:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`TextareaHTMLAttributes`}],description:``,name:`maxLength`,required:!1,tags:{},type:{name:`number | undefined`}},onChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TextArea/index.tsx`,name:`TypeLiteral`},{fileName:`redlight-ds/node_modules/@types/react/index.d.ts`,name:`TextareaHTMLAttributes`}],description:``,name:`onChange`,required:!1,tags:{},type:{name:`((event: ChangeEvent<HTMLTextAreaElement>) => void) & ChangeEventHandler<HTMLTextAreaElement>`}}},tags:{}}}catch{}})))()}var dt;function ft(){return(ft=e((()=>{dt=`// =============================================================================
// TEXT AREA
// -----------------------------------------------------------------------------
// .wrapper > .textArea (label + field) + error message
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/typography';

// =============================================================================
// FIELD
// =============================================================================

.field {
  width: 100%;
  position: relative;
  padding: var(--space-xxsm);
  border-radius: var(--radii-xsm);
  appearance: none;
  outline: none;
  background-color: transparent;
  @include typography.microCopy;
  color: var(--colors-neutral800);
  border: 1px solid var(--colors-neutral400);
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  resize: vertical;

  &::placeholder {
    color: var(--colors-neutral);
  }

  &:hover {
    background-color: var(--colors-neutral100);
    border-color: var(--colors-neutral600);
  }

  &:focus {
    border-color: var(--colors-primary);
  }

  &:disabled {
    background-color: var(--colors-neutral200);
    border-color: var(--colors-neutral200);
    color: var(--colors-neutral);
    pointer-events: none;
  }

  // ===========================================================================
  // STATE
  // ===========================================================================

  :where(&).stateError {
    border-color: var(--colors-danger);

    &:focus {
      border-color: var(--colors-danger);
    }
  }

  :where(&).stateDirty {
    border-color: var(--colors-accent);
  }

  :where(&).stateDisabled {
    background-color: var(--colors-neutral200);
    border-color: var(--colors-neutral200);
    color: var(--colors-neutral);
    pointer-events: none;
  }
}

// =============================================================================
// LABEL + FIELD
// =============================================================================

.textArea {
  min-width: 256px;
  max-width: 100%;
  width: fit-content;
  display: inline-block;
  position: relative;

  // Clicking the label focuses the field (it used to have pointer-events: none, which blocked that)
  .label {
    padding-bottom: var(--space-xxxsm);
  }
}

// =============================================================================
// WRAPPER
// =============================================================================

.wrapper {
  width: fit-content;
  display: flex;
  flex-direction: column;

  // ===========================================================================
  // FULL WIDTH
  // ===========================================================================

  :where(&).fullWidth {
    width: 100%;

    .textArea {
      width: 100%;

      .field {
        width: 100%;
      }
    }
  }
}`})))()}var pt;function J(){return(J=e((()=>{pt=`import * as Popover from '@radix-ui/react-popover'
import dayjs from 'dayjs'
import { ClockIcon } from 'lucide-react'
import React, {
  useEffect, useImperativeHandle, useRef, useState,
} from 'react'
import { PatternFormat } from 'react-number-format'
import { TimePicker as ReactTimePicker } from 'react-time-picker'

import type { ChangeEvent, CSSProperties, KeyboardEvent } from 'react'

import Button from 'src/components/Button'
import Label from 'src/components/shared/Label'
import Text from 'src/components/Text'
import { ICON_SIZE } from 'src/constants'
import { useField } from 'src/hooks'
import {
  cx, getPickerInputs, resolveLocale, setPickerInputsAria, uses12Hours,
} from 'src/utils'

import styles from './styles.module.scss'

import 'react-time-picker/dist/TimePicker.css'

export enum PickerTypes {
  DURATION = 'duration',
  TIME = 'time',
}

export type TimePickerProps = {
  name?: string
  label?: string
  description?: string
  value?: string
  onChange: (time: ChangeEvent<HTMLInputElement> | string) => void
  error?: string | null
  type?: PickerTypes | 'time' | 'duration'
  /** The locale for 12 hours (4:00 PM) or 24 hours (16:00). Defaults to the browser's */
  locale?: string
  /** Shows AM and PM in the locale's language instead of English */
  localizeNames?: boolean
  /** Overrides the locale's format, e.g. 'HH:mm' or 'h:mm a' (Unicode tokens: H, HH, h, mm, a) */
  format?: string
  disabled?: boolean
  fullWidth?: boolean
  className?: string
  style?: CSSProperties
}

type Option = { value: string, label: string }

const pad = (n: number) => String(n).padStart(2, '0')
const toOption = (n: number): Option => ({ value: pad(n), label: pad(n) })
const HOURS = Array.from({ length: 24 }, (_, i) => toOption(i))
// 12 hours: 12, 1, 2 ... 11. The value is the hour on a 12-hour clock, from 0 to 11
const HOURS_12 = Array.from({ length: 12 }, (_, i) => ({ value: pad(i), label: String(i || 12) }))
const MINUTES = Array.from({ length: 60 }, (_, i) => toOption(i))

// The locale's AM and PM, e.g. "a.m." and "p.m." in en-CA
const getPeriods = (locale: string): Option[] => [9, 21].map(hour => {
  const parts = new Intl.DateTimeFormat(locale, { hour: 'numeric', hour12: true })
    .formatToParts(new Date(2000, 0, 1, hour))
  const fallback = hour < 12 ? 'AM' : 'PM'
  return {
    value: hour < 12 ? 'am' : 'pm',
    label: parts.find(part => part.type === 'dayPeriod')?.value ?? fallback,
  }
})

// Arrow keys, Home and End move between a column's options
const focusKeys: Record<string, (index: number, last: number) => number> = {
  ArrowDown: index => index + 1,
  ArrowUp: index => index - 1,
  Home: () => 0,
  End: (_, last) => last,
}

const moveFocus = (event: KeyboardEvent<HTMLButtonElement>) => {
  const move = focusKeys[event.key]
  if (!move) return
  const options = [...event.currentTarget.parentElement!.querySelectorAll('button')]
  const next = options[move(options.indexOf(event.currentTarget), options.length - 1)]
  if (!next) return
  event.preventDefault()
  next.focus()
}

type TimeColumnProps = {
  label: string
  options: Option[]
  selected?: string
  /** The option for the current time, which is highlighted */
  current: string
  onSelect: (value: string) => void
  className?: string
}

const TimeColumn = ({
  label,
  options,
  selected,
  current,
  onSelect,
  className,
}: TimeColumnProps) => (
  <div role='group' aria-label={label} className={cx(styles.column, className)}>
    {options.map(option => (
      <button
        key={option.value}
        type='button'
        className={cx(styles.option, option.value === current && styles.isNow)}
        aria-pressed={option.value === selected}
        onClick={() => onSelect(option.value)}
        onKeyDown={moveFocus}
      >
        {option.label}
      </button>
    ))}
  </div>
)

const TimePicker = React.forwardRef(({
  name,
  label,
  description,
  value,
  onChange,
  error,
  type = PickerTypes.TIME,
  locale: localeProp,
  localizeNames = false,
  format,
  disabled = false,
  fullWidth = false,
  className,
  style,
}: TimePickerProps, ref: React.Ref<HTMLInputElement>) => {
  const [isOpen, setIsOpen] = useState(false)
  const fieldRef = useRef<HTMLDivElement>(null)
  const durationRef = useRef<HTMLInputElement>(null)
  const { fieldId, errorId, ariaProps } = useField(name, Boolean(error), Boolean(error))

  useImperativeHandle(ref, () => durationRef.current ?? getPickerInputs(fieldRef.current)[0])
  // After every render, since the library can render its inputs again (e.g. a new format)
  useEffect(() => setPickerInputsAria(fieldRef.current, ariaProps))

  const locale = resolveLocale(localeProp)
  // A format decides on its own: 'h' is the 12-hour hour, 'H' the 24-hour one
  const is12Hours = format ? format.includes('h') : uses12Hours(locale)
  // AM and PM are in English unless asked otherwise. The field takes its hours from the format
  // then, since an English locale would also make it show 12 hours
  const namesLocale = localizeNames ? locale : 'en-US'
  const fieldFormat = format ?? (localizeNames ? undefined : (is12Hours ? 'h:mm a' : 'HH:mm'))

  const now = new Date()
  const currentHour = pad(is12Hours ? now.getHours() % 12 : now.getHours())
  const currentMinute = pad(now.getMinutes())
  const currentPeriod = now.getHours() >= 12 ? 'pm' : 'am'

  // value is 'HH:mm' or 'HH:mm:ss'
  const hour = value ? Number(value.slice(0, 2)) : undefined
  const minute = value ? value.slice(3, 5) : undefined
  const isPm = hour !== undefined && hour >= 12

  const change = (time: string | null) => onChange(time ? \`\${time}:00\` : '')
  const changeHour = (hour24: number) => change(\`\${pad(hour24)}:\${minute ?? '00'}\`)

  const select = (time: string | null) => {
    change(time)
    setIsOpen(false)
  }

  return (
    <div
      className={cx(
        styles.timePicker,
        error && styles.hasError,
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        className,
      )}
      style={style}
    >
      {label && <Label id={fieldId} label={label} description={description} />}
      {type === PickerTypes.TIME ? (
        <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
          {/* The popover lines up with the whole field, not only with its button */}
          <Popover.Anchor asChild>
            <div ref={fieldRef} className={cx(styles.field, isOpen && styles.isOpen)}>
              <ReactTimePicker
                name={name}
                value={value}
                onChange={time => change(time)}
                disabled={disabled}
                // The library only hides the clear button with null. \`false\` rendered an empty one
                clearIcon={null}
                // The time is split into hour and minute fields. Each one has the field's label
                hourAriaLabel={label ? \`\${label}, hours\` : 'Hours'}
                minuteAriaLabel={label ? \`\${label}, minutes\` : 'Minutes'}
                amPmAriaLabel={label ? \`\${label}, AM or PM\` : 'AM or PM'}
                nativeInputAriaLabel={label}
                // The popover is ours (below), so it can have a footer and render in a portal
                disableClock
                openClockOnFocus={false}
                locale={namesLocale}
                format={fieldFormat}
              />
              <Popover.Trigger
                className={styles.fieldButton}
                aria-label={label ? \`\${label}, open time list\` : 'Open time list'}
                disabled={disabled}
              >
                <ClockIcon size={ICON_SIZE} />
              </Popover.Trigger>
            </div>
          </Popover.Anchor>

          <Popover.Portal>
            <Popover.Content
              className={styles.clock}
              align='start'
              sideOffset={4}
              collisionPadding={8}
              onOpenAutoFocus={event => {
                // Scroll each column to its selected option, or to the current time when there's
                // none, and focus the hour, instead of the first button
                event.preventDefault()
                const content = event.currentTarget as HTMLElement
                const find = (parent: HTMLElement) => (
                  parent.querySelector<HTMLElement>('[aria-pressed="true"]')
                  ?? parent.querySelector<HTMLElement>(\`.\${styles.isNow}\`)
                )
                content.querySelectorAll<HTMLElement>(\`.\${styles.column}\`).forEach(column => {
                  const option = find(column)
                  if (!option) return
                  const { offsetTop, offsetHeight } = option
                  column.scrollTo({ top: offsetTop - (column.clientHeight - offsetHeight) / 2 })
                })
                find(content)?.focus({ preventScroll: true })
              }}
            >
              <div className={styles.columns}>
                {/* An hour or AM/PM keeps the list open to pick the minutes; a minute closes it */}
                <TimeColumn
                  label='Hours'
                  options={is12Hours ? HOURS_12 : HOURS}
                  selected={hour === undefined ? undefined : pad(is12Hours ? hour % 12 : hour)}
                  current={currentHour}
                  onSelect={h => changeHour(Number(h) + (is12Hours && isPm ? 12 : 0))}
                />
                <TimeColumn
                  label='Minutes'
                  options={MINUTES}
                  selected={minute}
                  current={currentMinute}
                  onSelect={m => select(\`\${pad(hour ?? 0)}:\${m}\`)}
                />
                {is12Hours && (
                  <TimeColumn
                    label='AM or PM'
                    className={styles.periodColumn}
                    options={getPeriods(namesLocale)}
                    selected={hour === undefined ? undefined : (isPm ? 'pm' : 'am')}
                    current={currentPeriod}
                    onSelect={period => changeHour(((hour ?? 0) % 12) + (period === 'pm' ? 12 : 0))}
                  />
                )}
              </div>
              <div className={styles.footer}>
                <Button
                  variant='textOnly'
                  className={styles.footerButton}
                  disabled={!value}
                  onClick={() => select(null)}
                >
                  Clear
                </Button>
                <Button
                  variant='secondary'
                  className={styles.footerButton}
                  onClick={() => select(dayjs().format('HH:mm'))}
                >
                  Now
                </Button>
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      ) : (
        <PatternFormat
          id={fieldId}
          getInputRef={durationRef}
          {...ariaProps}
          className={cx(styles.durationPicker, fullWidth && styles.fullWidth)}
          displayType='input'
          disabled={disabled}
          value={value?.slice(0, 5).replace(':', '')}
          valueIsNumericString
          onValueChange={(values, { source }) => {
            // Only report what the user typed, and only a complete time or an empty field.
            // Otherwise this sent '--:--:00' on mount and half-typed values like '2-:--:00'
            if (source !== 'event') return
            if (values.value === '') onChange('')
            else if (values.value.length === 4) onChange(\`\${values.formattedValue}:00\`)
          }}
          allowEmptyFormatting
          format='##:##'
          mask='-'
          isAllowed={values => {
            const time = values.formattedValue.split(':')
            const isHoursAllowed = Number(time[0]) ? Number(time[0]) < 24 : true
            const isMinAllowed = Number(time[1]) ? Number(time[1]) < 60 : true
            return isHoursAllowed && isMinAllowed
          }}
        />
      )}
      {error && (
        <Text id={errorId} color='danger' variant='microCopy'>
          {String(error)}
        </Text>
      )}
    </div>
  )
})

export default TimePicker
`;try{TimePicker.displayName=`TimePicker`,TimePicker.__docgenInfo={description:``,displayName:`TimePicker`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/TimePicker/index.tsx`,methods:[],props:{name:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:``,name:`name`,required:!1,tags:{},type:{name:`string | undefined`}},label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:``,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},description:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`string | undefined`}},value:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!1,tags:{},type:{name:`string | undefined`}},onChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!0,tags:{},type:{name:`(time: string | ChangeEvent<HTMLInputElement>) => void`}},error:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:``,name:`error`,required:!1,tags:{},type:{name:`string | null | undefined`}},type:{defaultValue:{value:`PickerTypes.TIME`},declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:``,name:`type`,required:!1,tags:{},type:{name:`"time" | PickerTypes | "duration" | undefined`}},locale:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:`The locale for 12 hours (4:00 PM) or 24 hours (16:00). Defaults to the browser's`,name:`locale`,required:!1,tags:{},type:{name:`string | undefined`}},localizeNames:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:`Shows AM and PM in the locale's language instead of English`,name:`localizeNames`,required:!1,tags:{},type:{name:`boolean | undefined`}},format:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:`Overrides the locale's format, e.g. 'HH:mm' or 'h:mm a' (Unicode tokens: H, HH, h, mm, a)`,name:`format`,required:!1,tags:{},type:{name:`string | undefined`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},fullWidth:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:``,name:`fullWidth`,required:!1,tags:{},type:{name:`boolean | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/TimePicker/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var mt;function ht(){return(ht=e((()=>{mt=`// =============================================================================
// TIME PICKER
// -----------------------------------------------------------------------------
// "time" type styles the third-party react-time-picker markup (classes wrapped
// in :global) and opens a popover with hour and minute columns; "duration" type
// is a formatted text input (.durationPicker).
// The field, the popover and its footer are shared with DatePicker (styles/picker).
// The popover renders in a portal, outside \`.timePicker\`, so it has its own
// root class (.clock).
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/picker';

.timePicker {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-xxxsm);

  @include picker.field('react-time-picker');

  // AM/PM in 12-hour locales: a select that looks like the other fields
  :global(.react-time-picker__inputGroup__amPm) {
    appearance: none;
    padding: 0 1px;
    border: none;
    background: none;
    font: inherit;
    color: inherit;
    cursor: pointer;

    // the "--" placeholder, while no period is picked
    &:has(option[value=""]:checked) {
      color: var(--colors-neutral);
    }
  }
}

// =============================================================================
// CLOCK
// =============================================================================

.clock {
  @include picker.popover;

  .columns {
    display: flex;
    gap: var(--space-xxxsm);
  }

  // 7 rows of 32px, with half of the next ones showing so the columns read as scrollable
  .column {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 64px;
    height: 270px;
    overflow-y: auto;
    scrollbar-width: thin;
    overscroll-behavior: contain;
  }

  // AM and PM fit without scrolling
  .periodColumn {
    height: auto;
  }

  .option {
    appearance: none;
    flex-shrink: 0;
    height: var(--sizes-xxxlg);
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--radii-xsm);
    background-color: transparent;
    font: inherit;
    font-variant-numeric: tabular-nums;
    color: inherit;
    cursor: pointer;

    &:hover {
      background-color: var(--colors-neutral200);
    }

    &:active {
      background-color: var(--colors-neutral300);
    }

    &:focus-visible {
      outline: none;
      box-shadow: inset 0 0 0 2px var(--colors-primary300);
    }

    // the current hour, minute and period: outlined like today in DatePicker
    &.isNow {
      border-color: var(--highlight);
      color: var(--highlight);
      font-weight: var(--fontWeights-md);
    }

    &[aria-pressed="true"] {
      background-color: var(--colors-primary);
      border-color: var(--colors-primary);
      color: var(--colors-onPrimary);

      &:hover {
        background-color: var(--colors-primary600);
      }

      &:active {
        background-color: var(--colors-primary700);
      }
    }
  }
}

// =============================================================================
// DURATION INPUT
// =============================================================================

.durationPicker {
  height: var(--sizes-xxxlg);
  padding: var(--space-xxsm) var(--space-xsm) var(--space-xxsm) var(--space-xxsm);
  border-radius: var(--radii-xsm);
  border: 1px solid var(--colors-neutral400);
  font-size: var(--fontSizes-xsm);
  -moz-appearance: textfield;

  &:hover {
    background-color: var(--colors-neutral100);
    border-color: var(--colors-neutral600);
  }

  // ===========================================================================
  // FULL WIDTH
  // ===========================================================================

  :where(&).fullWidth {
    width: 100%;

    >div {
      width: 100%;
    }
  }
}

.timePicker {
  :where(&).hasError .durationPicker {
    border-color: var(--colors-danger);
  }

  :where(&).disabled .durationPicker {
    background-color: var(--colors-neutral200);
    border-color: var(--colors-neutral200);
    color: var(--colors-neutral);
    pointer-events: none;
  }
}`})))()}var gt;function _t(){return(_t=e((()=>{gt=`import * as Switch from '@radix-ui/react-switch'
import React from 'react'

import type { ChangeEvent, CSSProperties } from 'react'

import Label from 'src/components/shared/Label'
import Text from 'src/components/Text'
import { useField } from 'src/hooks'
import { capitalize, cx } from 'src/utils'

import styles from './styles.module.scss'

type ToggleOwnProps = {
  id: string
  name?: string
  label?: string
  value?: boolean
  description?: string
  errorMsg?: string
  state?: 'error' | 'dirty' | 'disabled' | 'null'
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  labelPosition?: 'left' | 'right'
  className?: string
  style?: CSSProperties
}

export type ToggleProps = ToggleOwnProps
  & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ToggleOwnProps>

const Toggle = React.forwardRef(({
  id,
  name,
  label,
  value,
  description,
  errorMsg,
  state,
  onChange,
  labelPosition = 'right',
  className,
  style,
  ...props
}: ToggleProps, ref: React.Ref<HTMLButtonElement>) => {
  const { errorId, ariaProps } = useField(id, state === 'error', Boolean(errorMsg))

  return (
    <>
      <div
        className={cx(styles.toggle, state === 'disabled' && styles.disabled, className)}
        style={style}
      >
        {labelPosition === 'left' && (label || description) ? (
          <Label
            id={id}
            label={label}
            description={description}
            className={styles.label}
          />
        ) : null}
        <Switch.Root
          className={cx(styles.trigger, state && state !== 'null' && styles[\`state\${capitalize(state)}\`])}
          id={id}
          ref={ref}
          name={name}
          value={undefined}
          checked={value}
          disabled={Boolean(state === 'disabled')}
          onCheckedChange={checked => {
            const target = {
              value: checked, name: name || id
            } as unknown as (EventTarget & HTMLInputElement)
            const event = { target } as unknown as ChangeEvent<HTMLInputElement>
            if (onChange) onChange(event)
          }}
          {...ariaProps}
          {...props}
        >
          <Switch.Thumb className={styles.thumb} />
        </Switch.Root>
        {labelPosition === 'right' && (label || description) ? (
          <Label
            id={id}
            label={label}
            description={description}
            className={styles.label}
          />
        ) : null}
      </div>
      {state === 'error' && errorMsg && (
        <Text id={errorId} color='danger' variant='microCopy'>
          {errorMsg}
        </Text>
      )}
    </>
  )
})

export default Toggle
`;try{Toggle.displayName=`Toggle`,Toggle.__docgenInfo={description:``,displayName:`Toggle`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Toggle/index.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Toggle/index.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`string`}},name:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Toggle/index.tsx`,name:`TypeLiteral`}],description:``,name:`name`,required:!1,tags:{},type:{name:`string | undefined`}},label:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Toggle/index.tsx`,name:`TypeLiteral`}],description:``,name:`label`,required:!1,tags:{},type:{name:`string | undefined`}},value:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Toggle/index.tsx`,name:`TypeLiteral`}],description:``,name:`value`,required:!1,tags:{},type:{name:`boolean | undefined`}},description:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Toggle/index.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`string | undefined`}},errorMsg:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Toggle/index.tsx`,name:`TypeLiteral`}],description:``,name:`errorMsg`,required:!1,tags:{},type:{name:`string | undefined`}},state:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Toggle/index.tsx`,name:`TypeLiteral`}],description:``,name:`state`,required:!1,tags:{},type:{name:`"disabled" | "null" | "error" | "dirty" | undefined`}},onChange:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Toggle/index.tsx`,name:`TypeLiteral`}],description:``,name:`onChange`,required:!0,tags:{},type:{name:`(event: ChangeEvent<HTMLInputElement>) => void`}},labelPosition:{defaultValue:{value:`right`},declarations:[{fileName:`redlight-ds/src/components/Toggle/index.tsx`,name:`TypeLiteral`}],description:``,name:`labelPosition`,required:!1,tags:{},type:{name:`"left" | "right" | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Toggle/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Toggle/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var vt;function yt(){return(yt=e((()=>{vt=`// =============================================================================
// TOGGLE
// -----------------------------------------------------------------------------
// Built on Radix Switch: .toggle > .trigger (.thumb) + label
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

.toggle {
  width: fit-content;
  display: flex;
  gap: var(--space-xxsm);

  * {
    cursor: pointer;
  }

  .label {
    padding: 0;
    margin-top: 1.5px;
  }

  // ===========================================================================
  // DISABLED
  // ===========================================================================

  :where(&).disabled {
    pointer-events: none;

    * {
      cursor: default;
    }
  }
}

// =============================================================================
// THUMB
// =============================================================================

// Pinned at whole-pixel offsets inside the track, and no \`will-change\`: a
// permanent compositor layer gets pixel-snapped apart from the track, so the
// thumb jittered vertically while scrolling fast. The transition still
// promotes it to a layer, but only while it animates.
.thumb {
  display: block;
  position: absolute;
  top: 2px;
  left: 2px;
  width: 12px;
  height: 12px;
  background-color: var(--colors-onPrimary);
  border-radius: var(--radii-full);
  transition: transform 100ms;

  &[data-state="checked"] {
    transform: translateX(12px);
  }
}

// =============================================================================
// TRACK
// =============================================================================

.trigger {
  all: unset;
  width: 28px;
  height: 16px;
  background-color: var(--colors-neutral400);
  border-radius: var(--radii-full);
  position: relative;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  outline: 1px solid transparent;
  cursor: pointer;

  &:hover {
    background-color: var(--colors-neutral600);
  }

  &:focus {
    background-color: var(--colors-neutral700);
  }

  &:focus-visible {
    box-shadow: 0 0 0 2px var(--colors-primary300);
  }

  &[data-state="checked"] {
    background-color: var(--colors-primary);

    &:hover {
      background-color: var(--colors-primary600);
    }

    &:focus {
      background-color: var(--colors-primary700);
    }
  }

  // ===========================================================================
  // STATE
  // ===========================================================================

  :where(&).stateError {
    outline-color: var(--colors-danger);
  }

  :where(&).stateDirty {
    outline-color: var(--colors-accent);
  }

  :where(&).stateDisabled {
    background-color: var(--colors-neutral300);

    .thumb {
      background-color: var(--colors-neutral400);
    }

    &[data-state="checked"] {
      background-color: var(--colors-neutral300);
    }
  }
}`})))()}var bt;function xt(){return(xt=e((()=>{bt=`import * as RadixTooltip from '@radix-ui/react-tooltip'
import React from 'react'

import type { CSSProperties } from 'react'

import Text from 'src/components/Text'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

export type TooltipProps = {
  children: React.ReactNode
  content: string
  side?: 'top' | 'right' | 'bottom' | 'left'
  delay?: number
  /** Shows the arrow that points to the element. Defaults to true */
  arrow?: boolean
  className?: string
  style?: CSSProperties
}

const Tooltip = ({
  children,
  content,
  side = 'right',
  delay = 50,
  arrow = true,
  className,
  style,
}: TooltipProps) => (
  <RadixTooltip.Provider delayDuration={delay}>
    <RadixTooltip.Root>
      <RadixTooltip.Trigger asChild>
        <span className={styles.trigger}>
          {children}
        </span>
      </RadixTooltip.Trigger>
      <RadixTooltip.Portal>
        <RadixTooltip.Content
          className={cx(styles.content, className)}
          style={style}
          side={side}
          align='center'
          sideOffset={5}
        >
          <Text variant='microCopy' color='white' className={styles.text}>
            {content}
          </Text>
          {arrow && <RadixTooltip.Arrow className={styles.arrow} width={11} height={5} />}
        </RadixTooltip.Content>
      </RadixTooltip.Portal>
    </RadixTooltip.Root>
  </RadixTooltip.Provider>
)

export default Tooltip
`;try{Tooltip.displayName=`Tooltip`,Tooltip.__docgenInfo={description:``,displayName:`Tooltip`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Tooltip/index.tsx`,methods:[],props:{content:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Tooltip/index.tsx`,name:`TypeLiteral`}],description:``,name:`content`,required:!0,tags:{},type:{name:`string`}},side:{defaultValue:{value:`right`},declarations:[{fileName:`redlight-ds/src/components/Tooltip/index.tsx`,name:`TypeLiteral`}],description:``,name:`side`,required:!1,tags:{},type:{name:`"left" | "right" | "top" | "bottom" | undefined`}},delay:{defaultValue:{value:`50`},declarations:[{fileName:`redlight-ds/src/components/Tooltip/index.tsx`,name:`TypeLiteral`}],description:``,name:`delay`,required:!1,tags:{},type:{name:`number | undefined`}},arrow:{defaultValue:{value:`true`},declarations:[{fileName:`redlight-ds/src/components/Tooltip/index.tsx`,name:`TypeLiteral`}],description:`Shows the arrow that points to the element. Defaults to true`,name:`arrow`,required:!1,tags:{},type:{name:`boolean | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Tooltip/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Tooltip/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var St;function Ct(){return(Ct=e((()=>{St=`// =============================================================================
// TOOLTIP
// =============================================================================

@use 'styles/typography';

@keyframes slideUpAndFade {
  0% { opacity: 0; transform: translateY(2px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes slideRightAndFade {
  0% { opacity: 0; transform: translateX(-2px); }
  100% { opacity: 1; transform: translateX(0); }
}

@keyframes slideDownAndFade {
  0% { opacity: 0; transform: translateY(-2px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes slideLeftAndFade {
  0% { opacity: 0; transform: translateX(2px); }
  100% { opacity: 1; transform: translateX(0); }
}

// =============================================================================
// TRIGGER (inherits the layout of whatever it wraps)
// =============================================================================

.trigger {
  all: unset;
  width: inherit;
  height: inherit;
  display: inherit;
  align-items: inherit;
  justify-content: inherit;
  flex-direction: inherit;
}

// =============================================================================
// CONTENT
// =============================================================================

.content {
  max-width: 296px;
  border-radius: var(--radii-xsm);
  padding: var(--space-xxsm) var(--space-sm);
  background-color: var(--colors-neutral700);
  @include typography.heading7;
  color: var(--colors-white);
  box-shadow: hsl(206 22% 7% / 35%) 0px 10px 38px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
  user-select: none;
  animation-duration: 400ms;
  animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform, opacity;

  &[data-state="delayed-open"] {
    &[data-side="top"] { animation-name: slideDownAndFade; }
    &[data-side="right"] { animation-name: slideLeftAndFade; }
    &[data-side="bottom"] { animation-name: slideUpAndFade; }
    &[data-side="left"] { animation-name: slideRightAndFade; }
  }

  .text {
    white-space: pre-line;
  }
}

// =============================================================================
// ARROW
// =============================================================================

.arrow {
  fill: var(--colors-neutral700);
}
`})))()}var wt;function Tt(){return(Tt=e((()=>{wt=`import { FileTextIcon, RefreshCwIcon, XIcon } from 'lucide-react'
import React, {
  useState, useRef, useCallback, useImperativeHandle,
} from 'react'

import type { ChangeEvent, CSSProperties } from 'react'

import Button from 'src/components/Button'
import Label from 'src/components/shared/Label'
import Text from 'src/components/Text'
import { useField } from 'src/hooks'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

export type UploadProps = {
  id: string
  size?: 'normal' | 'large'
  fullWidth?: boolean
  placeholder: string
  description?: string
  buttonText?: string
  defaultFile?: File
  onUpload?: (file: File) => void
  onClear?: () => void
  disabled?: boolean
  /** "error" turns the field red and shows \`errorMsg\` */
  state?: 'error' | 'null'
  errorMsg?: string
  className?: string
  style?: CSSProperties
}

const isImage = (ext: string) => ext === 'png' || ext === 'jpg' || ext === 'jpeg'

const Upload = React.forwardRef(({
  id,
  size = 'normal',
  fullWidth = false,
  placeholder,
  description,
  buttonText,
  defaultFile,
  onUpload,
  onClear,
  disabled,
  state = 'null',
  errorMsg,
  className,
  style,
  ...props
}: UploadProps, ref: React.Ref<HTMLInputElement>) => {
  const [fileName, setFileName] = useState<string>(defaultFile ? defaultFile.name : '')
  const [fileUrl, setFileUrl] = useState<string | null | undefined>(defaultFile ? URL.createObjectURL(defaultFile) : '')
  const [fileExtension, setFileExtension] = useState<string>(defaultFile ? defaultFile.name.split('.').pop() || '' : '')
  const [loading, setLoading] = useState<boolean>(false)

  // the extension stays visible; only the base name gets an ellipsis when space runs out
  const extensionIndex = fileName.lastIndexOf('.')
  const fileBaseName = extensionIndex > 0 ? fileName.slice(0, extensionIndex) : fileName
  const fileNameExtension = extensionIndex > 0 ? fileName.slice(extensionIndex) : ''

  const isError = state === 'error'
  const { errorId, ariaProps } = useField(id, isError, Boolean(errorMsg))
  const errorText = (isError && errorMsg) ? (
    <Text id={errorId} color='danger' variant='microCopy' className={styles.errorMsg}>
      {errorMsg}
    </Text>
  ) : null

  const fileInput = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => fileInput.current as HTMLInputElement)
  const selectFile = () => {
    fileInput.current?.click()
  }

  const handleSelectedFile = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return

    const [file] = Array.from(e.target.files)
    if (!file) return

    setFileExtension(file.name.split('.').pop() || '')
    setFileName(file.name)
    onUpload?.(file)
    const reader = new FileReader()
    reader.onload = e => {
      setFileUrl(e?.target?.result as string)
      setLoading(false)
    }
    setLoading(true)
    reader.readAsDataURL(file)
  }, [onUpload])

  return (
    <div
      className={cx(styles.wrapper, fullWidth && styles.fullWidth, className)}
      style={style}
      {...props}
    >
      {size === 'normal' && <Label id={id} label={placeholder} className={styles.label} />}
      <div
        className={cx(
          styles.upload,
          styles[size],
          disabled && styles.disabled,
          isError && styles.error,
        )}
      >
        <input
          className={styles.uploadInput}
          type='file'
          id={id}
          ref={fileInput}
          onChange={handleSelectedFile}
          disabled={disabled}
          {...ariaProps}
        />
        <div className={styles.file}>
          {fileUrl && isImage(fileExtension) ? (
            <img src={fileUrl} alt='file-preview' />
          ) : !fileUrl ? null : <FileTextIcon />}
          {(size === 'large' && loading) && <span><RefreshCwIcon /></span>}
          {fileName ? (
            <span className={styles.fileName} title={fileName}>
              <span className={styles.fileNameBase}>{fileBaseName}</span>
              <span>{fileNameExtension}</span>
            </span>
          ) : (
            <>
              <Label
                id={id}
                label={size === 'large' ? placeholder : undefined}
                // In the large size, the error message takes the place of the description
                description={size === 'large' && errorText ? undefined : description}
                className={styles.label}
              />
              {size === 'large' && errorText}
            </>
          )}
        </div>
        {fileUrl && (
          <Button
            variant='danger'
            iconComponent={XIcon}
            iconPosition='iconOnly'
            onClick={() => {
              setFileName('')
              setFileUrl(null)
              setFileExtension('')
              if (fileInput.current) fileInput.current.value = ''
              onClear?.()
            }}
            className={styles.clearBtn}
            aria-label='Remove file'
          />
        )}
        <label className={styles.trigger} htmlFor={id}>
          {size === 'normal' ? (
            <Button
              variant={isError ? 'danger' : 'neutral'}
              onClick={selectFile}
              disabled={disabled}
              iconPosition={loading ? 'left' : undefined}
            >
              {loading ? <RefreshCwIcon /> : buttonText}
            </Button>
          ) : null}
        </label>
      </div>
      {/* In the large size it shows inside the field, or below it once a file is chosen */}
      {(size === 'normal' || fileName) && errorText}
    </div>
  )
})

export default Upload
`;try{Upload.displayName=`Upload`,Upload.__docgenInfo={description:``,displayName:`Upload`,filePath:`/home/runner/work/redlight-ds/redlight-ds/src/components/Upload/index.tsx`,methods:[],props:{id:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`id`,required:!0,tags:{},type:{name:`string`}},size:{defaultValue:{value:`normal`},declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`size`,required:!1,tags:{},type:{name:`"normal" | "large" | undefined`}},fullWidth:{defaultValue:{value:`false`},declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`fullWidth`,required:!1,tags:{},type:{name:`boolean | undefined`}},placeholder:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`placeholder`,required:!0,tags:{},type:{name:`string`}},description:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`string | undefined`}},buttonText:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`buttonText`,required:!1,tags:{},type:{name:`string | undefined`}},defaultFile:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`defaultFile`,required:!1,tags:{},type:{name:`File | undefined`}},onUpload:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`onUpload`,required:!1,tags:{},type:{name:`((file: File) => void) | undefined`}},onClear:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`onClear`,required:!1,tags:{},type:{name:`(() => void) | undefined`}},disabled:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`disabled`,required:!1,tags:{},type:{name:`boolean | undefined`}},state:{defaultValue:{value:`null`},declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:'"error" turns the field red and shows `errorMsg`',name:`state`,required:!1,tags:{},type:{name:`"null" | "error" | undefined`}},errorMsg:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`errorMsg`,required:!1,tags:{},type:{name:`string | undefined`}},className:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`className`,required:!1,tags:{},type:{name:`string | undefined`}},style:{defaultValue:null,declarations:[{fileName:`redlight-ds/src/components/Upload/index.tsx`,name:`TypeLiteral`}],description:``,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | undefined`}}},tags:{}}}catch{}})))()}var Et;function Dt(){return(Dt=e((()=>{Et=`// =============================================================================
// UPLOAD
// -----------------------------------------------------------------------------
// .wrapper > .label (normal size) + .upload
// .upload > hidden file input + clear button + .file (preview / name) + .trigger
// Modifiers are written as \`:where(&).modifier\` to keep single-class specificity.
// =============================================================================

@use 'styles/typography';

@keyframes rotateIcon {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(359deg); }
}

// =============================================================================
// WRAPPER (label on top + field)
// =============================================================================

.wrapper {
  width: 256px;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  margin-bottom: var(--space-xxxsm);

  > .label {
    padding-bottom: var(--space-xxxsm);
  }

  // ===========================================================================
  // FULL WIDTH
  // ===========================================================================

  :where(&).fullWidth {
    width: 100%;
  }
}

// =============================================================================
// FILE INPUT (invisible, covers the field)
// =============================================================================

.uploadInput {
  width: 100%;
  height: 32px;
  min-width: 256px;
  max-width: 100%;
  opacity: 0;

  &:disabled {
    pointer-events: none;
  }
}

// =============================================================================
// FILE PREVIEW / NAME
// =============================================================================

.file {
  position: absolute;
  display: flex;
  align-items: center;

  img {
    height: 26px;
    width: 26px;
    flex-shrink: 0;
    border-radius: var(--radii-xsm);
    object-fit: cover;
  }

  .label {
    align-items: center;
    padding-left: var(--space-xxxsm);

    p {
      color: var(--colors-neutral800);
    }

    // keep the label's own description typography (the \`span\` rule below targets file names)
    span {
      @include typography.microCopy;
    }
  }

  span {
    @include typography.heading7;
    color: var(--colors-neutral);
    padding-left: var(--space-xxxsm);
  }

  .fileName {
    display: flex;
    min-width: 0;
    max-width: 100%;
    white-space: nowrap;

    span {
      padding-left: 0;
    }
  }

  // The error message in the large size; two classes win over the file name's \`span\` rule
  .errorMsg {
    @include typography.microCopy;
    color: var(--colors-danger);
    padding-left: 0;
  }

  .fileNameBase {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  svg {
    background-color: var(--colors-neutral200);
    border-radius: var(--radii-xsm);
    padding: var(--space-xxxsm);
    color: var(--colors-primary);
    height: 26px;
    width: 26px;
    flex-shrink: 0;
  }
}

// =============================================================================
// "SELECT FILE" BUTTON
// =============================================================================

.trigger {
  position: absolute;
  right: -1px;

  button {
    background-color: var(--colors-white);
    height: 34px;

    svg {
      animation: rotateIcon 2s infinite linear;
    }
  }
}

// =============================================================================
// ROOT
// =============================================================================

.upload {
  position: relative;
  width: 100%;
  border-radius: var(--radii-xsm);
  padding: var(--space-xxxsm);
  display: flex;
  align-items: center;

  .clearBtn {
    position: absolute;
    border-radius: var(--radii-full);
    width: 18px;
    height: 18px;
    min-width: 18px;
    min-height: 18px;
    padding: 0;
    z-index: 1;

    svg {
      width: 12px;
      height: 12px;
    }
  }

  // ===========================================================================
  // SIZE
  // ===========================================================================

  // --- normal: single-line field with a button --------------------------------
  :where(&).normal {
    height: 34px;
    border: 0.075rem solid var(--colors-neutral400);

    gap: var(--space-xxsm);

    // the invisible input covers the whole field; the content flows on top of it
    .uploadInput {
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
    }

    // file name on the left, clear button pushed to the right (next to the trigger)
    .file {
      position: static;
      flex: 1;
      min-width: 0;
    }

    .clearBtn {
      position: relative;
    }

    .trigger {
      position: relative;
      right: auto;
      margin-left: auto;
      margin-right: calc(-1 * var(--space-xxxsm) - 1px);
    }
  }

  // --- large: dashed drop area -----------------------------------------------
  :where(&).large {
    height: 96px;
    border: 0.075rem dashed var(--colors-neutral400);
    flex-direction: column-reverse;
    justify-content: center;
    gap: var(--space-xxsm);

    .clearBtn {
      top: 2px;
      right: 2px;
      transform: translateX(50%) translateY(-50%);
    }

    span svg {
      background: transparent;
      animation: rotateIcon 2s infinite linear;
    }

    .uploadInput {
      position: absolute;
      width: 100%;
      height: 100%;
      left: 0;
      top: 0;
      cursor: pointer;
    }

    .file {
      position: unset;
      max-width: 100%;
      flex-direction: column;
      gap: var(--space-xxsm);

      .label {
        padding-left: 0;
      }

      img {
        position: absolute;
        width: 100%;
        height: 100%;
        padding: var(--space-xxxsm);
        top: 0;
        left: 0;
        border-radius: var(--radii-sm);
        pointer-events: none;
      }
    }

    .trigger {
      position: unset;

      svg {
        color: var(--colors-neutral);
        width: 16px;
        height: 16px;
      }
    }

    &:hover .file img {
      opacity: 0.5;
    }
  }

  // ===========================================================================
  // ERROR
  // ===========================================================================

  :where(&).error {
    border-color: var(--colors-danger);

    // The "select file" button turns danger (see index.tsx): keep its red background
    .trigger button {
      background-color: var(--colors-danger);
    }
  }

  // ===========================================================================
  // DISABLED
  // ===========================================================================

  :where(&).disabled {
    background-color: var(--colors-neutral200);

    .file {
      p {
        color: var(--colors-neutral);
      }

      img {
        opacity: 0.5;
      }

      svg {
        background-color: var(--colors-white);
        opacity: 0.5;
      }
    }
  }
}
`})))()}var Ot;function kt(){return(kt=e((()=>{Ot=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'

import Accordion, { AccordionGroup } from 'src/components/Accordion'

describe('Accordion', () => {
  it('starts closed, showing only the header', () => {
    render(<Accordion header='What is an accordion?'>Supporting content</Accordion>)

    const header = screen.getByRole('button', { name: 'What is an accordion?' })
    expect(header).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Supporting content')).not.toBeInTheDocument()
  })

  it('opens and closes when the header is clicked', async () => {
    const user = userEvent.setup()
    render(<Accordion header='What is an accordion?'>Supporting content</Accordion>)
    const header = screen.getByRole('button', { name: 'What is an accordion?' })

    await user.click(header)
    expect(header).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Supporting content')).toBeVisible()

    await user.click(header)
    expect(header).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Supporting content')).not.toBeInTheDocument()
  })

  it('toggles with Enter and Space', async () => {
    const user = userEvent.setup()
    render(<Accordion header='Question'>Answer</Accordion>)
    const header = screen.getByRole('button', { name: 'Question' })
    header.focus()

    await user.keyboard('{Enter}')
    expect(header).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard(' ')
    expect(header).toHaveAttribute('aria-expanded', 'false')
  })

  it('starts open with defaultOpen', () => {
    render(<Accordion header='Question' defaultOpen>Answer</Accordion>)

    expect(screen.getByRole('button', { name: 'Question' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Answer')).toBeVisible()
  })

  it('links the header to the body it controls', async () => {
    const user = userEvent.setup()
    render(<Accordion header='Question'>Answer</Accordion>)
    const header = screen.getByRole('button', { name: 'Question' })

    await user.click(header)

    const body = document.getElementById(header.getAttribute('aria-controls')!)
    expect(body).toHaveTextContent('Answer')
  })

  it('renders custom header and body content', async () => {
    const user = userEvent.setup()
    render(
      <Accordion
        header={(
          <>
            <strong>Weekly Digest #42</strong>
            <span>5 articles</span>
          </>
        )}
      >
        <ol><li>Why teams are moving back to monoliths</li></ol>
      </Accordion>,
    )

    await user.click(screen.getByRole('button', { name: /Weekly Digest #42/ }))

    expect(screen.getByRole('listitem')).toHaveTextContent('Why teams are moving back to monoliths')
  })

  it('can be controlled with open and onOpenChange', async () => {
    const user = userEvent.setup()
    const onOpenChange = jest.fn()
    const Controlled = () => {
      const [open, setOpen] = useState(false)
      return (
        <>
          <button type='button' onClick={() => setOpen(true)}>Expand</button>
          <Accordion
            header='Question'
            open={open}
            onOpenChange={value => { onOpenChange(value); setOpen(value) }}
          >
            Answer
          </Accordion>
        </>
      )
    }
    render(<Controlled />)

    await user.click(screen.getByRole('button', { name: 'Expand' }))
    expect(screen.getByRole('button', { name: 'Question' })).toHaveAttribute('aria-expanded', 'true')
    expect(onOpenChange).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Question' }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.queryByText('Answer')).not.toBeInTheDocument()
  })

  it('does not open when disabled', async () => {
    const user = userEvent.setup()
    render(<Accordion header='Question' disabled>Answer</Accordion>)
    const header = screen.getByRole('button', { name: 'Question' })

    await user.click(header)

    expect(header).toBeDisabled()
    expect(header).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Answer')).not.toBeInTheDocument()
  })

  it('applies the custom class names', () => {
    const { container } = render(
      <Accordion header='Question' defaultOpen className='root' headerClassName='head' bodyClassName='content'>
        Answer
      </Accordion>,
    )

    expect(container.firstChild).toHaveClass('root')
    expect(screen.getByRole('button', { name: 'Question' })).toHaveClass('head')
    expect(screen.getByText('Answer')).toHaveClass('content')
  })
})

describe('AccordionGroup', () => {
  const header = (name: string) => screen.getByRole('button', { name })

  const renderGroup = (props: { closeOthers?: boolean } = {}) => render(
    <AccordionGroup {...props}>
      <Accordion header='First' defaultOpen>First body</Accordion>
      <Accordion header='Second'>Second body</Accordion>
      <Accordion header='Third'>Third body</Accordion>
    </AccordionGroup>,
  )

  it('opens the accordion with defaultOpen', () => {
    renderGroup()

    expect(header('First')).toHaveAttribute('aria-expanded', 'true')
    expect(header('Second')).toHaveAttribute('aria-expanded', 'false')
    expect(header('Third')).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the open accordion when another one opens', async () => {
    const user = userEvent.setup()
    renderGroup()

    await user.click(header('Second'))
    expect(header('First')).toHaveAttribute('aria-expanded', 'false')
    expect(header('Second')).toHaveAttribute('aria-expanded', 'true')

    await user.click(header('Third'))
    expect(header('Second')).toHaveAttribute('aria-expanded', 'false')
    expect(header('Third')).toHaveAttribute('aria-expanded', 'true')
    expect(screen.queryByText('Second body')).not.toBeInTheDocument()
  })

  it('lets the open accordion close, leaving all closed', async () => {
    const user = userEvent.setup()
    renderGroup()

    await user.click(header('First'))

    expect(screen.getAllByRole('button').every(button => button.getAttribute('aria-expanded') === 'false'))
      .toBe(true)
  })

  it('calls onOpenChange of the accordion that was clicked', async () => {
    const user = userEvent.setup()
    const onOpenChange = jest.fn()
    render(
      <AccordionGroup>
        <Accordion header='First'>First body</Accordion>
        <Accordion header='Second' onOpenChange={onOpenChange}>Second body</Accordion>
      </AccordionGroup>,
    )

    await user.click(header('Second'))

    expect(onOpenChange).toHaveBeenCalledWith(true)
  })

  it('keeps every accordion independent with closeOthers={false}', async () => {
    const user = userEvent.setup()
    renderGroup({ closeOthers: false })

    await user.click(header('Second'))

    expect(header('First')).toHaveAttribute('aria-expanded', 'true')
    expect(header('Second')).toHaveAttribute('aria-expanded', 'true')
  })

  it('leaves a controlled accordion out of the group', async () => {
    const user = userEvent.setup()
    render(
      <AccordionGroup>
        <Accordion header='Pinned' open>Pinned body</Accordion>
        <Accordion header='Other'>Other body</Accordion>
      </AccordionGroup>,
    )

    await user.click(header('Other'))

    expect(header('Pinned')).toHaveAttribute('aria-expanded', 'true')
    expect(header('Other')).toHaveAttribute('aria-expanded', 'true')
  })
})
`})))()}var At;function jt(){return(jt=e((()=>{At=`import { render, screen } from '@testing-library/react'

import alert, { ToastContainer } from 'src/components/Alert'

describe('alert', () => {
  it('success shows a toast with the title and the description', async () => {
    render(<ToastContainer />)

    alert.success('Saved', 'Your changes were saved')

    expect(await screen.findByText('Saved')).toBeInTheDocument()
    expect(screen.getByText('Your changes were saved')).toBeInTheDocument()
  })

  it('error shows a toast with the title and the description', async () => {
    render(<ToastContainer />)

    alert.error('Failed', 'Try again later')

    expect(await screen.findByText('Failed')).toBeInTheDocument()
    expect(screen.getByText('Try again later')).toBeInTheDocument()
  })

  it('info shows a toast with just a title', async () => {
    render(<ToastContainer />)

    alert.info('Heads up')

    expect(await screen.findByText('Heads up')).toBeInTheDocument()
  })

  it('announces the toast to screen readers', async () => {
    render(<ToastContainer />)

    alert.success('Saved')

    expect(await screen.findByRole('alert')).toHaveTextContent('Saved')
  })

  it('returns the toast id, so the caller can dismiss or update it later', async () => {
    render(<ToastContainer />)

    const id = alert.info('Heads up', undefined, { toastId: 'custom-id' })

    expect(id).toBe('custom-id')
    expect(await screen.findByText('Heads up')).toBeInTheDocument()
  })
})
`})))()}var Mt;function Nt(){return(Nt=e((()=>{Mt=`import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import Avatar from 'src/components/Avatar'

describe('Avatar', () => {
  it('shows the initials, named with the full name for screen readers, when there is no image', () => {
    render(<Avatar name='Ada Lovelace' />)

    expect(screen.getByRole('img', { name: 'Ada Lovelace' })).toHaveTextContent('AL')
  })

  it('hides the initials from screen readers when the name is shown next to them', () => {
    render(<Avatar name='Ada Lovelace' displayLabel />)

    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText('AL')).toHaveAttribute('aria-hidden', 'true')
  })

  it('shows the image with the name as its alt text when a url is given', () => {
    render(<Avatar name='Ada Lovelace' url='https://example.com/ada.png' />)

    expect(screen.getByRole('img', { name: 'Ada Lovelace' }))
      .toHaveAttribute('src', 'https://example.com/ada.png')
    expect(screen.queryByText('AL')).not.toBeInTheDocument()
  })

  it('does not show the name and description by default', () => {
    render(<Avatar name='Ada Lovelace' description='Engineer' />)

    expect(screen.queryByText('Ada Lovelace')).not.toBeInTheDocument()
    expect(screen.queryByText('Engineer')).not.toBeInTheDocument()
  })

  it('shows the name and description when displayLabel is set', () => {
    render(<Avatar name='Ada Lovelace' description='Engineer' displayLabel />)

    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('Engineer')).toBeInTheDocument()
  })

  it('is normal size by default', () => {
    render(<Avatar name='Ada Lovelace' />)

    expect(screen.getByText('AL').parentElement).toHaveClass('normal')
  })

  it('applies the size class it receives', () => {
    render(<Avatar name='Ada Lovelace' size='small' />)

    expect(screen.getByText('AL').parentElement).toHaveClass('small')
  })

  it('forwards the ref and other attributes to the root element', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Avatar ref={ref} name='Ana Silva' data-testid='avatar' />)

    expect(ref.current).toBe(screen.getByTestId('avatar'))
  })
})
`})))()}var Pt;function Ft(){return(Ft=e((()=>{Pt=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PlusIcon } from 'lucide-react'

import Button from 'src/components/Button'

describe('Button', () => {
  it('renders its text', () => {
    render(<Button>Save </Button>)

    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = jest.fn()
    render(<Button onClick={onClick}> Save </Button>)

    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup()
    const onClick = jest.fn()
    render(<Button onClick={onClick} disabled> Save </Button>)

    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
    expect(onClick).not.toHaveBeenCalled()
  })

  it('is a normal button by default, so it does not submit forms', () => {
    render(<Button>Save </Button>)

    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button')
  })

  it('applies the variant and size classes', () => {
    render(<Button variant='danger' size='large'> Delete </Button>)

    const button = screen.getByRole('button', { name: 'Delete' })
    expect(button).toHaveClass('button', 'danger', 'large')
  })

  it('applies the small size class, also to an icon-only button', () => {
    render(<Button size='small' iconComponent={PlusIcon} aria-label='Add' />)

    expect(screen.getByRole('button', { name: 'Add' })).toHaveClass('small', 'iconOnly')
  })

  it('renders a forwardRef icon component, like the Lucide icons', () => {
    render(<Button iconComponent={PlusIcon} aria-label='Add' />)

    expect(screen.getByRole('button', { name: 'Add' }).querySelector('svg')).toBeInTheDocument()
  })

  it('is busy and ignores clicks, also from the keyboard, while loading', async () => {
    const user = userEvent.setup()
    const onClick = jest.fn()
    render(<Button onClick={onClick} isLoading> Save </Button>)

    const button = screen.getByRole('button', { name: 'Save' })
    expect(button).toHaveAttribute('aria-busy', 'true')
    await user.click(button)
    button.focus()
    await user.keyboard('{Enter}')

    expect(onClick).not.toHaveBeenCalled()
  })
})
`})))()}var It;function Lt(){return(Lt=e((()=>{It=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import Checkbox from 'src/components/Checkbox'

describe('Checkbox', () => {
  it('is linked to its label, so clicking the label toggles it', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<Checkbox id='terms' label='I accept the terms' onChange={onChange} />)

    await user.click(screen.getByText('I accept the terms'))

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('checkbox', { name: 'I accept the terms' })).toBeChecked()
  })

  it('shows the error message only in the error state', () => {
    const { rerender } = render(<Checkbox id='terms' label='Terms' errorMsg='Required' />)
    expect(screen.queryByText('Required')).not.toBeInTheDocument()

    rerender(<Checkbox id='terms' label='Terms' errorMsg='Required' state='error' />)
    expect(screen.getByText('Required')).toBeInTheDocument()
  })

  it('forwards the ref and other input attributes to the checkbox', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Checkbox ref={ref} id='terms' name='terms' label='Terms' required />)

    const checkbox = screen.getByRole('checkbox', { name: 'Terms' })
    expect(ref.current).toBe(checkbox)
    expect(checkbox).toHaveAttribute('name', 'terms')
    expect(checkbox).toBeRequired()
  })

  it('is invalid and described by its error message in the error state', () => {
    render(<Checkbox id='terms' label='Terms' errorMsg='Required' state='error' />)

    const checkbox = screen.getByRole('checkbox', { name: 'Terms' })
    expect(checkbox).toBeInvalid()
    expect(checkbox).toHaveAccessibleDescription('Required')
  })
})
`})))()}var Rt;function zt(){return(zt=e((()=>{Rt=`import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import dayjs from 'dayjs'
import { createRef, useState } from 'react'

import type { MouseEvent } from 'react'
import type { CalendarProps } from 'react-calendar'
import type { DatePickerProps } from 'react-date-picker'

import DatePicker from 'src/components/DatePicker'

// react-date-picker and react-calendar ship only ES modules, which this Jest config doesn't
// transform. The mocks record the props our wrapper passes, so we can test how it maps them
const mockDateInput = jest.fn((_props: DatePickerProps) => null)
jest.mock('react-date-picker', () => ({
  DatePicker: (props: DatePickerProps) => mockDateInput(props),
}))

const mockCalendar = jest.fn((_props: CalendarProps) => null)
jest.mock('react-calendar', () => ({
  __esModule: true,
  default: (props: CalendarProps) => mockCalendar(props),
}))
// The locales whose week doesn't start on Monday, which DatePicker reads from react-calendar
jest.mock('react-calendar/dist/shared/const.js', () => ({
  CALENDAR_TYPE_LOCALES: { gregory: ['en-US'] },
}))

const dateInputProps = () => mockDateInput.mock.lastCall![0]
const calendarProps = () => mockCalendar.mock.lastCall![0]
const clickEvent = {} as MouseEvent<HTMLButtonElement>

const openCalendar = async (name = 'Open calendar') => {
  const user = userEvent.setup()
  await user.click(screen.getByRole('button', { name }))
  return user
}

describe('DatePicker', () => {
  beforeEach(() => {
    mockDateInput.mockClear()
    mockCalendar.mockClear()
  })

  it('shows its label and gives the value to the date fields', () => {
    render(<DatePicker name='startDate' label='Start date' value='2024-03-15' onChange={jest.fn()} />)

    expect(screen.getByText('Start date')).toBeInTheDocument()
    expect(dateInputProps().name).toBe('startDate')
  })

  it('gives the date fields the same day in any timezone', () => {
    render(<DatePicker name='startDate' value='2024-03-15' onChange={jest.fn()} />)

    // Read as UTC, a 'YYYY-MM-DD' string is the previous day west of UTC (TZ=America/New_York)
    const value = dateInputProps().value as Date
    expect([value.getFullYear(), value.getMonth(), value.getDate()]).toEqual([2024, 2, 15])
  })

  it('gives each date field and the calendar button an accessible name that includes the label', () => {
    render(<DatePicker name='startDate' label='Start date' onChange={jest.fn()} />)

    expect(dateInputProps()).toMatchObject({
      dayAriaLabel: 'Start date, day',
      monthAriaLabel: 'Start date, month',
      yearAriaLabel: 'Start date, year',
    })
    expect(screen.getByRole('button', { name: 'Start date, open calendar' })).toBeInTheDocument()
  })

  it('reports a typed date as a YYYY-MM-DD string', () => {
    const onChange = jest.fn()
    render(<DatePicker name='startDate' onChange={onChange} />)

    // The fields give local midnight, so this is the same day in any timezone
    act(() => dateInputProps().onChange!(new Date(2024, 2, 15)))

    expect(onChange).toHaveBeenCalledWith('2024-03-15')
  })

  it('keeps a year typed digit by digit, which passes through the years 2, 20 and 202', () => {
    // The parent gives back each value it gets, like a controlled form
    const Controlled = ({ onChange }: { onChange: (value: string) => void }) => {
      const [value, setValue] = useState('')
      return <DatePicker name='birthday' value={value} onChange={next => { setValue(next); onChange(next) }} />
    }
    const onChange = jest.fn()
    render(<Controlled onChange={onChange} />)

    const typedYear = () => (dateInputProps().value as Date).getFullYear()
    const years = [2, 20, 202, 2024]
    years.forEach(year => {
      const typed = new Date(2000, 2, 15)
      typed.setFullYear(year)
      act(() => dateInputProps().onChange!(typed))
      // Read with new Date(y, m, d) or dayjs, the years 0 to 99 are 1900 to 1999: 2 became 1902
      expect(typedYear()).toBe(year)
    })

    expect(onChange.mock.calls.map(([value]) => value))
      .toEqual(['0002-03-15', '0020-03-15', '0202-03-15', '2024-03-15'])
  })

  it('reads the years before 100 in every mode', async () => {
    const { rerender } = render(<DatePicker name='date' value='0002-03-15' onChange={jest.fn()} />)
    expect(dayjs(dateInputProps().value as Date).format('YYYY-MM-DD')).toBe('0002-03-15')

    rerender(<DatePicker name='date' mode='month' value='0020-03' onChange={jest.fn()} />)
    expect(dayjs(dateInputProps().value as Date).format('YYYY-MM-DD')).toBe('0020-03-01')

    rerender(<DatePicker name='date' mode='year' value='0099' onChange={jest.fn()} />)
    expect(dayjs(dateInputProps().value as Date).format('YYYY-MM-DD')).toBe('0099-01-01')

    rerender(
      <DatePicker
        name='date'
        label='Week'
        mode='week'
        value='0050-06-15'
        locale='pt-PT'
        formatWeek={({ number, year, start }) => \`\${number}/\${year} \${dayjs(start).format('YYYY-MM-DD')}\`}
        onChange={jest.fn()}
      />,
    )
    expect(screen.getByRole('textbox', { name: 'Week' })).toHaveValue('24/50 0050-06-13')
  })

  it('reports an empty string when the typed date is cleared', () => {
    const onChange = jest.fn()
    render(<DatePicker name='startDate' value='2024-03-15' onChange={onChange} />)

    act(() => dateInputProps().onChange!(null))

    expect(onChange).toHaveBeenCalledWith('')
  })

  it('hides the calendar until its button is clicked', async () => {
    render(<DatePicker name='startDate' value='2024-03-15' onChange={jest.fn()} />)

    expect(mockCalendar).not.toHaveBeenCalled()

    await openCalendar()

    const value = calendarProps().value as Date
    expect([value.getFullYear(), value.getMonth(), value.getDate()]).toEqual([2024, 2, 15])
  })

  it('reports a picked date and closes the calendar', async () => {
    const onChange = jest.fn()
    render(<DatePicker name='startDate' onChange={onChange} />)
    await openCalendar()

    act(() => calendarProps().onChange!(new Date(2024, 2, 15), clickEvent))

    expect(onChange).toHaveBeenCalledWith('2024-03-15')
    expect(screen.queryByRole('button', { name: 'Today' })).not.toBeInTheDocument()
  })

  it('picks today from the footer', async () => {
    const onChange = jest.fn()
    render(<DatePicker name='startDate' onChange={onChange} />)
    const user = await openCalendar()

    await user.click(screen.getByRole('button', { name: 'Today' }))

    expect(onChange).toHaveBeenCalledWith(dayjs().format('YYYY-MM-DD'))
    expect(screen.queryByRole('button', { name: 'Today' })).not.toBeInTheDocument()
  })

  it('clears the date from the footer', async () => {
    const onChange = jest.fn()
    render(<DatePicker name='startDate' value='2024-03-15' onChange={onChange} />)
    const user = await openCalendar()

    await user.click(screen.getByRole('button', { name: 'Clear' }))

    expect(onChange).toHaveBeenCalledWith('')
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument()
  })

  it('disables the footer clear button when there is no date', async () => {
    render(<DatePicker name='startDate' onChange={jest.fn()} />)
    await openCalendar()

    expect(screen.getByRole('button', { name: 'Clear' })).toBeDisabled()
  })

  it('gives the fields the locale, the browser\\'s by default', () => {
    const { rerender } = render(<DatePicker name='startDate' onChange={jest.fn()} />)
    expect(dateInputProps().locale).toBe(navigator.language)

    rerender(<DatePicker name='startDate' locale='pt-PT' onChange={jest.fn()} />)
    expect(dateInputProps().locale).toBe('pt-PT')
  })

  it('shows the month and weekday names in English, whatever the locale', async () => {
    render(<DatePicker name='startDate' locale='pt-PT' onChange={jest.fn()} />)
    await openCalendar()

    const { locale, formatMonthYear, formatShortWeekday } = calendarProps()
    expect(locale).toBe('en-US')
    expect(formatMonthYear!('en-US', new Date(2024, 2, 15))).toBe('March 2024')
    expect(formatShortWeekday!('en-US', new Date(2024, 2, 11))).toBe('Mon')
    // Still the locale's first day of the week
    expect(calendarProps().calendarType).toBe('iso8601')
  })

  it('shows the names in the locale\\'s language when localized, with 3-letter weekdays', async () => {
    render(<DatePicker name='startDate' locale='pt-PT' localizeNames onChange={jest.fn()} />)
    await openCalendar()

    const { locale, formatMonthYear, formatShortWeekday } = calendarProps()
    expect(locale).toBe('pt-PT')
    expect(formatMonthYear!('pt-PT', new Date(2024, 2, 15))).toBe('março de 2024')
    // pt-PT's short weekday is the whole "segunda"
    expect(formatShortWeekday!('pt-PT', new Date(2024, 2, 11))).toBe('seg')
  })

  it('gives the fields the format', () => {
    render(<DatePicker name='startDate' format='dd/MM/y' onChange={jest.fn()} />)

    expect(dateInputProps().format).toBe('dd/MM/y')
  })

  it('starts the week on the locale\\'s first day', async () => {
    const { unmount } = render(<DatePicker name='startDate' locale='en-US' onChange={jest.fn()} />)
    await openCalendar()
    expect(calendarProps().calendarType).toBe('gregory')
    unmount()

    render(<DatePicker name='startDate' locale='pt-PT' onChange={jest.fn()} />)
    await openCalendar()
    expect(calendarProps().calendarType).toBe('iso8601')
  })

  it('shows the error message', () => {
    render(<DatePicker name='startDate' error='Pick a date' onChange={jest.fn()} />)

    expect(screen.getByText('Pick a date')).toBeInTheDocument()
  })

  it('disables the date fields and the calendar button when disabled', () => {
    render(<DatePicker name='startDate' disabled onChange={jest.fn()} />)

    expect(dateInputProps().disabled).toBe(true)
    expect(screen.getByRole('button', { name: 'Open calendar' })).toBeDisabled()
  })

  describe('picking a week', () => {
    const calendarWeek = () => (calendarProps().value as Date[])
      .map(day => dayjs(day).format('YYYY-MM-DD HH:mm'))

    it('selects every day of the value\\'s week, as the locale counts it', async () => {
      // 2024-03-15 is a Friday. Its week is Sunday 10 to Saturday 16 in en-US,
      // and Monday 11 to Sunday 17 in pt-PT
      const { unmount } = render(
        <DatePicker name='week' mode='week' value='2024-03-15' locale='en-US' onChange={jest.fn()} />,
      )
      await openCalendar()
      expect(calendarWeek()).toEqual(['2024-03-10 00:00', '2024-03-16 23:59'])
      unmount()

      render(<DatePicker name='week' mode='week' value='2024-03-15' locale='pt-PT' onChange={jest.fn()} />)
      await openCalendar()
      expect(calendarWeek()).toEqual(['2024-03-11 00:00', '2024-03-17 23:59'])
    })

    it('selects no week when there is no value', async () => {
      render(<DatePicker name='week' mode='week' onChange={jest.fn()} />)
      await openCalendar()

      expect(calendarProps().value).toBeNull()
    })

    it('reports the first day of a picked week and closes the calendar', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='week' mode='week' locale='pt-PT' onChange={onChange} />)
      await openCalendar()

      act(() => calendarProps().onChange!(new Date(2024, 2, 15), clickEvent))

      expect(onChange).toHaveBeenCalledWith('2024-03-11')
      expect(screen.queryByRole('button', { name: 'This week' })).not.toBeInTheDocument()
    })

    it('shows the week numbers, and picks a week from its number', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='week' mode='week' locale='pt-PT' onChange={onChange} />)
      await openCalendar()

      expect(calendarProps().showWeekNumbers).toBe(true)
      act(() => calendarProps().onClickWeekNumber!(11, new Date(2024, 2, 11), clickEvent))

      expect(onChange).toHaveBeenCalledWith('2024-03-11')
    })

    it('picks this week from the footer', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='week' mode='week' locale='pt-PT' onChange={onChange} />)
      const user = await openCalendar()

      await user.click(screen.getByRole('button', { name: 'This week' }))

      const monday = dayjs().subtract((dayjs().day() + 6) % 7, 'day')
      expect(onChange).toHaveBeenCalledWith(monday.format('YYYY-MM-DD'))
    })

    it('shows the week in a read-only field and submits its first day', () => {
      const { container } = render(
        <DatePicker name='week' label='Week' mode='week' value='2024-03-15' locale='pt-PT' onChange={jest.fn()} />,
      )

      const field = screen.getByRole('textbox', { name: 'Week' })
      expect(field).toHaveValue('11/03/2024 – 17/03/2024')
      expect(field).toHaveAttribute('readonly')
      expect(mockDateInput).not.toHaveBeenCalled()
      expect(container.querySelector('input[type="hidden"]')).toHaveAttribute('value', '2024-03-11')
    })

    it('shows the week in the given format', () => {
      render(
        <DatePicker name='week' label='Week' mode='week' value='2024-03-15' locale='pt-PT' format='y-MM-dd' onChange={jest.fn()} />,
      )

      expect(screen.getByRole('textbox', { name: 'Week' })).toHaveValue('2024-03-11 – 2024-03-17')
    })

    it('shows the week as formatWeek gives it, with the number the calendar shows', () => {
      const formatWeek = jest.fn(({ number, year }) => \`Week \${number} - \${year}\`)
      render(
        <DatePicker name='week' label='Week' mode='week' value='2026-12-09' locale='pt-PT' formatWeek={formatWeek} onChange={jest.fn()} />,
      )

      expect(screen.getByRole('textbox', { name: 'Week' })).toHaveValue('Week 50 - 2026')
      const { start, end } = formatWeek.mock.lastCall![0]
      expect([start, end].map(day => dayjs(day).format('YYYY-MM-DD'))).toEqual(['2026-12-07', '2026-12-13'])
    })

    it('opens the calendar from the field with the keyboard', async () => {
      render(<DatePicker name='week' label='Week' mode='week' onChange={jest.fn()} />)
      const user = userEvent.setup()

      await user.click(screen.getByRole('textbox', { name: 'Week' }))
      await user.keyboard('{Enter}')

      expect(mockCalendar).toHaveBeenCalled()
    })

    it('is still picked with the deprecated isWeekSelector', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='week' isWeekSelector locale='pt-PT' onChange={onChange} />)
      await openCalendar()

      act(() => calendarProps().onChange!(new Date(2024, 2, 15), clickEvent))

      expect(onChange).toHaveBeenCalledWith('2024-03-11')
    })
  })

  describe('picking a month', () => {
    it('shows only the month and year fields, and the months in the calendar', async () => {
      render(<DatePicker name='month' label='Month' mode='month' onChange={jest.fn()} />)
      await openCalendar('Month, open calendar')

      expect(dateInputProps().maxDetail).toBe('year')
      expect(calendarProps().maxDetail).toBe('year')
      expect(calendarProps().showWeekNumbers).toBe(false)
    })

    it('reads a YYYY-MM value as that month in any timezone', () => {
      render(<DatePicker name='month' mode='month' value='2024-03' onChange={jest.fn()} />)

      const value = dateInputProps().value as Date
      expect([value.getFullYear(), value.getMonth(), value.getDate()]).toEqual([2024, 2, 1])
    })

    it('reports a typed or picked month as a YYYY-MM string', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='month' mode='month' onChange={onChange} />)

      act(() => dateInputProps().onChange!(new Date(2024, 2, 1)))
      expect(onChange).toHaveBeenLastCalledWith('2024-03')

      await openCalendar()
      act(() => calendarProps().onChange!(new Date(2024, 10, 1), clickEvent))
      expect(onChange).toHaveBeenLastCalledWith('2024-11')
    })

    it('picks this month from the footer', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='month' mode='month' onChange={onChange} />)
      const user = await openCalendar()

      await user.click(screen.getByRole('button', { name: 'This month' }))

      expect(onChange).toHaveBeenCalledWith(dayjs().format('YYYY-MM'))
    })

    it('leaves the day out of the given format', () => {
      const { rerender } = render(<DatePicker name='month' mode='month' format='dd/MM/y' onChange={jest.fn()} />)
      expect(dateInputProps().format).toBe('MM/y')

      rerender(<DatePicker name='month' mode='month' format='y-MM-dd' onChange={jest.fn()} />)
      expect(dateInputProps().format).toBe('y-MM')
    })
  })

  describe('picking a year', () => {
    it('shows only the year field, and the years in the calendar', async () => {
      render(<DatePicker name='year' mode='year' format='dd/MM/y' onChange={jest.fn()} />)
      await openCalendar()

      expect(dateInputProps().maxDetail).toBe('decade')
      expect(dateInputProps().format).toBe('y')
      expect(calendarProps().maxDetail).toBe('decade')
    })

    it('reports a typed or picked year as a YYYY string', async () => {
      const onChange = jest.fn()
      render(<DatePicker name='year' mode='year' value='2024' onChange={onChange} />)

      const value = dateInputProps().value as Date
      expect([value.getFullYear(), value.getMonth(), value.getDate()]).toEqual([2024, 0, 1])

      act(() => dateInputProps().onChange!(new Date(2025, 0, 1)))
      expect(onChange).toHaveBeenLastCalledWith('2025')

      const user = await openCalendar()
      await user.click(screen.getByRole('button', { name: 'This year' }))
      expect(onChange).toHaveBeenLastCalledWith(dayjs().format('YYYY'))
    })
  })

  describe('with the inputs the library renders', () => {
    beforeEach(() => {
      mockDateInput.mockImplementation((() => (
        <>
          <input data-input='true' aria-label='Day' />
          <input data-input='true' aria-label='Month' />
        </>
      )) as unknown as () => null)
    })

    afterEach(() => {
      mockDateInput.mockImplementation(() => null)
    })

    it('forwards the ref to the first input', () => {
      const ref = createRef<HTMLInputElement>()
      render(<DatePicker ref={ref} name='birthday' label='Birthday' onChange={jest.fn()} />)

      expect(ref.current).toBe(screen.getByRole('textbox', { name: 'Day' }))
    })

    it('marks every input invalid and described by the error, until the error is gone', () => {
      const { rerender } = render(
        <DatePicker name='birthday' label='Birthday' error='Invalid date' onChange={jest.fn()} />,
      )

      screen.getAllByRole('textbox').forEach(input => {
        expect(input).toBeInvalid()
        expect(input).toHaveAccessibleDescription('Invalid date')
      })

      rerender(<DatePicker name='birthday' label='Birthday' onChange={jest.fn()} />)

      screen.getAllByRole('textbox').forEach(input => {
        expect(input).not.toBeInvalid()
        expect(input).not.toHaveAttribute('aria-describedby')
      })
    })
  })
})
`})))()}var Bt;function Vt(){return(Vt=e((()=>{Bt=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Dialog from 'src/components/Dialog'

describe('Dialog', () => {
  it('renders nothing while closed', () => {
    render(
      <Dialog
        open={false}
        closeFn={jest.fn()}
        onConfirm={jest.fn()}
        title='Delete project?'
        description='This cannot be undone'
      />,
    )

    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })

  it('shows its title, description and default buttons while open', () => {
    render(
      <Dialog
        open
        closeFn={jest.fn()}
        onConfirm={jest.fn()}
        title='Delete project?'
        description='This cannot be undone'
      />,
    )

    const dialog = screen.getByRole('alertdialog', { name: 'Delete project?' })
    expect(dialog).toHaveAccessibleDescription('This cannot be undone')
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument()
  })

  it('uses custom button texts', () => {
    render(
      <Dialog
        open
        closeFn={jest.fn()}
        onConfirm={jest.fn()}
        title='Delete project?'
        description='This cannot be undone'
        confirmButtonText='Delete'
        cancelButtonText='Keep it'
      />,
    )

    expect(screen.getByRole('button', { name: 'Keep it' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()
  })

  it('calls onConfirm and then closeFn when confirmed', async () => {
    const user = userEvent.setup()
    const calls: string[] = []
    const onConfirm = jest.fn(() => calls.push('confirm'))
    const closeFn = jest.fn(() => calls.push('close'))
    render(
      <Dialog
        open
        closeFn={closeFn}
        onConfirm={onConfirm}
        title='Delete project?'
        description='This cannot be undone'
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Confirm' }))

    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(closeFn).toHaveBeenCalledTimes(1)
    expect(calls).toEqual(['confirm', 'close'])
  })

  it('calls only closeFn when cancelled', async () => {
    const user = userEvent.setup()
    const onConfirm = jest.fn()
    const closeFn = jest.fn()
    render(
      <Dialog
        open
        closeFn={closeFn}
        onConfirm={onConfirm}
        title='Delete project?'
        description='This cannot be undone'
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(closeFn).toHaveBeenCalledTimes(1)
    expect(onConfirm).not.toHaveBeenCalled()
  })

  it('calls only closeFn when Escape is pressed', async () => {
    const user = userEvent.setup()
    const onConfirm = jest.fn()
    const closeFn = jest.fn()
    render(
      <Dialog
        open
        closeFn={closeFn}
        onConfirm={onConfirm}
        title='Delete project?'
        description='This cannot be undone'
      />,
    )

    await user.keyboard('{Escape}')

    expect(closeFn).toHaveBeenCalledTimes(1)
    expect(onConfirm).not.toHaveBeenCalled()
  })
})
`})))()}var Ht;function Ut(){return(Ut=e((()=>{Ht=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import GroupButtons from 'src/components/GroupButtons'

const buttons = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
]

describe('GroupButtons', () => {
  it('renders one button per option', () => {
    render(<GroupButtons buttons={buttons} selectedButton='day' onButtonSelect={jest.fn()} />)

    expect(screen.getAllByRole('button')).toHaveLength(3)
    expect(screen.getByRole('button', { name: 'Day' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Week' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Month' })).toBeInTheDocument()
  })

  it('calls onButtonSelect with the value of the clicked option', async () => {
    const user = userEvent.setup()
    const onButtonSelect = jest.fn()
    render(<GroupButtons buttons={buttons} selectedButton='day' onButtonSelect={onButtonSelect} />)

    await user.click(screen.getByRole('button', { name: 'Week' }))

    expect(onButtonSelect).toHaveBeenCalledTimes(1)
    expect(onButtonSelect).toHaveBeenCalledWith('week')
  })

  it('shows the selected option as primary and the others as secondary', () => {
    render(<GroupButtons buttons={buttons} selectedButton='week' onButtonSelect={jest.fn()} />)

    expect(screen.getByRole('button', { name: 'Week' })).toHaveClass('primary')
    expect(screen.getByRole('button', { name: 'Day' })).toHaveClass('secondary')
    expect(screen.getByRole('button', { name: 'Month' })).toHaveClass('secondary')
  })

  it('tells screen readers which option is selected', () => {
    render(<GroupButtons buttons={buttons} selectedButton='week' onButtonSelect={jest.fn()} />)

    expect(screen.getByRole('button', { name: 'Week' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Day' })).toHaveAttribute('aria-pressed', 'false')
  })
})
`})))()}var Wt;function Gt(){return(Gt=e((()=>{Wt=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchIcon as SearchLucideIcon } from 'lucide-react'
import { createRef } from 'react'

import Input from 'src/components/Input'

const SearchIcon = () => <svg />

describe('Input', () => {
  it('is linked to its label', () => {
    render(<Input name='email' label='Email' onChange={jest.fn()} />)

    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('id', 'email')
  })

  it('calls onChange with the typed value and the field name', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<Input name='email' label='Email' onChange={onChange} />)

    await user.type(screen.getByRole('textbox', { name: 'Email' }), 'ab')

    expect(onChange).toHaveBeenCalledTimes(2)
    expect(onChange).toHaveBeenLastCalledWith({ target: { value: 'ab', name: 'email' } })
  })

  it('sends null instead of an empty string when the field is cleared', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<Input name='email' label='Email' onChange={onChange} />)
    const field = screen.getByRole('textbox', { name: 'Email' })
    await user.type(field, 'a')

    await user.clear(field)

    expect(onChange).toHaveBeenLastCalledWith({ target: { value: null, name: 'email' } })
  })

  it('sends a number when the type is number', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<Input type='number' name='age' label='Age' onChange={onChange} />)

    await user.type(screen.getByRole('spinbutton', { name: 'Age' }), '42')

    expect(onChange).toHaveBeenLastCalledWith({ target: { value: 42, name: 'age' } })
  })

  it('shows the error message only in the error state', () => {
    const { rerender } = render(
      <Input name='email' label='Email' errorMsg='Invalid email' onChange={jest.fn()} />,
    )
    expect(screen.queryByText('Invalid email')).not.toBeInTheDocument()

    rerender(
      <Input name='email' label='Email' errorMsg='Invalid email' state='error' onChange={jest.fn()} />,
    )

    expect(screen.getByText('Invalid email')).toBeInTheDocument()
  })

  it('is disabled in the disabled state', () => {
    render(<Input name='email' label='Email' state='disabled' onChange={jest.fn()} />)

    expect(screen.getByRole('textbox', { name: 'Email' })).toBeDisabled()
  })

  it('calls onClickIcon when the icon is clicked', async () => {
    const user = userEvent.setup()
    const onClickIcon = jest.fn()
    render(
      <Input
        name='search'
        label='Search'
        iconComponent={SearchIcon}
        onClickIcon={onClickIcon}
        onChange={jest.fn()}
      />,
    )

    await user.click(screen.getByRole('button'))

    expect(onClickIcon).toHaveBeenCalledTimes(1)
  })

  it('sends null, not 0, when a number field is cleared', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<Input id='age' type='number' label='Age' value='42' onChange={onChange} />)

    await user.clear(screen.getByLabelText('Age'))

    expect(onChange).toHaveBeenLastCalledWith({ target: { value: null, name: 'age' } })
  })

  it('names the icon button with iconLabel', () => {
    const Icon = () => <svg />
    render(
      <Input
        id='password'
        label='Password'
        iconComponent={Icon}
        onClickIcon={jest.fn()}
        iconLabel='Show password'
        onChange={jest.fn()}
      />,
    )

    expect(screen.getByRole('button', { name: 'Show password' })).toBeInTheDocument()
  })

  it('renders a forwardRef icon component, like the Lucide icons', () => {
    const { container } = render(<Input name='q' iconComponent={SearchLucideIcon} onChange={jest.fn()} />)

    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('forwards the ref to the input', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Input ref={ref} name='email' label='Email' onChange={jest.fn()} />)

    expect(ref.current).toBe(screen.getByRole('textbox', { name: 'Email' }))
  })

  it('is invalid and described by its error message in the error state', () => {
    render(<Input name='email' label='Email' state='error' errorMsg='Invalid email' onChange={jest.fn()} />)

    const field = screen.getByRole('textbox', { name: 'Email' })
    expect(field).toBeInvalid()
    expect(field).toHaveAccessibleDescription('Invalid email')
  })

  it('links the label to the field without an id or a name', () => {
    render(<Input label='Email' onChange={jest.fn()} />)

    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument()
  })
})
`})))()}var Kt;function qt(){return(qt=e((()=>{Kt=`import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import Label from 'src/components/shared/Label'

describe('Label', () => {
  it('renders the label and the description', () => {
    render(<Label label='Email' description='We never share it' />)

    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('We never share it')).toBeInTheDocument()
  })

  it('names the input whose id it receives', () => {
    render(
      <>
        <Label id='email' label='Email' />
        <input id='email' />
      </>,
    )

    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument()
  })

  it('adds "(optional)" after the label when optional', () => {
    render(<Label label='Phone' optional />)

    expect(screen.getByText('Phone (optional)')).toBeInTheDocument()
  })

  it('does not mark the label as optional by default', () => {
    render(<Label label='Phone' />)

    expect(screen.queryByText(/optional/)).not.toBeInTheDocument()
  })

  it('is aligned left by default', () => {
    render(<Label label='Name' />)

    expect(screen.getByText('Name').closest('label')).toHaveClass('alignLeft')
  })

  it('applies the alignment class it receives', () => {
    render(<Label label='Name' align='center' />)

    expect(screen.getByText('Name').closest('label')).toHaveClass('alignCenter')
  })

  it('forwards the ref to the label', () => {
    const ref = createRef<HTMLLabelElement>()
    render(<Label ref={ref} id='email' label='Email' />)

    expect(ref.current?.tagName).toBe('LABEL')
    expect(ref.current).toHaveAttribute('for', 'email')
  })
})
`})))()}var Jt;function Yt(){return(Yt=e((()=>{Jt=`import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import Link from 'src/components/Link'

describe('Link', () => {
  it('renders a link with its text and href', () => {
    render(<Link href='https://example.com'>Docs</Link>)

    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', 'https://example.com')
  })

  it('opens in a new tab by default, without leaking the referrer', () => {
    render(<Link href='https://example.com'>Docs</Link>)

    const link = screen.getByRole('link', { name: 'Docs' })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  })

  it('opens in the same tab when openInNewTab is false', () => {
    render(<Link href='https://example.com' openInNewTab={false}>Docs</Link>)

    expect(screen.getByRole('link', { name: 'Docs' })).not.toHaveAttribute('target')
  })

  it('applies the size, danger and darkBackground classes', () => {
    render(<Link href='/' size='small' danger darkBackground>Delete</Link>)

    expect(screen.getByRole('link', { name: 'Delete' }))
      .toHaveClass('link', 'small', 'danger', 'darkBackground')
  })

  it('forwards the ref and other attributes to the anchor', () => {
    const ref = createRef<HTMLAnchorElement>()
    render(<Link ref={ref} href='/docs' download>Docs</Link>)

    expect(ref.current).toBe(screen.getByRole('link', { name: 'Docs' }))
    expect(ref.current).toHaveAttribute('download')
  })

  it('when disabled, has no address, is announced as disabled and ignores clicks', () => {
    const onClick = jest.fn()
    render(<Link href='https://example.com' disabled onClick={onClick}>Docs</Link>)

    const link = screen.getByRole('link', { name: 'Docs' })
    expect(link).not.toHaveAttribute('href')
    expect(link).toHaveAttribute('aria-disabled', 'true')
    expect(link).toHaveClass('disabled')

    link.click()
    expect(onClick).not.toHaveBeenCalled()
  })
})
`})))()}var Xt;function Zt(){return(Zt=e((()=>{Xt=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Modal from 'src/components/Modal'

describe('Modal', () => {
  it('renders nothing but its trigger while closed', () => {
    render(
      <Modal
        open={false}
        closeFn={jest.fn()}
        title='Edit profile'
        description='Change your details'
        renderTrigger={() => <button type='button'>Open</button>}
      />,
    )

    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('shows its title, description and content while open', () => {
    render(
      <Modal open closeFn={jest.fn()} title='Edit profile' description='Change your details'>
        <p>Form goes here</p>
      </Modal>,
    )

    const dialog = screen.getByRole('dialog', { name: 'Edit profile' })
    expect(dialog).toHaveAccessibleDescription('Change your details')
    expect(screen.getByText('Form goes here')).toBeInTheDocument()
  })

  it('calls closeFn when the close button is clicked', async () => {
    const user = userEvent.setup()
    const closeFn = jest.fn()
    render(<Modal open closeFn={closeFn} title='Edit profile' description='Change your details' />)

    await user.click(screen.getByRole('button', { name: 'Close' }))

    expect(closeFn).toHaveBeenCalledTimes(1)
  })

  it('calls closeFn when Escape is pressed', async () => {
    const user = userEvent.setup()
    const closeFn = jest.fn()
    render(<Modal open closeFn={closeFn} title='Edit profile' description='Change your details' />)

    await user.keyboard('{Escape}')

    expect(closeFn).toHaveBeenCalledTimes(1)
  })

  it('calls closeFn when the user clicks outside it', async () => {
    // While a modal is open, Radix sets \`pointer-events: none\` on the rest of the page, which
    // user-event refuses to click through unless the check is turned off
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    const closeFn = jest.fn()
    render(
      <>
        <button type='button'>Elsewhere</button>
        <Modal open closeFn={closeFn} title='Edit profile' description='Change your details' />
      </>,
    )

    await user.click(screen.getByText('Elsewhere'))

    expect(closeFn).toHaveBeenCalledTimes(1)
  })

  it('stops rendering the dialog when the parent sets open to false', () => {
    const { rerender } = render(
      <Modal open closeFn={jest.fn()} title='Edit profile' description='Change your details' />,
    )

    rerender(
      <Modal open={false} closeFn={jest.fn()} title='Edit profile' description='Change your details' />,
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('calls openFn when the trigger is clicked, so the trigger can open the modal', async () => {
    const user = userEvent.setup()
    const openFn = jest.fn()
    render(
      <Modal
        open={false}
        openFn={openFn}
        closeFn={jest.fn()}
        title='Edit profile'
        renderTrigger={() => <button type='button'>Open</button>}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Open' }))

    expect(openFn).toHaveBeenCalledTimes(1)
  })
})
`})))()}var Qt;function $t(){return($t=e((()=>{Qt=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Pagination from 'src/components/Pagination'

const getArrowButtons = () => ({
  previous: screen.getByRole('button', { name: 'Previous page' }),
  next: screen.getByRole('button', { name: 'Next page' }),
})

describe('Pagination', () => {
  it('calls onPageChange with the clicked page number', async () => {
    const user = userEvent.setup()
    const onPageChange = jest.fn()
    render(<Pagination totalPages={5} onPageChange={onPageChange} />)

    await user.click(screen.getByRole('button', { name: 'Page 3' }))

    expect(onPageChange).toHaveBeenCalledWith(3)
  })

  it('does not call onPageChange when the current page is clicked', async () => {
    const user = userEvent.setup()
    const onPageChange = jest.fn()
    render(<Pagination currentPage={2} totalPages={5} onPageChange={onPageChange} />)

    await user.click(screen.getByRole('button', { name: 'Page 2' }))

    expect(onPageChange).not.toHaveBeenCalled()
  })

  it('goes to the previous and next page with the arrow buttons', async () => {
    const user = userEvent.setup()
    const onPageChange = jest.fn()
    render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />)

    await user.click(getArrowButtons().next)
    await user.click(getArrowButtons().previous)

    expect(onPageChange).toHaveBeenNthCalledWith(1, 4)
    expect(onPageChange).toHaveBeenNthCalledWith(2, 3)
  })

  it('disables the previous button on the first page', () => {
    render(<Pagination currentPage={1} totalPages={5} onPageChange={jest.fn()} />)

    const { previous, next } = getArrowButtons()
    expect(previous).toBeDisabled()
    expect(next).toBeEnabled()
  })

  it('disables the next button on the last page', () => {
    render(<Pagination currentPage={5} totalPages={5} onPageChange={jest.fn()} />)

    const { previous, next } = getArrowButtons()
    expect(previous).toBeEnabled()
    expect(next).toBeDisabled()
  })

  it('shows the last page after an ellipsis when there are many pages', () => {
    render(<Pagination totalPages={10} onPageChange={jest.fn()} />)

    const pages = screen.getAllByRole('button', { name: /^Page/ }).map(button => button.textContent)
    expect(pages).toEqual(['1', '2', '3', '4', '10'])
    expect(screen.getByText('...')).toBeInTheDocument()
  })

  it('does not make the ellipsis a button, because there is nothing to click', () => {
    render(<Pagination totalPages={10} onPageChange={jest.fn()} />)

    expect(screen.queryByRole('button', { name: '...' })).not.toBeInTheDocument()
  })

  it('marks the current page for screen readers', () => {
    render(<Pagination currentPage={2} totalPages={5} onPageChange={jest.fn()} />)

    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('button', { name: 'Page 3' })).not.toHaveAttribute('aria-current')
  })

  it('follows currentPage when the parent changes it', () => {
    const { rerender } = render(
      <Pagination currentPage={5} totalPages={5} onPageChange={jest.fn()} />,
    )

    rerender(<Pagination currentPage={1} totalPages={5} onPageChange={jest.fn()} />)

    expect(getArrowButtons().previous).toBeDisabled()
  })
})
`})))()}var en;function tn(){return(tn=e((()=>{en=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import Pill from 'src/components/Pill'

describe('Pill', () => {
  it('renders its content', () => {
    render(<Pill>Active</Pill>)

    expect(screen.getByText('Active')).toBeInTheDocument()
  })

  it('has no close button without onClose', () => {
    render(<Pill>Active</Pill>)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup()
    const onClose = jest.fn()
    render(<Pill onClose={onClose}>Active</Pill>)

    await user.click(screen.getByRole('button', { name: 'Remove' }))

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('uses the default variant by default', () => {
    render(<Pill>Active</Pill>)

    expect(screen.getByText('Active')).toHaveClass('pill', 'default')
  })

  it('applies the variant class it receives', () => {
    render(<Pill variant='success'>Active</Pill>)

    expect(screen.getByText('Active')).toHaveClass('pill', 'success')
  })

  it('forwards the ref and other attributes to the pill', () => {
    const ref = createRef<HTMLSpanElement>()
    render(<Pill ref={ref} title='Active filter'>Active</Pill>)

    expect(ref.current).toBe(screen.getByText('Active'))
    expect(ref.current).toHaveAttribute('title', 'Active filter')
  })
})
`})))()}var nn;function rn(){return(rn=e((()=>{nn=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import PopOver from 'src/components/PopOver'

const renderPopOver = () => render(
  <PopOver trigger={<button type='button'>Details</button>}>
    <p>More information</p>
  </PopOver>,
)

describe('PopOver', () => {
  it('hides its content until the trigger is clicked', () => {
    renderPopOver()

    expect(screen.getByRole('button', { name: 'Details' })).toBeInTheDocument()
    expect(screen.queryByText('More information')).not.toBeInTheDocument()
  })

  it('shows its content when the trigger is clicked', async () => {
    const user = userEvent.setup()
    renderPopOver()

    await user.click(screen.getByRole('button', { name: 'Details' }))

    expect(await screen.findByText('More information')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Details' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('closes when the close button is clicked', async () => {
    const user = userEvent.setup()
    renderPopOver()
    await user.click(screen.getByRole('button', { name: 'Details' }))

    await user.click(await screen.findByRole('button', { name: 'Close' }))

    expect(screen.queryByText('More information')).not.toBeInTheDocument()
  })

  it('closes when Escape is pressed', async () => {
    const user = userEvent.setup()
    renderPopOver()
    await user.click(screen.getByRole('button', { name: 'Details' }))
    await screen.findByText('More information')

    await user.keyboard('{Escape}')

    expect(screen.queryByText('More information')).not.toBeInTheDocument()
  })

  it('closes when the trigger is clicked again', async () => {
    const user = userEvent.setup()
    renderPopOver()
    await user.click(screen.getByRole('button', { name: 'Details' }))
    await screen.findByText('More information')

    await user.click(screen.getByRole('button', { name: 'Details' }))

    expect(screen.queryByText('More information')).not.toBeInTheDocument()
  })
})
`})))()}var an;function on(){return(on=e((()=>{an=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import Radio from 'src/components/Radio'

describe('Radio', () => {
  it('is linked to its label, so clicking the label selects it', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<Radio id='monthly' name='plan' value='monthly' label='Monthly' onChange={onChange} />)

    await user.click(screen.getByText('Monthly'))

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('radio', { name: 'Monthly' })).toBeChecked()
  })

  it('passes the selected value to onChange', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<Radio id='monthly' name='plan' value='monthly' label='Monthly' onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: 'Monthly' }))

    expect(onChange.mock.lastCall[0].target).toHaveAttribute('value', 'monthly')
  })

  it('unselects the other radios with the same name', async () => {
    const user = userEvent.setup()
    render(
      <>
        <Radio id='monthly' name='plan' value='monthly' label='Monthly' />
        <Radio id='yearly' name='plan' value='yearly' label='Yearly' />
      </>,
    )
    await user.click(screen.getByRole('radio', { name: 'Monthly' }))

    await user.click(screen.getByRole('radio', { name: 'Yearly' }))

    expect(screen.getByRole('radio', { name: 'Yearly' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Monthly' })).not.toBeChecked()
  })

  it('shows the checked state it is given', () => {
    render(<Radio id='monthly' label='Monthly' checked onChange={jest.fn()} />)

    expect(screen.getByRole('radio', { name: 'Monthly' })).toBeChecked()
  })

  it('cannot be selected when disabled', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<Radio id='monthly' label='Monthly' disabled onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: 'Monthly' }))

    expect(screen.getByRole('radio', { name: 'Monthly' })).toBeDisabled()
    expect(screen.getByRole('radio', { name: 'Monthly' })).not.toBeChecked()
    expect(onChange).not.toHaveBeenCalled()
  })

  it('forwards the ref and other input attributes to the radio', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Radio ref={ref} id='plan-pro' name='plan' label='Pro' required />)

    const radio = screen.getByRole('radio', { name: 'Pro' })
    expect(ref.current).toBe(radio)
    expect(radio).toBeRequired()
  })
})
`})))()}var sn;function cn(){return(cn=e((()=>{sn=`import {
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
    renderMultiSelect({ onCreateOption, createOptionLabel: input => \`Adicionar "\${input}"\` })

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
`})))()}var ln;function un(){return(un=e((()=>{ln=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import Select from 'src/components/Select'

const countries = [
  { code: 'pt', name: 'Portugal' },
  { code: 'es', name: 'Spain' },
]

describe('Select', () => {
  it('sends the chosen option value in onChange', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(
      <Select
        id='country'
        label='Country'
        placeholder='Choose a country'
        value={null}
        options={countries}
        getLabel={c => c.name}
        getValue={c => c.code}
        onChange={onChange}
      />,
    )

    await user.click(screen.getByRole('combobox', { name: 'Country' }))
    await user.click(await screen.findByRole('option', { name: 'Spain' }))

    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ target: { value: 'es', name: 'country' } }),
    )
  })

  it('forwards the ref to the field and is described by its error message in the error state', () => {
    const ref = createRef<HTMLButtonElement>()
    render(
      <Select
        ref={ref}
        id='country'
        label='Country'
        placeholder='Choose a country'
        value={null}
        options={countries}
        getLabel={c => c.name}
        getValue={c => c.code}
        onChange={jest.fn()}
        state='error'
        errorMsg='Required'
      />,
    )

    const field = screen.getByRole('combobox', { name: 'Country' })
    expect(ref.current).toBe(field)
    expect(field).toBeInvalid()
    expect(field).toHaveAccessibleDescription('Required')
  })

  it('shows the prefix of each option in the list, but only the label in the field', async () => {
    const user = userEvent.setup()
    render(
      <Select
        id='country'
        label='Country'
        placeholder='Choose a country'
        value='pt'
        options={countries}
        getLabel={c => c.name}
        getValue={c => c.code}
        getPrefix={() => <svg data-testid='flag' />}
        onChange={jest.fn()}
      />,
    )

    expect(screen.queryByTestId('flag')).not.toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Country' })).toHaveTextContent('Portugal')

    await user.click(screen.getByRole('combobox', { name: 'Country' }))
    await screen.findByRole('option', { name: 'Spain' })
    expect(screen.getAllByTestId('flag')).toHaveLength(countries.length)
  })
})
`})))()}var dn;function fn(){return(fn=e((()=>{dn=`import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import type { ColumnDef } from 'src/components/Table'

import Table, { defaultColumnOptions } from 'src/components/Table'

type Person = { id: string; name: string; age: number }

const people: Person[] = [
  { id: '1', name: 'Bruno', age: 41 },
  { id: '2', name: 'Ana', age: 29 },
  { id: '3', name: 'Carla', age: 35 },
]

const columns: ColumnDef<Person>[] = [
  { ...defaultColumnOptions<Person>(), accessorKey: 'name', header: 'Name' },
  { ...defaultColumnOptions<Person>(), accessorKey: 'age', header: 'Age' },
]

// Text of the first cell of each body row, top to bottom
const namesInOrder = () => screen.getAllByRole('row')
  .slice(1)
  .map(row => within(row).getAllByRole('cell')[0].textContent)

describe('Table', () => {
  it('renders a header per column and a cell per value', () => {
    render(<Table data={people} columns={columns} />)

    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Age' })).toBeInTheDocument()
    expect(screen.getAllByRole('row')).toHaveLength(people.length + 1)
    expect(screen.getByRole('cell', { name: 'Ana' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: '29' })).toBeInTheDocument()
  })

  it('sorts ascending when a sortable header is clicked', async () => {
    const user = userEvent.setup()
    render(<Table data={people} columns={columns} />)

    await user.click(screen.getByText('Name'))

    expect(namesInOrder()).toEqual(['Ana', 'Bruno', 'Carla'])
  })

  it('sorts descending when the same header is clicked again', async () => {
    const user = userEvent.setup()
    render(<Table data={people} columns={columns} />)

    await user.click(screen.getByText('Name'))
    await user.click(screen.getByText('Name'))

    expect(namesInOrder()).toEqual(['Carla', 'Bruno', 'Ana'])
  })

  it('applies the initial sorting from sortees', () => {
    render(<Table data={people} columns={columns} sortees={[{ id: 'age', desc: true }]} />)

    expect(namesInOrder()).toEqual(['Bruno', 'Carla', 'Ana'])
  })

  it('only shows the rows that match a column filter', async () => {
    const user = userEvent.setup()
    render(<Table data={people} columns={columns} />)

    const nameHeader = screen.getByRole('columnheader', { name: 'Name' })
    await user.type(within(nameHeader).getByRole('textbox'), 'CAR')

    expect(namesInOrder()).toEqual(['Carla'])
  })

  it('shows an empty state when there is no data', () => {
    render(<Table data={[]} columns={columns} />)

    expect(screen.getByText('Nothing was found...')).toBeInTheDocument()
  })

  it('renders renderOptions in the actions column with the row data', () => {
    const withActions: ColumnDef<Person>[] = [...columns, { id: 'actions', header: 'Actions' }]
    render(
      <Table
        data={people}
        columns={withActions}
        renderOptions={person => <button type='button'>{\`Edit \${person.name}\`}</button>}
      />,
    )

    expect(screen.getByRole('button', { name: 'Edit Ana' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /^Edit/ })).toHaveLength(people.length)
  })

  it('sorts with the keyboard: sortable headers are buttons reachable with Tab', async () => {
    const user = userEvent.setup()
    render(<Table data={people} columns={columns} />)

    await user.tab()
    expect(screen.getByRole('button', { name: 'Name' })).toHaveFocus()
    await user.keyboard('{Enter}')

    expect(namesInOrder()).toEqual(['Ana', 'Bruno', 'Carla'])
  })

  it('tells screen readers how each column is sorted', async () => {
    const user = userEvent.setup()
    render(<Table data={people} columns={columns} />)
    const nameHeader = screen.getByRole('columnheader', { name: 'Name' })
    expect(nameHeader).toHaveAttribute('aria-sort', 'none')

    await user.click(screen.getByRole('button', { name: 'Name' }))

    expect(nameHeader).toHaveAttribute('aria-sort', 'ascending')
  })

  it('names each column filter after its column', () => {
    render(<Table data={people} columns={columns} />)

    expect(screen.getByRole('textbox', { name: 'Filter by Name' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Filter by Age' })).toBeInTheDocument()
  })
})
`})))()}var pn;function mn(){return(mn=e((()=>{pn=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Tabs from 'src/components/Tabs'

const renderTabs = () => render(
  <Tabs tabs={[{ label: 'Profile' }, { label: 'Billing' }, { label: 'Security' }]}>
    <p>Profile settings</p>
    <p>Billing settings</p>
    <p>Security settings</p>
  </Tabs>,
)

describe('Tabs', () => {
  it('renders one tab per label', () => {
    renderTabs()

    const tabs = screen.getAllByRole('tab')
    expect(tabs.map(tab => tab.textContent)).toEqual(['Profile', 'Billing', 'Security'])
  })

  it('selects the first tab and shows its panel by default', () => {
    renderTabs()

    expect(screen.getByRole('tab', { name: 'Profile' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel', { name: 'Profile' })).toHaveTextContent('Profile settings')
    expect(screen.queryByText('Billing settings')).not.toBeInTheDocument()
  })

  it('shows the matching panel when a tab is clicked', async () => {
    const user = userEvent.setup()
    renderTabs()

    await user.click(screen.getByRole('tab', { name: 'Billing' }))

    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel', { name: 'Billing' })).toHaveTextContent('Billing settings')
    expect(screen.queryByText('Profile settings')).not.toBeInTheDocument()
  })

  it('moves between tabs with the arrow keys', async () => {
    const user = userEvent.setup()
    renderTabs()
    await user.click(screen.getByRole('tab', { name: 'Profile' }))

    await user.keyboard('{ArrowRight}')

    const billing = screen.getByRole('tab', { name: 'Billing' })
    expect(billing).toHaveFocus()
    expect(billing).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel', { name: 'Billing' })).toHaveTextContent('Billing settings')
  })

  it('wraps around from the first tab to the last with ArrowLeft', async () => {
    const user = userEvent.setup()
    renderTabs()
    await user.click(screen.getByRole('tab', { name: 'Profile' }))

    await user.keyboard('{ArrowLeft}')

    expect(screen.getByRole('tab', { name: 'Security' })).toHaveFocus()
    expect(screen.getByRole('tabpanel', { name: 'Security' })).toHaveTextContent('Security settings')
  })

  it('accepts a single child as the only panel', () => {
    render(<Tabs tabs={[{ label: 'Only' }]}><p>Only content</p></Tabs>)

    expect(screen.getByRole('tabpanel', { name: 'Only' })).toHaveTextContent('Only content')
  })

  it('shows a disabled tab that cannot be opened, also with the arrow keys', async () => {
    const user = userEvent.setup()
    render(
      <Tabs tabs={[{ label: 'Profile' }, { label: 'Billing', disabled: true }, { label: 'Security' }]}>
        <p>Profile settings</p>
        <p>Billing settings</p>
        <p>Security settings</p>
      </Tabs>,
    )

    const billing = screen.getByRole('tab', { name: 'Billing' })
    expect(billing).toBeDisabled()

    await user.click(billing)
    expect(billing).toHaveAttribute('aria-selected', 'false')

    await user.click(screen.getByRole('tab', { name: 'Profile' }))
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Security' })).toHaveFocus()
  })
})
`})))()}var hn;function gn(){return(gn=e((()=>{hn=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import Tag from 'src/components/Tag'

describe('Tag', () => {
  it('renders its content', () => {
    render(<Tag>React</Tag>)

    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('has no close button without onClose', () => {
    render(<Tag>React</Tag>)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup()
    const onClose = jest.fn()
    render(<Tag onClose={onClose}>React</Tag>)

    await user.click(screen.getByRole('button', { name: 'Remove' }))

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('cannot be closed when it is an error tag', () => {
    render(<Tag variant='error' onClose={jest.fn()}>React</Tag>)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('applies the variant and disabled classes', () => {
    render(<Tag variant='error' disabled>React</Tag>)

    expect(screen.getByText('React')).toHaveClass('tag', 'error', 'disabled')
  })

  it('forwards the ref and other attributes to the tag', () => {
    const ref = createRef<HTMLSpanElement>()
    render(<Tag ref={ref} title='Design tag'>Design</Tag>)

    expect(ref.current).toBe(screen.getByText('Design'))
    expect(ref.current).toHaveAttribute('title', 'Design tag')
  })
})
`})))()}var _n;function vn(){return(vn=e((()=>{_n=`import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import Text from 'src/components/Text'

describe('Text', () => {
  it('uses the theme text color by default', () => {
    render(<Text>Projects</Text>)

    expect(screen.getByText('Projects')).toHaveStyle('--text-color: var(--colors-black)')
  })

  it('uses the color prop when given', () => {
    render(<Text color='primary'>Projects</Text>)

    expect(screen.getByText('Projects')).toHaveStyle('--text-color: var(--colors-primary)')
  })

  it.each([
    ['h1', 'H1'],
    ['h6', 'H6'],
    ['h7', 'P'],
    ['subHeading', 'P'],
    ['paragraph', 'P'],
    ['textBlock', 'P'],
    ['microCopy', 'SPAN'],
  ] as const)('renders the %s variant as a <%s>', (variant, tagName) => {
    render(<Text variant={variant}>Projects</Text>)

    expect(screen.getByText('Projects').tagName).toBe(tagName)
  })

  it('is a paragraph by default', () => {
    render(<Text>Projects</Text>)

    expect(screen.getByText('Projects').tagName).toBe('P')
  })

  it('is a real heading, with its level, for the heading variants', () => {
    render(<Text variant='h2'>Projects</Text>)

    expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument()
  })

  it('forwards the ref and other attributes to the element', () => {
    const ref = createRef<HTMLElement>()
    render(<Text ref={ref} id='title' title='Full title'>Title</Text>)

    expect(ref.current).toBe(screen.getByText('Title'))
    expect(ref.current).toHaveAttribute('id', 'title')
    expect(ref.current).toHaveAttribute('title', 'Full title')
  })
})
`})))()}var yn;function bn(){return(bn=e((()=>{yn=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import TextArea from 'src/components/TextArea'

describe('TextArea', () => {
  it('is linked to its label', () => {
    render(<TextArea id='comments' label='Comments' onChange={jest.fn()} />)

    expect(screen.getByRole('textbox', { name: 'Comments' })).toBeInTheDocument()
  })

  it('calls onChange with the change event for each typed character', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<TextArea id='comments' label='Comments' onChange={onChange} />)

    await user.type(screen.getByRole('textbox', { name: 'Comments' }), 'hi')

    expect(onChange).toHaveBeenCalledTimes(2)
    expect(onChange.mock.lastCall[0].target).toHaveValue('hi')
  })

  it('does not accept more characters than maxLength', async () => {
    const user = userEvent.setup()
    render(<TextArea id='comments' label='Comments' maxLength={3} onChange={jest.fn()} />)
    const field = screen.getByRole('textbox', { name: 'Comments' })

    await user.type(field, 'hello')

    expect(field).toHaveValue('hel')
  })

  it('shows 5 rows by default', () => {
    render(<TextArea id='comments' label='Comments' onChange={jest.fn()} />)

    expect(screen.getByRole('textbox', { name: 'Comments' })).toHaveAttribute('rows', '5')
  })

  it('shows the error message only in the error state', () => {
    const { rerender } = render(
      <TextArea id='comments' label='Comments' errorMsg='Too short' onChange={jest.fn()} />,
    )
    expect(screen.queryByText('Too short')).not.toBeInTheDocument()

    rerender(
      <TextArea id='comments' label='Comments' errorMsg='Too short' state='error' onChange={jest.fn()} />,
    )

    expect(screen.getByText('Too short')).toBeInTheDocument()
  })

  it('is disabled in the disabled state', () => {
    render(<TextArea id='comments' label='Comments' state='disabled' onChange={jest.fn()} />)

    expect(screen.getByRole('textbox', { name: 'Comments' })).toBeDisabled()
  })

  it('is linked to its label when it only has a name', () => {
    render(<TextArea name='bio' label='Bio' onChange={jest.fn()} />)

    expect(screen.getByLabelText('Bio')).toHaveRole('textbox')
  })

  it('forwards the ref and is described by its error message in the error state', () => {
    const ref = createRef<HTMLTextAreaElement>()
    render(<TextArea ref={ref} name='bio' label='Bio' state='error' errorMsg='Too long' onChange={jest.fn()} />)

    const field = screen.getByRole('textbox', { name: 'Bio' })
    expect(ref.current).toBe(field)
    expect(field).toBeInvalid()
    expect(field).toHaveAccessibleDescription('Too long')
  })
})
`})))()}var xn;function Sn(){return(Sn=e((()=>{xn=`import {
  act, render, screen, within
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import dayjs from 'dayjs'
import { createRef } from 'react'

import type { TimePickerProps } from 'react-time-picker'

import TimePicker from 'src/components/TimePicker'

// react-time-picker ships only ES modules, which this Jest config doesn't transform. The mock
// records the props our wrapper passes, so we can test how the wrapper maps them
const mockClock = jest.fn((_props: TimePickerProps) => null)
jest.mock('react-time-picker', () => ({
  TimePicker: (props: TimePickerProps) => mockClock(props),
}))

const clockProps = () => mockClock.mock.lastCall![0]

describe('TimePicker', () => {
  beforeEach(() => {
    mockClock.mockClear()
  })

  it('shows its label and description and gives the value to the time input', () => {
    render(
      <TimePicker
        name='start'
        label='Start time'
        description='Local time'
        value='09:30'
        onChange={jest.fn()}
      />,
    )

    expect(screen.getByText('Start time')).toBeInTheDocument()
    expect(screen.getByText('Local time')).toBeInTheDocument()
    expect(clockProps()).toMatchObject({ name: 'start', value: '09:30' })
  })

  it('reports a picked time with seconds, and an empty string when cleared', () => {
    const onChange = jest.fn()
    render(<TimePicker name='start' onChange={onChange} />)

    act(() => clockProps().onChange!('09:30'))
    act(() => clockProps().onChange!(null))

    expect(onChange).toHaveBeenNthCalledWith(1, '09:30:00')
    expect(onChange).toHaveBeenNthCalledWith(2, '')
  })

  it('hides the clear button, which the library only does with null', () => {
    render(<TimePicker name='start' onChange={jest.fn()} />)

    expect(clockProps().clearIcon).toBeNull()
  })

  it('gives the hour and minute fields and the list button accessible names that include the label', () => {
    render(<TimePicker name='start' label='Start time' onChange={jest.fn()} />)

    expect(clockProps()).toMatchObject({
      hourAriaLabel: 'Start time, hours',
      minuteAriaLabel: 'Start time, minutes',
    })
    expect(screen.getByRole('button', { name: 'Start time, open time list' })).toBeInTheDocument()
  })

  it('shows the time input in English, in the locale\\'s 12 or 24 hours', () => {
    // jsdom's browser locale is en-US
    const { rerender } = render(<TimePicker name='start' onChange={jest.fn()} />)
    expect(clockProps()).toMatchObject({ locale: 'en-US', format: 'h:mm a' })

    rerender(<TimePicker name='start' locale='pt-PT' onChange={jest.fn()} />)
    expect(clockProps()).toMatchObject({ locale: 'en-US', format: 'HH:mm' })

    rerender(<TimePicker name='start' locale='pt-PT' format='H:mm' onChange={jest.fn()} />)
    expect(clockProps()).toMatchObject({ locale: 'en-US', format: 'H:mm' })
  })

  it('gives the time input the locale when its names are localized', () => {
    render(<TimePicker name='start' locale='en-CA' localizeNames onChange={jest.fn()} />)

    expect(clockProps()).toMatchObject({ locale: 'en-CA', format: undefined })
  })

  it('shows the error message and disables the time input and the list button', () => {
    render(<TimePicker name='start' error='Pick a time' disabled onChange={jest.fn()} />)

    expect(screen.getByText('Pick a time')).toBeInTheDocument()
    expect(clockProps().disabled).toBe(true)
    expect(screen.getByRole('button', { name: 'Open time list' })).toBeDisabled()
  })

  describe('time list', () => {
    // pt-PT shows 24 hours. The 12-hour list has its own tests below
    const openList = async () => {
      const user = userEvent.setup()
      await user.click(screen.getByRole('button', { name: 'Open time list' }))
      return user
    }

    const option = (column: 'Hours' | 'Minutes' | 'AM or PM', name: string) => within(
      screen.getByRole('group', { name: column }),
    ).getByRole('button', { name })

    it('marks the selected hour and minute', async () => {
      render(<TimePicker name='start' locale='pt-PT' value='09:30:00' onChange={jest.fn()} />)
      await openList()

      expect(option('Hours', '09')).toHaveAttribute('aria-pressed', 'true')
      expect(option('Minutes', '30')).toHaveAttribute('aria-pressed', 'true')
      expect(option('Minutes', '31')).toHaveAttribute('aria-pressed', 'false')
    })

    it('keeps the minutes when an hour is picked, and stays open', async () => {
      const onChange = jest.fn()
      render(<TimePicker name='start' locale='pt-PT' value='09:30:00' onChange={onChange} />)
      const user = await openList()

      await user.click(option('Hours', '14'))

      expect(onChange).toHaveBeenCalledWith('14:30:00')
      expect(screen.getByRole('group', { name: 'Minutes' })).toBeInTheDocument()
    })

    it('keeps the hour when a minute is picked, and closes', async () => {
      const onChange = jest.fn()
      render(<TimePicker name='start' locale='pt-PT' value='09:30:00' onChange={onChange} />)
      const user = await openList()

      await user.click(option('Minutes', '45'))

      expect(onChange).toHaveBeenCalledWith('09:45:00')
      expect(screen.queryByRole('group', { name: 'Minutes' })).not.toBeInTheDocument()
    })

    it('starts at 00 for the part that has no value yet', async () => {
      const onChange = jest.fn()
      render(<TimePicker name='start' locale='pt-PT' onChange={onChange} />)
      const user = await openList()

      await user.click(option('Hours', '08'))

      expect(onChange).toHaveBeenCalledWith('08:00:00')
    })

    it('moves between options with the arrow keys', async () => {
      render(<TimePicker name='start' locale='pt-PT' value='09:30:00' onChange={jest.fn()} />)
      const user = await openList()

      expect(option('Hours', '09')).toHaveFocus()
      await user.keyboard('{ArrowDown}')
      expect(option('Hours', '10')).toHaveFocus()
      await user.keyboard('{Home}')
      expect(option('Hours', '00')).toHaveFocus()
    })

    it('picks the current time from the footer', async () => {
      const onChange = jest.fn()
      render(<TimePicker name='start' locale='pt-PT' onChange={onChange} />)
      const user = await openList()

      await user.click(screen.getByRole('button', { name: 'Now' }))

      expect(onChange).toHaveBeenCalledWith(\`\${dayjs().format('HH:mm')}:00\`)
      expect(screen.queryByRole('button', { name: 'Now' })).not.toBeInTheDocument()
    })

    it('clears the time from the footer, and disables clearing when there is none', async () => {
      const onChange = jest.fn()
      const { rerender } = render(<TimePicker name='start' locale='pt-PT' value='09:30:00' onChange={onChange} />)
      const user = await openList()

      await user.click(screen.getByRole('button', { name: 'Clear' }))
      expect(onChange).toHaveBeenCalledWith('')

      rerender(<TimePicker name='start' locale='pt-PT' value='' onChange={onChange} />)
      await openList()
      expect(screen.getByRole('button', { name: 'Clear' })).toBeDisabled()
    })
    describe('current time', () => {
      beforeEach(() => {
        jest.useFakeTimers({ now: new Date(2024, 2, 15, 16, 7) })
      })

      afterEach(() => {
        jest.useRealTimers()
      })

      const openListAt = async () => {
        const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
        await user.click(screen.getByRole('button', { name: 'Open time list' }))
        return user
      }

      const isNow = (element: HTMLElement) => element.classList.contains('isNow')

      it('highlights the current hour and minute', async () => {
        render(<TimePicker name='start' locale='pt-PT' value='09:30:00' onChange={jest.fn()} />)
        await openListAt()

        expect(isNow(option('Hours', '16'))).toBe(true)
        expect(isNow(option('Minutes', '07'))).toBe(true)
        expect(isNow(option('Hours', '09'))).toBe(false)
      })

      it('highlights the current hour and period in 12 hours', async () => {
        render(<TimePicker name='start' locale='en-US' onChange={jest.fn()} />)
        await openListAt()

        expect(isNow(option('Hours', '4'))).toBe(true)
        expect(isNow(option('AM or PM', 'PM'))).toBe(true)
      })

      it('focuses the current hour when there is no time', async () => {
        render(<TimePicker name='start' locale='pt-PT' onChange={jest.fn()} />)
        await openListAt()

        expect(option('Hours', '16')).toHaveFocus()
      })
    })

    describe('in 12 hours', () => {
      it('follows the locale, and a format overrides it', async () => {
        const { rerender } = render(<TimePicker name='start' locale='en-US' onChange={jest.fn()} />)
        await openList()
        expect(screen.getByRole('group', { name: 'AM or PM' })).toBeInTheDocument()
        expect(option('Hours', '12')).toBeInTheDocument()

        rerender(<TimePicker name='start' locale='en-US' format='HH:mm' onChange={jest.fn()} />)
        expect(screen.queryByRole('group', { name: 'AM or PM' })).not.toBeInTheDocument()
        expect(option('Hours', '23')).toBeInTheDocument()
      })

      it('shows AM and PM in English, or in the locale\\'s language when localized', async () => {
        const { rerender } = render(<TimePicker name='start' locale='en-CA' onChange={jest.fn()} />)
        await openList()
        expect(option('AM or PM', 'PM')).toBeInTheDocument()

        rerender(<TimePicker name='start' locale='en-CA' localizeNames onChange={jest.fn()} />)
        expect(option('AM or PM', 'p.m.')).toBeInTheDocument()
      })

      it('marks the hour on a 12-hour clock and the period', async () => {
        render(<TimePicker name='start' locale='en-US' value='16:30:00' onChange={jest.fn()} />)
        await openList()

        expect(option('Hours', '4')).toHaveAttribute('aria-pressed', 'true')
        expect(option('AM or PM', 'PM')).toHaveAttribute('aria-pressed', 'true')
      })

      it('keeps the period when an hour is picked', async () => {
        const onChange = jest.fn()
        render(<TimePicker name='start' locale='en-US' value='16:30:00' onChange={onChange} />)
        const user = await openList()

        await user.click(option('Hours', '12'))

        expect(onChange).toHaveBeenCalledWith('12:30:00')
      })

      it('keeps the hour and minutes when the period is picked, and stays open', async () => {
        const onChange = jest.fn()
        render(<TimePicker name='start' locale='en-US' value='16:30:00' onChange={onChange} />)
        const user = await openList()

        await user.click(option('AM or PM', 'AM'))

        expect(onChange).toHaveBeenCalledWith('04:30:00')
        expect(screen.getByRole('group', { name: 'Minutes' })).toBeInTheDocument()
      })
    })
  })

  describe('duration type', () => {
    it('shows the value as HH:MM', () => {
      render(<TimePicker type='duration' value='01:45:00' onChange={jest.fn()} />)

      expect(screen.getByRole('textbox')).toHaveValue('01:45')
    })

    it('reports the typed duration with seconds', async () => {
      const user = userEvent.setup()
      const onChange = jest.fn()
      render(<TimePicker type='duration' onChange={onChange} />)

      await user.type(screen.getByRole('textbox'), '0245')

      expect(onChange).toHaveBeenLastCalledWith('02:45:00')
    })

    it('does not accept more than 23 hours', async () => {
      const user = userEvent.setup()
      const onChange = jest.fn()
      render(<TimePicker type='duration' onChange={onChange} />)

      await user.type(screen.getByRole('textbox'), '25')

      expect(screen.getByRole('textbox')).toHaveValue('2-:--')
      expect(onChange).not.toHaveBeenCalledWith(expect.stringMatching(/^25/))
    })

    it('does not call onChange on mount or while the time is half typed', async () => {
      const user = userEvent.setup()
      const onChange = jest.fn()
      render(<TimePicker type='duration' onChange={onChange} />)
      expect(onChange).not.toHaveBeenCalled()

      await user.type(screen.getByRole('textbox'), '024')

      expect(onChange).not.toHaveBeenCalled()
      expect(screen.getByRole('textbox')).toHaveValue('02:4-')
    })

    it('reports an empty string when the duration is cleared', async () => {
      const user = userEvent.setup()
      const onChange = jest.fn()
      render(<TimePicker type='duration' value='01:45:00' onChange={onChange} />)

      await user.clear(screen.getByRole('textbox'))

      expect(onChange).toHaveBeenLastCalledWith('')
    })

    it('is linked to its label', () => {
      render(<TimePicker type='duration' name='duration' label='Duration' onChange={jest.fn()} />)

      expect(screen.getByLabelText('Duration')).toHaveRole('textbox')
    })

    it('is disabled when disabled', () => {
      render(<TimePicker type='duration' disabled onChange={jest.fn()} />)

      expect(screen.getByRole('textbox')).toBeDisabled()
    })
  })

  it('forwards the ref to the first input and marks the inputs invalid with the error', () => {
    mockClock.mockImplementation((() => (
      <>
        <input data-input='true' aria-label='Hours' />
        <input data-input='true' aria-label='Minutes' />
      </>
    )) as unknown as () => null)
    const ref = createRef<HTMLInputElement>()
    render(<TimePicker ref={ref} name='start' label='Start' error='Required' onChange={jest.fn()} />)

    expect(ref.current).toBe(screen.getByRole('textbox', { name: 'Hours' }))
    screen.getAllByRole('textbox').forEach(input => {
      expect(input).toBeInvalid()
      expect(input).toHaveAccessibleDescription('Required')
    })
    mockClock.mockImplementation(() => null)
  })

  it('forwards the ref to the duration input and describes it by the error', () => {
    const ref = createRef<HTMLInputElement>()
    render(
      <TimePicker ref={ref} type='duration' label='Duration' error='Too long' onChange={jest.fn()} />,
    )

    const field = screen.getByRole('textbox', { name: 'Duration' })
    expect(ref.current).toBe(field)
    expect(field).toBeInvalid()
    expect(field).toHaveAccessibleDescription('Too long')
  })
})
`})))()}var Cn;function wn(){return(wn=e((()=>{Cn=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import Toggle from 'src/components/Toggle'

describe('Toggle', () => {
  it('sends the new value and the field name in onChange', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<Toggle id='notifications' name='notifications' label='Notifications' value={false} onChange={onChange} />)

    await user.click(screen.getByRole('switch', { name: 'Notifications' }))

    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ target: { value: true, name: 'notifications' } }),
    )
  })

  it('cannot be switched when disabled', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<Toggle id='notifications' label='Notifications' state='disabled' onChange={onChange} />)

    await user.click(screen.getByRole('switch', { name: 'Notifications' }))

    expect(screen.getByRole('switch', { name: 'Notifications' })).toBeDisabled()
    expect(onChange).not.toHaveBeenCalled()
  })

  it('forwards the ref to the switch and is described by its error message in the error state', () => {
    const ref = createRef<HTMLButtonElement>()
    render(
      <Toggle ref={ref} id='terms' label='Terms' state='error' errorMsg='Required' onChange={jest.fn()} />,
    )

    const toggle = screen.getByRole('switch', { name: 'Terms' })
    expect(ref.current).toBe(toggle)
    expect(toggle).toHaveAttribute('aria-invalid', 'true')
    expect(toggle).toHaveAccessibleDescription('Required')
  })
})
`})))()}var Tn;function En(){return(En=e((()=>{Tn=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import Tooltip from 'src/components/Tooltip'

describe('Tooltip', () => {
  it('shows its content on hover', async () => {
    const user = userEvent.setup()
    render(<Tooltip content='Copy link'><button type='button'>Share</button></Tooltip>)

    await user.hover(screen.getByRole('button', { name: 'Share' }))

    expect(await screen.findByRole('tooltip')).toHaveTextContent('Copy link')
  })

  it('shows an arrow by default, and none with arrow={false}', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Tooltip content='Copy link'><button type='button'>Share</button></Tooltip>)

    await user.hover(screen.getByRole('button', { name: 'Share' }))
    await screen.findByRole('tooltip')
    expect(document.querySelector('.arrow')).toBeInTheDocument()
    unmount()

    render(<Tooltip content='Copy link' arrow={false}><button type='button'>Share</button></Tooltip>)
    await user.hover(screen.getByRole('button', { name: 'Share' }))
    await screen.findByRole('tooltip')
    expect(document.querySelector('.arrow')).not.toBeInTheDocument()
  })
})
`})))()}var Dn;function On(){return(On=e((()=>{Dn=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'

import type { UploadProps } from 'src/components/Upload'

import Upload from 'src/components/Upload'

const renderUpload = (props: Partial<UploadProps> = {}) => render(
  <Upload
    id='avatar'
    placeholder='Profile picture'
    description='PNG or JPG'
    buttonText='Browse'
    {...props}
  />,
)

describe('Upload', () => {
  it('labels the file input with the placeholder', () => {
    renderUpload()

    expect(screen.getByLabelText('Profile picture')).toHaveAttribute('type', 'file')
  })

  it('calls onUpload with the selected file', async () => {
    const user = userEvent.setup()
    const onUpload = jest.fn()
    const file = new File(['x'], 'a.png', { type: 'image/png' })
    renderUpload({ onUpload })

    await user.upload(screen.getByLabelText('Profile picture'), file)

    expect(onUpload).toHaveBeenCalledTimes(1)
    expect(onUpload.mock.lastCall[0]).toBe(file)
    expect(await screen.findByRole('button', { name: 'Browse' })).toBeEnabled()
  })

  it('shows the selected file name instead of the description', async () => {
    const user = userEvent.setup()
    renderUpload()

    await user.upload(
      screen.getByLabelText('Profile picture'),
      new File(['x'], 'a.png', { type: 'image/png' }),
    )

    expect(screen.getByTitle('a.png')).toBeInTheDocument()
    expect(screen.queryByText('PNG or JPG')).not.toBeInTheDocument()
    expect(await screen.findByRole('button', { name: 'Browse' })).toBeEnabled()
  })

  it('shows a preview of an image once it is read', async () => {
    const user = userEvent.setup()
    renderUpload()

    await user.upload(
      screen.getByLabelText('Profile picture'),
      new File(['x'], 'a.png', { type: 'image/png' }),
    )

    expect(await screen.findByRole('img', { name: 'file-preview' })).toHaveAttribute(
      'src',
      expect.stringMatching(/^data:image\\/png;base64,/),
    )
  })

  it('does not show an image preview for other files', async () => {
    const user = userEvent.setup()
    renderUpload()

    await user.upload(
      screen.getByLabelText('Profile picture'),
      new File(['x'], 'cv.pdf', { type: 'application/pdf' }),
    )

    await screen.findByRole('button', { name: 'Browse' })
    expect(screen.queryByRole('img', { name: 'file-preview' })).not.toBeInTheDocument()
  })

  it('does not accept files when disabled', async () => {
    const user = userEvent.setup()
    const onUpload = jest.fn()
    renderUpload({ onUpload, disabled: true })

    await user.upload(
      screen.getByLabelText('Profile picture'),
      new File(['x'], 'a.png', { type: 'image/png' }),
    )

    expect(screen.getByLabelText('Profile picture')).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Browse' })).toBeDisabled()
    expect(onUpload).not.toHaveBeenCalled()
  })

  it('removes the file with a named button, tells the parent and lets the same file be picked again', async () => {
    const user = userEvent.setup()
    const onUpload = jest.fn()
    const onClear = jest.fn()
    const file = new File(['x'], 'a.png', { type: 'image/png' })
    renderUpload({ onUpload, onClear })
    await user.upload(screen.getByLabelText('Profile picture'), file)

    await user.click(await screen.findByRole('button', { name: 'Remove file' }))
    await user.upload(screen.getByLabelText('Profile picture'), file)

    expect(onClear).toHaveBeenCalledTimes(1)
    expect(onUpload).toHaveBeenCalledTimes(2)
  })

  it('forwards the ref to the file input', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Upload ref={ref} id='avatar' placeholder='Profile picture' buttonText='Browse' />)

    expect(ref.current).toBe(screen.getByLabelText('Profile picture'))
  })

  it('in the error state, is invalid, points to its message and turns its button danger', () => {
    renderUpload({ state: 'error', errorMsg: 'The file is too big' })

    const input = screen.getByLabelText('Profile picture')
    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription('The file is too big')
    expect(screen.getByRole('button', { name: 'Browse' })).toHaveClass('danger')
  })

  it('in the large size, shows the error message in place of the description', () => {
    renderUpload({ size: 'large', state: 'error', errorMsg: 'The file is too big' })

    expect(screen.getByText('The file is too big')).toBeInTheDocument()
    expect(screen.queryByText('PNG or JPG')).not.toBeInTheDocument()
  })

  it('shows no error message outside the error state', () => {
    renderUpload({ errorMsg: 'The file is too big' })

    expect(screen.queryByText('The file is too big')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Profile picture')).not.toBeInvalid()
  })
})
`})))()}var kn;function An(){return(An=e((()=>{kn=`import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { configureAxe } from 'jest-axe'
import { PlusIcon } from 'lucide-react'

import type { ColumnDef } from 'src/components/Table'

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
import Pagination from 'src/components/Pagination'
import Pill from 'src/components/Pill'
import PopOver from 'src/components/PopOver'
import Radio from 'src/components/Radio'
import SearchableSelect from 'src/components/SearchableSelect'
import Select from 'src/components/Select'
import Label from 'src/components/shared/Label'
import Table, { defaultColumnOptions } from 'src/components/Table'
import Tabs from 'src/components/Tabs'
import Tag from 'src/components/Tag'
import Text from 'src/components/Text'
import TextArea from 'src/components/TextArea'
import TimePicker from 'src/components/TimePicker'
import Toggle from 'src/components/Toggle'
import Tooltip from 'src/components/Tooltip'
import Upload from 'src/components/Upload'
import Flex from 'src/elements/Flex'

// Automated accessibility checks (axe) on each component, in its common states. They catch
// missing names and labels, invalid ARIA and roles, and duplicate ids. Not color contrast: jsdom
// doesn't lay out or paint, so axe can't measure it here.

// The date and time libraries ship only ES modules, which this Jest config doesn't transform (see
// DatePicker.test.tsx). They render nothing here: the checks cover the wrapper (label, button,
// error)
jest.mock('react-date-picker', () => ({ DatePicker: () => null }))
jest.mock('react-calendar', () => ({ __esModule: true, default: () => null }))
jest.mock('react-calendar/dist/shared/const.js', () => ({ CALENDAR_TYPE_LOCALES: {} }))
jest.mock('react-time-picker', () => ({ TimePicker: () => null }))

const axe = configureAxe({
  rules: {
    // A component on its own isn't a page: it has no landmarks around it
    region: { enabled: false },
  },
})

const expectNoViolations = async (element: Element = document.body) => {
  expect(await axe(element)).toHaveNoViolations()
}

const options = [
  { code: 'pt', name: 'Portugal' },
  { code: 'es', name: 'Spain' },
]
const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'pear', label: 'Pear' },
]

type Person = { id: string, name: string, age: number }
const people: Person[] = [{ id: '1', name: 'Ana', age: 29 }, { id: '2', name: 'Bruno', age: 41 }]
const columns: ColumnDef<Person>[] = [
  { ...defaultColumnOptions<Person>(), accessorKey: 'name', header: 'Name' },
  { ...defaultColumnOptions<Person>(), accessorKey: 'age', header: 'Age' },
]

describe('accessibility (axe)', () => {
  it('Button: text, icon only with a label, and loading', async () => {
    render(
      <>
        <Button>Save</Button>
        <Button iconComponent={PlusIcon} iconPosition='left'>New project</Button>
        <Button iconComponent={PlusIcon} aria-label='Add' />
        <Button isLoading>Saving</Button>
        <Button disabled>Disabled</Button>
      </>,
    )
    await expectNoViolations()
  })

  it('Input and TextArea, with and without an error', async () => {
    render(
      <>
        <Input name='email' label='Email' onChange={jest.fn()} />
        <Input
          name='password'
          label='Password'
          type='password'
          iconComponent={PlusIcon}
          onClickIcon={jest.fn()}
          iconLabel='Show password'
          state='error'
          errorMsg='Too short'
          onChange={jest.fn()}
        />
        <TextArea name='bio' label='Bio' state='error' errorMsg='Too long' onChange={jest.fn()} />
      </>,
    )
    await expectNoViolations()
  })

  it('Checkbox, Radio and Toggle, with errors', async () => {
    render(
      <>
        <Checkbox id='terms' label='I accept the terms' state='error' errorMsg='Required' />
        <fieldset>
          <legend>Plan</legend>
          <Radio id='plan-free' name='plan' label='Free' />
          <Radio id='plan-pro' name='plan' label='Pro' checked onChange={jest.fn()} />
        </fieldset>
        <Toggle id='news' label='Newsletter' state='error' errorMsg='Required' onChange={jest.fn()} />
      </>,
    )
    await expectNoViolations()
  })

  it('Select, closed with an error and open', async () => {
    const user = userEvent.setup()
    render(
      <Select
        id='country'
        label='Country'
        placeholder='Choose a country'
        value={null}
        options={options}
        getLabel={o => o.name}
        getValue={o => o.code}
        state='error'
        errorMsg='Required'
        onChange={jest.fn()}
      />,
    )
    await expectNoViolations()

    await user.click(screen.getByRole('combobox', { name: 'Country' }))
    await screen.findByRole('listbox')
    await expectNoViolations()
  })

  it('SearchableSelect, closed with an error and open', async () => {
    const user = userEvent.setup()
    render(
      <SearchableSelect
        name='fruit'
        label='Fruit'
        value='apple'
        options={fruits}
        state='error'
        errorMsg='Pick another one'
        onChange={jest.fn()}
      />,
    )
    await expectNoViolations()

    await user.click(screen.getByRole('combobox'))
    await screen.findAllByRole('option')
    await expectNoViolations()
  })

  it('SearchableSelect with isMulti, closed with an error and open', async () => {
    const user = userEvent.setup()
    render(
      <SearchableSelect
        isMulti
        name='fruits'
        label='Fruits'
        value={['apple']}
        options={fruits}
        getLabel={v => fruits.find(f => f.value === v)?.label ?? v}
        state='error'
        errorMsg='Pick one more'
        onChange={jest.fn()}
      />,
    )
    await expectNoViolations()

    await user.click(screen.getByRole('combobox'))
    await screen.findAllByRole('option')
    await expectNoViolations()
  })

  it('DatePicker and TimePicker, with errors', async () => {
    render(
      <>
        <DatePicker name='start' label='Start date' error='Required' onChange={jest.fn()} />
        <TimePicker name='time' label='Start time' error='Required' onChange={jest.fn()} />
        <TimePicker type='duration' label='Duration' error='Too long' onChange={jest.fn()} />
      </>,
    )
    await expectNoViolations()
  })

  it('Upload', async () => {
    render(<Upload id='avatar' placeholder='Profile picture' description='PNG or JPG' buttonText='Browse' />)
    await expectNoViolations()
  })

  it('Text, Label, Link, Tag, Pill, Avatar and Flex', async () => {
    render(
      <Flex direction='column'>
        <Text variant='h1'>Projects</Text>
        <Text variant='h2'>Recent</Text>
        <Text>A paragraph</Text>
        <Text variant='microCopy'>Small print</Text>
        <Label id='field' label='A label' description='Its description' />
        <input id='field' />
        <Link href='/docs'>Docs</Link>
        <Tag onClose={jest.fn()}>Design</Tag>
        <Pill onClose={jest.fn()}>Active</Pill>
        <Avatar name='Ana Silva' />
        <Avatar name='Bruno Costa' displayLabel description='Developer' />
        <Avatar name='Carla Dias' url='data:image/gif;base64,R0lGODlhAQABAAAAACw=' />
      </Flex>,
    )
    await expectNoViolations()
  })

  it('Accordion and AccordionGroup', async () => {
    render(
      <AccordionGroup>
        <Accordion header='What is it?' defaultOpen>An answer</Accordion>
        <Accordion header='How much does it cost?'>Another answer</Accordion>
      </AccordionGroup>,
    )
    await expectNoViolations()
  })

  it('Tabs, GroupButtons and Pagination', async () => {
    render(
      <>
        <Tabs tabs={[{ label: 'Profile' }, { label: 'Billing' }]}>
          <p>Profile settings</p>
          <p>Billing settings</p>
        </Tabs>
        <GroupButtons
          buttons={[{ label: 'Day', value: 'day' }, { label: 'Week', value: 'week' }]}
          selectedButton='day'
          onButtonSelect={jest.fn()}
        />
        <Pagination currentPage={2} totalPages={10} onPageChange={jest.fn()} />
      </>,
    )
    await expectNoViolations()
  })

  it('Table', async () => {
    render(<Table data={people} columns={columns} />)
    await expectNoViolations()
  })

  it('Dialog and Modal, open', async () => {
    const { unmount } = render(
      <Dialog
        open
        closeFn={jest.fn()}
        onConfirm={jest.fn()}
        title='Delete project?'
        description='This cannot be undone'
      />,
    )
    await screen.findByRole('alertdialog')
    await expectNoViolations()
    unmount()

    render(
      <Modal open closeFn={jest.fn()} title='Edit profile' description='Change your details'>
        <p>Form goes here</p>
      </Modal>,
    )
    await screen.findByRole('dialog')
    await expectNoViolations()
  })

  it('Tooltip and PopOver, open', async () => {
    const user = userEvent.setup()
    render(
      <>
        <Tooltip content='Copy link'><button type='button'>Share</button></Tooltip>
        <PopOver trigger={<button type='button'>Details</button>}><p>More information</p></PopOver>
      </>,
    )

    await user.hover(screen.getByRole('button', { name: 'Share' }))
    await screen.findByRole('tooltip')
    await expectNoViolations()

    await user.click(screen.getByRole('button', { name: 'Details' }))
    await screen.findByText('More information')
    await expectNoViolations()
  })

  it('Alert toasts', async () => {
    render(<ToastContainer />)
    alert.success('Saved', 'Your changes were saved')
    alert.error('Failed', 'Try again later')
    await screen.findByText('Failed')
    await expectNoViolations()
  })
})
`})))()}var jn,Mn,Nn,Pn,Fn,In,Ln,Y;function Rn(){return(Rn=e((()=>{jn=`rl-Spacing-group`,Mn=`rl-Spacing-token`,Nn=`rl-Spacing-sample`,Pn=`rl-Spacing-spaceSample`,Fn=`rl-Spacing-sizeSample`,In=`rl-Spacing-radiusSample`,Ln=`rl-Spacing-shadowSample`,Y={group:jn,token:Mn,sample:Nn,spaceSample:Pn,sizeSample:Fn,radiusSample:In,shadowSample:Ln}})))()}var X,zn,Bn,Vn,Hn,Un,Z;function Wn(){return(Wn=e((()=>{p(),h(),_(),y(),x(),C(),T(),D(),k(),j(),N(),F(),L(),z(),V(),U(),G(),q(),me(),ge(),ve(),be(),Se(),we(),Ee(),Oe(),Ae(),Me(),Pe(),Ie(),Re(),Be(),He(),We(),Ke(),Je(),Xe(),Qe(),et(),nt(),it(),ot(),ct(),ut(),ft(),J(),ht(),_t(),yt(),xt(),Ct(),Tt(),Dt(),kt(),jt(),Nt(),Ft(),Lt(),zt(),Vt(),Ut(),Gt(),qt(),Yt(),Zt(),$t(),tn(),rn(),on(),cn(),un(),fn(),mn(),gn(),vn(),bn(),Sn(),wn(),En(),On(),An(),le(),re(),de(),fe(),Rn(),X=r(),zn={space:s.space,sizes:s.sizes,radii:s.radii,shadows:ue},Bn=Object.assign({"../../../components/Accordion/index.tsx":f,"../../../components/Accordion/styles.module.scss":m,"../../../components/Alert/index.tsx":g,"../../../components/Avatar/index.tsx":v,"../../../components/Avatar/styles.module.scss":b,"../../../components/Button/index.tsx":S,"../../../components/Button/styles.module.scss":w,"../../../components/Checkbox/index.tsx":E,"../../../components/Checkbox/styles.module.scss":O,"../../../components/DatePicker/WeekField.tsx":A,"../../../components/DatePicker/index.tsx":M,"../../../components/DatePicker/styles.module.scss":P,"../../../components/Dialog/index.tsx":I,"../../../components/Dialog/styles.module.scss":R,"../../../components/GroupButtons/index.tsx":B,"../../../components/GroupButtons/styles.module.scss":H,"../../../components/Input/index.tsx":W,"../../../components/Input/styles.module.scss":K,"../../../components/Link/index.tsx":pe,"../../../components/Link/styles.module.scss":he,"../../../components/Modal/index.tsx":_e,"../../../components/Modal/styles.module.scss":ye,"../../../components/MultiSelect/index.tsx":xe,"../../../components/Pagination/index.tsx":Ce,"../../../components/Pagination/styles.module.scss":Te,"../../../components/Pill/index.tsx":De,"../../../components/Pill/styles.module.scss":ke,"../../../components/PopOver/index.tsx":je,"../../../components/PopOver/styles.module.scss":Ne,"../../../components/Radio/index.tsx":Fe,"../../../components/Radio/styles.module.scss":Le,"../../../components/SearchableSelect/index.tsx":ze,"../../../components/SearchableSelect/styles.module.scss":Ve,"../../../components/Select/index.tsx":Ue,"../../../components/Select/styles.module.scss":Ge,"../../../components/Table/index.tsx":qe,"../../../components/Table/styles.module.scss":Ye,"../../../components/Tabs/index.tsx":Ze,"../../../components/Tabs/styles.module.scss":$e,"../../../components/Tag/index.tsx":tt,"../../../components/Tag/styles.module.scss":rt,"../../../components/Text/index.tsx":at,"../../../components/Text/styles.module.scss":st,"../../../components/TextArea/index.tsx":lt,"../../../components/TextArea/styles.module.scss":dt,"../../../components/TimePicker/index.tsx":pt,"../../../components/TimePicker/styles.module.scss":mt,"../../../components/Toggle/index.tsx":gt,"../../../components/Toggle/styles.module.scss":vt,"../../../components/Tooltip/index.tsx":bt,"../../../components/Tooltip/styles.module.scss":St,"../../../components/Upload/index.tsx":wt,"../../../components/Upload/styles.module.scss":Et,"../../../components/__tests__/Accordion.test.tsx":Ot,"../../../components/__tests__/Alert.test.tsx":At,"../../../components/__tests__/Avatar.test.tsx":Mt,"../../../components/__tests__/Button.test.tsx":Pt,"../../../components/__tests__/Checkbox.test.tsx":It,"../../../components/__tests__/DatePicker.test.tsx":Rt,"../../../components/__tests__/Dialog.test.tsx":Bt,"../../../components/__tests__/GroupButtons.test.tsx":Ht,"../../../components/__tests__/Input.test.tsx":Wt,"../../../components/__tests__/Label.test.tsx":Kt,"../../../components/__tests__/Link.test.tsx":Jt,"../../../components/__tests__/Modal.test.tsx":Xt,"../../../components/__tests__/Pagination.test.tsx":Qt,"../../../components/__tests__/Pill.test.tsx":en,"../../../components/__tests__/PopOver.test.tsx":nn,"../../../components/__tests__/Radio.test.tsx":an,"../../../components/__tests__/SearchableSelect.test.tsx":sn,"../../../components/__tests__/Select.test.tsx":ln,"../../../components/__tests__/Table.test.tsx":dn,"../../../components/__tests__/Tabs.test.tsx":pn,"../../../components/__tests__/Tag.test.tsx":hn,"../../../components/__tests__/Text.test.tsx":_n,"../../../components/__tests__/TextArea.test.tsx":yn,"../../../components/__tests__/TimePicker.test.tsx":xn,"../../../components/__tests__/Toggle.test.tsx":Cn,"../../../components/__tests__/Tooltip.test.tsx":Tn,"../../../components/__tests__/Upload.test.tsx":Dn,"../../../components/__tests__/a11y.test.tsx":kn}),Vn=(e,t)=>{let n=RegExp(`var\\(--${e}-${t}[),\\s]`),r=Object.entries(Bn).filter(([,e])=>n.test(e)).map(([e])=>e.split(`/`).at(-2));return Array.from(new Set(r)).sort()},Hn=e=>e.endsWith(`rem`)?`${parseFloat(e)*16}px · ${e}`:e.replace(/\$colors\$/g,``),Un=({scale:e,value:t})=>{let n=`var(--${e}-${t})`;switch(e){case`space`:return(0,X.jsx)(`div`,{className:Y.spaceSample,style:{width:n}});case`sizes`:return(0,X.jsx)(`div`,{className:Y.sizeSample,style:{width:n,height:n}});case`radii`:return(0,X.jsx)(`div`,{className:Y.radiusSample,style:{borderRadius:n}});default:return(0,X.jsx)(`div`,{className:Y.shadowSample,style:{boxShadow:n}})}},Z=({scale:e,title:t,description:n,guidelines:r={}})=>(0,X.jsxs)(`div`,{className:Y.group,children:[(0,X.jsx)(`h3`,{children:t}),(0,X.jsx)(`p`,{children:n}),(0,X.jsx)(o,{direction:`column`,gap:`xxsm`,children:Object.entries(zn[e]).map(([t,n])=>{let i=Vn(e,t);return(0,X.jsxs)(`div`,{className:Y.token,children:[(0,X.jsx)(`div`,{className:Y.sample,children:(0,X.jsx)(Un,{scale:e,value:t})}),(0,X.jsxs)(o,{direction:`column`,align:`start`,gap:`xxxsm`,children:[(0,X.jsx)(`span`,{className:`h7`,children:t}),(0,X.jsx)(`span`,{className:`micro-copy`,children:Hn(n)}),(0,X.jsx)(se,{size:`extraSmall`,children:`--${e}-${t}`})]}),(0,X.jsxs)(o,{direction:`column`,align:`start`,gap:`xxxsm`,children:[r[t]&&(0,X.jsx)(`p`,{children:r[t]}),(0,X.jsx)(`span`,{className:`micro-copy`,children:i.length?`Used in: ${i.join(`, `)}`:`Not used by the components yet`})]})]},t)})})]})})))()}function Gn(e){return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(n,{title:`Style Guides/Spacing & Sizes`}),`
`,(0,Q.jsxs)(ie,{children:[(0,Q.jsxs)(ne,{style:{background:`#1A9E8F`},children:[(0,Q.jsx)(`h2`,{children:`Spacing & Sizes`}),(0,Q.jsx)(ce,{})]}),(0,Q.jsxs)(te,{children:[(0,Q.jsx)(`p`,{children:`Consistent spacing, sizes and corners give a layout its rhythm: related elements sit close together, separate sections breathe, and every component feels part of the same family. Instead of picking pixel values each time, the components use a small set of tokens, and so can you.`}),(0,Q.jsx)(`p`,{children:`Each token below shows its value, its CSS variable, what it's for and which components use it.`}),(0,Q.jsx)(`br`,{}),(0,Q.jsx)(ae,{}),(0,Q.jsx)(`br`,{}),(0,Q.jsx)(Z,{scale:`space`,title:`Spacing`,description:`Padding, margins and gaps between elements. The steps go from 4px to 32px; there is no md step, the scale goes from sm (14px) to lg (16px).`,guidelines:{xxxsm:`The tightest spacing: inner padding of tags and pills, space between a label and its value.`,xxsm:`The most used step: padding of small controls and the gap between an icon and its text.`,xsm:`Horizontal padding of buttons and table cells.`,sm:`Medium inner padding, e.g. tooltips and table headers.`,lg:`Horizontal padding of large buttons and alerts.`,xlg:`Offsets from a container's edge, e.g. a modal's close button.`,xxlg:`Padding of modals, dialogs and tabs.`,xxxlg:`Space between sections and inside large containers.`}}),(0,Q.jsx)(`br`,{}),(0,Q.jsx)(Z,{scale:`sizes`,title:`Sizes`,description:`Fixed widths and heights, such as icons and field heights. Same steps as spacing, but use these for dimensions so each can be changed on its own.`,guidelines:{xsm:`Small icons and indicators.`,xlg:`Icons inside fields, e.g. the select chevron.`,xxlg:`Height of compact items, e.g. select options.`,xxxlg:`Height of fields, e.g. the date and time pickers.`}}),(0,Q.jsx)(`br`,{}),(0,Q.jsx)(Z,{scale:`radii`,title:`Border Radius`,description:`Corner rounding. Smaller elements use smaller radii; full makes pills and circles.`,guidelines:{xxsm:`Very small elements, e.g. checkboxes.`,xsm:`Controls: buttons, inputs, selects, tags and tooltips.`,sm:`Surfaces: modals, dialogs, tables, tabs and date picker calendars.`,md:`Large surfaces and panels.`,full:`Pills, avatars, toggles and radio buttons.`}}),(0,Q.jsx)(`br`,{}),(0,Q.jsx)(Z,{scale:`shadows`,title:`Shadows`,description:`Elevation for elements that float above the page.`,guidelines:{cardShadow:`Low elevation: cards, dropdowns, popovers and modals.`,mainShadow:`High elevation: dialogs and large surfaces.`}}),(0,Q.jsx)(`br`,{}),(0,Q.jsx)(ae,{}),(0,Q.jsx)(`br`,{}),(0,Q.jsx)(`span`,{className:`sub-heading`,children:`How to Use`}),(0,Q.jsxs)(`p`,{children:[`Every token is a CSS variable named after its scale and step (`,(0,Q.jsx)(`code`,{children:`--space-xxsm`}),`, `,(0,Q.jsx)(`code`,{children:`--sizes-xlg`}),`, `,(0,Q.jsx)(`code`,{children:`--radii-sm`}),`, `,(0,Q.jsx)(`code`,{children:`--shadows-cardShadow`}),`). Use them in your own CSS:`]}),(0,Q.jsx)(a,{code:c,language:`css`}),(0,Q.jsxs)(`p`,{children:[`In components, `,(0,Q.jsx)(`code`,{children:`Flex`}),`'s `,(0,Q.jsx)(`code`,{children:`gap`}),` takes the spacing steps. Everywhere else, `,(0,Q.jsx)(`code`,{children:`theme`}),` has every token as a CSS variable:`]}),(0,Q.jsx)(a,{code:l,language:`tsx`}),(0,Q.jsxs)(`p`,{children:[`To change them, redefine the variables in your theme file (see `,(0,Q.jsx)(`a`,{href:`./?path=/docs/get-started--how-to-use`,target:`_top`,children:`Get Started`}),`). The components update with them:`]}),(0,Q.jsx)(a,{code:u,language:`css`})]})]})]})}function Kn(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Gn,{...e})}):Gn(e)}var Q;function $(){return($=e((()=>{Q=r(),ee(),t(),re(),oe(),d(),Wn()})))()}$();export{Kn as default};
import { PlusIcon } from 'lucide-react'
import { useState } from 'react'

import type { ReactNode } from 'react'

import Button from 'src/components/Button'
import Toggle from 'src/components/Toggle'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

// Live examples of the v0.3.3 changes, built with the components of this version

const Preview = ({ children, note, className }: {
  children: ReactNode
  note?: ReactNode
  className?: string
}) => (
  <div className={cx('sb-unstyled', styles.preview, className)}>
    {children}
    {note && <p className={styles.note}>{note}</p>}
  </div>
)

/* ------------------------------- Button sizes -------------------------------- */

const SIZES = ['small', 'normal', 'large'] as const

export const ButtonSizesDemo = () => (
  <Preview note='The same buttons in the three sizes. Small is new: 12px text, 14px icons, 26px square when it only has an icon.'>
    <div className={styles.sizes}>
      {SIZES.map(size => (
        <div key={size} className={styles.sizeRow}>
          <code className={styles.chip}>{`size='${size}'`}</code>
          <Button size={size}>Save</Button>
          <Button size={size} variant='secondary' iconComponent={PlusIcon} iconPosition='left'>Add</Button>
          <Button size={size} variant='neutral' iconComponent={PlusIcon} aria-label='Add' />
        </div>
      ))}
    </div>
  </Preview>
)

/* ----------------------------------- Toggle ---------------------------------- */

const SETTINGS = ['Email', 'Push notifications', 'Weekly summary', 'Product news', 'Reminders', 'Mentions']

export const ToggleScrollDemo = () => {
  const [on, setOn] = useState<Record<string, boolean>>({ Email: true, Reminders: true })

  return (
    <Preview note='Scroll this list fast: the thumbs stay in their tracks. On 0.3.2 they jittered up and down.'>
      <div className={styles.scroller}>
        {SETTINGS.map(setting => (
          <Toggle
            key={setting}
            id={`release-033-${setting}`}
            label={setting}
            value={Boolean(on[setting])}
            onChange={e => setOn(current => ({ ...current, [setting]: Boolean(e.target.value) }))}
          />
        ))}
      </div>
    </Preview>
  )
}

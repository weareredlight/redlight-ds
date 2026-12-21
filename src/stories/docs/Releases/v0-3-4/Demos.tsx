import {
  BriefcaseIcon, CodeIcon, PaletteIcon,
} from 'lucide-react'
import { useState } from 'react'

import type { ReactNode } from 'react'

import Avatar from 'src/components/Avatar'
import Button from 'src/components/Button'
import Link from 'src/components/Link'
import SearchableSelect from 'src/components/SearchableSelect'
import Select from 'src/components/Select'
import Tabs from 'src/components/Tabs'
import Tooltip from 'src/components/Tooltip'
import Upload from 'src/components/Upload'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

// Live examples of the v0.3.4 changes, built with the components of this version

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

const Cell = ({ chip, children }: { chip: string, children: ReactNode }) => (
  <div className={styles.cell}>
    <code className={styles.chip}>{chip}</code>
    {children}
  </div>
)

/* ----------------------------- SearchableSelect ------------------------------ */

const FRUITS = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'grape', label: 'Grape' },
  { value: 'orange', label: 'Orange' },
]

export const SearchableSelectDemo = () => {
  const [fruits, setFruits] = useState(FRUITS)
  const [fruit, setFruit] = useState<string | null>(null)
  const [basket, setBasket] = useState<string[]>(['banana', 'grape'])

  return (
    <Preview note='Type to filter the options. On the left, type a fruit that is not in the list and pick "Add": it joins the options. On the right, pick several.'>
      <div className={styles.grid}>
        <Cell chip='onCreateOption'>
          <SearchableSelect
            name='release-034-fruit'
            label='Favourite fruit'
            options={fruits}
            value={fruit}
            onChange={setFruit}
            onCreateOption={label => {
              const value = label.toLowerCase()
              setFruits(current => [...current, { value, label }])
              setFruit(value)
            }}
          />
        </Cell>
        <Cell chip='isMulti hasPills'>
          <SearchableSelect
            isMulti
            hasPills
            name='release-034-basket'
            label='Basket'
            options={FRUITS}
            value={basket}
            onChange={setBasket}
          />
        </Cell>
      </div>
    </Preview>
  )
}

/* ------------------------------ Option prefixes ------------------------------ */

const PEOPLE = [
  { value: 'ana', label: 'Ana Silva', photo: 'https://picsum.photos/id/64/80/80' },
  { value: 'joao', label: 'João Costa', photo: 'https://picsum.photos/id/91/80/80' },
  { value: 'rita', label: 'Rita Matos' },
]

const TEAMS = [
  { value: 'design', label: 'Design', icon: <PaletteIcon /> },
  { value: 'engineering', label: 'Engineering', icon: <CodeIcon /> },
  { value: 'sales', label: 'Sales', icon: <BriefcaseIcon /> },
]

// Outside the demo: a function that returns JSX, defined in a render, reads as a nested component
const personAvatar = (person: typeof PEOPLE[number]) => (
  <Avatar size='small' width='20px' name={person.label} url={person.photo} />
)

export const OptionPrefixDemo = () => {
  const [person, setPerson] = useState<string | null>(null)
  const [team, setTeam] = useState<string | null>(null)

  return (
    <Preview note='Open the lists: each option starts with an avatar or an icon. Without a photo, the avatar shows the initials.'>
      <div className={styles.grid}>
        <Cell chip='Select'>
          <Select
            id='release-034-person'
            label='Assignee'
            placeholder='Choose a person'
            options={PEOPLE}
            value={person}
            onChange={e => setPerson(e.target.value)}
            getLabel={option => option.label}
            getValue={option => option.value}
            getPrefix={personAvatar}
          />
        </Cell>
        <Cell chip='SearchableSelect'>
          <SearchableSelect
            name='release-034-team'
            label='Team'
            options={TEAMS}
            value={team}
            onChange={setTeam}
            getPrefix={option => TEAMS.find(t => t.value === option.value)?.icon}
          />
        </Cell>
      </div>
    </Preview>
  )
}

/* ------------------------------ Figma states ------------------------------ */

export const FigmaStatesDemo = () => (
  <Preview note='The states from Figma that were missing in code. Hover the button to see the tooltip without an arrow.'>
    <div className={styles.grid}>
      <Cell chip="Upload state='error'">
        <Upload
          id='release-034-upload'
          placeholder='Contract'
          buttonText='Browse'
          state='error'
          errorMsg='The file must be a PDF'
        />
      </Cell>
      <Cell chip='Link disabled'>
        <div className={styles.row}>
          <Link href='https://redlight.dev'>Enabled</Link>
          <Link href='https://redlight.dev' disabled>Disabled</Link>
        </div>
      </Cell>
      <Cell chip='Tabs: disabled tab'>
        <Tabs tabs={[{ label: 'Overview' }, { label: 'Members' }, { label: 'Billing', disabled: true }]}>
          <p className={styles.tabContent}>Overview</p>
          <p className={styles.tabContent}>Members</p>
          <p className={styles.tabContent}>Billing</p>
        </Tabs>
      </Cell>
      <Cell chip='Tooltip arrow={false}'>
        <div className={styles.row}>
          <Tooltip content='No arrow here' arrow={false} side='top'>
            <Button variant='neutral' size='small'>Hover me</Button>
          </Tooltip>
        </div>
      </Cell>
    </div>
  </Preview>
)

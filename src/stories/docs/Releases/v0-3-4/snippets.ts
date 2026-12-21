// Code snippets shown on the v0.3.4 release page

export const SearchableSelectSnippet = `// One option
<SearchableSelect name='fruit' label='Fruit' options={fruits} value={fruit} onChange={setFruit} />

// Several, with pills
<SearchableSelect isMulti hasPills name='basket' options={fruits} value={basket} onChange={setBasket} />

// Users can add an item that isn't in the options
<SearchableSelect
  name='tag'
  options={tags}
  value={tag}
  onChange={setTag}
  onCreateOption={label => {
    setTags([...tags, { value: label, label }])
    setTag(label)
  }}
/>`

export const MultiSelectMigration = `// Before (still works, deprecated)
<MultiSelect name='basket' options={fruits} value={basket} onChange={setBasket} getLabel={getLabel} />

// Now: the same props, with isMulti
<SearchableSelect isMulti name='basket' options={fruits} value={basket} onChange={setBasket} />`

export const OptionPrefix = `// An icon
const teams = [{ value: 'design', label: 'Design', icon: <PaletteIcon /> }, ...]
<Select ... getPrefix={team => team.icon} />

// A small avatar
<Select ... getPrefix={user => <Avatar size='small' width='20px' name={user.name} url={user.photo} />} />`

export const FigmaStates = `<Upload id='contract' placeholder='Contract' state='error' errorMsg='The file must be a PDF' />
<Link href='/billing' disabled>Billing</Link>
<Tabs tabs={[{ label: 'Overview' }, { label: 'Billing', disabled: true }]}>...</Tabs>
<Tooltip content='No arrow here' arrow={false}>...</Tooltip>`

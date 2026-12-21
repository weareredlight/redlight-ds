// Every release that has a page, newest first. Add the new release at the top: the pages' links
// to the previous and next releases come from this list

type Release = {
  version: string
  // The page's headline (its <h3>)
  title: string
  major?: boolean
}

export const RELEASES: Release[] = [
  { version: '0.3.4', title: 'SearchableSelect, and the components closer to Figma' },
  { version: '0.3.3', title: 'A small Button, and Storybook linked to Figma' },
  { version: '0.3.2', title: 'Pick a month, a year or a week, and type the year again' },
  { version: '0.3.1', title: 'Dark mode, keyboard-friendly checkboxes, and Next.js App Router ready' },
  { version: '0.3.0', title: 'Form fields that work with form libraries and screen readers', major: true },
  { version: '0.2.0', title: 'From Stitches to SCSS Modules and CSS variables', major: true },
]

// The page's URL in the Storybook manager. The pages' ids keep it stable (see their <Meta>)
export const releaseHref = (version: string) => (
  `./?path=/docs/releases-v${version.replaceAll('.', '-')}--how-to-use`
)

// Prepares a release in the current branch: the mechanical part of the release flow
// (docs/release-flow.svg, .claude/skills/release/SKILL.md).
//
//   yarn release:prepare 0.3.3   prepares the release
//   yarn release:prepare --check  fails while the current release still has TODOs (run before the PR)
//
// - Bumps the version in package.json.
// - Moves the current "Latest Release" page out of the sidebar: to "Major Releases" if it's a
//   major release (x.y.0), otherwise to "Releases" with the `hidden` tag. Its id, and so its URL,
//   stays the same.
// - Creates the new release page (src/stories/docs/Releases/v<x-y-z>/index.mdx) and adds the
//   release at the top of releases.ts.
// - Creates the release notes, release-notes/v<x.y.z>.md, which the PR description and the GitHub
//   release are made from. The folder is in .gitignore: the notes aren't committed.
//
// The new page, the release notes and the release's title in releases.ts are drafts with TODOs:
// write them before opening the PR.

import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '../..')
const RELEASES_DIR = path.join(ROOT, 'src/stories/docs/Releases')
const RELEASES_TS = path.join(RELEASES_DIR, 'releases.ts')
const PREVIEW_TS = path.join(ROOT, '.storybook/preview.ts')
const PACKAGE_JSON = path.join(ROOT, 'package.json')
const STORYBOOK = 'https://weareredlight.github.io/redlight-ds'
const REPO = 'https://github.com/weareredlight/redlight-ds'

const fail = message => {
  console.error(message)
  process.exit(1)
}

const dashed = v => `v${v.replaceAll('.', '-')}`
const relative = file => path.relative(ROOT, file)

// --- --check: the current release's page, title and notes have no TODO left ----------------------
if (process.argv.includes('--check')) {
  const current = JSON.parse(await readFile(PACKAGE_JSON, 'utf8')).version
  const files = [
    RELEASES_TS,
    path.join(RELEASES_DIR, dashed(current), 'index.mdx'),
    path.join(ROOT, `release-notes/v${current}.md`),
  ].filter(file => existsSync(file))
  const todos = []
  for (const file of files) {
    (await readFile(file, 'utf8')).split('\n').forEach((line, i) => {
      if (line.includes('TODO')) todos.push(`  ${relative(file)}:${i + 1}: ${line.trim()}`)
    })
  }
  if (todos.length) fail(`The ${current} release still has TODOs:\n${todos.join('\n')}`)
  console.log(`The ${current} release has no TODOs left`)
  process.exit(0)
}

const version = process.argv[2]?.replace(/^v/, '')
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) fail('Usage: yarn release:prepare <x.y.z>')

const parse = v => v.split('.').map(Number)
const isNewer = (a, b) => {
  const [pa, pb] = [parse(a), parse(b)]
  for (let i = 0; i < 3; i += 1) if (pa[i] !== pb[i]) return pa[i] > pb[i]
  return false
}
// 0.3.0 is a major release, 0.3.1 isn't
const isMajor = v => parse(v)[2] === 0

const pkg = JSON.parse(await readFile(PACKAGE_JSON, 'utf8'))
if (!isNewer(version, pkg.version)) fail(`${version} isn't newer than the current version, ${pkg.version}`)

const releasesTs = await readFile(RELEASES_TS, 'utf8')
const previous = /version: '([\d.]+)'/.exec(releasesTs)?.[1]
if (!previous) fail(`No release found in ${relative(RELEASES_TS)}`)

const pageDir = path.join(RELEASES_DIR, dashed(version))
const notesFile = path.join(ROOT, `release-notes/v${version}.md`)
if (existsSync(pageDir)) fail(`${relative(pageDir)} already exists`)
if (existsSync(notesFile)) fail(`${relative(notesFile)} already exists`)

// Every file is written at the end, once all the checks have passed
const writes = []
const changed = []
const write = (file, content) => writes.push([file, content])

// --- package.json -------------------------------------------------------------------------------
const packageJson = await readFile(PACKAGE_JSON, 'utf8')
write(PACKAGE_JSON, packageJson.replace(`"version": "${pkg.version}"`, `"version": "${version}"`))
changed.push(`${relative(PACKAGE_JSON)}: ${pkg.version} → ${version}`)

// --- The previous release page leaves "Latest Release" ------------------------------------------
const previousPage = path.join(RELEASES_DIR, dashed(previous), 'index.mdx')
const previousMdx = await readFile(previousPage, 'utf8')
const id = `releases-${dashed(previous)}`
// The <Meta> of the latest page, with the comment right above it (if there's one)
const latestMeta = new RegExp(
  `(\\{\\/\\*(?:(?!\\*\\/\\})[\\s\\S])*\\*\\/\\}\\n)?<Meta title='Latest Release\\/v${previous.replaceAll('.', '\\.')}' id='${id}' \\/>`,
)
if (!latestMeta.test(previousMdx)) fail(`${relative(previousPage)} isn't in "Latest Release"`)

const movedMeta = isMajor(previous)
  ? `{/* The id keeps the page's URL (${id}--how-to-use), which the published ${previous} release
notes and Slack announcement link to. Don't change it when renaming the title */}
<Meta title='Major Releases/v${previous}' id='${id}' />`
  : `{/* The id keeps the page's URL (${id}--how-to-use), which the release notes link to.
Don't change it when renaming the title */}
{/* Tagged 'hidden': the sidebar shows the latest release and the major ones. This page is reached
from the release notes and from the links at the bottom of the other release pages
(see .storybook/manager.js) */}
<Meta title='Releases/v${previous}' id='${id}' tags={['hidden']} />`
write(previousPage, previousMdx.replace(latestMeta, movedMeta))
changed.push(`${relative(previousPage)}: moved to ${isMajor(previous) ? 'Major Releases' : 'Releases (hidden)'}`)

// A major release joins the "Major Releases" order in the sidebar, newest first
if (isMajor(previous)) {
  const preview = await readFile(PREVIEW_TS, 'utf8')
  const majors = /'Major Releases', \[/
  if (!majors.test(preview)) fail(`No 'Major Releases' order in ${relative(PREVIEW_TS)}`)
  write(PREVIEW_TS, preview.replace(majors, `'Major Releases', ['v${previous}', `))
  changed.push(`${relative(PREVIEW_TS)}: v${previous} added to Major Releases`)
}

// --- releases.ts ----------------------------------------------------------------------------------
const list = 'export const RELEASES: Release[] = [\n'
if (!releasesTs.includes(list)) fail(`No RELEASES list in ${relative(RELEASES_TS)}`)
write(RELEASES_TS, releasesTs.replace(
  list,
  `${list}  { version: '${version}', title: 'TODO: headline of the release page'${isMajor(version) ? ', major: true' : ''} },\n`,
))
changed.push(`${relative(RELEASES_TS)}: ${version} added`)

// --- The new release page -------------------------------------------------------------------------
const newId = `releases-${dashed(version)}`
write(path.join(pageDir, 'index.mdx'), `import { Meta } from '@storybook/addon-docs/blocks';

import ReleaseNav from '../ReleaseNav'

import {
  Doc,
  DocHeader,
  DocBody,
  DocSeparator
} from 'src/stories/docs/document';

{/* The id keeps the page's URL (${newId}--how-to-use), which the release notes link to.
Don't change it when renaming the title. \`yarn release:prepare\` moves this page out of
'Latest Release' when the next release comes out */}
<Meta title='Latest Release/v${version}' id='${newId}' />

<Doc>
  <DocHeader>
    <h2>What's new in ${version}</h2>
    <p>Release ${version}</p>
  </DocHeader>

  <DocBody>
    <h3>TODO: headline of the release page (the same as in releases.ts)</h3>
    <p>TODO: what this release brings, in a sentence or two. Everything on this page is live: these are the components of this version.</p>
    <p>The full list of changes is in the <a href="${REPO}/releases/tag/${version}" target='_blank'>release notes</a>.</p>
    <br />
    <DocSeparator />
    <br />

    {/* TODO: a section per change, with live demos (Demos.tsx) and code (snippets.ts) */}
  </DocBody>
</Doc>

{/* Outside the page's card, below it */}
<ReleaseNav current='${version}' />
`)
changed.push(`${relative(pageDir)}/index.mdx: created`)

// --- The release notes ----------------------------------------------------------------------------
write(notesFile, `# v${version}

TODO: what this release brings, in a sentence or two.

### 👉 [See the changes live in Storybook](${STORYBOOK}/?path=/docs/${newId}--how-to-use)

TODO: what to try on the page.

\`\`\`sh
yarn add @weareredlight/design-system@${version}
\`\`\`

<!-- TODO: a section per change. When a change needs work to upgrade, start with
"## ⚠️ Before you upgrade". Then "## Fixed", "## Docs" and "## Under the hood" as needed -->
`)
changed.push(`${relative(notesFile)}: created`)

for (const [file, content] of writes) {
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, content)
}

console.log(`Prepared ${version}:\n${changed.map(line => `  ${line}`).join('\n')}`)
console.log('\nNext: write the TODOs in the new page, releases.ts and the release notes')

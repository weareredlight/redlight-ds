// Announces a GitHub release in Slack (#design-system): its notes as a Markdown snippet, with a
// comment that links to the release on GitHub, npm and Storybook. A snippet keeps the notes' headings,
// lists and code blocks, which a message's mrkdwn can't show.
//
// Posting a snippet needs the Slack app's bot token (scope files:write) and the channel's id, with the
// bot added to the channel: SLACK_BOT_TOKEN and SLACK_CHANNEL_ID. Without them, it falls back to a
// message through the Incoming Webhook in SLACK_WEBHOOK_URL.
//
// In CI it reads the release from the workflow event (GITHUB_EVENT_PATH). Locally, pass a release JSON
// file to preview the announcement without posting it:
//   gh release view 0.2.8 --json tagName,name,body,url,isPrerelease > /tmp/release.json
//   node .github/scripts/announce-release.mjs /tmp/release.json
// Without any of the variables above it only prints what it would post

import { readFileSync } from 'node:fs'

// Slack limits: 3000 characters per section block, 50 blocks per message
const SECTION_LIMIT = 2900
const MAX_BLOCKS = 50

const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'))

const readRelease = () => {
  const file = process.argv[2]
  if (file) return JSON.parse(readFileSync(file, 'utf8'))
  if (process.env.GITHUB_EVENT_PATH) return JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')).release
  throw new Error('No release: pass a release JSON file or run from a GitHub "release" workflow')
}

// Accepts both the workflow event shape (tag_name, html_url) and `gh release view --json` (tagName, url)
const normalize = r => ({
  tag: r.tag_name ?? r.tagName,
  body: r.body ?? '',
  url: r.html_url ?? r.url,
  prerelease: Boolean(r.prerelease ?? r.isPrerelease),
})

// Slack requires &, < and > to be escaped everywhere, code included
const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Bold, italics, strikethrough and links, leaving `code` spans untouched
const inline = text => text
  .split(/(`[^`]*`)/)
  .map(part => part.startsWith('`') ? part : part
    .replace(/!?\[([^\]]+)\]\(([^)\s]+)\)/g, '<$2|$1>')
    .replace(/(?<![*\w])\*(?![*\s])([^*]+?)(?<!\s)\*(?![*\w])/g, '_$1_')
    .replace(/\*\*(.+?)\*\*|__(.+?)__/g, (_, a, b) => `*${a ?? b}*`)
    .replace(/~~(.+?)~~/g, '~$1~'))
  .join('')

const BULLETS = ['•', '◦', '▪']

// GitHub markdown -> Slack mrkdwn, line by line. Fenced code blocks pass through as they are
export const toMrkdwn = markdown => {
  let inFence = false
  const lines = markdown.replace(/\r\n/g, '\n').split('\n').map(line => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence
      return line.trim()
    }
    if (inFence) return escape(line)

    const escaped = escape(line)
    const heading = escaped.match(/^#{1,6}\s+(.*?)\s*#*$/)
    if (heading) return `*${inline(heading[1]).replace(/\*/g, '')}*`

    const item = escaped.match(/^(\s*)[-*+]\s+(.*)$/)
    if (item) {
      const level = Math.floor(item[1].replace(/\t/g, '  ').length / 2)
      return `${' '.repeat(level * 2)}${BULLETS[Math.min(level, BULLETS.length - 1)]} ${inline(item[2])}`
    }
    return inline(escaped)
  })
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()
}

// Splits text into section-sized chunks at line breaks, preferring to break before a heading
const chunk = text => {
  const chunks = []
  let current = ''
  for (const line of text.split('\n')) {
    const next = current ? `${current}\n${line}` : line
    if (next.length <= SECTION_LIMIT) {
      current = next
      continue
    }
    if (current) chunks.push(current.trim())
    current = line
    while (current.length > SECTION_LIMIT) {
      chunks.push(current.slice(0, SECTION_LIMIT))
      current = current.slice(SECTION_LIMIT)
    }
  }
  if (current.trim()) chunks.push(current.trim())
  return chunks
}

// The notes usually open with "## v0.2.8", which the header already shows
const dropVersionHeading = (body, version) => body.replace(
  new RegExp(`^\\s*#{1,6}\\s*v?${version.replace(/\./g, '\\.')}\\s*\\n`),
  '',
)

const buildPayload = release => {
  const version = release.tag.replace(/^v/, '')
  const npmUrl = `https://www.npmjs.com/package/${pkg.name}/v/${version}`
  const storybookUrl = pkg.homepage.replace(/^http:/, 'https:')
  const title = `${release.prerelease ? '🧪' : '🚀'} Design System v${version}${release.prerelease ? ' (pre-release)' : ''}`

  const notes = toMrkdwn(dropVersionHeading(release.body, version)) || '_No release notes._'
  let sections = chunk(notes).map(text => ({ type: 'section', text: { type: 'mrkdwn', text } }))

  const head = [
    { type: 'header', text: { type: 'plain_text', text: title, emoji: true } },
    {
      type: 'context',
      elements: [{
        type: 'mrkdwn',
        text: `\`${pkg.name}@${version}\`  ·  <${release.url}|Release on GitHub>  ·  <${npmUrl}|npm>  ·  <${storybookUrl}|Storybook>`,
      }],
    },
    { type: 'divider' },
  ]
  const footer = [
    { type: 'divider' },
    {
      type: 'context',
      elements: [{ type: 'mrkdwn', text: `💬 Questions or feedback about this release? Reply in this thread.  ·  \`yarn add ${pkg.name}@${version}\`` }],
    },
  ]

  // Very long notes: keep what fits and point to GitHub for the rest
  const room = MAX_BLOCKS - head.length - footer.length
  if (sections.length > room) {
    sections = sections.slice(0, room - 1)
    sections.push({ type: 'section', text: { type: 'mrkdwn', text: `_…the notes continue on <${release.url}|GitHub>._` } })
  }

  return {
    // Shown in notifications and by clients that can't render blocks
    text: `${title.slice(2).trim()} is out. ${release.url}`,
    blocks: [...head, ...sections, ...footer],
    unfurl_links: false,
    unfurl_media: false,
  }
}

// -----------------------------------------------------------------------------
// Snippet (Slack Web API)
// -----------------------------------------------------------------------------

const slackApi = async (token, method, params) => {
  const response = await fetch(`https://slack.com/api/${method}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: new URLSearchParams(params),
  })
  const result = await response.json()
  if (!result.ok) throw new Error(`Slack ${method} failed: ${result.error}`)
  return result
}

// The comment above the snippet: the version and its links, like the message's header and footer
const buildSnippet = release => {
  const version = release.tag.replace(/^v/, '')
  const npmUrl = `https://www.npmjs.com/package/${pkg.name}/v/${version}`
  const storybookUrl = pkg.homepage.replace(/^http:/, 'https:')
  const title = `Design System v${version}${release.prerelease ? ' (pre-release)' : ''}`

  return {
    // A .md file shows as rendered Markdown in Slack
    filename: `design-system-v${version}.md`,
    title: `${title} release notes`,
    content: release.body.trim() || '_No release notes._',
    comment: [
      `${release.prerelease ? '🧪' : '🚀'} *${title}*  ·  \`${pkg.name}@${version}\``,
      `<${release.url}|Release on GitHub>  ·  <${npmUrl}|npm>  ·  <${storybookUrl}|Storybook>`,
      '💬 Questions or feedback about this release? Reply in this thread.',
    ].join('\n'),
  }
}

// Slack's upload flow: get an upload URL, send the file there, then share it in the channel
const postSnippet = async ({ token, channel }, snippet) => {
  const { upload_url: uploadUrl, file_id: fileId } = await slackApi(token, 'files.getUploadURLExternal', {
    filename: snippet.filename,
    length: String(Buffer.byteLength(snippet.content, 'utf8')),
  })

  const upload = await fetch(uploadUrl, { method: 'POST', body: snippet.content })
  if (!upload.ok) throw new Error(`Uploading the snippet failed: ${upload.status} ${await upload.text()}`)

  await slackApi(token, 'files.completeUploadExternal', {
    files: JSON.stringify([{ id: fileId, title: snippet.title }]),
    channel_id: channel,
    initial_comment: snippet.comment,
  })
}

// -----------------------------------------------------------------------------
// Message (Incoming Webhook), the fallback
// -----------------------------------------------------------------------------

const postMessage = async (webhook, payload) => {
  const response = await fetch(webhook, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const result = await response.text()
  if (!response.ok) throw new Error(`Slack answered ${response.status}: ${result}`)
}

const warn = message => console.log(process.env.GITHUB_ACTIONS ? `::warning::${message}` : `Warning: ${message}`)

const main = async () => {
  const release = normalize(readRelease())
  const version = release.tag.replace(/^v/, '')
  const { SLACK_BOT_TOKEN: token, SLACK_CHANNEL_ID: channel, SLACK_WEBHOOK_URL: webhook } = process.env

  if (token && channel) {
    try {
      await postSnippet({ token, channel }, buildSnippet(release))
      console.log(`Announced v${version} on Slack, as a snippet`)
      return
    } catch (error) {
      // A release is always announced: a snippet that fails (e.g. the bot isn't in the channel)
      // falls back to the message
      if (!webhook) throw error
      warn(`The snippet couldn't be posted (${error.message}), so the release notes were posted as a message`)
      await postMessage(webhook, buildPayload(release))
      console.log(`Announced v${version} on Slack, as a message`)
      return
    }
  }

  if (webhook) {
    warn('SLACK_BOT_TOKEN or SLACK_CHANNEL_ID is not set, so the release notes were posted as a message, not a snippet')
    await postMessage(webhook, buildPayload(release))
    console.log(`Announced v${version} on Slack, as a message`)
    return
  }

  if (process.env.GITHUB_ACTIONS) warn('No Slack credentials are set, so the release was not announced on Slack')
  const snippet = buildSnippet(release)
  console.log(`Comment:\n${snippet.comment}\n\nSnippet (${snippet.filename}, "${snippet.title}"):\n${snippet.content}`)
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})

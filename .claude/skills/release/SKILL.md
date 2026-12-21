---
name: release
description: Change, release and publish the redlight-ds design system. Use for any change to a component, token or docs page that should ship ("fix X in the Button", "add Y"), to prepare a release, and when the user says "publish" / "publica" after merging a release PR.
---

# Release flow

The flow is drawn in `docs/release-flow.svg`. The user steps in four times: the request, trying the
change before anything is committed, the review and merge of the PR, and "publish". Everything else
is Claude's, up to a reminder to publish the Figma library.

- Figma file: https://www.figma.com/design/DnBNWstPfeVtmJNqI29ORj/Design-System (key `DnBNWstPfeVtmJNqI29ORj`).
  Components are on the "Atoms", "Molecules" and "Organisms" pages; variables in the "Colors"
  (Light, Dark) and "Spacing & Sizes" collections, matching `figma/tokens.json` (see `figma/README.md`).
- Storybook: https://weareredlight.github.io/redlight-ds
- npm: `@weareredlight/design-system`. GitHub releases are tagged `x.y.z` and titled `vx.y.z`.

## 1. The change (in a release branch)

1. **Compare code and Figma first.** Read the component in code and in Figma (Figma MCP, read-only).
   If they differ in what the request touches, ask the user which one is right before changing
   anything. When Figma is the reference, nothing changes in Figma at the end.
2. **Branch** `release/vx.y.z` from an up-to-date `main`, or keep working in the open release branch
   if there is one: a release can carry several changes. Propose the version and let the user
   confirm it:
   - fixes and new features: `0.x.Y` (patch);
   - changes that break compatibility: `0.X.0`, a major release (shown under "Major Releases").
3. **Make the change**, with tests and stories. Check it in Storybook against Figma (sizes, spacing,
   colors), not only in the tests. If a token changed, run `yarn tokens`.
4. **Let the user try it before anything is committed.** Start Storybook (the `storybook`
   configuration in `.claude/launch.json`, port 6006) and send:
   - links to the stories or docs pages that show the change, e.g.
     `http://localhost:6006/?path=/story/components-general-button--all-variants`;
   - short steps to test it: what to click or change in Controls, what to look for, and what to
     compare with Figma (with a link to the component in Figma).

   Then stop. Don't commit, push or open a PR until the user says to go ahead. If they ask for
   changes, make them and send the links and steps again.
5. **Commit**, once the user has said to go ahead, in small commits prefixed with the branch:
   `release/v0.3.3: Add a small size to Button`. Don't commit changes in the working tree that
   aren't part of the request without asking.

## 2. Prepare the release (same branch, same PR)

1. `yarn release:prepare x.y.z`: bumps the version, moves the previous release page out of "Latest
   Release", creates the new page, adds the release to `releases.ts` and drafts
   `release-notes/vx.y.z.md`.
2. **Write the release page** (`src/stories/docs/Releases/vx-y-z/`): a headline, a section per
   change with live demos (`Demos.tsx`, `styles.module.scss`, previews in `.sb-unstyled`) and code
   (`snippets.ts`). Follow the previous pages. Use the same headline in `releases.ts`.
3. **Write the release notes** in `release-notes/vx.y.z.md`, in the style of the previous GitHub
   releases (`gh release view 0.3.2`): a summary, the bold Storybook link, the install command,
   then "⚠️ Before you upgrade" (if needed), a section per change, "Fixed", "Docs", "Under the hood".
   The folder is in `.gitignore`: the notes are never committed. They go in the PR description,
   then in the GitHub release.
4. **Check everything**: `yarn release:prepare --check` (no TODO left), `yarn validate`, `yarn test`,
   `yarn build-storybook && yarn test:docs`. Open the new page in Storybook and look at it.
5. **Commit** ("Bump version to x.y.z", "Add the x.y.z release page"), **push** the branch and
   **open the PR** against `main`, titled `vx.y.z`, with the release notes as its description (or,
   if a PR is already open, update its title and description and mark it ready). Watch CI. Stop
   there: the user reviews and merges.

## 3. Publish (only when the user says so, after the merge)

Publishing puts the package on npm for everyone: never do it without the user's explicit "publish".

1. Check the PR is merged and `main` has the new version: `git fetch && git show origin/main:package.json`.
2. Create the GitHub release from the notes:
   `gh release create x.y.z --target main --title vx.y.z --notes-file release-notes/vx.y.z.md`.
   If the local file is missing or out of date, take the notes from the merged PR's description
   (`gh pr view <n> --json body --jq .body`), without the Claude Code line at its end.
   This runs `.github/workflows/publish.yml`: tests again, npm publish, Storybook deploy, Slack.
3. Wait for that run (`gh run list --workflow publish.yml --limit 1`, then
   `gh run watch <id> --exit-status`, in the background). **If it fails, stop**: don't touch Figma,
   and tell the user what failed.
4. **Update Figma** through the Figma MCP (load the `figma-use` skill first), only where code is the
   reference: variables from `figma/tokens.json`, the components that changed, and each changed
   component's description (import, example, Figma → code props) and documentation link to its
   Storybook page. Save a file version titled `vx.y.z`.
5. **Summary** for the user, with links: the GitHub release, npm
   (`https://www.npmjs.com/package/@weareredlight/design-system/v/x.y.z`), the release page in
   Storybook, and what changed in Figma.
6. **Reminder**: the Figma library still needs to be published by hand (Assets → Publish), with a
   direct link to the Figma file. There's no API for it.

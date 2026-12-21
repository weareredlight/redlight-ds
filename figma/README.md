# Figma

Keeps the code, the [Figma design system](https://www.figma.com/design/DnBNWstPfeVtmJNqI29ORj/Design-System)
and Storybook in step.

## Tokens

`tokens.json` is generated from `src/theme` and matches the Figma variables one to one: each variable's
web code syntax is the CSS variable from code (`colors/primary` → `var(--colors-primary)`).

- After changing a token in `src/theme`, run `yarn tokens` and commit `tokens.json` with the change.
  `yarn validate` fails while it is out of date.
- Then update the variable in Figma (collections **Colors**, with Light and Dark modes, and
  **Spacing & Sizes**). A change to `tokens.json` in a PR is the reminder.
- Empty tokens (`null`, the accent colors) are not set in code: components fall back to neutral or
  primary, so Figma keeps its own value.
- Shadows are effect styles in Figma, bound to `neutral200`, so they only follow the light theme.

## Storybook

Stories link to their Figma component with the `design` parameter (`@storybook/addon-designs`), shown
in the **Design** tab. Viewing it needs access to the Figma file.

```ts
parameters: {
  design: { type: 'figma', url: 'https://www.figma.com/design/DnBNWstPfeVtmJNqI29ORj/Design-System?node-id=…' },
},
```

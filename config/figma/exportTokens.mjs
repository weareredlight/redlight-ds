// Writes the design tokens from src/theme to figma/tokens.json, in the shape of the Figma
// variables (collection → `scale/token` → value per mode), so the Figma file can be synced from
// code and a PR that changes a token also shows the change in tokens.json.
//
//   yarn tokens          writes figma/tokens.json
//   yarn tokens --check  fails if figma/tokens.json is out of date (run by `yarn validate`)
//
// Values are in Figma units: colors as #RRGGBB, rem as px (1rem = 16px), line heights as %.
// An empty token (the accent colors of the default theme) is written as null: in code the
// components fall back to neutral or primary, so Figma keeps its own value for it.

import { registerHooks } from 'node:module'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

// src/theme imports its files without an extension (`./colors`): resolve them to the .ts file,
// which Node runs by stripping the types
registerHooks({
  resolve: (specifier, context, nextResolve) => {
    if (specifier.startsWith('.') && !path.extname(specifier)) {
      try {
        return nextResolve(`${specifier}.ts`, context)
      } catch { /* not a .ts file */ }
    }
    return nextResolve(specifier, context)
  },
})

const ROOT = path.resolve(import.meta.dirname, '../..')
const OUT = path.join(ROOT, 'figma/tokens.json')

const { colors } = await import('../../src/theme/colors.ts')
const { sizes } = await import('../../src/theme/sizes.ts')
const { shadows } = await import('../../src/theme/shadows.ts')
const { darkColors, darkShadows } = await import('../../src/theme/dark.ts')

const toFigma = value => {
  if (value === '') return null
  if (typeof value === 'number') return value
  const rem = /^([\d.]+)rem$/.exec(value)
  if (rem) return Number(rem[1]) * 16
  const px = /^([\d.]+)px$/.exec(value)
  if (px) return Number(px[1])
  const percent = /^([\d.]+)%$/.exec(value)
  if (percent) return Number(percent[1])
  return value.startsWith('#') ? value.toUpperCase() : value
}

const scale = (name, light, dark) => Object.fromEntries(Object.entries(light).map(([token, value]) => [
  `${name}/${token}`,
  dark ? { light: toFigma(value), dark: toFigma(dark[token] ?? value) } : toFigma(value),
]))

const tokens = {
  $description: 'Generated from src/theme by `yarn tokens`. Do not edit: change src/theme instead.',
  colors: { modes: ['light', 'dark'], variables: scale('colors', colors, darkColors) },
  sizes: {
    modes: ['default'],
    variables: Object.assign({}, ...Object.entries(sizes).map(([name, values]) => scale(name, values))),
  },
  shadows: { modes: ['light', 'dark'], styles: scale('shadows', shadows, darkShadows) },
}

const json = `${JSON.stringify(tokens, null, 2)}\n`
const relative = path.relative(ROOT, OUT)

if (process.argv.includes('--check')) {
  const current = await readFile(OUT, 'utf8').catch(() => '')
  if (current !== json) {
    console.error(`${relative} is out of date: run \`yarn tokens\` and update the Figma variables`)
    process.exit(1)
  }
  console.log(`${relative} is up to date`)
} else {
  await mkdir(path.dirname(OUT), { recursive: true })
  await writeFile(OUT, json)
  console.log(`Wrote ${relative}`)
}

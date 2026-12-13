import type { ColorToken, TokensData } from '../types.js'

function parseBlock(css: string, selector: string): Map<string, string> {
  const map = new Map<string, string>()
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(`${escaped}\\s*\\{([\\s\\S]*?)\\}`)
  const match = css.match(re)
  if (!match) return map
  const body = match[1]!.replace(/\/\*[\s\S]*?\*\//g, '')
  for (const decl of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    map.set(decl[1]!, decl[2]!.trim())
  }
  return map
}

function resolveVar(value: string, vars: Map<string, string>, seen = new Set<string>()): string {
  return value.replace(/var\((--[\w-]+)\)/g, (_, name: string) => {
    if (seen.has(name)) return `var(${name})`
    const next = vars.get(name)
    if (!next) return `var(${name})`
    seen.add(name)
    return resolveVar(next, vars, seen)
  })
}

export function extractTokens(themeCss: string): TokensData {
  const root = parseBlock(themeCss, ':root')
  const dark = parseBlock(themeCss, '.dark')
  const theme = parseBlock(themeCss, '@theme inline')

  const colors: ColorToken[] = []
  for (const [cssVar, light] of root) {
    if (!cssVar.startsWith('--') || cssVar === '--radius') continue
    if (cssVar.startsWith('--font-')) continue
    const name = cssVar.slice(2)
    if (name.startsWith('radius-')) continue
    const isThemeColor = theme.has(`--color-${name}`)
    if (!isThemeColor) continue
    const token: ColorToken = {
      name,
      cssVar,
      light,
      utilities: [`bg-${name}`, `text-${name}`, `border-${name}`, `ring-${name}`],
    }
    const darkVal = dark.get(cssVar)
    if (darkVal !== undefined) token.dark = darkVal
    const resolved = resolveVar(light, root)
    if (resolved !== light) token.resolvedLight = resolved
    colors.push(token)
  }

  const radius = [...theme.entries()]
    .filter(([k]) => k.startsWith('--radius-'))
    .map(([k, v]) => {
      const name = k.replace('--radius-', '')
      return { name, value: resolveVar(v, root), utility: `rounded-${name}` }
    })

  const fonts = [...theme.entries()]
    .filter(([k]) => k.startsWith('--font-'))
    .map(([k, v]) => {
      const name = k.replace('--font-', '')
      return { name, value: resolveVar(v, theme), utility: `font-${name}` }
    })

  return { colors, radius, fonts }
}

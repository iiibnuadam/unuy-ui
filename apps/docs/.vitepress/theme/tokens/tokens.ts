// Token values read straight from @unuy/tokens/theme.css, so the docs never drift from the package.
import raw from '../../../../../packages/tokens/theme.css?raw'

type Map = Record<string, string>
function block(selector: string): Map {
  const body = raw.match(new RegExp(`^${selector} \\{([\\s\\S]*?)^\\}`, 'm'))?.[1] ?? ''
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(m => [m[1], m[2].trim()]))
}
export const light = block(':root')
export const dark: Map = { ...light, ...block('\\.dark') }
export const themeInline = block('@theme inline')

/** Follows var(--x) chains: "var(--unu-700)" → "#15803d". */
export function resolve(map: Map, name: string): string {
  let v = map[name] ?? ''
  for (let i = 0; i < 5; i++) {
    const m = v.match(/^var\(--([\w-]+)\)$/)
    if (!m) break
    v = map[m[1]] ?? v
  }
  return v
}
/** The token another token points at, e.g. primary → unu-700. */
export const alias = (map: Map, name: string) => map[name]?.match(/^var\(--([\w-]+)\)$/)?.[1]

// ---- color math (client only: uses a canvas so oklch() works too) ----
let ctx: CanvasRenderingContext2D | null = null
/** sRGB of `color` painted over `over` (handles alpha like oklch(1 0 0 / 10%)). */
export function rgb(color: string, over = '#ffffff'): [number, number, number] {
  ctx ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
  ctx.fillStyle = over
  ctx.fillRect(0, 0, 1, 1)
  ctx.fillStyle = '#000'
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const d = ctx.getImageData(0, 0, 1, 1).data
  return [d[0], d[1], d[2]]
}
export const hex = (c: [number, number, number]) => `#${c.map(n => n.toString(16).padStart(2, '0')).join('')}`
const lum = (c: [number, number, number]) => {
  const [r, g, b] = c.map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export function contrast(a: [number, number, number], b: [number, number, number]) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
/** WCAG label for normal text. */
export const grade = (r: number) => (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA besar' : 'Gagal')

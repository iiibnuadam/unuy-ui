export function kebabCase(s: string): string {
  return s
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase()
}

export function pascalCase(s: string): string {
  return s
    .split(/[-_\s/]+/)
    .filter(Boolean)
    .map(w => w[0]!.toUpperCase() + w.slice(1))
    .join('')
}

/** Normalizes `UiDataTable`, `data-table`, `@unuy/vue/data-table`, `DataTable` → `data-table`. */
export function normalizeEntryName(input: string): string {
  let s = input.trim()
  s = s.replace(/^@unuy\/vue\//, '').replace(/^blocks\//, '')
  s = s.split('/').pop() ?? s
  s = s.replace(/^Ui(?=[A-Z])/, '')
  return kebabCase(s)
}

/** Normalizes `UiButton`, `button`, `button-group` → `Button`, `ButtonGroup`. */
export function normalizeComponentName(input: string): string {
  return pascalCase(input.trim().replace(/^Ui(?=[A-Z])/, ''))
}

export function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  if (m === 0) return n
  if (n === 0) return m
  let prev = Array.from({ length: n + 1 }, (_, j) => j)
  let curr = new Array<number>(n + 1)
  for (let i = 1; i <= m; i++) {
    curr[0] = i
    for (let j = 1; j <= n; j++) {
      curr[j] = Math.min(prev[j]! + 1, curr[j - 1]! + 1, prev[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    ;[prev, curr] = [curr, prev]
  }
  return prev[n]!
}

export function closestMatch(input: string, candidates: string[], maxDistance = 3): string | undefined {
  const norm = kebabCase(input)
  let best: string | undefined
  let bestScore = Infinity
  for (const c of candidates) {
    const d = levenshtein(norm, kebabCase(c))
    if (d < bestScore) {
      bestScore = d
      best = c
    }
  }
  return bestScore <= maxDistance ? best : undefined
}

export function stripMarkdown(md: string): string {
  return md
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^[\s>#-]+/gm, '')
    .replace(/[`*_|]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function extractVueFences(md: string): { code: string; heading: string }[] {
  const withoutFrontmatter = md.replace(/^---[\s\S]*?---\n/, '')
  const lines = withoutFrontmatter.split('\n')
  const out: { code: string; heading: string }[] = []
  let heading = 'Example'
  let inFence = false
  let buf: string[] = []
  for (const line of lines) {
    if (!inFence) {
      const h = line.match(/^#{1,3}\s+(.+)/)
      if (h) heading = h[1]!.replace(/[`*]/g, '').trim()
      if (/^```vue\b/.test(line)) {
        inFence = true
        buf = []
      }
    } else if (/^```\s*$/.test(line)) {
      out.push({ code: buf.join('\n').trim(), heading })
      inFence = false
    } else {
      buf.push(line)
    }
  }
  return out
}

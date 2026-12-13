import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import type { ExampleMeta, ReachForRow, StarterInfo, TemplateExample } from '../types.js'
import { extractVueFences, kebabCase, stripMarkdown } from '../utils.js'

export function readIfExists(file: string): string | undefined {
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : undefined
}

export async function loadCategories(repoRoot: string): Promise<Record<string, string[]>> {
  const file = path.join(repoRoot, 'apps/docs/scripts/categories.mjs')
  if (!fs.existsSync(file)) return {}
  const mod = await import(pathToFileURL(file).href)
  return mod.CATEGORIES ?? {}
}

export function extractReachFor(componentsMd: string): ReachForRow[] {
  const rows: ReachForRow[] = []
  let inTable = false
  for (const line of componentsMd.split('\n')) {
    if (/^\|\s*Need\s*\|\s*Use\s*\|/i.test(line)) {
      inTable = true
      continue
    }
    if (inTable) {
      if (/^\|[\s-|]+\|$/.test(line)) continue
      if (!line.startsWith('|')) break
      const cells = line.split('|').slice(1, -1).map(c => c.trim())
      if (cells.length >= 2) rows.push({ need: stripMarkdown(cells[0]!), use: cells[1]! })
    }
  }
  return rows
}

export function useCasesForComponent(componentNames: string[], reachFor: ReachForRow[]): string[] {
  const patterns = componentNames.map(n => new RegExp(`(?<![\\w/-])(?:Ui)?${n}(?![\\w-])`, 'i'))
  const out: string[] = []
  for (const row of reachFor) {
    if (patterns.some(re => re.test(row.use))) {
      out.push(row.need)
    }
  }
  return out
}

export function parseComponentDoc(md: string | undefined, source: string): { description?: string; examples: ExampleMeta[]; notes: string[] } {
  if (!md) return { examples: [], notes: [] }
  const body = md
    .replace(/^---[\s\S]*?---\n/, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<Demo\b[^>]*?\/>\n?/g, '')
    .replace(/<Demo\b[\s\S]*?<\/Demo>\n?/g, '')

  const descMatch = body.match(/^#\s+.+\n+([^#\n<|][^\n]*)/m)
  const description = descMatch ? stripMarkdown(descMatch[1]!) : undefined

  const examples: ExampleMeta[] = extractVueFences(md).map(e => ({
    title: e.heading,
    code: e.code,
    source,
  }))

  const notes: string[] = []
  for (const line of body.split('\n')) {
    const t = line.trim()
    if (!t || t.startsWith('#') || t.startsWith('|') || t.startsWith('```') || t.startsWith('<')) continue
    if (/^import\s/.test(t) || /^The full API/.test(t) || /^API lengkap/.test(t)) continue
    if (/^Nuxt:|^Vue:|^Rule:|^-\s|^Slot\s|^Emits\s|^Send\s/.test(t) || /^[A-Z`].*\.$/.test(t)) {
      const clean = stripMarkdown(t.replace(/^-\s+/, ''))
      if (clean && clean !== description && clean.length > 15) notes.push(clean)
    }
  }
  return { description, examples, notes: [...new Set(notes)] }
}

export function extractTemplates(examplesDir: string): TemplateExample[] {
  if (!fs.existsSync(examplesDir)) return []
  const out: TemplateExample[] = []
  for (const file of fs.readdirSync(examplesDir).sort()) {
    if (!file.endsWith('.vue') || file.startsWith('_')) continue
    const full = path.join(examplesDir, file)
    const code = fs.readFileSync(full, 'utf8')
    const base = path.basename(file, '.vue')
    const name = kebabCase(base.replace(/Page$/, ''))
    const title = base.replace(/([a-z])([A-Z])/g, '$1 $2')
    const used = new Set<string>()
    for (const m of code.matchAll(/<Ui([A-Z][A-Za-z0-9]*)/g)) used.add(m[1]!)
    for (const m of code.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]@unuy\/vue(?:\/[^'"]*)?['"]/g)) {
      for (const part of m[1]!.split(',')) {
        const id = part.trim().split(/\s+as\s+/).pop()?.trim()
        if (id && /^[A-Z]/.test(id) && id !== 'ColumnDef') used.add(id)
      }
    }
    const descMatch = code.match(/<!--\s*([\s\S]*?)-->/)
    const tpl: TemplateExample = {
      name,
      title,
      description: descMatch ? descMatch[1]!.trim() : `Full ${title} page example from the UNUY UI docs.`,
      code,
      componentsUsed: [...used].sort(),
    }
    out.push(tpl)
  }
  return out
}

export function extractStarters(templatesDir: string): StarterInfo[] {
  if (!fs.existsSync(templatesDir)) return []
  const out: StarterInfo[] = []
  for (const name of fs.readdirSync(templatesDir).sort()) {
    const dir = path.join(templatesDir, name)
    const pkgFile = path.join(dir, 'package.json')
    const agentsFile = path.join(dir, 'AGENTS.md')
    if (!fs.existsSync(pkgFile) || !fs.existsSync(agentsFile)) continue
    const pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8'))
    const agentsMd = fs.readFileSync(agentsFile, 'utf8')
    out.push({
      name,
      description: pkg.description ?? name,
      agentsMd,
    })
  }
  return out
}

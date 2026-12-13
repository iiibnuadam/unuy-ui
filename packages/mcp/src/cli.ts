#!/usr/bin/env node
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { loadCatalog, loadLiveCatalog } from './catalog.js'
import { createUnuyMcpServer } from './server.js'
import { validateCode } from './validator/check.js'

interface PkgJson {
  version: string
}

const pkg: PkgJson = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

const SERVER_ENTRY = {
  command: 'npx',
  args: ['-y', '@unuy/mcp'],
}

const HELP = `@unuy/mcp v${pkg.version} — UNUY UI Model Context Protocol server

Usage:
  unuy-mcp [serve]                       Start the MCP server over stdio (default)
  unuy-mcp init [options]                Add the UNUY UI MCP server to your AI client config
  unuy-mcp check <file.vue> [options]    Validate a Vue/Nuxt file against UNUY UI APIs & design rules

Options for serve:
  --catalog <path>  Load a specific catalog.json (or set UNUY_MCP_CATALOG)
  --live            Extract the catalog live from a local unuy-ui checkout (or set UNUY_MCP_LIVE=1)
  --repo <path>     Path to the unuy-ui monorepo root (used with --live)

Options for init:
  --client <name>   kimi | claude | cursor | vscode | all (default: all)
  --global          Write to user-level config instead of the current project
  --dir <path>      Project directory (default: current working directory)
  --print           Print the config snippet without writing files

Options for check:
  --framework <fw>  nuxt | vue (default: nuxt)
  --json            Output machine-readable JSON

Examples:
  npx -y @unuy/mcp init --client kimi
  npx -y @unuy/mcp check app/pages/dashboard/students.vue
`

function parseFlags(args: string[]) {
  const positional: string[] = []
  const flags: Record<string, string | boolean> = {}
  const valueFlags = new Set(['client', 'dir', 'framework', 'catalog', 'repo'])
  for (let i = 0; i < args.length; i++) {
    const a = args[i]!
    if (a.startsWith('--')) {
      const key = a.slice(2)
      const next = args[i + 1]
      if (next && !next.startsWith('--') && valueFlags.has(key)) {
        flags[key] = next
        i++
      } else {
        flags[key] = true
      }
    } else {
      positional.push(a)
    }
  }
  return { positional, flags }
}

function configTargets(client: string, globalMode: boolean, cwd: string): { label: string; file: string; key: 'mcpServers' | 'servers' }[] {
  const kimiHome = process.env.KIMI_CODE_HOME || path.join(os.homedir(), '.kimi-code')
  const all = [
    { id: 'kimi', label: 'Kimi Code CLI', file: globalMode ? path.join(kimiHome, 'mcp.json') : path.join(cwd, '.kimi-code/mcp.json'), key: 'mcpServers' as const },
    { id: 'claude', label: 'Claude Code', file: globalMode ? path.join(os.homedir(), '.claude.json') : path.join(cwd, '.mcp.json'), key: 'mcpServers' as const },
    { id: 'cursor', label: 'Cursor', file: globalMode ? path.join(os.homedir(), '.cursor/mcp.json') : path.join(cwd, '.cursor/mcp.json'), key: 'mcpServers' as const },
    { id: 'vscode', label: 'VS Code (Copilot)', file: path.join(cwd, '.vscode/mcp.json'), key: 'servers' as const },
  ]
  if (client === 'all') return globalMode ? all.filter(t => t.id !== 'vscode') : all
  const picked = all.filter(t => t.id === client)
  if (!picked.length) throw new Error(`Unknown client "${client}". Use kimi, claude, cursor, vscode, or all.`)
  return picked
}

function mergeMcpConfig(file: string, key: 'mcpServers' | 'servers'): boolean {
  let existing: Record<string, unknown> = {}
  if (fs.existsSync(file)) {
    const raw = fs.readFileSync(file, 'utf8').trim()
    if (raw) {
      try {
        existing = JSON.parse(raw)
      } catch {
        throw new Error(`Cannot parse existing JSON in ${file}. Fix it or back it up first.`)
      }
    }
  }
  const servers = { ...((existing[key] as Record<string, unknown>) ?? {}), 'unuy-ui': SERVER_ENTRY }
  const next = { ...existing, [key]: servers }
  const changed = JSON.stringify(existing) !== JSON.stringify(next)
  if (changed) {
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, JSON.stringify(next, null, 2) + '\n')
  }
  return changed
}

async function runInit(args: string[]) {
  const { flags } = parseFlags(args)
  const client = String(flags.client ?? 'all')
  const globalMode = Boolean(flags.global)
  const cwd = path.resolve(String(flags.dir ?? process.cwd()))
  const targets = configTargets(client, globalMode, cwd)

  if (flags.print) {
    const out: Record<string, unknown> = {}
    for (const t of targets) out[`${t.label} (${t.file})`] = { [t.key]: { 'unuy-ui': SERVER_ENTRY } }
    process.stdout.write(JSON.stringify(out, null, 2) + '\n')
    return
  }

  for (const t of targets) {
    const changed = mergeMcpConfig(t.file, t.key)
    process.stdout.write(`${changed ? '✓ Added' : '✓ Already configured'} unuy-ui for ${t.label} → ${t.file}\n`)
  }
  process.stdout.write('\nRestart your AI client (or start a new session) to load the unuy-ui tools.\n')
  process.stdout.write('In Kimi Code CLI, run /mcp to verify the connection.\n')
}

async function runCheck(args: string[]) {
  const { positional, flags } = parseFlags(args)
  const file = positional[0]
  if (!file) throw new Error('Usage: unuy-mcp check <file.vue> [--framework nuxt|vue] [--json]')
  const abs = path.resolve(file)
  if (!fs.existsSync(abs)) throw new Error(`File not found: ${abs}`)
  const code = fs.readFileSync(abs, 'utf8')
  const framework = flags.framework === 'vue' ? 'vue' : 'nuxt'
  const catalog = loadCatalog()
  const result = validateCode(catalog, code, { filename: file, framework })

  if (flags.json) {
    process.stdout.write(JSON.stringify(result, null, 2) + '\n')
  } else if (!result.issues.length) {
    process.stdout.write(`✓ ${result.summary}\n`)
  } else {
    process.stdout.write(`${result.summary}\n\n`)
    for (const issue of result.issues) {
      const icon = issue.severity === 'error' ? 'error' : 'warn '
      const loc = issue.line ? `:${issue.line}${issue.column ? `:${issue.column}` : ''}` : ''
      process.stdout.write(`  ${icon}  ${file}${loc}  [${issue.rule}] ${issue.message}\n`)
      if (issue.suggestion) process.stdout.write(`         → ${issue.suggestion}\n`)
    }
  }
  if (!result.valid) process.exitCode = 1
}

async function runServe(args: string[]) {
  const { flags } = parseFlags(args)
  const live = Boolean(flags.live) || process.env.UNUY_MCP_LIVE === '1'
  const catalog = live
    ? await loadLiveCatalog(flags.repo ? String(flags.repo) : undefined)
    : loadCatalog(flags.catalog ? String(flags.catalog) : undefined)
  const server = createUnuyMcpServer(catalog)
  const transport = new StdioServerTransport()
  await server.connect(transport)
  console.error(`@unuy/mcp v${catalog.version} running on stdio (${catalog.entries.length} component entries${live ? ', live from source' : ''})`)
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2)
  if (!cmd || cmd === 'serve') return runServe(cmd ? rest : process.argv.slice(2))
  if (cmd === '--help' || cmd === '-h' || cmd === 'help') {
    process.stdout.write(HELP)
    return
  }
  if (cmd === '--version' || cmd === '-v') {
    process.stdout.write(`${pkg.version}\n`)
    return
  }
  if (cmd === 'init') return runInit(rest)
  if (cmd === 'check') return runCheck(rest)
  throw new Error(`Unknown command "${cmd}".\n\n${HELP}`)
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err))
  process.exitCode = 1
})

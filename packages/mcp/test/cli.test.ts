import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, describe, expect, it } from 'vitest'

const pkgDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const cli = path.join(pkgDir, 'dist/cli.js')
const tmpDirs: string[] = []

function makeTmp(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'unuy-mcp-test-'))
  tmpDirs.push(dir)
  return dir
}

afterEach(() => {
  for (const dir of tmpDirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true })
})

describe('unuy-mcp CLI', () => {
  it('prints config snippets with init --print', () => {
    const out = JSON.parse(execFileSync(process.execPath, [cli, 'init', '--client', 'kimi', '--print'], { encoding: 'utf8' }))
    const key = Object.keys(out)[0]!
    expect(out[key].mcpServers['unuy-ui']).toEqual({ command: 'npx', args: ['-y', '@unuy/mcp'] })
  })

  it('writes and merges .kimi-code/mcp.json and .mcp.json without clobbering existing servers', () => {
    const dir = makeTmp()
    fs.mkdirSync(path.join(dir, '.kimi-code'), { recursive: true })
    fs.writeFileSync(path.join(dir, '.kimi-code/mcp.json'), JSON.stringify({ mcpServers: { other: { command: 'foo' } } }))

    execFileSync(process.execPath, [cli, 'init', '--client', 'all', '--dir', dir], { encoding: 'utf8' })

    const kimi = JSON.parse(fs.readFileSync(path.join(dir, '.kimi-code/mcp.json'), 'utf8'))
    expect(kimi.mcpServers.other).toEqual({ command: 'foo' })
    expect(kimi.mcpServers['unuy-ui'].args).toEqual(['-y', '@unuy/mcp'])

    const claude = JSON.parse(fs.readFileSync(path.join(dir, '.mcp.json'), 'utf8'))
    expect(claude.mcpServers['unuy-ui'].command).toBe('npx')
    const cursor = JSON.parse(fs.readFileSync(path.join(dir, '.cursor/mcp.json'), 'utf8'))
    expect(cursor.mcpServers['unuy-ui']).toBeDefined()
    const vscode = JSON.parse(fs.readFileSync(path.join(dir, '.vscode/mcp.json'), 'utf8'))
    expect(vscode.servers['unuy-ui']).toBeDefined()
  })

  it('checks .vue files and exits non-zero on validation errors', () => {
    const dir = makeTmp()
    const file = path.join(dir, 'Bad.vue')
    fs.writeFileSync(file, '<template><UiButton variant="primary">Simpan</UiButton></template>')
    const res = spawnSync(process.execPath, [cli, 'check', file, '--json'], { encoding: 'utf8' })
    expect(res.status).toBe(1)
    const parsed = JSON.parse(res.stdout)
    expect(parsed.valid).toBe(false)
    expect(parsed.issues[0].rule).toBe('invalid-prop-value')
  })

  it('passes valid files with exit code 0', () => {
    const dir = makeTmp()
    const file = path.join(dir, 'Good.vue')
    fs.writeFileSync(file, '<template><UiButton variant="gold">Daftar</UiButton></template>')
    const res = spawnSync(process.execPath, [cli, 'check', file], { encoding: 'utf8' })
    expect(res.status).toBe(0)
    expect(res.stdout).toContain('No UNUY UI issues')
  })

  it('loads a custom catalog via --catalog and extracts live from source via loadLiveCatalog', async () => {
    const { loadLiveCatalog, resolveCatalogPath } = await import('../src/index.js')
    const bundledPath = resolveCatalogPath()
    expect(fs.existsSync(bundledPath)).toBe(true)

    const dir = makeTmp()
    const custom = JSON.parse(fs.readFileSync(bundledPath, 'utf8'))
    custom.version = '9.9.9'
    const customPath = path.join(dir, 'catalog.json')
    fs.writeFileSync(customPath, JSON.stringify(custom))
    expect(resolveCatalogPath(customPath)).toBe(customPath)

    const repoRoot = path.resolve(pkgDir, '../..')
    const live = await loadLiveCatalog(repoRoot)
    expect(live.entries.length).toBeGreaterThanOrEqual(100)
  })
})

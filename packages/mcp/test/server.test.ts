import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js'
import { afterEach, describe, expect, it } from 'vitest'
import { createUnuyMcpServer, loadCatalog } from '../src/index.js'

let cleanup: (() => Promise<void>) | undefined

async function connectClient() {
  const server = createUnuyMcpServer(loadCatalog())
  const client = new Client({ name: 'test-client', version: '1.0.0' })
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair()
  await Promise.all([server.connect(serverTransport), client.connect(clientTransport)])
  cleanup = async () => {
    await client.close()
    await server.close()
  }
  return client
}

afterEach(async () => {
  await cleanup?.()
  cleanup = undefined
})

function parseJson(result: Awaited<ReturnType<Client['callTool']>>) {
  const block = result.content.find(c => c.type === 'text')
  if (!block || block.type !== 'text') throw new Error('Expected text content')
  return JSON.parse(block.text)
}

describe('@unuy/mcp server', () => {
  it('registers all tools, resources, and prompts', async () => {
    const client = await connectClient()
    const tools = await client.listTools()
    const names = tools.tools.map(t => t.name)
    expect(names).toEqual(expect.arrayContaining([
      'search_components',
      'get_component_api',
      'get_component_examples',
      'get_design_tokens',
      'get_page_template',
      'get_guide',
      'get_starter_guide',
      'validate_code',
    ]))

    const resources = await client.listResources()
    expect(resources.resources.map(r => r.uri)).toEqual(expect.arrayContaining([
      'unuy://catalog',
      'unuy://tokens',
      'unuy://design-rules',
      'unuy://recipes',
    ]))

    const prompts = await client.listPrompts()
    expect(prompts.prompts.map(p => p.name)).toEqual(expect.arrayContaining(['build-page', 'build-crud', 'migrate-to-unuy']))
  })

  it('searches components by use case and returns exact API', async () => {
    const client = await connectClient()
    const search = parseJson(await client.callTool({ name: 'search_components', arguments: { query: 'frozen columns pagination table' } }))
    expect(search.results[0].name).toBe('data-table')

    const api = parseJson(await client.callTool({ name: 'get_component_api', arguments: { name: 'UiDataTable' } }))
    expect(api.importPath).toBe('@unuy/vue/data-table')
    expect(api.component.name).toBe('DataTable')
    expect(api.component.props.some((p: { name: string }) => p.name === 'pin')).toBe(true)
    expect(api.component.props.some((p: { name: string }) => p.name === 'asChild')).toBe(false)

    const withInherited = parseJson(await client.callTool({ name: 'get_component_api', arguments: { name: 'button', include_inherited: true } }))
    expect(withInherited.component.props.some((p: { name: string }) => p.name === 'asChild')).toBe(true)
  })

  it('returns multi-part sub-components and specific sub-component APIs', async () => {
    const client = await connectClient()
    const overview = parseJson(await client.callTool({ name: 'get_component_api', arguments: { name: 'select' } }))
    expect(overview.component.name).toBe('Select')
    expect(overview.subComponents.length).toBeGreaterThan(5)

    const item = parseJson(await client.callTool({ name: 'get_component_api', arguments: { name: 'select', component: 'SelectItem' } }))
    expect(item.component.name).toBe('SelectItem')
    expect(item.component.props.some((p: { name: string }) => p.name === 'value')).toBe(true)
  })

  it('suggests alternatives for unknown components', async () => {
    const client = await connectClient()
    const res = await client.callTool({ name: 'get_component_api', arguments: { name: 'data-tabel' } })
    expect(res.isError).toBe(true)
    const text = (res.content[0] as { text: string }).text
    expect(text).toContain('data-table')
  })

  it('serves examples, tokens, templates, guides, and starter guides', async () => {
    const client = await connectClient()
    const examples = await client.callTool({ name: 'get_component_examples', arguments: { name: 'button' } })
    expect((examples.content[0] as { text: string }).text).toContain('```vue')

    const tokens = parseJson(await client.callTool({ name: 'get_design_tokens', arguments: { category: 'colors', query: 'primary' } }))
    expect(tokens.colors.some((c: { name: string }) => c.name === 'primary')).toBe(true)

    const tpl = await client.callTool({ name: 'get_page_template', arguments: { name: 'crud' } })
    expect((tpl.content[0] as { text: string }).text).toContain('UiDataTable')

    const guide = await client.callTool({ name: 'get_guide', arguments: { topic: 'design-rules' } })
    expect((guide.content[0] as { text: string }).text).toContain('Tokens only')

    const starter = await client.callTool({ name: 'get_starter_guide', arguments: { template: 'nuxt-starter' } })
    expect((starter.content[0] as { text: string }).text).toContain('layers/base')
  })

  it('validates code through the MCP tool', async () => {
    const client = await connectClient()
    const res = parseJson(await client.callTool({
      name: 'validate_code',
      arguments: { code: '<template><UiButton variant="primary">Simpan</UiButton></template>', filename: 'Test.vue' },
    }))
    expect(res.valid).toBe(false)
    expect(res.issues[0].rule).toBe('invalid-prop-value')
  })

  it('reads resources and prompts', async () => {
    const client = await connectClient()
    const catalogRes = await client.readResource({ uri: 'unuy://catalog' })
    expect(catalogRes.contents[0]?.text).toContain('data-table')

    const compRes = await client.readResource({ uri: 'unuy://component/data-table' })
    expect(compRes.contents[0]?.text).toContain('v-model:page')

    const prompt = await client.getPrompt({ name: 'build-crud', arguments: { entity: 'Dosen', fields: 'nidn, nama' } })
    expect(prompt.messages[0]?.content.text).toContain('UiDataTable')
  })
})

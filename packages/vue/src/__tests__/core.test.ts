import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { isActive } from '../components/blocks/app-shell/types'
import { DataTable } from '../components/ui/data-table'
import { confirmState, useConfirm } from '../components/ui/confirm-dialog/useConfirm'
import manifest from '../manifest.json'

describe('isActive', () => {
  it('matches exact path, nested path and children, but not prefixes of other words', () => {
    expect(isActive({ title: 'a', to: '/students' }, '/students')).toBe(true)
    expect(isActive({ title: 'a', to: '/students' }, '/students/12')).toBe(true)
    expect(isActive({ title: 'a', to: '/students' }, '/students-archive')).toBe(false)
    expect(isActive({ title: 'home', to: '/' }, '/students')).toBe(false)
    expect(isActive({ title: 'p', children: [{ title: 'c', to: '/courses/rpkps' }] }, '/courses/rpkps')).toBe(true)
  })
})

describe('useConfirm', () => {
  it('opens the shared dialog and resolves with the answer; a second call cancels the first', async () => {
    const confirm = useConfirm()
    const first = confirm({ title: 'Satu' })
    const second = confirm({ title: 'Dua', variant: 'destructive' })
    expect(await first).toBe(false)
    expect(confirmState).toMatchObject({ open: true, title: 'Dua', variant: 'destructive' })
    confirmState.resolve?.(true)
    expect(await second).toBe(true)
  })
})

describe('DataTable', () => {
  const columns = [{ accessorKey: 'name', header: 'Nama' }]

  it('shows "no data" vs "not found" depending on searchActive', async () => {
    const w = mount(DataTable, { props: { columns, data: [] } })
    expect(w.text()).toContain('Belum Ada Data')
    await w.setProps({ searchActive: true })
    expect(w.text()).toContain('Pencarian Tidak Ditemukan')
  })

  it('paginates client-side and shows the total', async () => {
    const data = Array.from({ length: 12 }, (_, i) => ({ name: `Mhs ${i + 1}` }))
    const w = mount(DataTable, { props: { columns, data, pageSize: 5 } })
    expect(w.findAll('tbody tr')).toHaveLength(5)
    expect(w.text()).toContain('Total 12 data')
    await w.setProps({ page: 3 })
    await nextTick()
    expect(w.findAll('tbody tr')).toHaveLength(2)
  })
})

describe('manifest', () => {
  it('lists every component folder with at least one component', () => {
    expect(manifest.length).toBeGreaterThan(80)
    for (const e of manifest) expect(e.components.length, e.name).toBeGreaterThan(0)
    expect(manifest.find(e => e.name === 'confirm-dialog')?.composables).toContain('useConfirm')
    expect(manifest.find(e => e.name === 'sonner')?.composables).toContain('toast')
  })
})

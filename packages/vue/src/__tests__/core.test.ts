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

  it('freezes pinned columns with sticky offsets and adds a selection column', async () => {
    const cols = [
      { accessorKey: 'nim', header: 'NIM', size: 100 },
      { accessorKey: 'name', header: 'Nama', size: 160 },
      { accessorKey: 'prodi', header: 'Prodi' },
      { id: 'actions', header: '', size: 50 },
    ]
    const data = [{ nim: 'a1', name: 'A', prodi: 'IF' }, { nim: 'b2', name: 'B', prodi: 'AK' }]
    const w = mount(DataTable, { props: { columns: cols, data, pin: { left: ['nim', 'name'], right: ['actions'] }, selectable: true, rowKey: 'nim' } as any })
    const cells = w.findAll('tbody tr')[0]!.findAll('td')
    // select(40) | nim(100) | name(160) | prodi | actions
    expect(cells[0]!.attributes('style')).toContain('left: 0px')
    expect(cells[1]!.attributes('style')).toContain('left: 40px')
    expect(cells[2]!.attributes('style')).toContain('left: 140px')
    expect(cells[3]!.classes()).not.toContain('sticky')
    expect(cells[4]!.attributes('style')).toContain('right: 0px')
    expect(cells[4]!.classes()).toContain('sticky')

    await w.findAll('tbody [role=checkbox]')[1]!.trigger('click')
    expect(w.emitted('update:selection')?.at(-1)).toEqual([{ b2: true }])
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

# Konversi dari React / vibe code

Project yang dibuat cepat (v0, Lovable, Bolt, Cursor, dll.) biasanya React + shadcn/ui + Tailwind dengan warna acak. Karena UNUY UI berbasis shadcn-vue, **nama komponen dan strukturnya hampir sama** — konversinya sebagian besar mekanis.

Vibe code yang sudah Vue/Nuxt (atau HTML + Tailwind biasa)? Lewati peta sintaks, langsung langkah 3–5: ganti komponen buatan sendiri dengan `Ui*` dan warna acak dengan token.

## Langkah

1. Buat project baru dari [starter](./starters) (Nuxt disarankan).
2. Pindahkan per halaman: satu file React (`page.tsx` / komponen) → satu `.vue`.
3. Ganti komponen dengan padanan UNUY UI (tabel di bawah). Jangan copy komponen `components/ui/*` dari project React.
4. Ganti warna & style acak ke token (lihat [checklist](#checklist-vibe-code-→-design-system)).
5. Jalankan, bandingkan visual, rapikan.

## Peta sintaks React → Vue

| React | Vue (`<script setup lang="ts">`) |
|---|---|
| `const [x, setX] = useState(0)` | `const x = ref(0)` → `x.value = 1` (di template cukup `x`) |
| `useMemo(() => a * 2, [a])` | `const b = computed(() => a.value * 2)` |
| `useEffect(() => {…}, [a])` | `watch(a, () => {…})` |
| `useEffect(() => {…}, [])` | `onMounted(() => {…})` |
| `useRef<HTMLDivElement>(null)` | `const el = ref<HTMLDivElement>()` + `ref="el"` |
| `function C({ title }: Props)` | `defineProps<{ title: string }>()` |
| `onChange` prop callback | `defineEmits<{ change: [v: string] }>()` / `defineModel()` |
| `children` | `<slot />` |
| `className=` | `class=` |
| `onClick={() => f(1)}` | `@click="f(1)"` |
| `{cond && <A/>}` / ternary | `v-if` / `v-else` |
| `items.map(i => <Row key={i.id} />)` | `<Row v-for="i in items" :key="i.id" />` |
| `value={v} onChange={e => setV(e.target.value)}` | `v-model="v"` |
| `useContext` | `provide` / `inject` (atau Pinia) |
| `react-query` | `@tanstack/vue-query` (API sama) atau `useFetch` di Nuxt |
| `zustand` / `redux` | Pinia |
| `react-hook-form` + `zod` | `vee-validate` + `zod`, atau langsung `<UiDynamicForm>` |
| `next/link` | `NuxtLink` |
| `next/navigation` `useRouter().push` | `navigateTo()` |
| `app/(dashboard)/layout.tsx` | `app/layouts/dashboard.vue` |
| `app/users/[id]/page.tsx` | `app/pages/users/[id].vue` |
| Server action / route handler | `server/api/*.ts` (Nitro) |

## Peta komponen

| React (shadcn/ui & lib umum) | UNUY UI |
|---|---|
| `@/components/ui/button` dkk. | `<UiButton>` dkk. — nama sama, prefix `Ui` |
| `lucide-react` | `@lucide/vue` (nama ikon sama) |
| `sonner` `toast()` | `toast()` (vue-sonner, API sama) |
| `<DataTable>` buatan sendiri + `@tanstack/react-table` | `<UiDataTable :columns :data>` (`ColumnDef` sama; `cell` pakai `h()` alih-alih JSX) |
| Sidebar/dashboard layout buatan sendiri | `<UiAppShell>` |
| Halaman login buatan sendiri | `<UiAuthLayout>` + `<UiLoginForm>` |
| Hero/feature/pricing/FAQ/footer | blocks [Landing](/id/blocks/landing) |
| `<AlertDialog>` untuk konfirmasi hapus | `await useConfirm()({ … })` |
| `framer-motion` | `tw-animate-css` class (`animate-in fade-in`), atau `@vueuse/motion` bila benar-benar perlu |
| `recharts` | `<UiChartContainer>` (unovis) |

Kolom `cell` di TanStack: JSX → `h()`:

```ts
import { h } from 'vue'
import { Badge } from '@unuy/vue/badge'

const columns: ColumnDef<Row>[] = [
  { accessorKey: 'status', header: 'Status',
    cell: ({ row }) => h(Badge, { variant: row.original.active ? 'success' : 'secondary' }, () => row.original.active ? 'Aktif' : 'Nonaktif') },
]
```

## Checklist vibe code → design system

- [ ] Warna hex / `bg-blue-500` / `text-purple-600` → token (`bg-primary`, `text-muted-foreground`, `bg-success/15 text-success`). Tidak ada ungu/oranye/pink.
- [ ] Gradien, glassmorphism, glow, blob dekoratif → hapus (kecuali banner `HeaderDetail` / `CtaSection`).
- [ ] `shadow-md`/`shadow-xl`/`shadow-2xl` → `shadow-xs` / `shadow-sm` / `shadow-lg`.
- [ ] Radius campur aduk → aturan [shape](/id/foundations/design-rules#bentuk).
- [ ] Font custom → Inter (token).
- [ ] Tombol/badge/tabel/dialog buatan sendiri → komponen `Ui*`.
- [ ] `<select>` bawaan / `NativeSelect` → `<UiSelect>` (daftar pendek) atau `<UiCombobox>` (banyak opsi, bisa dicari).
- [ ] State loading/error/kosong ada di setiap list (pakai `DataTable`).
- [ ] Teks UI ke Bahasa Indonesia.
- [ ] Ikon tombol icon-only punya `aria-label`.

## Prompt untuk agent

```text
Konversi project React di ./legacy ke Nuxt 4 di project ini (sudah memakai UNUY UI, ikuti AGENTS.md).
Kerjakan per halaman. Untuk setiap file:
1. Petakan sintaks React ke Vue <script setup lang="ts"> (lihat https://iiibnuadam.github.io/unuy-ui/guide/convert-from-react).
2. Ganti komponen shadcn/ui React dan komponen buatan sendiri dengan komponen Ui* yang setara; jangan copy components/ui.
3. Ganti semua warna/shadow/radius acak dengan token dan aturan desain UNU.
4. Pastikan loading, error, dan empty state ada.
Setelah tiap halaman, jalankan `pnpm build` dan perbaiki error sebelum lanjut.
```

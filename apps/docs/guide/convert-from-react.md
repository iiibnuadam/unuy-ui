# Convert from React / vibe code

Quickly built projects (v0, Lovable, Bolt, Cursor and the like) are usually React + shadcn/ui + Tailwind with random colors. Because UNUY UI is built on shadcn-vue, **component names and structure are nearly the same**, so most of the conversion is mechanical.

Vibe code that is already Vue/Nuxt (or plain HTML + Tailwind)? Skip the syntax map and go straight to steps 3–5: replace home-made components with `Ui*` ones and random colors with tokens.

## Steps

1. Create a new project from a [starter](./starters) (Nuxt recommended).
2. Move one page at a time: one React file (`page.tsx` / component) → one `.vue`.
3. Replace components with their UNUY UI equivalents (table below). Don't copy the `components/ui/*` folder from the React project.
4. Replace random colors and styles with tokens (see the [checklist](#checklist-vibe-code-→-design-system)).
5. Run it, compare the visuals, tidy up.

## React → Vue syntax map

| React | Vue (`<script setup lang="ts">`) |
|---|---|
| `const [x, setX] = useState(0)` | `const x = ref(0)` → `x.value = 1` (just `x` in the template) |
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
| `useContext` | `provide` / `inject` (or Pinia) |
| `react-query` | `@tanstack/vue-query` (same API) or `useFetch` in Nuxt |
| `zustand` / `redux` | Pinia |
| `react-hook-form` + `zod` | `vee-validate` + `zod`, or simply `<UiDynamicForm>` |
| `next/link` | `NuxtLink` |
| `next/navigation` `useRouter().push` | `navigateTo()` |
| `app/(dashboard)/layout.tsx` | `app/layouts/dashboard.vue` |
| `app/users/[id]/page.tsx` | `app/pages/users/[id].vue` |
| Server action / route handler | `server/api/*.ts` (Nitro) |

## Component map

| React (shadcn/ui & common libs) | UNUY UI |
|---|---|
| `@/components/ui/button` and friends | `<UiButton>` and friends — same names, `Ui` prefix |
| `lucide-react` | `@lucide/vue` (same icon names) |
| `sonner` `toast()` | `toast()` (vue-sonner, same API) |
| Home-made `<DataTable>` + `@tanstack/react-table` | `<UiDataTable :columns :data>` (same `ColumnDef`; `cell` uses `h()` instead of JSX) |
| Home-made sidebar/dashboard layout | `<UiAppShell>` |
| Home-made login page | `<UiAuthLayout>` + `<UiLoginForm>` |
| Hero/feature/pricing/FAQ/footer | [Landing](/blocks/landing) blocks |
| `<AlertDialog>` to confirm a delete | `await useConfirm()({ … })` |
| `framer-motion` | `tw-animate-css` classes (`animate-in fade-in`), or `@vueuse/motion` when really needed |
| `recharts` | `<UiChartContainer>` (unovis) |

TanStack `cell` columns: JSX → `h()`:

```ts
import { h } from 'vue'
import { Badge } from '@unuy/vue/badge'

const columns: ColumnDef<Row>[] = [
  { accessorKey: 'status', header: 'Status',
    cell: ({ row }) => h(Badge, { variant: row.original.active ? 'success' : 'secondary' }, () => row.original.active ? 'Aktif' : 'Nonaktif') },
]
```

## Checklist vibe code → design system

- [ ] Hex colors / `bg-blue-500` / `text-purple-600` → tokens (`bg-primary`, `text-muted-foreground`, `bg-success/15 text-success`). No purple/orange/pink.
- [ ] Gradients, glassmorphism, glows, decorative blobs → remove (except the `HeaderDetail` / `CtaSection` banners).
- [ ] `shadow-md`/`shadow-xl`/`shadow-2xl` → `shadow-xs` / `shadow-sm` / `shadow-lg`.
- [ ] Mixed radii → the [shape](/foundations/design-rules#shape) rules.
- [ ] Custom fonts → Inter (token).
- [ ] Home-made buttons/badges/tables/dialogs → `Ui*` components.
- [ ] Native `<select>` / `NativeSelect` → `<UiSelect>` (short lists) or `<UiCombobox>` (many options, searchable).
- [ ] Every list has loading/error/empty states (use `DataTable`).
- [ ] UI text in Indonesian.
- [ ] Icon-only buttons have an `aria-label`.

## Prompt for an agent

```text
Convert the React project in ./legacy to Nuxt 4 in this project (it already uses UNUY UI; follow AGENTS.md).
Work one page at a time. For each file:
1. Map the React syntax to Vue <script setup lang="ts"> (see https://unuy-ui.ibnuadam.my.id/guide/convert-from-react).
2. Replace React shadcn/ui components and home-made components with the matching Ui* components; don't copy components/ui.
3. Replace every random color/shadow/radius with tokens and the UNU design rules.
4. Make sure loading, error and empty states exist.
After each page, run `pnpm build` and fix the errors before moving on.
```

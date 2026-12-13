export type ComponentGroup = 'ui' | 'blocks'

export interface PropMeta {
  /** Prop name in script / TSX, e.g. `pageSize`. */
  name: string
  /** Attribute name in templates, e.g. `page-size`. */
  attr: string
  /** Resolved TypeScript type with redundant `| undefined` stripped on optional props. */
  type: string
  optional: boolean
  /** Default value expression from `withDefaults`, `defineModel`, or CVA `defaultVariants`. */
  default?: string
  /** Allowed literal values when the type is a union of string/number/boolean literals. */
  values?: (string | number | boolean)[]
  /** JSDoc description from source. */
  description?: string
  /** True when inherited from reka-ui `PrimitiveProps` or similar base interfaces. */
  inherited?: boolean
}

export interface ModelMeta {
  /** Model argument, e.g. `modelValue` or `pageSize`. */
  name: string
  /** Template directive, e.g. `v-model` or `v-model:page-size`. */
  directive: string
  /** Update event name, e.g. `update:modelValue`. */
  updateEvent: string
  type: string
  default?: string
  description?: string
}

export interface EmitMeta {
  /** Event name in script, e.g. `rowClick` or `update:modelValue`. */
  name: string
  /** Template listener, e.g. `@row-click` or `@update:model-value`. */
  listener: string
  /** Tuple element types, e.g. `["row: TData"]`. */
  payload: string[]
  description?: string
}

export interface SlotMeta {
  /** Slot name, or `default`. */
  name: string
  /** Slot props type when known. */
  props?: string
  description?: string
}

export interface ComponentMeta {
  /** Exported component name, e.g. `Button`, `SelectItem`. */
  name: string
  /** Nuxt auto-import tag, e.g. `UiButton`. */
  tag: string
  /** Source file relative to `packages/vue/src/components`, e.g. `ui/button/Button.vue`. */
  file: string
  /** Generic parameter declaration if the SFC uses `<script setup generic="...">`. */
  generic?: string
  props: PropMeta[]
  models: ModelMeta[]
  emits: EmitMeta[]
  slots: SlotMeta[]
}

export interface ComposableMeta {
  name: string
  signature: string
  description?: string
  file: string
}

export interface TypeAliasMeta {
  name: string
  kind: 'interface' | 'type'
  /** Full declaration including member JSDoc. */
  definition: string
  description?: string
}

export interface VariantGroupMeta {
  values: string[]
  default?: string
}

export interface VariantSetMeta {
  /** CVA export name, e.g. `buttonVariants`. */
  exportName: string
  variants: Record<string, VariantGroupMeta>
}

export interface ExampleMeta {
  title: string
  code: string
  source: string
}

export interface ComponentEntry {
  /** Folder name, e.g. `data-table`, `app-shell`. */
  name: string
  group: ComponentGroup
  category?: string
  importPath: string
  description: string
  /** Use-case phrases from the "Reach for these" table and docs. */
  useFor: string[]
  docsUrl: string
  components: ComponentMeta[]
  composables: ComposableMeta[]
  types: TypeAliasMeta[]
  variants: VariantSetMeta[]
  examples: ExampleMeta[]
  notes: string[]
}

export interface ColorToken {
  name: string
  cssVar: string
  light: string
  dark?: string
  /** Resolved light value when the token references another variable. */
  resolvedLight?: string
  utilities: string[]
}

export interface TokensData {
  colors: ColorToken[]
  radius: { name: string; value: string; utility: string }[]
  fonts: { name: string; value: string; utility: string }[]
}

export interface TemplateExample {
  name: string
  title: string
  description: string
  code: string
  componentsUsed: string[]
}

export interface StarterInfo {
  name: string
  description: string
  agentsMd: string
}

export interface ReachForRow {
  need: string
  use: string
}

export interface Catalog {
  version: string
  generatedAt: string
  categories: Record<string, string[]>
  reachFor: ReachForRow[]
  entries: ComponentEntry[]
  tokens: TokensData
  designRules: string
  themingGuide: string
  recipes: string
  migrationGuide: string
  convertFromReactGuide: string
  startersGuide: string
  installationGuide: string
  seoAudit: string
  templates: TemplateExample[]
  starters: StarterInfo[]
}

export type IssueSeverity = 'error' | 'warning'

export interface ValidationIssue {
  severity: IssueSeverity
  rule: string
  message: string
  line?: number
  column?: number
  suggestion?: string
}

export interface ValidationResult {
  valid: boolean
  framework: 'nuxt' | 'vue'
  issues: ValidationIssue[]
  summary: string
}

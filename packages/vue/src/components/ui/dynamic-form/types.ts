export interface FieldOption {
  label: string
  value: string
}

export type FieldType =
  | "text" | "email" | "number" | "password" | "tel" | "url" | "time"
  | "textarea" | "select" | "multiselect" | "radio" | "checkbox" | "switch"
  | "date" | "file" | "richtext" | "custom"

export interface FieldConfig {
  /** Key in the form values. */
  name: string
  type: FieldType
  label?: string
  description?: string
  placeholder?: string
  /** For select / multiselect / radio. */
  options?: FieldOption[]
  disabled?: boolean
  /** Grid columns this field spans (1 or 2) in a 2-column layout. */
  colSpan?: 1 | 2
  /** For textarea. */
  rows?: number
  /** For file: native accept + multiple. */
  accept?: string
  multiple?: boolean
  /** Hide the field based on the current values. */
  showIf?: (values: Record<string, any>) => boolean
}

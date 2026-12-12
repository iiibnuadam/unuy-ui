import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Alert } from "./Alert.vue"
export { default as AlertDescription } from "./AlertDescription.vue"
export { default as AlertTitle } from "./AlertTitle.vue"

const desc = "*:data-[slot=alert-description]:text-current *:data-[slot=alert-description]:opacity-90"

export const alertVariants = cva(
  "relative w-full border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      /** Color. */
      variant: { default: "", destructive: "", success: "", warning: "", info: "" },
      /** `soft` = tinted (default), `solid` = filled, `outline` = white with a colored icon. */
      appearance: { soft: "", solid: "border-transparent", outline: "bg-card text-card-foreground" },
      shape: { rounded: "rounded-lg", pill: "rounded-full px-5" },
    },
    compoundVariants: [
      { appearance: "soft", variant: "default", class: "bg-card text-card-foreground" },
      { appearance: "soft", variant: "destructive", class: `border-destructive/20 bg-destructive/10 text-destructive ${desc}` },
      { appearance: "soft", variant: "success", class: `border-success/20 bg-success/10 text-success ${desc}` },
      { appearance: "soft", variant: "warning", class: `border-warning/30 bg-warning/15 text-warning-foreground dark:text-warning ${desc}` },
      { appearance: "soft", variant: "info", class: `border-info/20 bg-info/10 text-info ${desc}` },
      { appearance: "solid", variant: "default", class: `bg-foreground text-background ${desc}` },
      { appearance: "solid", variant: "destructive", class: `bg-destructive text-white ${desc}` },
      { appearance: "solid", variant: "success", class: `bg-success text-white ${desc}` },
      { appearance: "solid", variant: "warning", class: `bg-warning text-white ${desc}` },
      { appearance: "solid", variant: "info", class: `bg-info text-white ${desc}` },
      { appearance: "outline", variant: "destructive", class: "[&>svg]:text-destructive" },
      { appearance: "outline", variant: "success", class: "[&>svg]:text-success" },
      { appearance: "outline", variant: "warning", class: "[&>svg]:text-warning" },
      { appearance: "outline", variant: "info", class: "[&>svg]:text-info" },
    ],
    defaultVariants: { variant: "default", appearance: "soft", shape: "rounded" },
  },
)

export type AlertVariants = VariantProps<typeof alertVariants>

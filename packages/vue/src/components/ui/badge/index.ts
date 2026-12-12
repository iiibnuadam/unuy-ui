import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Badge } from "./Badge.vue"

export const badgeVariants = cva(
  "inline-flex items-center justify-center border font-medium w-fit whitespace-nowrap shrink-0 gap-1.5 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-3 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        // Figma UNU DS: Solid / Soft / Outlined / White
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-unu-800",
        soft: "border-transparent bg-unu-100 text-unu-900",
        secondary: "border-transparent bg-gray-100 text-gray-800 dark:bg-muted dark:text-foreground",
        outline: "border-border bg-background text-foreground [a&]:hover:bg-muted",
        destructive: "border-transparent bg-destructive text-white [a&]:hover:bg-red-600",
        success: "border-transparent bg-unu-100 text-unu-900 dark:bg-success/15 dark:text-success",
        warning: "border-transparent bg-yellow-100 text-yellow-800 dark:bg-warning/20 dark:text-warning",
        info: "border-transparent bg-blue-100 text-blue-800 dark:bg-info/15 dark:text-info",
      },
      size: {
        sm: "px-1.5 py-px text-[10px] leading-4 [&>svg]:size-2.5",
        default: "px-3 py-1.5 text-xs leading-4 [&>svg]:size-3",
        lg: "px-3 py-2.5 text-xs leading-4 [&>svg]:size-3.5",
      },
      shape: {
        rounded: "rounded-md",
        pill: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "rounded",
    },
  },
)
export type BadgeVariants = VariantProps<typeof badgeVariants>

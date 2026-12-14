import type { ComputedRef, InjectionKey } from "vue"
import { cva } from "class-variance-authority"

export type TabsVariant = "segment" | "underline" | "pills" | "pills-gray" | "text"
export const tabsVariantKey: InjectionKey<ComputedRef<{ variant: TabsVariant, fill?: boolean }>> = Symbol("tabs-variant")

const vertical = "data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch"

export const tabsListVariants = cva(`text-muted-foreground inline-flex w-fit items-center ${vertical}`, {
  variants: {
    variant: {
      "segment": "bg-foreground/6 h-9 justify-center rounded-lg p-0.75",
      "underline": "h-10 gap-1 border-b data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-s",
      "pills": "h-9 gap-1",
      "pills-gray": "h-9 gap-1",
      "text": "h-9 gap-5 data-[orientation=vertical]:gap-3",
    },
  },
  defaultVariants: { variant: "segment" },
})

export const tabsTriggerVariants = cva(
  "focus-visible:ring-ring/50 focus-visible:outline-ring inline-flex items-center justify-center gap-1.5 text-sm font-medium whitespace-nowrap transition-[color,box-shadow,background-color] outline-none focus-visible:ring-3 disabled:pointer-events-none disabled:opacity-50 data-[orientation=vertical]:justify-start [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        "segment": "data-[state=active]:bg-background dark:data-[state=active]:text-foreground dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground h-[calc(100%-1px)] rounded-md border border-transparent px-2 py-1 data-[state=active]:shadow-sm",
        "underline": "hover:text-primary data-[state=active]:text-primary data-[state=active]:after:bg-primary relative h-full px-3 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 data-[orientation=vertical]:h-9 data-[orientation=vertical]:after:inset-x-auto data-[orientation=vertical]:after:inset-y-0 data-[orientation=vertical]:after:-start-px data-[orientation=vertical]:after:h-auto data-[orientation=vertical]:after:w-0.5",
        "pills": "hover:text-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground h-full rounded-lg px-3",
        "pills-gray": "hover:text-foreground data-[state=active]:bg-muted data-[state=active]:text-foreground h-full rounded-lg px-3",
        "text": "hover:text-primary data-[state=active]:text-primary h-full rounded-sm data-[orientation=vertical]:h-auto",
      },
    },
    defaultVariants: { variant: "segment" },
  },
)

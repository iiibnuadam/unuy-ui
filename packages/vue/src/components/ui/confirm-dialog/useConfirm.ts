import type { Component } from "vue"
import type { IllustrationName } from "@/components/ui/illustration"
import { reactive } from "vue"

export interface ConfirmOptions {
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  /** Icon and color: `warning` (yellow ⚠), `destructive` (red, red confirm button). */
  variant?: "default" | "warning" | "destructive"
  /** Replace the variant icon (e.g. FileText for "Simpan draf?"). */
  icon?: Component
  /** Show an illustration instead of the icon, e.g. `success` after saving, `error` when it failed. */
  illustration?: IllustrationName
}

interface ConfirmState extends ConfirmOptions {
  open: boolean
  resolve?: (value: boolean) => void
}

// ponytail: one global dialog; fine because confirmations are user-triggered on the client.
export const confirmState: ConfirmState = reactive({ open: false, title: "" })

/**
 * Promise-based confirmation. Needs <ConfirmDialogProvider /> mounted once (e.g. in app.vue).
 *
 *   const confirm = useConfirm()
 *   if (await confirm({ title: "Hapus data?", variant: "destructive" })) remove()
 */
export function useConfirm(): (options: ConfirmOptions) => Promise<boolean> {
  return options => new Promise<boolean>((resolve) => {
    confirmState.resolve?.(false)
    Object.assign(confirmState, { confirmText: undefined, cancelText: undefined, description: undefined, variant: undefined, icon: undefined, illustration: undefined }, options, { open: true, resolve })
  })
}

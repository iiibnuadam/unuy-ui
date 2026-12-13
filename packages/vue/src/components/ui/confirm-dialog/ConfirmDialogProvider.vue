<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { CircleHelp, Trash2, TriangleAlert } from "@lucide/vue"
import { cn } from "cn"
import { computed } from "vue"
import { Button, buttonVariants } from "@/components/ui/button"
import { Illustration } from "@/components/ui/illustration"
import { confirmState } from "./useConfirm"

const tone = computed(() => ({
  default: { icon: CircleHelp, class: "bg-unu-100 text-unu-700 ring-unu-50 dark:bg-primary/15 dark:ring-primary/5" },
  warning: { icon: TriangleAlert, class: "bg-yellow-100 text-yellow-700 ring-yellow-50 dark:bg-warning/20 dark:ring-warning/5" },
  destructive: { icon: Trash2, class: "bg-red-100 text-red-600 ring-red-50 dark:bg-destructive/15 dark:ring-destructive/5" },
}[confirmState.variant ?? "default"]))

function close(value: boolean) {
  confirmState.resolve?.(value)
  confirmState.resolve = undefined
  confirmState.open = false
}
</script>

<template>
  <AlertDialog :open="confirmState.open" @update:open="(v) => !v && close(false)">
    <AlertDialogContent class="sm:max-w-sm">
      <AlertDialogHeader class="items-center text-center sm:text-center">
        <Illustration v-if="confirmState.illustration" :name="confirmState.illustration" class="mb-1 w-40" />
        <span v-else :class="cn('mb-3 flex size-15.5 items-center justify-center rounded-full ring-4', tone.class)" aria-hidden="true">
          <component :is="confirmState.icon ?? tone.icon" class="size-6" />
        </span>
        <AlertDialogTitle>{{ confirmState.title }}</AlertDialogTitle>
        <AlertDialogDescription v-if="confirmState.description">
          {{ confirmState.description }}
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter class="sm:justify-center">
        <AlertDialogCancel :class="buttonVariants({ variant: 'outline', size: 'sm' })" @click="close(false)">
          {{ confirmState.cancelText ?? "Batal" }}
        </AlertDialogCancel>
        <!-- Not AlertDialogAction: it closes first, and update:open would resolve false before this click runs. -->
        <Button :variant="confirmState.variant === 'destructive' ? 'destructive' : 'default'" size="sm" @click="close(true)">
          {{ confirmState.confirmText ?? "Ya, lanjutkan" }}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>

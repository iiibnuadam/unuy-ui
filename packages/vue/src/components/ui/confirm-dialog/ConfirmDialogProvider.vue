<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { buttonVariants } from "@/components/ui/button"
import { confirmState } from "./useConfirm"

function close(value: boolean) {
  confirmState.resolve?.(value)
  confirmState.resolve = undefined
  confirmState.open = false
}
</script>

<template>
  <AlertDialog :open="confirmState.open" @update:open="(v) => !v && close(false)">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>{{ confirmState.title }}</AlertDialogTitle>
        <AlertDialogDescription v-if="confirmState.description">
          {{ confirmState.description }}
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel @click="close(false)">
          {{ confirmState.cancelText ?? "Batal" }}
        </AlertDialogCancel>
        <AlertDialogAction
          :class="buttonVariants({ variant: confirmState.variant === 'destructive' ? 'destructive' : 'default' })"
          @click="close(true)"
        >
          {{ confirmState.confirmText ?? "Ya, lanjutkan" }}
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>

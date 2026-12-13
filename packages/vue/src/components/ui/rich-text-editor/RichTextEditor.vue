<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { Bold, Heading2, Italic, Link, List, ListOrdered, Quote, Redo, Strikethrough, Undo } from "@lucide/vue"
import Placeholder from "@tiptap/extension-placeholder"
import StarterKit from "@tiptap/starter-kit"
// Namespace import: DynamicForm lazy-loads this file, and named imports break the build of apps without TipTap installed.
import * as TiptapVue from "@tiptap/vue-3"
import { cn } from "cn"
import { watch } from "vue"
import { Toggle } from "@/components/ui/toggle"

const props = withDefaults(defineProps<{
  placeholder?: string
  disabled?: boolean
  class?: HTMLAttributes["class"]
}>(), { placeholder: "Tulis sesuatu..." })

/** HTML string. */
const model = defineModel<string>({ default: "" })

const editor = TiptapVue.useEditor({
  content: model.value,
  editable: !props.disabled,
  extensions: [StarterKit, Placeholder.configure({ placeholder: props.placeholder })],
  editorProps: { attributes: { class: "prose-unu min-h-32 px-3 py-2 outline-none" } },
  onUpdate: ({ editor }) => { model.value = editor.isEmpty ? "" : editor.getHTML() },
})

watch(model, (v) => {
  if (editor.value && v !== editor.value.getHTML()) editor.value.commands.setContent(v, { emitUpdate: false })
})
watch(() => props.disabled, d => editor.value?.setEditable(!d))

function setLink() {
  const url = window.prompt("URL", editor.value?.getAttributes("link").href ?? "")
  if (url === null) return
  const chain = editor.value?.chain().focus().extendMarkRange("link")
  url ? chain?.setLink({ href: url }).run() : chain?.unsetLink().run()
}
</script>

<template>
  <div
    data-slot="rich-text-editor"
    :class="cn('border-input bg-background focus-within:border-ring focus-within:ring-ring/50 overflow-hidden rounded-lg border shadow-xs focus-within:ring-3', disabled && 'opacity-50', props.class)"
  >
    <div v-if="editor" class="bg-muted/50 flex flex-wrap items-center gap-0.5 border-b p-1" role="toolbar" aria-label="Format teks">
      <Toggle size="sm" aria-label="Judul" :model-value="editor.isActive('heading', { level: 2 })" @update:model-value="editor.chain().focus().toggleHeading({ level: 2 }).run()"><Heading2 /></Toggle>
      <Toggle size="sm" aria-label="Tebal" :model-value="editor.isActive('bold')" @update:model-value="editor.chain().focus().toggleBold().run()"><Bold /></Toggle>
      <Toggle size="sm" aria-label="Miring" :model-value="editor.isActive('italic')" @update:model-value="editor.chain().focus().toggleItalic().run()"><Italic /></Toggle>
      <Toggle size="sm" aria-label="Coret" :model-value="editor.isActive('strike')" @update:model-value="editor.chain().focus().toggleStrike().run()"><Strikethrough /></Toggle>
      <Toggle size="sm" aria-label="Tautan" :model-value="editor.isActive('link')" @update:model-value="setLink"><Link /></Toggle>
      <Toggle size="sm" aria-label="Daftar" :model-value="editor.isActive('bulletList')" @update:model-value="editor.chain().focus().toggleBulletList().run()"><List /></Toggle>
      <Toggle size="sm" aria-label="Daftar bernomor" :model-value="editor.isActive('orderedList')" @update:model-value="editor.chain().focus().toggleOrderedList().run()"><ListOrdered /></Toggle>
      <Toggle size="sm" aria-label="Kutipan" :model-value="editor.isActive('blockquote')" @update:model-value="editor.chain().focus().toggleBlockquote().run()"><Quote /></Toggle>
      <span class="bg-border mx-1 h-5 w-px" />
      <Toggle size="sm" aria-label="Urungkan" :model-value="false" @update:model-value="editor.chain().focus().undo().run()"><Undo /></Toggle>
      <Toggle size="sm" aria-label="Ulangi" :model-value="false" @update:model-value="editor.chain().focus().redo().run()"><Redo /></Toggle>
    </div>
    <TiptapVue.EditorContent :editor="editor" class="text-sm [&_.is-editor-empty:first-child::before]:text-muted-foreground [&_.is-editor-empty:first-child::before]:pointer-events-none [&_.is-editor-empty:first-child::before]:float-left [&_.is-editor-empty:first-child::before]:h-0 [&_.is-editor-empty:first-child::before]:content-[attr(data-placeholder)] [&_h2]:text-lg [&_h2]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_blockquote]:border-l-2 [&_blockquote]:pl-3 [&_a]:text-primary [&_a]:underline" />
  </div>
</template>

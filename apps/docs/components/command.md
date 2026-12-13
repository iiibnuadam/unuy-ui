<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Command

A searchable list of commands. A ready-made ⌘K palette: [`CommandPalette`](./command-palette).

<Demo>
<UiCommand class="w-full max-w-md rounded-lg border shadow-xs">
  <UiCommandInput placeholder="Ketik perintah..." />
  <UiCommandList>
    <UiCommandEmpty>Tidak ada hasil.</UiCommandEmpty>
    <UiCommandGroup heading="Menu">
      <UiCommandItem value="dashboard">Dashboard</UiCommandItem>
      <UiCommandItem value="mahasiswa">Data Mahasiswa</UiCommandItem>
    </UiCommandGroup>
    <UiCommandSeparator />
    <UiCommandGroup heading="Akun">
      <UiCommandItem value="profil">Profil<UiCommandShortcut>⌘P</UiCommandShortcut></UiCommandItem>
    </UiCommandGroup>
  </UiCommandList>
</UiCommand>
</Demo>

```vue
<UiCommand class="w-full max-w-md rounded-lg border shadow-xs">
  <UiCommandInput placeholder="Ketik perintah..." />
  <UiCommandList>
    <UiCommandEmpty>Tidak ada hasil.</UiCommandEmpty>
    <UiCommandGroup heading="Menu">
      <UiCommandItem value="dashboard">Dashboard</UiCommandItem>
      <UiCommandItem value="mahasiswa">Data Mahasiswa</UiCommandItem>
    </UiCommandGroup>
    <UiCommandSeparator />
    <UiCommandGroup heading="Akun">
      <UiCommandItem value="profil">Profil<UiCommandShortcut>⌘P</UiCommandShortcut></UiCommandItem>
    </UiCommandGroup>
  </UiCommandList>
</UiCommand>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from '@unuy/vue/command'
```

Components: `UiCommand`, `UiCommandDialog`, `UiCommandEmpty`, `UiCommandGroup`, `UiCommandInput`, `UiCommandItem`, `UiCommandList`, `UiCommandSeparator`, `UiCommandShortcut`

The full API (props, events, slots) is the same as [shadcn-vue Command](https://www.shadcn-vue.com/docs/components/command); styles already use the UNU tokens.

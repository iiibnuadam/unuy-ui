<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Command

Daftar perintah yang bisa dicari. Palet ⌘K siap pakai: [`CommandPalette`](./command-palette).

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from '@unuy/vue/command'
```

Komponen: `UiCommand`, `UiCommandDialog`, `UiCommandEmpty`, `UiCommandGroup`, `UiCommandInput`, `UiCommandItem`, `UiCommandList`, `UiCommandSeparator`, `UiCommandShortcut`

API lengkap (props, events, slots) sama dengan [shadcn-vue Command](https://www.shadcn-vue.com/docs/components/command); style sudah memakai token UNU.

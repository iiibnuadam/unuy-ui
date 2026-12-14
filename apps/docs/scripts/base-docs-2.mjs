// Continuation of base-docs.mjs (same format).

export default {
  'marker': {
    d: 'Penanda di tengah aliran konten, misalnya pemisah tanggal di chat atau label "Pesan baru".',
    s: `import { Sparkles } from '@lucide/vue'`,
    demo: `<div class="w-full max-w-md space-y-4">
  <UiMarker variant="separator"><UiMarkerContent>Hari ini</UiMarkerContent></UiMarker>
  <UiMarker><UiMarkerIcon><Sparkles /></UiMarkerIcon><UiMarkerContent>Ringkasan dibuat otomatis</UiMarkerContent></UiMarker>
  <UiMarker variant="border"><UiMarkerContent>Riwayat</UiMarkerContent></UiMarker>
</div>`,
  },
  'menubar': {
    d: 'Bilah menu ala aplikasi desktop.',
    demo: `<UiMenubar>
  <UiMenubarMenu>
    <UiMenubarTrigger>Berkas</UiMenubarTrigger>
    <UiMenubarContent>
      <UiMenubarItem>Baru<UiMenubarShortcut>⌘N</UiMenubarShortcut></UiMenubarItem>
      <UiMenubarItem>Buka</UiMenubarItem>
      <UiMenubarSeparator />
      <UiMenubarItem>Ekspor ke Excel</UiMenubarItem>
    </UiMenubarContent>
  </UiMenubarMenu>
  <UiMenubarMenu>
    <UiMenubarTrigger>Tampilan</UiMenubarTrigger>
    <UiMenubarContent>
      <UiMenubarCheckboxItem :model-value="true">Tampilkan kolom NIM</UiMenubarCheckboxItem>
      <UiMenubarCheckboxItem>Mode ringkas</UiMenubarCheckboxItem>
    </UiMenubarContent>
  </UiMenubarMenu>
</UiMenubar>`,
  },
  'message': {
    d: 'Pesan chat lengkap dengan avatar, header, isi, dan footer. Isi biasanya `Bubble`.',
    demo: `<UiMessageGroup class="w-full max-w-md">
  <UiMessage>
    <UiMessageAvatar><UiAvatar class="size-8"><UiAvatarFallback>CS</UiAvatarFallback></UiAvatar></UiMessageAvatar>
    <UiMessageContent>
      <UiMessageHeader>Layanan Akademik</UiMessageHeader>
      <UiBubble variant="muted"><UiBubbleContent>Ada yang bisa kami bantu?</UiBubbleContent></UiBubble>
      <UiMessageFooter>09.12</UiMessageFooter>
    </UiMessageContent>
  </UiMessage>
  <UiMessage align="end">
    <UiMessageContent>
      <UiBubble><UiBubbleContent>Saya mau tanya soal cuti akademik.</UiBubbleContent></UiBubble>
      <UiMessageFooter>09.13</UiMessageFooter>
    </UiMessageContent>
  </UiMessage>
</UiMessageGroup>`,
  },
  'message-scroller': {
    d: 'Area pesan yang otomatis menempel ke bawah saat pesan baru masuk, dengan tombol "ke pesan terbaru". Dipakai oleh [`ChatWidget`](./chat-widget).',
    s: `const messages = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  mine: i % 3 === 1,
  text: i % 3 === 1 ? 'Baik, terima kasih infonya.' : \`Pesan ke-\${i + 1}: jadwal bimbingan dipindah ke Kamis pukul 13.00.\`,
}))`,
    demo: `<UiMessageScrollerProvider>
  <UiMessageScroller class="h-80 w-full max-w-md rounded-lg border">
    <UiMessageScrollerViewport>
      <UiMessageScrollerContent>
        <UiMessageScrollerItem v-for="m in messages" :key="m.id">
          <UiMessage :align="m.mine ? 'end' : 'start'">
            <UiMessageContent><UiBubble><UiBubbleContent>{{ m.text }}</UiBubbleContent></UiBubble></UiMessageContent>
          </UiMessage>
        </UiMessageScrollerItem>
      </UiMessageScrollerContent>
    </UiMessageScrollerViewport>
    <UiMessageScrollerButton />
  </UiMessageScroller>
</UiMessageScrollerProvider>`,
  },
  'native-select': {
    d: '`<select>` bawaan browser dengan gaya UNU.',
    note: '::: warning Tidak dipakai di UNUY\nDropdown bawaan browser tidak bisa mengikuti token (daftar opsinya digambar browser). Pakai [`Select`](./select) untuk pilihan biasa, [`Combobox`](./combobox) kalau opsinya banyak dan perlu dicari. Komponen ini hanya disimpan supaya kode lama tetap jalan.\n:::',
    demo: `<UiNativeSelect class="w-64">
  <UiNativeSelectOption value="">Pilih semester</UiNativeSelectOption>
  <UiNativeSelectOptGroup label="2025/2026">
    <UiNativeSelectOption value="20251">Ganjil</UiNativeSelectOption>
    <UiNativeSelectOption value="20252">Genap</UiNativeSelectOption>
  </UiNativeSelectOptGroup>
</UiNativeSelect>`,
  },
  'navigation-menu': {
    d: 'Navigasi situs dengan submenu (mega menu).',
    demo: `<UiNavigationMenu>
  <UiNavigationMenuList>
    <UiNavigationMenuItem>
      <UiNavigationMenuTrigger>Akademik</UiNavigationMenuTrigger>
      <UiNavigationMenuContent>
        <ul class="grid w-72 gap-1 p-2">
          <li><UiNavigationMenuLink href="#">Kalender akademik</UiNavigationMenuLink></li>
          <li><UiNavigationMenuLink href="#">Program studi</UiNavigationMenuLink></li>
        </ul>
      </UiNavigationMenuContent>
    </UiNavigationMenuItem>
    <UiNavigationMenuItem><UiNavigationMenuLink href="#">Berita</UiNavigationMenuLink></UiNavigationMenuItem>
  </UiNavigationMenuList>
</UiNavigationMenu>`,
  },
  'number-field': {
    d: 'Input angka dengan tombol tambah/kurang dan format lokal.',
    s: `import { ref } from 'vue'
const sks = ref(20)`,
    demo: `<UiNumberField v-model="sks" :min="0" :max="24" class="w-40">
  <UiLabel>Jumlah SKS</UiLabel>
  <UiNumberFieldContent>
    <UiNumberFieldDecrement />
    <UiNumberFieldInput />
    <UiNumberFieldIncrement />
  </UiNumberFieldContent>
</UiNumberField>`,
  },
  'pagination': {
    d: 'Navigasi halaman. `DataTable` sudah memakainya; pakai langsung hanya untuk daftar non-tabel.',
    s: `import { ref } from 'vue'
const page = ref(2)`,
    demo: `<UiPagination v-slot="{ page: current }" v-model:page="page" :total="120" :items-per-page="10" :sibling-count="1" show-edges>
  <UiPaginationContent v-slot="{ items }">
    <UiPaginationPrevious />
    <template v-for="(item, i) in items" :key="i">
      <UiPaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === current">{{ item.value }}</UiPaginationItem>
      <UiPaginationEllipsis v-else :index="i" />
    </template>
    <UiPaginationNext />
  </UiPaginationContent>
</UiPagination>`,
  },
  'pin-input': {
    d: 'Kotak PIN per digit (nilai `number[]` jika `type="number"`). Dipakai di [`OtpForm`](/blocks/auth).',
    demo: `<UiPinInput id="pin" placeholder="○" type="number">
  <UiPinInputGroup>
    <UiPinInputSlot v-for="(_, i) in 4" :key="i" :index="i" />
  </UiPinInputGroup>
</UiPinInput>`,
  },
  'popover': {
    d: 'Panel kecil yang muncul di dekat tombol. Bisa berisi form singkat.',
    center: true,
    demo: `<UiPopover>
  <UiPopoverTrigger as-child><UiButton variant="outline">Atur kuota</UiButton></UiPopoverTrigger>
  <UiPopoverContent class="w-72">
    <div class="grid gap-3">
      <p class="text-sm font-medium">Kuota kelas</p>
      <div class="grid gap-2"><UiLabel for="kuota">Maksimal mahasiswa</UiLabel><UiInput id="kuota" type="number" model-value="40" /></div>
    </div>
  </UiPopoverContent>
</UiPopover>`,
  },
  'progress': {
    d: 'Bilah progres.',
    demo: `<div class="w-full max-w-sm space-y-2">
  <div class="flex justify-between text-sm"><span>Kelengkapan berkas</span><span class="text-muted-foreground">66%</span></div>
  <UiProgress :model-value="66" />
</div>`,
  },
  'questionnaire': {
    d: 'Kuesioner bertahap (satu pertanyaan per langkah) dengan validasi, pilihan, dan navigasi. Cocok untuk survei kepuasan atau EDOM.',
    s: `import { toast } from '@unuy/vue'
const onSubmit = () => toast.success('Terima kasih, jawaban terkirim')
const items = [
  { name: 'puas', required: true },
  { name: 'saran' },
]`,
    demo: `<UiQuestionnaire :items="items" class="w-full max-w-lg" @submit="onSubmit">
  <UiQuestionnaireProgress />
  <UiQuestionnaireItem name="puas" required>
    <UiQuestionnaireTitle>Seberapa puas dengan layanan akademik?</UiQuestionnaireTitle>
    <UiQuestionnaireChoices>
      <UiQuestionnaireChoice value="1">Kurang</UiQuestionnaireChoice>
      <UiQuestionnaireChoice value="2">Cukup</UiQuestionnaireChoice>
      <UiQuestionnaireChoice value="3">Puas</UiQuestionnaireChoice>
    </UiQuestionnaireChoices>
    <UiQuestionnaireError />
  </UiQuestionnaireItem>
  <UiQuestionnaireItem name="saran">
    <UiQuestionnaireTitle>Saran perbaikan</UiQuestionnaireTitle>
    <UiQuestionnaireInput placeholder="Tulis saran..." />
  </UiQuestionnaireItem>
  <UiQuestionnaireActions>
    <UiQuestionnairePrevious>Kembali</UiQuestionnairePrevious>
    <UiQuestionnaireNext>Lanjut</UiQuestionnaireNext>
    <UiQuestionnaireSubmit>Kirim</UiQuestionnaireSubmit>
  </UiQuestionnaireActions>
</UiQuestionnaire>
<UiToaster rich-colors />`,
    note: 'Untuk form biasa (semua field sekaligus) pakai [`DynamicForm`](./dynamic-form).',
  },
  'radio-group': {
    d: 'Pilih satu dari sedikit opsi yang semuanya terlihat.',
    demo: `<UiRadioGroup default-value="reguler" class="gap-3">
  <div class="flex items-center gap-2"><UiRadioGroupItem id="r1" value="reguler" /><UiLabel for="r1">Kelas reguler</UiLabel></div>
  <div class="flex items-center gap-2"><UiRadioGroupItem id="r2" value="karyawan" /><UiLabel for="r2">Kelas karyawan</UiLabel></div>
  <div class="flex items-center gap-2"><UiRadioGroupItem id="r3" value="daring" /><UiLabel for="r3">Kelas daring</UiLabel></div>
</UiRadioGroup>`,
  },
  'range-calendar': {
    d: 'Kalender untuk memilih rentang tanggal (mis. periode KRS).',
    center: true,
    demo: `<UiRangeCalendar locale="id-ID" class="rounded-lg border" />`,
  },
  'resizable': {
    d: 'Panel yang ukurannya bisa digeser.',
    demo: `<UiResizablePanelGroup direction="horizontal" class="min-h-40 w-full max-w-lg rounded-lg border">
  <UiResizablePanel :default-size="35"><div class="flex h-full items-center justify-center p-4 text-sm">Daftar</div></UiResizablePanel>
  <UiResizableHandle with-handle />
  <UiResizablePanel :default-size="65"><div class="flex h-full items-center justify-center p-4 text-sm">Detail</div></UiResizablePanel>
</UiResizablePanelGroup>`,
  },
  'scroll-area': {
    d: 'Area scroll dengan scrollbar yang konsisten di semua browser.',
    demo: `<UiScrollArea class="h-48 w-56 rounded-md border">
  <div class="p-4">
    <p class="mb-3 text-sm font-medium">Mata kuliah</p>
    <p v-for="n in 20" :key="n" class="border-b py-1.5 text-sm">Mata kuliah {{ n }}</p>
  </div>
</UiScrollArea>`,
  },
  'select': {
    d: 'Dropdown pilihan tunggal. Dengan pencarian: [`Combobox`](./combobox); banyak pilihan: [`MultiSelect`](./multi-select).',
    demo: `<UiSelect>
  <UiSelectTrigger class="w-64"><UiSelectValue placeholder="Pilih fakultas" /></UiSelectTrigger>
  <UiSelectContent>
    <UiSelectGroup>
      <UiSelectLabel>Fakultas</UiSelectLabel>
      <UiSelectItem value="ft">Teknologi</UiSelectItem>
      <UiSelectItem value="feb">Ekonomi & Bisnis</UiSelectItem>
      <UiSelectItem value="fk">Kesehatan</UiSelectItem>
    </UiSelectGroup>
  </UiSelectContent>
</UiSelect>`,
  },
  'separator': {
    d: 'Garis pemisah horizontal atau vertikal.',
    demo: `<div class="w-full max-w-sm">
  <p class="text-sm font-medium">UNUY UI</p>
  <p class="text-muted-foreground text-sm">Design system UNU Yogyakarta</p>
  <UiSeparator class="my-4" />
  <div class="flex h-5 items-center gap-4 text-sm">Docs<UiSeparator orientation="vertical" />Komponen<UiSeparator orientation="vertical" />Blocks</div>
</div>`,
  },
  'sheet': {
    d: 'Panel samping. Standar untuk form tambah/ubah data yang panjang.',
    center: true,
    demo: `<UiSheet>
  <UiSheetTrigger as-child><UiButton>Tambah mahasiswa</UiButton></UiSheetTrigger>
  <UiSheetContent class="sm:max-w-md">
    <UiSheetHeader>
      <UiSheetTitle>Tambah mahasiswa</UiSheetTitle>
      <UiSheetDescription>Lengkapi data lalu simpan.</UiSheetDescription>
    </UiSheetHeader>
    <div class="grid gap-4 px-4"><div class="grid gap-2"><UiLabel for="s-nim">NIM</UiLabel><UiInput id="s-nim" /></div></div>
    <UiSheetFooter><UiButton>Simpan</UiButton><UiSheetClose as-child><UiButton variant="outline">Batal</UiButton></UiSheetClose></UiSheetFooter>
  </UiSheetContent>
</UiSheet>`,
    note: '`side`: `right` (default), `left`, `top`, `bottom`.',
  },
  'sidebar': {
    d: 'Primitif sidebar (collapsible, mobile sheet, rail). Untuk layout aplikasi lengkap pakai block [`AppShell`](/blocks/app-shell) yang sudah menyusunnya.',
    s: `import { ChevronDown, GraduationCap, Home, Settings } from '@lucide/vue'`,
    note: 'Sub-menu (`UiSidebarMenuSub` > `UiSidebarMenuSubItem` > `UiSidebarMenuSubButton`) otomatis tampil sebagai tree: garis di bawah ikon induk dan titik per item, hijau di item aktif (`is-active`). Demo memakai `collapsible="none"` supaya muat di kotak. Di aplikasi pakai `collapsible="icon"` (bisa diciutkan ke ikon, `<UiSidebarRail />` untuk drag) atau `"offcanvas"`.',
    demo: `<UiSidebarProvider class="min-h-0 h-[26rem] overflow-hidden rounded-lg border">
  <UiSidebar collapsible="none" class="border-r">
    <UiSidebarHeader>SIAKAD</UiSidebarHeader>
    <UiSidebarContent>
      <UiSidebarGroup>
        <UiSidebarGroupLabel>Menu</UiSidebarGroupLabel>
        <UiSidebarMenu>
          <UiSidebarMenuItem><UiSidebarMenuButton is-active><Home /> Dashboard</UiSidebarMenuButton></UiSidebarMenuItem>
          <UiSidebarMenuItem>
            <UiSidebarMenuButton><GraduationCap /> Akademik <ChevronDown class="ml-auto" /></UiSidebarMenuButton>
            <UiSidebarMenuSub>
              <UiSidebarMenuSubItem><UiSidebarMenuSubButton href="#" is-active><span>Mahasiswa</span></UiSidebarMenuSubButton></UiSidebarMenuSubItem>
              <UiSidebarMenuSubItem><UiSidebarMenuSubButton href="#"><span>Dosen</span></UiSidebarMenuSubButton></UiSidebarMenuSubItem>
              <UiSidebarMenuSubItem><UiSidebarMenuSubButton href="#"><span>Mata Kuliah</span></UiSidebarMenuSubButton></UiSidebarMenuSubItem>
              <UiSidebarMenuSubItem><UiSidebarMenuSubButton href="#"><span>Jadwal Kuliah</span></UiSidebarMenuSubButton></UiSidebarMenuSubItem>
            </UiSidebarMenuSub>
          </UiSidebarMenuItem>
          <UiSidebarMenuItem><UiSidebarMenuButton><Settings /> Pengaturan</UiSidebarMenuButton></UiSidebarMenuItem>
        </UiSidebarMenu>
      </UiSidebarGroup>
    </UiSidebarContent>
  </UiSidebar>
  <UiSidebarInset>
    <header class="flex h-14 items-center border-b px-4"><UiSidebarTrigger /></header>
    <main class="text-muted-foreground p-4 text-sm">Konten halaman</main>
  </UiSidebarInset>
</UiSidebarProvider>`,
  },
  'skeleton': {
    d: 'Placeholder saat data dimuat.',
    demo: `<div class="flex items-center gap-4">
  <UiSkeleton class="size-12 rounded-full" />
  <div class="space-y-2"><UiSkeleton class="h-4 w-56" /><UiSkeleton class="h-4 w-40" /></div>
</div>`,
  },
  'slider': {
    d: 'Penggeser nilai atau rentang.',
    s: `import { ref } from 'vue'
const ipk = ref([2.75, 4])`,
    demo: `<div class="w-full max-w-sm space-y-3">
  <p class="text-sm">IPK {{ ipk[0] }} – {{ ipk[1] }}</p>
  <UiSlider v-model="ipk" :min="0" :max="4" :step="0.05" />
</div>`,
  },
  'sonner': {
    d: 'Notifikasi toast (vue-sonner). Pasang `<UiToaster />` sekali di `app.vue`, lalu panggil `toast()` di mana saja.',
    center: true,
    s: `import { toast } from '@unuy/vue'`,
    demo: `<UiButton variant="outline" @click="toast.success('Data berhasil disimpan')">Sukses</UiButton>
<UiButton variant="outline" @click="toast.error('Gagal menyimpan', { description: 'Periksa koneksi internet.' })">Error</UiButton>
<UiButton variant="outline" @click="toast('Pengumuman baru', { action: { label: 'Lihat', onClick: () => {} } })">Dengan aksi</UiButton>
<UiToaster rich-colors />`,
    note: 'Nuxt: `import { toast } from \'@unuy/vue/sonner\'` atau auto-import `toast`. Bungkus `<UiToaster />` dengan `<ClientOnly>`.',
  },
  'spinner': {
    d: 'Indikator loading. Tombol sudah punya prop `loading` sendiri.',
    center: true,
    demo: `<UiSpinner />
<UiSpinner class="text-primary size-6" />
<UiButton disabled><UiSpinner /> Memuat</UiButton>`,
  },
  'stepper': {
    d: 'Langkah-langkah proses (mis. pendaftaran PMB).',
    s: `const steps = [{ step: 1, title: 'Biodata' }, { step: 2, title: 'Berkas' }, { step: 3, title: 'Pembayaran' }]`,
    demo: `<UiStepper :default-value="2" class="flex w-full max-w-lg items-start gap-2">
  <UiStepperItem v-for="s in steps" :key="s.step" :step="s.step" class="relative flex flex-1 flex-col items-center gap-2">
    <UiStepperTrigger class="flex flex-col items-center gap-2">
      <UiStepperIndicator>{{ s.step }}</UiStepperIndicator>
      <UiStepperTitle>{{ s.title }}</UiStepperTitle>
    </UiStepperTrigger>
    <UiStepperSeparator v-if="s.step !== steps.length" class="absolute top-4 right-[calc(-50%+20px)] left-[calc(50%+20px)]" />
  </UiStepperItem>
</UiStepper>`,
  },
  'switch': {
    d: 'Saklar on/off untuk pengaturan yang langsung berlaku. Ukuran default 44×24 (Preline); `size="sm"` untuk versi kecil; `icons` menampilkan ✕/✓ di dalam saklar.',
    demo: `<div class="grid gap-4">
  <div class="flex items-center gap-2"><UiSwitch id="sw" default-value /><UiLabel for="sw">Tampilkan nilai ke mahasiswa</UiLabel></div>
  <div class="flex items-center gap-2"><UiSwitch id="sw2" default-value icons /><UiLabel for="sw2">HTTPS Redirect</UiLabel></div>
  <div class="flex items-center gap-2"><UiSwitch id="sw3" size="sm" /><UiLabel for="sw3">Mode ringkas</UiLabel></div>
</div>`,
    note: 'Untuk halaman pengaturan berisi banyak saklar pakai block [Settings](/blocks/settings).',
  },
  'table': {
    d: 'Tabel HTML bergaya. Untuk data dengan sorting, pagination, freeze kolom, dan pilih baris pakai [`DataTable`](./data-table).',
    demo: `<div class="bg-card w-full max-w-2xl overflow-hidden rounded-xl border shadow-2xs">
  <UiTable>
    <UiTableHeader>
      <UiTableRow><UiTableHead>Kode</UiTableHead><UiTableHead>Mata kuliah</UiTableHead><UiTableHead>SKS</UiTableHead><UiTableHead class="text-right">Nilai</UiTableHead></UiTableRow>
    </UiTableHeader>
    <UiTableBody>
      <UiTableRow><UiTableCell class="text-primary font-mono font-semibold">IF101</UiTableCell><UiTableCell>Algoritma dan Pemrograman</UiTableCell><UiTableCell>3</UiTableCell><UiTableCell class="text-right"><UiBadge variant="success" size="sm">A</UiBadge></UiTableCell></UiTableRow>
      <UiTableRow><UiTableCell class="text-primary font-mono font-semibold">IF102</UiTableCell><UiTableCell>Basis Data</UiTableCell><UiTableCell>3</UiTableCell><UiTableCell class="text-right"><UiBadge variant="info" size="sm">B+</UiBadge></UiTableCell></UiTableRow>
      <UiTableRow><UiTableCell class="text-primary font-mono font-semibold">IF103</UiTableCell><UiTableCell>Struktur Data</UiTableCell><UiTableCell>2</UiTableCell><UiTableCell class="text-right"><UiBadge variant="warning" size="sm">B</UiBadge></UiTableCell></UiTableRow>
    </UiTableBody>
    <UiTableFooter>
      <UiTableRow><UiTableCell colspan="3">IPS</UiTableCell><UiTableCell class="text-right">3,65</UiTableCell></UiTableRow>
    </UiTableFooter>
  </UiTable>
</div>`,
    note: 'Tabel tidak punya bingkai sendiri supaya bisa diletakkan di dalam `Card`. Di halaman, bungkus dengan `bg-card overflow-hidden rounded-xl border` seperti contoh (gaya yang sama dengan `DataTable`). Header sudah berlatar `bg-muted` dengan nama kolom huruf besar. Halaman tabel lengkap dengan kotak status dan filter: block [Table](/blocks/table).',
  },
  'tags-input': {
    d: 'Input banyak nilai bebas (tag). Untuk pilihan dari daftar pakai [`MultiSelect`](./multi-select).',
    s: `import { ref } from 'vue'
const tags = ref(['vue', 'nuxt'])`,
    demo: `<UiTagsInput v-model="tags" class="w-full max-w-sm">
  <UiTagsInputItem v-for="t in tags" :key="t" :value="t"><UiTagsInputItemText /><UiTagsInputItemDelete /></UiTagsInputItem>
  <UiTagsInputInput placeholder="Tambah keahlian..." />
</UiTagsInput>`,
  },
  'textarea': {
    d: 'Input teks multi-baris. Tinggi mengikuti isi (`field-sizing: content`).',
    demo: `<div class="grid w-full max-w-md gap-2"><UiLabel for="ta">Catatan</UiLabel><UiTextarea id="ta" placeholder="Tulis catatan untuk dosen wali..." /></div>`,
    note: 'Teks berformat: [`RichTextEditor`](./rich-text-editor).',
  },
  'toggle': {
    d: 'Tombol dua keadaan (on/off).',
    center: true,
    s: `import { Bold, Italic } from '@lucide/vue'`,
    demo: `<UiToggle aria-label="Tebal"><Bold /></UiToggle>
<UiToggle variant="outline" aria-label="Miring"><Italic /></UiToggle>`,
  },
  'toggle-group': {
    d: 'Sekumpulan toggle; `type="single"` untuk pilih satu (mis. tampilan tabel/kartu).',
    center: true,
    s: `import { LayoutGrid, List } from '@lucide/vue'`,
    demo: `<UiToggleGroup type="single" default-value="list" variant="outline">
  <UiToggleGroupItem value="list" aria-label="Daftar"><List /></UiToggleGroupItem>
  <UiToggleGroupItem value="grid" aria-label="Kartu"><LayoutGrid /></UiToggleGroupItem>
</UiToggleGroup>`,
  },
  'tooltip': {
    d: 'Keterangan singkat saat hover/fokus. Wajib untuk tombol ikon.',
    center: true,
    s: `import { Pencil } from '@lucide/vue'`,
    demo: `<UiTooltipProvider>
  <UiTooltip>
    <UiTooltipTrigger as-child><UiButton variant="outline" size="icon" aria-label="Ubah"><Pencil /></UiButton></UiTooltipTrigger>
    <UiTooltipContent>Ubah data</UiTooltipContent>
  </UiTooltip>
</UiTooltipProvider>`,
    note: 'Pasang `TooltipProvider` sekali di root aplikasi (AppShell sudah memasangnya).',
  },
  'trace': {
    d: 'Jejak langkah proses (mis. langkah agent AI atau riwayat status pengajuan).',
    demo: `<UiTrace class="w-full max-w-md">
  <UiTraceLine>
    <UiTraceTitle>Pengajuan dikirim</UiTraceTitle>
    <UiTraceDescription>Senin, 09.12</UiTraceDescription>
  </UiTraceLine>
  <UiTraceLine status="running">
    <UiTraceTitle>Diverifikasi oleh BAAK</UiTraceTitle>
    <UiTraceDescription>Sedang diproses</UiTraceDescription>
  </UiTraceLine>
  <UiTraceLine status="pending">
    <UiTraceTitle>Disetujui</UiTraceTitle>
  </UiTraceLine>
</UiTrace>`,
  },
}

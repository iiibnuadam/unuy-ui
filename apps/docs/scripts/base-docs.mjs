// Docs for the shadcn-vue based components. gen-docs.mjs turns each entry into
// components/<name>.md: description, live demo, the same markup as code, import line.
// d: description · s: <script setup> body · demo: template (no blank lines) · note: markdown after the code
// center: center the demo · live: false → code only (needs an optional peer the docs don't install)

export default {
  'accordion': {
    d: 'Daftar yang bisa dibuka-tutup. Cocok untuk FAQ dan pengaturan yang jarang dipakai.',
    demo: `<UiAccordion type="single" collapsible default-value="a" class="w-full max-w-lg">
  <UiAccordionItem value="a">
    <UiAccordionTrigger>Kapan pendaftaran dibuka?</UiAccordionTrigger>
    <UiAccordionContent>Gelombang 1 dibuka 1 Januari sampai 31 Maret.</UiAccordionContent>
  </UiAccordionItem>
  <UiAccordionItem value="b">
    <UiAccordionTrigger>Apakah ada beasiswa?</UiAccordionTrigger>
    <UiAccordionContent>Ada: beasiswa prestasi, KIP Kuliah, dan beasiswa yayasan.</UiAccordionContent>
  </UiAccordionItem>
</UiAccordion>`,
    note: '`type="multiple"` untuk membuka beberapa item sekaligus.',
  },
  'alert-dialog': {
    d: 'Dialog konfirmasi yang wajib dijawab. Untuk konfirmasi hapus yang dipanggil dari kode, pakai [`useConfirm`](./confirm-dialog).',
    center: true,
    demo: `<UiAlertDialog>
  <UiAlertDialogTrigger as-child><UiButton variant="destructive">Hapus data</UiButton></UiAlertDialogTrigger>
  <UiAlertDialogContent>
    <UiAlertDialogHeader>
      <UiAlertDialogTitle>Hapus mahasiswa ini?</UiAlertDialogTitle>
      <UiAlertDialogDescription>Data yang dihapus tidak bisa dikembalikan.</UiAlertDialogDescription>
    </UiAlertDialogHeader>
    <UiAlertDialogFooter>
      <UiAlertDialogCancel>Batal</UiAlertDialogCancel>
      <UiAlertDialogAction>Hapus</UiAlertDialogAction>
    </UiAlertDialogFooter>
  </UiAlertDialogContent>
</UiAlertDialog>`,
  },
  'aspect-ratio': {
    d: 'Menjaga rasio gambar atau video.',
    demo: `<div class="w-80">
  <UiAspectRatio :ratio="16 / 9" class="bg-muted overflow-hidden rounded-lg">
    <img src="https://images.unsplash.com/photo-1627556704302-624286467c65?w=800" alt="Kampus" class="size-full object-cover">
  </UiAspectRatio>
</div>`,
  },
  'attachment': {
    d: 'Kartu lampiran file dengan status unggah (`idle`, `uploading`, `processing`, `error`, `done`).',
    s: `import { FileText, X } from '@lucide/vue'`,
    demo: `<UiAttachmentGroup>
  <UiAttachment>
    <UiAttachmentMedia variant="icon"><FileText /></UiAttachmentMedia>
    <UiAttachmentContent>
      <UiAttachmentTitle>KRS-2025-ganjil.pdf</UiAttachmentTitle>
      <UiAttachmentDescription>240 KB</UiAttachmentDescription>
    </UiAttachmentContent>
    <UiAttachmentActions><UiAttachmentAction aria-label="Hapus"><X /></UiAttachmentAction></UiAttachmentActions>
  </UiAttachment>
  <UiAttachment state="error">
    <UiAttachmentMedia variant="icon"><FileText /></UiAttachmentMedia>
    <UiAttachmentContent>
      <UiAttachmentTitle>transkrip.pdf</UiAttachmentTitle>
      <UiAttachmentDescription>Gagal diunggah</UiAttachmentDescription>
    </UiAttachmentContent>
  </UiAttachment>
</UiAttachmentGroup>`,
    note: 'Untuk area drag & drop pakai [`FileUpload`](./file-upload).',
  },
  'avatar': {
    d: 'Foto profil dengan inisial sebagai cadangan.',
    center: true,
    demo: `<UiAvatar><UiAvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ahmad" /><UiAvatarFallback>AF</UiAvatarFallback></UiAvatar>
<UiAvatar><UiAvatarFallback>SN</UiAvatarFallback></UiAvatar>
<UiAvatar class="size-12 rounded-lg"><UiAvatarFallback class="rounded-lg">RP</UiAvatarFallback></UiAvatar>`,
    note: 'Beberapa avatar bertumpuk: [`AvatarGroup`](./avatar-group).',
  },
  'breadcrumb': {
    d: 'Jejak halaman. Di dalam `AppShell` cukup isi prop `breadcrumbs`.',
    demo: `<UiBreadcrumb>
  <UiBreadcrumbList>
    <UiBreadcrumbItem><UiBreadcrumbLink href="#">Beranda</UiBreadcrumbLink></UiBreadcrumbItem>
    <UiBreadcrumbSeparator />
    <UiBreadcrumbItem><UiBreadcrumbLink href="#">Mahasiswa</UiBreadcrumbLink></UiBreadcrumbItem>
    <UiBreadcrumbSeparator />
    <UiBreadcrumbItem><UiBreadcrumbPage>Detail</UiBreadcrumbPage></UiBreadcrumbItem>
  </UiBreadcrumbList>
</UiBreadcrumb>`,
  },
  'bubble': {
    d: 'Gelembung chat. Varian: `default`, `secondary`, `muted`, `tinted`, `outline`, `ghost`, `destructive`.',
    demo: `<UiBubbleGroup class="w-full max-w-md">
  <UiBubble variant="muted"><UiBubbleContent>Halo, jadwal KRS kapan dibuka?</UiBubbleContent></UiBubble>
  <UiBubble align="end"><UiBubbleContent>Mulai Senin, 4 Agustus pukul 08.00.</UiBubbleContent></UiBubble>
  <UiBubble variant="tinted"><UiBubbleContent>Terima kasih!</UiBubbleContent></UiBubble>
</UiBubbleGroup>`,
    note: 'Widget chat siap pakai: [`ChatWidget`](./chat-widget).',
  },
  'button-group': {
    d: 'Beberapa tombol yang menyatu.',
    center: true,
    s: `import { ChevronLeft, ChevronRight } from '@lucide/vue'`,
    demo: `<UiButtonGroup>
  <UiButton variant="outline" size="icon" aria-label="Sebelumnya"><ChevronLeft /></UiButton>
  <UiButtonGroupText>Halaman 2 dari 9</UiButtonGroupText>
  <UiButton variant="outline" size="icon" aria-label="Berikutnya"><ChevronRight /></UiButton>
</UiButtonGroup>
<UiButtonGroup>
  <UiButton variant="outline">Hari</UiButton>
  <UiButton variant="outline">Minggu</UiButton>
  <UiButton variant="outline">Bulan</UiButton>
</UiButtonGroup>`,
  },
  'calendar': {
    d: 'Kalender (nilai `DateValue` dari `@internationalized/date`). Untuk input tanggal di form pakai [`DatePicker`](./date-picker).',
    center: true,
    demo: `<UiCalendar locale="id-ID" class="rounded-lg border" />`,
  },
  'card': {
    d: 'Wadah konten dengan header, isi, dan footer.',
    demo: `<UiCard class="w-full max-w-sm">
  <UiCardHeader>
    <UiCardTitle>Pembayaran UKT</UiCardTitle>
    <UiCardDescription>Semester Ganjil 2025/2026</UiCardDescription>
  </UiCardHeader>
  <UiCardContent><p class="text-2xl font-semibold">Rp 4.500.000</p></UiCardContent>
  <UiCardFooter class="gap-2"><UiButton class="flex-1">Bayar</UiButton><UiButton variant="outline">Rincian</UiButton></UiCardFooter>
</UiCard>`,
    note: 'Angka ringkas di dashboard: [`StatCard`](./stat-card).',
  },
  'carousel': {
    d: 'Slider berbasis Embla. Prop `opts` dan `plugins` diteruskan ke Embla.',
    demo: `<UiCarousel class="mx-12 w-full max-w-xs" :opts="{ loop: true }">
  <UiCarouselContent>
    <UiCarouselItem v-for="n in 5" :key="n">
      <div class="bg-unu-50 text-unu-700 flex aspect-square items-center justify-center rounded-lg text-4xl font-semibold">{{ n }}</div>
    </UiCarouselItem>
  </UiCarouselContent>
  <UiCarouselPrevious />
  <UiCarouselNext />
</UiCarousel>`,
    note: 'Untuk landing kampus ada [`GalleryCarousel` dan `QuoteCarousel`](/blocks/campus).',
  },
  'chart': {
    d: 'Wadah grafik (unovis) yang membaca warna dari token `--chart-1` … `--chart-5`. Butuh peer `@unovis/ts` dan `@unovis/vue`.',
    s: `import { VisAxis, VisGroupedBar, VisXYContainer } from '@unovis/vue'
const data = [{ bulan: 'Jan', daftar: 120 }, { bulan: 'Feb', daftar: 210 }, { bulan: 'Mar', daftar: 340 }, { bulan: 'Apr', daftar: 290 }, { bulan: 'Mei', daftar: 410 }]
const config = { daftar: { label: 'Pendaftar', color: 'var(--chart-1)' } }`,
    demo: `<ClientOnly>
<UiChartContainer :config="config" class="h-64 w-full max-w-xl">
  <VisXYContainer :data="data">
    <VisGroupedBar :x="(_, i) => i" :y="d => d.daftar" color="var(--chart-1)" :rounded-corners="4" />
    <VisAxis type="x" :tick-format="i => data[i]?.bulan" />
    <VisAxis type="y" />
  </VisXYContainer>
</UiChartContainer>
</ClientOnly>`,
    note: 'Di Nuxt/SSR bungkus grafik dengan `<ClientOnly>` (unovis butuh `window`).\n\n```sh\npnpm add @unovis/ts @unovis/vue\n```',
  },
  'checkbox': {
    d: 'Kotak centang. Dalam form, bungkus dengan `Field` atau `FormItem`.',
    s: `import { ref } from 'vue'
const agree = ref(true)`,
    demo: `<div class="flex items-center gap-2">
  <UiCheckbox id="agree" v-model="agree" />
  <UiLabel for="agree">Saya menyetujui syarat dan ketentuan</UiLabel>
</div>`,
  },
  'code-block': {
    d: 'Blok kode dengan header, tombol salin, dan nomor baris. Highlight sintaks lewat `useHighlightedCode` (peer `shiki`).',
    s: `const code = 'pnpm add @unuy/vue\\npnpm add -D tailwindcss'`,
    demo: `<UiCodeBlock class="w-full max-w-lg">
  <UiCodeBlockHeader>
    <UiCodeBlockTitle>Terminal</UiCodeBlockTitle>
    <UiCodeBlockActions><UiCodeBlockCopyButton :value="code" /></UiCodeBlockActions>
  </UiCodeBlockHeader>
  <UiCodeBlockContent line-numbers>{{ code }}</UiCodeBlockContent>
</UiCodeBlock>`,
  },
  'collapsible': {
    d: 'Satu bagian yang bisa dibuka-tutup.',
    s: `import { ChevronsUpDown } from '@lucide/vue'`,
    demo: `<UiCollapsible class="w-full max-w-sm space-y-2">
  <div class="flex items-center justify-between">
    <p class="text-sm font-medium">3 dokumen persyaratan</p>
    <UiCollapsibleTrigger as-child><UiButton variant="ghost" size="icon-sm" aria-label="Buka"><ChevronsUpDown /></UiButton></UiCollapsibleTrigger>
  </div>
  <div class="rounded-md border px-4 py-2 text-sm">Ijazah SMA</div>
  <UiCollapsibleContent class="space-y-2">
    <div class="rounded-md border px-4 py-2 text-sm">Kartu Keluarga</div>
    <div class="rounded-md border px-4 py-2 text-sm">Pas foto 3x4</div>
  </UiCollapsibleContent>
</UiCollapsible>`,
  },
  'combobox': {
    d: 'Pilih satu dari daftar panjang dengan pencarian. Banyak pilihan: [`MultiSelect`](./multi-select).',
    s: `import { ref } from 'vue'
import { Check, ChevronsUpDown } from '@lucide/vue'
const prodi = ref()
const options = ['Informatika', 'Sistem Informasi', 'Akuntansi', 'Manajemen', 'Farmasi']`,
    demo: `<UiCombobox v-model="prodi">
  <UiComboboxAnchor as-child>
    <UiComboboxTrigger as-child>
      <UiButton variant="outline" class="w-64 justify-between">{{ prodi ?? 'Pilih program studi' }}<ChevronsUpDown class="opacity-50" /></UiButton>
    </UiComboboxTrigger>
  </UiComboboxAnchor>
  <UiComboboxList class="w-64">
    <UiComboboxInput placeholder="Cari prodi..." />
    <UiComboboxEmpty>Tidak ditemukan</UiComboboxEmpty>
    <UiComboboxGroup>
      <UiComboboxItem v-for="o in options" :key="o" :value="o">{{ o }}<UiComboboxItemIndicator><Check /></UiComboboxItemIndicator></UiComboboxItem>
    </UiComboboxGroup>
  </UiComboboxList>
</UiCombobox>`,
  },
  'command': {
    d: 'Daftar perintah yang bisa dicari. Palet ⌘K siap pakai: [`CommandPalette`](./command-palette).',
    demo: `<UiCommand class="w-full max-w-md rounded-lg border shadow-xs">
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
</UiCommand>`,
  },
  'context-menu': {
    d: 'Menu klik kanan.',
    demo: `<UiContextMenu>
  <UiContextMenuTrigger class="text-muted-foreground flex h-32 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm">Klik kanan di sini</UiContextMenuTrigger>
  <UiContextMenuContent class="w-48">
    <UiContextMenuItem>Buka<UiContextMenuShortcut>↵</UiContextMenuShortcut></UiContextMenuItem>
    <UiContextMenuItem>Ganti nama</UiContextMenuItem>
    <UiContextMenuSeparator />
    <UiContextMenuItem variant="destructive">Hapus</UiContextMenuItem>
  </UiContextMenuContent>
</UiContextMenu>`,
  },
  'dialog': {
    d: 'Modal untuk form singkat atau detail. Isi panjang otomatis bisa di-scroll (`max-h-[90dvh]`).',
    center: true,
    demo: `<UiDialog>
  <UiDialogTrigger as-child><UiButton>Ubah profil</UiButton></UiDialogTrigger>
  <UiDialogContent class="sm:max-w-md">
    <UiDialogHeader>
      <UiDialogTitle>Ubah profil</UiDialogTitle>
      <UiDialogDescription>Perubahan disimpan setelah klik Simpan.</UiDialogDescription>
    </UiDialogHeader>
    <div class="grid gap-2"><UiLabel for="nama">Nama</UiLabel><UiInput id="nama" model-value="Ahmad Fauzi" /></div>
    <UiDialogFooter>
      <UiDialogClose as-child><UiButton variant="outline">Batal</UiButton></UiDialogClose>
      <UiButton>Simpan</UiButton>
    </UiDialogFooter>
  </UiDialogContent>
</UiDialog>`,
    note: 'Form yang panjang lebih nyaman di [`Sheet`](./sheet). Di mobile, [`Drawer`](./drawer).',
  },
  'drawer': {
    d: 'Panel dari bawah layar (vaul-vue), nyaman untuk mobile.',
    center: true,
    demo: `<UiDrawer>
  <UiDrawerTrigger as-child><UiButton variant="outline">Filter</UiButton></UiDrawerTrigger>
  <UiDrawerContent>
    <div class="mx-auto w-full max-w-sm">
      <UiDrawerHeader>
        <UiDrawerTitle>Filter data</UiDrawerTitle>
        <UiDrawerDescription>Pilih angkatan dan status.</UiDrawerDescription>
      </UiDrawerHeader>
      <UiDrawerFooter>
        <UiButton>Terapkan</UiButton>
        <UiDrawerClose as-child><UiButton variant="outline">Batal</UiButton></UiDrawerClose>
      </UiDrawerFooter>
    </div>
  </UiDrawerContent>
</UiDrawer>`,
  },
  'dropdown-menu': {
    d: 'Menu tarik-turun gaya Preline: item `rounded-lg`, label seksi huruf kapital kecil, header "Masuk sebagai". Untuk aksi per baris tabel pakai [`RowActions`](./row-actions).',
    center: true,
    s: `import { LogOut, Settings, User } from '@lucide/vue'`,
    demo: `<UiDropdownMenu>
  <UiDropdownMenuTrigger as-child><UiButton variant="outline">Akun</UiButton></UiDropdownMenuTrigger>
  <UiDropdownMenuContent class="w-60 p-0" align="start">
    <div class="bg-muted/60 rounded-t-lg border-b px-4 py-3">
      <p class="text-muted-foreground text-xs">Masuk sebagai</p>
      <p class="text-sm font-medium">ahmad@unu-jogja.ac.id</p>
    </div>
    <div class="p-1">
    <UiDropdownMenuLabel>Akun</UiDropdownMenuLabel>
    <UiDropdownMenuItem><User /> Profil</UiDropdownMenuItem>
    <UiDropdownMenuItem><Settings /> Pengaturan<UiDropdownMenuShortcut>⌘,</UiDropdownMenuShortcut></UiDropdownMenuItem>
    <UiDropdownMenuSeparator />
    <UiDropdownMenuItem variant="destructive"><LogOut /> Keluar</UiDropdownMenuItem>
    </div>
  </UiDropdownMenuContent>
</UiDropdownMenu>`,
  },
  'empty': {
    d: 'Primitif untuk keadaan kosong yang bisa disusun bebas. Versi siap pakai: [`EmptyState`](./empty-state).',
    s: `import { Inbox } from '@lucide/vue'`,
    demo: `<UiEmpty class="w-full border">
  <UiEmptyHeader>
    <UiEmptyMedia variant="icon"><Inbox /></UiEmptyMedia>
    <UiEmptyTitle>Belum ada pengumuman</UiEmptyTitle>
    <UiEmptyDescription>Pengumuman baru akan muncul di sini.</UiEmptyDescription>
  </UiEmptyHeader>
  <UiEmptyContent><UiButton size="sm">Buat pengumuman</UiButton></UiEmptyContent>
</UiEmpty>`,
  },
  'field': {
    d: 'Susunan label, input, deskripsi, dan pesan error. Dipakai untuk form tanpa vee-validate; dengan vee-validate pakai [`Form`](./form) atau [`DynamicForm`](./dynamic-form).',
    demo: `<UiFieldSet class="w-full max-w-md">
  <UiFieldLegend>Data diri</UiFieldLegend>
  <UiFieldGroup>
    <UiField>
      <UiFieldLabel for="f-nama">Nama lengkap</UiFieldLabel>
      <UiInput id="f-nama" placeholder="Sesuai ijazah" />
    </UiField>
    <UiField data-invalid="true">
      <UiFieldLabel for="f-email">Email</UiFieldLabel>
      <UiInput id="f-email" model-value="ahmad@" aria-invalid="true" />
      <UiFieldError>Format email tidak valid</UiFieldError>
    </UiField>
    <UiField orientation="horizontal">
      <UiSwitch id="f-notif" />
      <UiFieldLabel for="f-notif">Kirim notifikasi lewat email</UiFieldLabel>
    </UiField>
  </UiFieldGroup>
</UiFieldSet>`,
  },
  'form': {
    d: 'Integrasi vee-validate + zod: `FormField` dari vee-validate, sisanya komponen ini. Untuk form berbasis konfigurasi pakai [`DynamicForm`](./dynamic-form).',
    s: `import { toTypedSchema } from '@vee-validate/zod'
import { toast } from '@unuy/vue'
import { useForm, Field as FormField } from 'vee-validate'
import { z } from 'zod'
const { handleSubmit } = useForm({ validationSchema: toTypedSchema(z.object({ nim: z.string().min(8, 'NIM minimal 8 digit') })) })
const onSubmit = handleSubmit(values => toast.success('NIM ' + values.nim + ' tersimpan'))`,
    demo: `<form class="w-full max-w-sm space-y-4" @submit="onSubmit">
  <FormField v-slot="{ componentField }" name="nim">
    <UiFormItem>
      <UiFormLabel>NIM</UiFormLabel>
      <UiFormControl><UiInput v-bind="componentField" /></UiFormControl>
      <UiFormDescription>Nomor induk mahasiswa.</UiFormDescription>
      <UiFormMessage />
    </UiFormItem>
  </FormField>
  <UiButton type="submit">Simpan</UiButton>
</form>
<UiToaster rich-colors />`,
    note: '```sh\npnpm add vee-validate @vee-validate/zod zod@3\n```',
  },
  'hover-card': {
    d: 'Pratinjau saat kursor diarahkan ke tautan.',
    center: true,
    demo: `<UiHoverCard>
  <UiHoverCardTrigger as-child><UiButton variant="link">@ahmadfauzi</UiButton></UiHoverCardTrigger>
  <UiHoverCardContent class="w-72">
    <div class="flex gap-3">
      <UiAvatar><UiAvatarFallback>AF</UiAvatarFallback></UiAvatar>
      <div><p class="text-sm font-semibold">Ahmad Fauzi</p><p class="text-muted-foreground text-xs">Informatika · Angkatan 2022</p></div>
    </div>
  </UiHoverCardContent>
</UiHoverCard>`,
  },
  'input': {
    d: 'Input teks. Mendukung `v-model`, semua atribut `<input>`, dan `aria-invalid` untuk state error.',
    demo: `<div class="grid w-full max-w-sm gap-3">
  <UiInput placeholder="Nama lengkap" />
  <UiInput type="email" placeholder="email@unu-jogja.ac.id" />
  <UiInput aria-invalid="true" model-value="salah" />
  <UiInput disabled placeholder="Nonaktif" />
  <UiInput type="file" />
</div>`,
    note: 'Pencarian dengan debounce: [`SearchInput`](./search-input). Prefix/suffix: [`InputGroup`](./input-group).',
  },
  'input-group': {
    d: 'Input dengan ikon, teks, atau tombol di depan/belakang.',
    s: `import { Search } from '@lucide/vue'`,
    demo: `<div class="grid w-full max-w-sm gap-3">
  <UiInputGroup>
    <UiInputGroupAddon><Search /></UiInputGroupAddon>
    <UiInputGroupInput placeholder="Cari mahasiswa..." />
  </UiInputGroup>
  <UiInputGroup>
    <UiInputGroupAddon><UiInputGroupText>Rp</UiInputGroupText></UiInputGroupAddon>
    <UiInputGroupInput placeholder="0" inputmode="numeric" />
    <UiInputGroupAddon align="inline-end"><UiInputGroupText>/semester</UiInputGroupText></UiInputGroupAddon>
  </UiInputGroup>
  <UiInputGroup>
    <UiInputGroupInput placeholder="nama" />
    <UiInputGroupAddon align="inline-end"><UiInputGroupText>@unu-jogja.ac.id</UiInputGroupText></UiInputGroupAddon>
  </UiInputGroup>
</div>`,
  },
  'input-otp': {
    d: 'Input kode OTP (vue-input-otp). Untuk angka per kotak tanpa paste-handling khusus ada juga [`PinInput`](./pin-input).',
    s: `import { ref } from 'vue'
const otp = ref('')`,
    demo: `<UiInputOTP v-model="otp" :maxlength="6">
  <UiInputOTPGroup>
    <UiInputOTPSlot :index="0" /><UiInputOTPSlot :index="1" /><UiInputOTPSlot :index="2" />
  </UiInputOTPGroup>
  <UiInputOTPSeparator />
  <UiInputOTPGroup>
    <UiInputOTPSlot :index="3" /><UiInputOTPSlot :index="4" /><UiInputOTPSlot :index="5" />
  </UiInputOTPGroup>
</UiInputOTP>`,
  },
  'item': {
    d: 'Baris daftar dengan media, judul, deskripsi, dan aksi. Cocok untuk daftar notifikasi, file, atau pengaturan.',
    s: `import { BellRing, ChevronRight } from '@lucide/vue'`,
    demo: `<UiItemGroup class="w-full max-w-md">
  <UiItem variant="outline">
    <UiItemMedia variant="icon"><BellRing /></UiItemMedia>
    <UiItemContent>
      <UiItemTitle>Batas pembayaran UKT</UiItemTitle>
      <UiItemDescription>Jatuh tempo 15 Agustus 2025</UiItemDescription>
    </UiItemContent>
    <UiItemActions><UiButton size="sm" variant="outline">Bayar</UiButton></UiItemActions>
  </UiItem>
  <UiItem variant="outline" as="a" href="#">
    <UiItemContent><UiItemTitle>Pengaturan akun</UiItemTitle></UiItemContent>
    <UiItemActions><ChevronRight class="size-4" /></UiItemActions>
  </UiItem>
</UiItemGroup>`,
  },
  'kbd': {
    d: 'Tampilan tombol keyboard.',
    center: true,
    demo: `<UiKbdGroup><UiKbd>⌘</UiKbd><UiKbd>K</UiKbd></UiKbdGroup>
<span class="text-muted-foreground text-sm">Tekan <UiKbd>Esc</UiKbd> untuk menutup</span>`,
  },
  'label': {
    d: 'Label form yang terhubung ke input lewat `for`.',
    demo: `<div class="grid gap-2"><UiLabel for="lbl">Alamat email</UiLabel><UiInput id="lbl" class="w-72" /></div>`,
  },
}

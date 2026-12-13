# Aturan desain

Ringkasan visual design system UNU. Komponen UNUY UI sudah mengikuti aturan ini — bagian ini untuk saat menulis layout & halaman sendiri.

Sumber desain: Figma UNU, yang memakai kit [Preline UI](https://preline.co/) dengan token UNU (hijau UNU, Inter, ikon lucide). UNUY UI dibangun di atas shadcn-vue, tetapi ukuran dan bentuknya mengikuti Preline: kontrol setinggi 38 / 46 / 62px (`sm` / default / `lg`), radius `rounded-lg` untuk kontrol dan menu, `rounded-xl` untuk kartu dan modal, bayangan tipis `shadow-2xs`, header tabel huruf kapital kecil abu-abu. Saat menyalin pola dari Preline, ganti kelas warnanya dengan token (`bg-primary`, `text-muted-foreground`, `border-border`).

## Warna

- **Hanya token.** `bg-primary`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-accent`. Lihat [Theming](/id/guide/theming).
- Aksi utama: `bg-primary text-primary-foreground`, hover `bg-primary/90`.
- Status: success (hijau), warning (kuning), info (biru), destructive (merah). Pill: `<UiBadge variant="success">`.
- Jangan menambah warna brand baru (ungu, oranye, pink).

## Bentuk

| Elemen | Radius |
|---|---|
| Tombol, input, select, tabel, dialog, alert | `rounded-lg` |
| Card, empty state | `rounded-xl` |
| Banner header detail, CTA, hero image | `rounded-2xl` |
| Search input, badge, menu sidebar aktif, avatar | `rounded-full` |

## Elevasi

`shadow-xs` untuk kontrol (tombol, input), `shadow-sm` untuk card & menu aktif & header tabel sticky, `shadow-lg` untuk dialog, sheet, popover. Tidak ada `shadow-md` / `shadow-xl`.

## Tipografi

| Pakai | Class |
|---|---|
| Teks UI default | `text-sm` |
| Judul halaman | `text-base font-semibold` |
| Judul dialog / card | `text-lg`–`text-xl font-semibold` |
| Label, caption, badge | `text-xs` |
| Tombol, header tabel | `font-medium` |

Font: Inter.

## Spasi

| Konteks | Nilai |
|---|---|
| Padding halaman | `p-4` (mobile) / `p-6` (desktop) — sudah diatur `AppShell` |
| Card & dialog | `p-6`, gap `gap-4`–`gap-6` |
| Form dua kolom | `grid grid-cols-1 md:grid-cols-2 gap-4` |
| Tinggi kontrol | `h-9` default, `h-8` sm, `h-10` lg |

## Layout

**App shell:** sidebar (bisa diciutkan, menu bersarang, pill aktif) + navbar sticky (breadcrumb `/`, pencarian ⌘K, menu user) + konten. Pakai `<UiAppShell>`.

**Halaman data, urutan baku:**

1. Breadcrumb (dari `AppShell`)
2. `PageHeader` — ikon + judul + deskripsi, tombol "Tambah …" di kanan
3. Filter (kiri) + `SearchInput` (kanan)
   - Satu filter: langsung berlaku saat berubah.
   - Beberapa filter: tombol **Terapkan** / **Reset**.
4. `DataTable` — total data + pagination sudah termasuk
5. `Dialog` / `Sheet` untuk tambah/ubah/detail

**State wajib:** loading (skeleton), error (pesan + "Coba lagi"), kosong (`EmptyState variant="empty"`), pencarian kosong (`variant="search"`). `DataTable` menangani semuanya.

## Gerak

Transisi hover `transition-colors`/`duration-200`. Dialog fade + zoom, sheet slide (bawaan). Tombol tidak di-scale saat hover.

## Dekorasi

Tidak ada gradien kecuali `HeaderDetail` dan `CtaSection`, tidak ada glassmorphism atau neon glow. Ilustrasi hanya dari [`Illustration`](/id/components/illustration) / `EmptyState` / `Loader`, jangan menyalin PNG atau gambar stok.

## Aksesibilitas

Tombol asli (`<button>`), link asli (`<a>`/`NuxtLink`), label di setiap input, `aria-label` di tombol icon-only, kontras token sudah memenuhi WCAG AA, navigasi keyboard dari reka-ui.

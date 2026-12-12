# Theming & Token

Semua warna adalah CSS variable dari `@unuy/tokens`, dipetakan ke utility Tailwind lewat `@theme inline`. Dark mode aktif dengan class `.dark` di `<html>`.

## Warna semantik

| Token / utility | Pakai untuk |
|---|---|
| `bg-primary` / `text-primary-foreground` | Aksi utama, menu aktif, ikon kunci (hijau UNU) |
| `bg-secondary`, `bg-muted`, `text-muted-foreground` | Latar sekunder, teks bantu, placeholder |
| `bg-accent` | Hover dan highlight lembut (hijau muda) |
| `bg-destructive` | Hapus, error |
| `bg-success`, `bg-warning`, `bg-info` | Status. Untuk pill gunakan versi transparan: `bg-success/15 text-success` (atau `<UiBadge variant="success">`) |
| `border-border`, `border-input`, `ring-ring` | Garis, border input, focus ring |
| `bg-card`, `bg-popover`, `bg-sidebar` | Permukaan |
| `bg-unu-50` … `bg-unu-950` | Skala hijau UNU (ilustrasi, gradien banner) |
| `text-gold`, `text-gold-light`, `bg-cream` | Aksen brand (jarang) |

## Override per project

Ubah token, bukan class komponen:

```css
@import "tailwindcss";
@import "@unuy/vue/style.css";

:root {
  --radius: 0.5rem;           /* semua sudut lebih kecil */
  --primary: var(--unu-700);  /* hijau lebih gelap */
}
```

## Radius

`--radius` (default `0.625rem`) menjadi `rounded-lg`. `rounded-md`, `rounded-xl`, `rounded-2xl` diturunkan darinya.

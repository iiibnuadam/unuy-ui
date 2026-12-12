# Untuk AI agent

UNUY UI dirancang supaya AI agent (Claude Code, Cursor, Codex, OpenCode, …) menghasilkan UI yang konsisten tanpa diawasi baris per baris.

## 1. Taruh `AGENTS.md` di root project

Starter sudah membawanya (plus `CLAUDE.md` yang menunjuk ke file itu untuk Claude Code). Untuk project lain, copy dari bawah. File ini berisi: cara memakai komponen, tabel "pakai ini sebelum menulis sendiri", dan aturan desain.

## 2. Beri agent `llms.txt`

| URL | Isi |
|---|---|
| `/llms.txt` | Daftar semua halaman docs dengan link |
| `/llms-full.txt` | Seluruh isi docs dalam satu file teks — paling efektif untuk ditempel ke konteks agent |

Keduanya dibuat otomatis dari markdown docs setiap kali situs di-build, jadi selalu sesuai versi terbaru.

## 3. Prompt yang bekerja baik

```text
Buat halaman CRUD "Program Studi" di app/pages/dashboard/study-programs.vue.
Ikuti AGENTS.md. Pakai template CRUD dari https://iiibnuadam.github.io/unuy-ui/templates/
Kolom: kode, nama, fakultas, status (badge). Data dari GET /api/study-programs?page&search.
```

Agent cukup merangkai `PageHeader`, `SearchInput`, `DataTable`, `RowActions`, `DynamicForm`, dan `useConfirm`, sehingga kode yang ditulis sedikit dan seragam.

## AGENTS.md

<!--@include: ../../../templates/nuxt-starter/AGENTS.md-->

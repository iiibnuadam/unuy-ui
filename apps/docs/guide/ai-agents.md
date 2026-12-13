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

## 3. Pasang skill `unuy-ui`

Skill adalah paket instruksi yang dimuat agent saat tugasnya cocok. Dengan skill ini, agent tahu starter mana yang harus dipakai (dashboard, landing page, CMS), komponen mana yang harus dipakai, aturan desainnya, dan resep langkah demi langkah untuk modul CRUD, landing page, dan tipe konten CMS.

::: code-group

```bash [pnpm]
# Claude Code, Cursor, Codex, OpenCode, … (lewat skills.sh)
pnpx skills add iiibnuadam/unuy-ui

# atau manual untuk Claude Code
pnpx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.claude/skills/unuy-ui
```

```bash [npm]
# Claude Code, Cursor, Codex, OpenCode, … (lewat skills.sh)
npx skills add iiibnuadam/unuy-ui

# atau manual untuk Claude Code
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.claude/skills/unuy-ui
```

```bash [yarn]
# Claude Code, Cursor, Codex, OpenCode, … (lewat skills.sh)
yarn dlx skills add iiibnuadam/unuy-ui

# atau manual untuk Claude Code
yarn dlx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.claude/skills/unuy-ui
```

```bash [bun]
# Claude Code, Cursor, Codex, OpenCode, … (lewat skills.sh)
bunx skills add iiibnuadam/unuy-ui

# atau manual untuk Claude Code
bunx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.claude/skills/unuy-ui
```

:::

Lalu cukup minta, misalnya: *"Buat portal berita kampus pakai UNUY UI"* atau *"Tambah modul Dosen seperti modul Mahasiswa"*. Isi skill ada di folder [`skills/unuy-ui`](https://github.com/iiibnuadam/unuy-ui/tree/main/skills/unuy-ui).

## 4. Prompt yang bekerja baik

```text
Buat halaman CRUD "Program Studi" di app/pages/dashboard/study-programs.vue.
Ikuti AGENTS.md. Pakai template CRUD dari https://iiibnuadam.github.io/unuy-ui/templates/
Kolom: kode, nama, fakultas, status (badge). Data dari GET /api/study-programs?page&search.
```

Agent cukup merangkai `PageHeader`, `SearchInput`, `DataTable`, `RowActions`, `DynamicForm`, dan `useConfirm`, sehingga kode yang ditulis sedikit dan seragam.

## AGENTS.md

<!--@include: ../../../templates/nuxt-starter/AGENTS.md-->

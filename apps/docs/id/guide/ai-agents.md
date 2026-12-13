# Untuk AI agent

UNUY UI dirancang supaya AI agent menghasilkan UI yang konsisten tanpa diawasi baris per baris. Ada dua bagian yang saling melengkapi:

1. **Skill `unuy-ui`**: satu folder `SKILL.md` (format [Agent Skills](https://agentskills.io) yang terbuka), jadi bisa dipasang ke Claude Code, Codex, Antigravity, Kimi Code, Cursor, Gemini CLI, GitHub Copilot, OpenCode, dan agent lain yang mendukung skill. Skill ini mengajarkan alur kerja: starter mana yang dipilih, komponen mana yang dipakai, dan aturan desainnya.
2. **Server `@unuy/mcp`** ([Model Context Protocol](https://modelcontextprotocol.io)): memberi agent **API persis hasil ekstraksi dari source** setiap komponen (props, nilai varian literal, default, argumen `v-model`, emits, slot, tipe yang diekspor, composable) plus tool `validate_code` yang memeriksa file `.vue` hasil tulisan agent terhadap kontrak komponen dan aturan desain UNU. Pakai keduanya bersamaan untuk hasil yang paling presisi.

## 1. Pasang skill `unuy-ui`

Agent memuat skill ini sendiri saat tugasnya cocok (membuat app UNU, menambah halaman, mengubah tampilan). Isinya:

| File | Isi |
|---|---|
| `SKILL.md` | Starter mana yang dipakai (dashboard, landing, CMS), langkah untuk project baru dan lama, checklist sebelum selesai |
| `references/components.md` | Tabel "kebutuhan → komponen": pakai ini sebelum menulis sendiri |
| `references/design-rules.md` | Aturan desain UNU |
| `references/recipes.md` | Resep modul CRUD, landing page, tipe konten CMS |
| `references/seo/` | Audit & perbaikan SEO halaman publik (landing, PMB, berita): skor, temuan Critical → Low, perbaikan di file starter. Diadaptasi dari [kedata-seo](https://github.com/Kedata-Indonesia/vibeskills) / [claude-seo](https://github.com/AgriciDaniel/claude-seo) (MIT) |
| `references/api/` | **API lengkap** semua komponen dan block (props, slot, contoh), token tema, template halaman. Dibuat otomatis dari docs ini setiap build, jadi selalu sesuai versi terbaru |

### Cara cepat (semua agent)

Lewat CLI [`skills`](https://github.com/vercel-labs/skills): mendeteksi agent yang terpasang dan menaruh skill di folder yang benar untuk masing-masing.

::: code-group

```bash [pnpm]
# Mendeteksi agent yang terpasang lalu bertanya mau dipasang ke mana
pnpx skills add iiibnuadam/unuy-ui

# Langsung ke agent tertentu, global (semua project)
pnpx skills add iiibnuadam/unuy-ui -g -a claude-code -a codex -a antigravity -a kimi-code-cli
```

```bash [npm]
# Mendeteksi agent yang terpasang lalu bertanya mau dipasang ke mana
npx skills add iiibnuadam/unuy-ui

# Langsung ke agent tertentu, global (semua project)
npx skills add iiibnuadam/unuy-ui -g -a claude-code -a codex -a antigravity -a kimi-code-cli
```

```bash [yarn]
# Mendeteksi agent yang terpasang lalu bertanya mau dipasang ke mana
yarn dlx skills add iiibnuadam/unuy-ui

# Langsung ke agent tertentu, global (semua project)
yarn dlx skills add iiibnuadam/unuy-ui -g -a claude-code -a codex -a antigravity -a kimi-code-cli
```

```bash [bun]
# Mendeteksi agent yang terpasang lalu bertanya mau dipasang ke mana
bunx skills add iiibnuadam/unuy-ui

# Langsung ke agent tertentu, global (semua project)
bunx skills add iiibnuadam/unuy-ui -g -a claude-code -a codex -a antigravity -a kimi-code-cli
```

:::

Nama agent untuk `-a`: `claude-code`, `codex`, `antigravity`, `kimi-code-cli`, `cursor`, `gemini-cli`, `github-copilot`, `opencode`, `qwen-code`, `windsurf`, `trae`, `cline`, `roo`. Tanpa `-g`, skill dipasang di project saat ini (ikut ter-commit, jadi seluruh tim dapat). Jalankan ulang perintah yang sama untuk memperbarui skill.

### Manual per agent

Kalau tidak mau memakai CLI `skills`, salin foldernya langsung:

::: code-group

```bash [Claude Code]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .claude/skills/unuy-ui     # project ini saja
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.claude/skills/unuy-ui     # global
```

```bash [Codex]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # project ini saja
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.agents/skills/unuy-ui     # global
```

```bash [Antigravity]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # project ini saja
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.gemini/config/skills/unuy-ui     # global
```

```bash [Kimi Code CLI]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # project ini saja
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.agents/skills/unuy-ui     # global
```

```bash [Cursor]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # project ini saja
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.cursor/skills/unuy-ui     # global
```

```bash [Gemini CLI]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # project ini saja
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.gemini/skills/unuy-ui     # global
```

```bash [OpenCode]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # project ini saja
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.config/opencode/skills/unuy-ui     # global
```

:::

| Agent | Folder project | Folder global |
|---|---|---|
| Claude Code | `.claude/skills/unuy-ui` | `~/.claude/skills/unuy-ui` |
| Codex | `.agents/skills/unuy-ui` | `~/.agents/skills/unuy-ui` |
| Antigravity | `.agents/skills/unuy-ui` | `~/.gemini/config/skills/unuy-ui` |
| Kimi Code CLI | `.agents/skills/unuy-ui` | `~/.agents/skills/unuy-ui` |
| Cursor | `.agents/skills/unuy-ui` | `~/.cursor/skills/unuy-ui` |
| Gemini CLI | `.agents/skills/unuy-ui` | `~/.gemini/skills/unuy-ui` |
| OpenCode | `.agents/skills/unuy-ui` | `~/.config/opencode/skills/unuy-ui` |
| GitHub Copilot | `.agents/skills/unuy-ui` | `~/.copilot/skills/unuy-ui` |
| Qwen Code | `.qwen/skills/unuy-ui` | `~/.qwen/skills/unuy-ui` |
| Windsurf | `.windsurf/skills/unuy-ui` | `~/.codeium/windsurf/skills/unuy-ui` |

::: tip Satu repo, banyak agent
`.agents/skills/unuy-ui` di root project dibaca oleh Codex, Antigravity, Kimi Code, Cursor, Gemini CLI, Copilot, dan OpenCode. Tambah `.claude/skills/unuy-ui` untuk Claude Code, dan hampir semua agent di tim sudah tercakup.
:::

Claude di web / desktop (claude.ai): zip folder `unuy-ui`, lalu unggah di **Settings → Capabilities → Skills**.

Lalu cukup minta, misalnya: *"Buat portal berita kampus pakai UNUY UI"* atau *"Tambah modul Dosen seperti modul Mahasiswa"*. Isi skill: [`skills/unuy-ui`](https://github.com/iiibnuadam/unuy-ui/tree/main/skills/unuy-ui).

## 2. Hubungkan server `@unuy/mcp`

Skill mengajarkan agent **cara bekerja**; `@unuy/mcp` memberi **kontrak komponen yang persis** hasil ekstraksi dari source `@unuy/vue` (props, nilai varian literal, default, argumen `v-model`, emits, slot, tipe yang diekspor, composable) dan memeriksa hasil tulisannya lewat `validate_code`.

### Pasang & verifikasi

Jalankan di root project untuk menambahkan `unuy-ui` ke Kimi Code CLI (`.kimi-code/mcp.json`), Claude Code (`.mcp.json`), Cursor (`.cursor/mcp.json`), dan VS Code (`.vscode/mcp.json`):

```bash
npx -y @unuy/mcp@latest init                 # semua client yang didukung
npx -y @unuy/mcp@latest init --client kimi   # satu saja: kimi | claude | cursor | vscode
npx -y @unuy/mcp@latest init --global        # konfigurasi user (semua project)
```

Atau tambahkan manual ke `.kimi-code/mcp.json` (project) / `~/.kimi-code/mcp.json` (global):

```json
{
  "mcpServers": {
    "unuy-ui": {
      "command": "npx",
      "args": ["-y", "@unuy/mcp@latest"]
    }
  }
}
```

Lalu:

1. **Mulai sesi agent baru.** Perubahan `mcp.json` hanya berlaku untuk sesi baru. Di Kimi Code CLI, pilih **Trust and continue** saat diminta mempercayai server level project, lalu jalankan `/mcp` untuk memastikan `unuy-ui` terhubung.
2. **Uji dengan satu prompt:**

   ```text
   Pakai MCP unuy-ui: cari komponen yang tepat untuk tabel mahasiswa dengan pagination
   server-side dan kolom beku (frozen columns), lalu tunjukkan argumen v-model dan props wajibnya.
   ```

   Agent memanggil `search_components` → `get_component_api({ name: "data-table" })` dan menjawab dengan `manual`, `v-model:page`, `:total`, `:columns`, `pin`, dst. — tanpa menebak nama props.

::: tip Tool dimuat sesuai kebutuhan di Kimi Code CLI
Secara bawaan Kimi Code memuat skema tool MCP lewat `select_tools` saat dibutuhkan. Kalau ingin kedelapan tool UNUY langsung tampil di daftar tool utama sejak pesan pertama, tambahkan `"deferred": false` pada entri `unuy-ui` di `mcp.json`.
:::

### Alur kerja yang diikuti agent

Dengan skill + MCP terpasang, setiap tugas UI mengikuti siklus yang sama:

1. **Cari** — `search_components({ query })` menemukan komponen, block, dan composable yang sudah ada (termasuk tabel "Reach for these"). Tidak ada yang dibuat ulang dari nol.
2. **Baca kontrak** — `get_component_api({ name })` (atau `{ name: "select", component: "SelectItem" }` untuk komponen multi-bagian) mengembalikan props persis, field wajib, nilai literal yang diizinkan, default, direktif `v-model`, emits, slot, tipe TypeScript, dan composable.
3. **Mulai dari contoh nyata** — `get_component_examples({ name })` untuk potongan kode komponen, `get_page_template({ name: "crud" })` untuk halaman utuh, `get_starter_guide({ template: "nuxt-starter" })` dan `get_guide({ topic: "recipes" })` untuk konvensi project.
4. **Tulis & validasi** — setelah menulis tiap file `.vue`, agent memanggil `validate_code({ code, filename })` dan memperbaiki semua `error` sebelum selesai. Warning (warna palet Tailwind mentah, `<select>` bawaan, gradasi) ikut dibersihkan.
5. **Verifikasi aplikasi** — jalankan build/typecheck project (`pnpm build`, `npx nuxi typecheck`) dan cek halaman dalam mode terang, gelap, dan lebar layar sempit.

| Tool | Fungsi |
|---|---|
| `search_components` | Pencarian berperingkat berdasarkan nama atau kebutuhan (`"frozen columns pagination table"`, `"login"`, `"empty state"`) |
| `get_component_api` | Props, varian, default, `v-model`, emits, slot, tipe, dan composable hasil ekstraksi source |
| `get_component_examples` | Contoh kode Vue/Nuxt yang bisa jalan dari docs ini |
| `get_page_template` | Halaman `.vue` utuh: `crud`, `dashboard`, `table`, `detail`, `login`, `landing`, `campus`, `settings`, `profile`, `schedule`, `editor`, … |
| `get_design_tokens` | Warna (terang/gelap), utilitas Tailwind, skala radius, dan font dari `@unuy/tokens` |
| `get_guide` | `design-rules`, `recipes`, `theming`, `starters`, `installation`, `migration`, `convert-from-react`, `seo-audit` |
| `get_starter_guide` | `AGENTS.md` milik `nuxt-starter`, `vue-starter`, `nuxt-landing`, `nuxt-cms` |
| `validate_code` | Pemeriksaan AST untuk tag komponen, props, nilai varian, props wajib, `v-model`, emits, a11y, import, dan token desain |

### Prompt bawaan MCP

Server ini juga menyediakan tiga prompt siap pakai di menu prompt client kamu:

- **`build-page`** (`page`, opsional `framework`, `template`) — merencanakan dan membangun halaman memakai konvensi starter dan template halaman terdekat.
- **`build-crud`** (`entity`, `fields`, opsional `server_side`) — membuat CRUD ala SIAKAD: `PageHeader` + `TableToolbar`/`SearchInput` + `DataTable` + `RowActions` + dialog `DynamicForm` + hapus dengan `useConfirm`.
- **`migrate-to-unuy`** (`source_code`, opsional `source_stack`) — mengonversi komponen lama `unu-design-system`, shadcn-vue hasil copy, atau React/Tailwind ke UNUY UI.

### Validasi tanpa MCP (CLI atau CI)

Semua pemeriksaan di `validate_code` juga bisa dijalankan dari terminal — berguna di CI atau sebelum menyerahkan pekerjaan:

```bash
npx -y @unuy/mcp@latest check app/pages/dashboard/students.vue
npx -y @unuy/mcp@latest check src/pages/Home.vue --framework vue
npx -y @unuy/mcp@latest check app/pages/dashboard/students.vue --json
```

Perintah ini keluar dengan kode `1` bila ada temuan berlevel `error` (komponen tidak dikenal, varian tidak valid, props wajib kurang, warna hex, import layer lama/React, tombol ikon tanpa `aria-label`). Bila hanya ada warning, exit code tetap `0`.

### Menjaga versi tetap sinkron

- **Di aplikasimu:** samakan versi `@unuy/vue` dan `@unuy/mcp` (misalnya sama-sama `^0.2.5`). Katalog dibuat dari source `@unuy/vue` pada setiap rilis. Jika `@unuy/vue` yang terpasang berbeda dari versi MCP, setiap respons tool menyertakan `versionNote` sebagai pengingat untuk upgrade.
- **Sedang mengembangkan repo `unuy-ui`:** jalankan `pnpm dev:mcp` (atau `pnpm --filter @unuy/mcp dev`). Mode ini memantau komponen, block, token, contoh docs, template halaman, starter, dan skill, lalu otomatis membuat ulang `catalog.json` setiap kali kamu menyimpan file. Agar client AI membaca source secara langsung alih-alih JSON bawaan, pakai `"args": ["-y", "@unuy/mcp", "serve", "--live", "--repo", "/path/ke/unuy-ui"]`.

### Troubleshooting

- **`unuy-ui` tidak muncul di `/mcp`:** mulai ulang sesi setelah mengubah `mcp.json`, pastikan workspace dipercaya (Kimi Code CLI memblokir MCP level project di folder yang belum dipercaya), dan cek CLI dengan `npx -y @unuy/mcp@latest --version`.
- **Tool terhubung tapi tidak dipanggil model:** sebutkan "Pakai tool MCP unuy-ui" di prompt, atau set `"deferred": false` pada entri server.
- **Cache `npx` lama:** pakai `@unuy/mcp@latest` di `args`, atau bersihkan cache `npx` / kunci versi persis yang sama dengan `@unuy/vue`.

## 3. Taruh `AGENTS.md` di root project

Starter sudah membawanya (plus `CLAUDE.md` yang menunjuk ke file itu untuk Claude Code). Untuk project lain, copy dari bawah. File ini berisi: cara memakai komponen, tabel "pakai ini sebelum menulis sendiri", dan aturan desain.

## 4. Prompt yang bekerja baik

```text
Buat halaman CRUD "Program Studi" di app/pages/dashboard/study-programs.vue.
Ikuti AGENTS.md. Pakai template CRUD dari https://iiibnuadam.github.io/unuy-ui/templates/
Kolom: kode, nama, fakultas, status (badge). Data dari GET /api/study-programs?page&search.
```

Agent cukup merangkai `PageHeader`, `SearchInput`, `DataTable`, `RowActions`, `DynamicForm`, dan `useConfirm`, sehingga kode yang ditulis sedikit dan seragam.

```text
Audit SEO halaman / dan /kampus di project ini, lalu perbaiki temuan Critical dan High.
```

Agent memakai `references/seo/audit.md`: membaca HTML hasil build, memberi skor dan daftar temuan, lalu memperbaiki `useSeoMeta`, `robots.txt`, sitemap, dan JSON-LD. Perubahan teks yang terlihat pengguna diusulkan dulu, tidak langsung diganti.

## AGENTS.md

<!--@include: ../../../../templates/nuxt-starter/AGENTS.md-->

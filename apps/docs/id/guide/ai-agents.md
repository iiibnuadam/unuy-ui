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

Jalankan di root project untuk menulis konfigurasi MCP bagi Kimi Code CLI (`.kimi-code/mcp.json`), Claude Code (`.mcp.json`), Cursor (`.cursor/mcp.json`), dan VS Code (`.vscode/mcp.json`):

```bash
npx -y @unuy/mcp@latest init                 # semua client yang didukung
npx -y @unuy/mcp@latest init --client kimi   # satu saja: kimi | claude | cursor | vscode
```

Atau tambahkan manual ke `.kimi-code/mcp.json` (project) / `~/.kimi-code/mcp.json` (global):

```json
{
  "mcpServers": {
    "unuy-ui": {
      "command": "npx",
      "args": ["-y", "@unuy/mcp"]
    }
  }
}
```

Mulai ulang sesi agent (di Kimi Code CLI, cek dengan `/mcp`). Agent mendapat:

- `search_components` — mencari komponen atau block yang tepat berdasarkan nama atau kebutuhan.
- `get_component_api` — props persis, nilai varian, default, argumen `v-model`, emits, slot, tipe yang diekspor, dan composable, diekstrak langsung dari source `@unuy/vue`.
- `get_component_examples` / `get_page_template` — contoh komponen yang bisa jalan dan template halaman `.vue` utuh (`crud`, `dashboard`, `table`, `landing`, `campus`, …).
- `get_design_tokens` / `get_guide` / `get_starter_guide` — token, aturan desain, resep, dan konvensi starter.
- `validate_code` — memeriksa kode Vue/Nuxt hasil tulisan agent: props salah, varian tidak valid, props wajib yang kurang, `aria-label` yang lupa di tombol ikon, warna hardcode, import lama, dan pelanggaran aturan UNU lainnya.

Validasi juga bisa dijalankan tanpa client MCP (misalnya di CI atau sebelum menyelesaikan tugas):

```bash
npx -y @unuy/mcp@latest check app/pages/dashboard/students.vue
```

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

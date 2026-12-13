# Auth

`AuthLayout` (split, photo atau centered) + form siap pakai. Form tidak memanggil API — mereka meng-emit `submit`, Anda yang memanggil API.

<Demo src="/preview/login" :height="600" />

```vue
<UiAuthLayout app-name="SIAKAD" tagline="Satu akun untuk seluruh layanan akademik.">
  <UiLoginForm :loading="loading" :error="error" forgot-href="/forgot-password" sso-label="Masuk dengan SSO UNU" @submit="login" @sso="loginSso" />
</UiAuthLayout>
```

## Foto kampus + email / Google

Varian `photo` (gaya SIAKAD): foto gedung kampus di kiri, teks sambutan (slot `intro`), form di dalam kartu, dan footer copyright (slot `footer`) di kanan. Starter Nuxt dan Vue sudah memakainya, dengan foto `public/img/unu-building.jpg`. Masuk di sini membuka pemilih modul di bawah.

<Demo src="/preview/login-photo" :height="600" />

```vue
<UiAuthLayout variant="photo" app-name="SIAKAD" image="/img/unu-building.jpg" image-alt="Gedung Universitas Nahdlatul Ulama Yogyakarta">
  <template #intro>
    <p class="text-muted-foreground">Selamat Datang</p>
    <h1 class="text-2xl font-semibold tracking-tight">Sistem Informasi Akademik UNU Yogyakarta</h1>
  </template>
  <UiLoginForm description="" sso-label="Masuk dengan Google" @submit="login" @sso="loginGoogle" />
  <template #footer>Copyright © 2026 SIAKAD UNU Yogyakarta</template>
</UiAuthLayout>
```

## Pilih modul + hak akses

Setelah masuk lewat SSO, akun yang bisa membuka beberapa modul memilih satu modul, lalu hak akses di modul itu (SIAKAD). Hak akses modul terpilih tampil di kanan; tombol "Masuk ke Modul" aktif setelah satu dipilih. Taruh di halaman sendiri (`app/pages/pilih-modul.vue`) dengan latar `bg-muted/60`.

<Demo src="/preview/module-picker" :height="720" />

```vue
<UiModuleRolePicker
  v-model:module="moduleId"
  v-model:role="role"
  :modules="[
    { id: 'siakad', name: 'SIAKAD', code: 'SKD', roles: [{ value: 'dosen', label: 'Dosen' }, { value: 'prodi', label: 'Prodi', description: 'Admin tingkat program studi' }] },
    { id: 'audit', name: 'Audit Log', code: 'ALG', roles: [{ value: 'auditor', label: 'Auditor' }] },
  ]"
  user-name="Ahmad Fauzi"
  user-email="ahmad.fauzi@unu-jogja.ac.id"
  @back="logout"
  @submit="({ module, role }) => enter(module.id, role.value)"
/>
```

## Komponen

| Komponen | Props utama | Emit |
|---|---|---|
| `AuthLayout` | `variant: 'split' \| 'photo' \| 'centered'`, `appName`, `appSubtitle`, `logoSrc`, `image`, `imageAlt`, `tagline` | — (slot default, `aside`, `intro`, `footer`) |
| `LoginForm` | `loading`, `error`, `title`, `description`, `ssoLabel`, `forgotHref`, `identifierLabel` | `submit({ email, password, remember })`, `sso` |
| `ForgotPasswordForm` | `loading`, `sent`, `error`, `backHref` | `submit(email)` |
| `ResetPasswordForm` | `loading`, `error`, `minLength` | `submit(password)` |
| `OtpForm` | `length`, `destination`, `loading`, `error` | `submit(code)`, `resend` |
| `ModuleSelector` | `modules: { id, name, description?, icon?, meta? }[]` | `select(module)` |
| `ModuleRolePicker` | `modules: { id, name, code?, icon?, roles: { value, label, description? }[] }[]`, `v-model:module`, `v-model:role`, `title`, `userName`, `userEmail`, `logoSrc`, `loading`, `hideBack`, `labels` | `submit({ module, role })`, `back` |
| `RoleSelector` | `roles: (string \| { value, label })[]`, `v-model`, `submitLabel`, `loading` | `submit(value)` |
| `AuthHeading` | `title`, `description` | — |

<script setup>
import { GraduationCap, ClipboardCheck } from '@lucide/vue'
</script>

<Demo>
  <div class="grid w-full gap-8 md:grid-cols-2">
    <UiForgotPasswordForm back-href="#" />
    <UiOtpForm destination="a***@unu-jogja.ac.id" />
    <UiResetPasswordForm />
    <UiModuleSelector :modules="[{ id: 'siakad', name: 'SIAKAD', description: 'Sistem Informasi Akademik', icon: GraduationCap, meta: 'Admin, Kaprodi' }, { id: 'oba', name: 'OBA', description: 'Outcome Based Assessment', icon: ClipboardCheck, meta: 'Dosen' }]" />
  </div>
</Demo>

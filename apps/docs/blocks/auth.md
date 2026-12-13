# Auth

`AuthLayout` (split, photo atau centered) + form siap pakai. Form tidak memanggil API — mereka meng-emit `submit`, Anda yang memanggil API.

<Demo src="/preview/login" :height="600" />

```vue
<UiAuthLayout app-name="SIAKAD" tagline="Satu akun untuk seluruh layanan akademik.">
  <UiLoginForm :loading="loading" :error="error" forgot-href="/forgot-password" sso-label="Masuk dengan SSO UNU" @submit="login" @sso="loginSso" />
</UiAuthLayout>
```

## Foto kampus + pilih hak akses

Varian `photo` (gaya SIAKAD): foto gedung kampus di kiri, teks sambutan (slot `intro`), form, dan footer copyright (slot `footer`) di kanan. Starter Nuxt dan Vue sudah memakainya, dengan foto `public/img/unu-building.jpg`. `RoleSelector` untuk akun dengan beberapa hak akses; tombol Masuk aktif setelah satu dipilih.

<Demo src="/preview/login-photo" :height="600" />

```vue
<UiAuthLayout variant="photo" app-name="SIAKAD" image="/img/unu-building.jpg" image-alt="Gedung Universitas Nahdlatul Ulama Yogyakarta">
  <template #intro>
    <p class="text-muted-foreground">Selamat Datang</p>
    <h1 class="text-2xl font-semibold tracking-tight">Sistem Informasi Akademik UNU Yogyakarta</h1>
  </template>
  <UiRoleSelector v-model="role" :roles="['Superadmin', 'Admin Universitas', 'Dosen']" @submit="enter" />
  <template #footer>Copyright © 2026 SIAKAD UNU Yogyakarta</template>
</UiAuthLayout>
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

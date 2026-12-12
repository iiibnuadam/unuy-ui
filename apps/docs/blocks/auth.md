# Auth

`AuthLayout` (split atau centered) + form siap pakai. Form tidak memanggil API — mereka meng-emit `submit`, Anda yang memanggil API.

<Demo src="/preview/login" :height="600" />

```vue
<UiAuthLayout app-name="SIAKAD" tagline="Satu akun untuk seluruh layanan akademik.">
  <UiLoginForm :loading="loading" :error="error" forgot-href="/forgot-password" sso-label="Masuk dengan SSO UNU" @submit="login" @sso="loginSso" />
</UiAuthLayout>
```

## Komponen

| Komponen | Props utama | Emit |
|---|---|---|
| `AuthLayout` | `variant: 'split' \| 'centered'`, `appName`, `appSubtitle`, `logoSrc`, `image`, `tagline` | — (slot default, `aside`) |
| `LoginForm` | `loading`, `error`, `title`, `description`, `ssoLabel`, `forgotHref`, `identifierLabel` | `submit({ email, password, remember })`, `sso` |
| `ForgotPasswordForm` | `loading`, `sent`, `error`, `backHref` | `submit(email)` |
| `ResetPasswordForm` | `loading`, `error`, `minLength` | `submit(password)` |
| `OtpForm` | `length`, `destination`, `loading`, `error` | `submit(code)`, `resend` |
| `ModuleSelector` | `modules: { id, name, description?, icon?, meta? }[]` | `select(module)` |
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

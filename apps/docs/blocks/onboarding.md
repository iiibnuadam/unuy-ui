# Onboarding

Checklist langkah awal ("lengkapi data", "bayar UKT", "isi KRS") dengan progress. Langkah berikutnya disorot dan tombolnya jadi tombol utama.

<Demo src="/preview/home" :height="760" />

```vue
<UiOnboardingChecklist
  title="Langkah mahasiswa baru"
  :steps="[
    { id: 'biodata', title: 'Lengkapi biodata', done: true },
    { id: 'foto', title: 'Unggah pas foto', description: 'Latar merah, maks. 1 MB.', action: 'Unggah' },
    { id: 'ukt', title: 'Bayar UKT', action: 'Bayar' },
  ]"
  dismissible
  @action="go($event.id)"
/>
```

| Prop / event | Keterangan |
|---|---|
| `steps` | `{ id, title, description?, done?, action? }[]`. `action` = label tombol untuk langkah yang belum selesai |
| `title`, `description` | judul kartu (default "Mulai di sini") |
| `dismissible` | tombol tutup, memancarkan `@dismiss` |
| `@action(step)` | tombol langkah diklik |
| slot `footer` | catatan di bawah daftar |

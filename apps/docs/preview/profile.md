---
layout: false
---

<script setup>
import Shell from '../examples/_Shell.vue'
import Page from '../examples/ProfilePage.vue'
</script>

<div class="unu-demo bg-background text-foreground">
<Shell path="/students" :breadcrumbs="[{ title: 'Mahasiswa' }, { title: 'Siti Nurhaliza' }]"><Page /></Shell>
</div>

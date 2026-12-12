---
layout: false
---

<script setup>
import Shell from '../examples/_Shell.vue'
import Page from '../examples/CrudPage.vue'
</script>

<div class="unu-demo bg-background text-foreground">
<Shell path="/students" :breadcrumbs="[{ title: 'Akademik' }, { title: 'Mahasiswa' }]"><Page /></Shell>
</div>

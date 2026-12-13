---
layout: false
---

<script setup>
import Shell from '../examples/_Shell.vue'
import Page from '../examples/SchedulePage.vue'
</script>

<div class="unu-demo bg-background text-foreground">
<Shell path="/calendar" :breadcrumbs="[{ title: 'Akademik' }, { title: 'Jadwal Kuliah' }]"><Page /></Shell>
</div>

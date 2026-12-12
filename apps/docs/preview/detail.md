---
layout: false
---

<script setup>
import Shell from '../examples/_Shell.vue'
import Page from '../examples/DetailPage.vue'
</script>

<div class="unu-demo bg-background text-foreground">
<Shell path="/curriculums" :breadcrumbs="[{ title: 'Akademik' }, { title: 'Kurikulum' }]"><Page /></Shell>
</div>

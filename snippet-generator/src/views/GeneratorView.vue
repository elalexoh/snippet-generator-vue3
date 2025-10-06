<script setup lang="ts">
import ConfigForm from '@/components/features/ConfigForm.vue';
import CodeOutput from '@/components/features/CodeOutput.vue';
// import SnippetInput from '@/components/features/SnippetInput.vue';
</script>

<template>
  <div class="generator-layout">
    <ConfigForm class="config-panel" />
    <CodeOutput class="output-panel" />
  </div>
</template>

<style scoped>
.generator-layout {
  display: grid;
  grid-template-columns: 350px 1fr; /* 350px para el formulario, el resto para el código */
  min-height: 100vh;
}
</style>
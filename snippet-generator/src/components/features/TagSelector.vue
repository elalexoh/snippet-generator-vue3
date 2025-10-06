<script setup lang="ts">
import { useGeneratorStore } from '@/composables/store/useGeneratorStore';
import { storeToRefs } from 'pinia';

const store = useGeneratorStore();
const { htmlTag } = storeToRefs(store); // Enlace bidireccional

// Opciones básicas de etiquetas
const tags = ['div', 'button', 'a', 'p', 'h1', 'span'];
</script>

<template>
  <div class="tag-selector">
    <label for="html-tag">Elemento Base:</label>
    <select id="html-tag" v-model="htmlTag">
      <option v-for="tag in tags" :key="tag" :value="tag">{{ tag.toUpperCase() }}</option>
    </select>
  </div>
</template>

<style scoped>
.tag-selector {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 20px;
  background-color: #f2f2f2;
  border-bottom: 1px solid #ccc;
}
label {
  font-weight: bold;
}
select {
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #aaa;
}
</style>
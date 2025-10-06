<script setup lang="ts">
import BaseButton from '../base/BaseButton.vue';
import { useGeneratorStore } from '@/composables/store/useGeneratorStore';
import { baseButtonSnippet } from '@/composables/store/defaultSnippets'; // Importar la plantilla

const store = useGeneratorStore();

function loadButton() {
  store.loadDefaultSnippet(baseButtonSnippet);
}
</script>

<template>
  <div class="snippet-selector">
    <h4>Cargar Plantilla Rápida</h4>
    <BaseButton text="BaseButton" @click="loadButton" class="template-btn" />
    
    </div>
</template>

<style scoped>
.snippet-selector {
  padding: 15px 20px;
  background-color: #f8f8f8;
  border-bottom: 1px solid #ccc;
  display: flex;
  align-items: center;
  gap: 10px;
}
h4 {
    margin: 0;
    font-size: 1em;
    font-weight: 500;
}
.template-btn {
    background-color: #2c3e50;
    padding: 8px 12px;
}
</style>
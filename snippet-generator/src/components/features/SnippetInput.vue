<script setup lang="ts">
import { ref } from 'vue';
import { useGeneratorStore } from '@/composables/store/useGeneratorStore';
import BaseButton from '../base/BaseButton.vue';

const store = useGeneratorStore();
const inputCode = ref('');

function processCode() {
    if (inputCode.value) {
        store.analyzeSnippet(inputCode.value);
    }
}
</script>

<template>
    <div class="snippet-input">
        <h2>🔬 Analizar Código Existente</h2>
        <textarea 
            v-model="inputCode" 
            placeholder="Pega tu snippet de componente aquí..."
        ></textarea>
        <BaseButton text="Analizar y Cargar Configuración" @click="processCode" />
    </div>
</template>

<style scoped>
.snippet-input {
    padding: 20px;
    border-bottom: 1px solid #ccc;
    background-color: #ffffff;
}
textarea {
    width: 100%;
    min-height: 250px;
    padding: 10px;
    margin: 10px 0;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-family: monospace;
    resize: vertical;
}
</style>
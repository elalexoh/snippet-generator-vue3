<script setup lang="ts">
import { useCodeGenerator } from '@/composables/useCodeGenerator';
import BaseButton from '@/components/base/BaseButton.vue';
import LiveCodePreview from './LiveCodePreview.vue';
import { ref, watch, nextTick } from 'vue';
import hljs from 'highlight.js';
import 'highlight.js/styles/monokai.css';
import SnippetInput from './SnippetInput.vue';

const { finalCode } = useCodeGenerator();
const buttonText = ref('Copiar Código');

const codeBlockRef = ref<HTMLElement | null>(null);

function highlightCode() {
  if (codeBlockRef.value) {
    const element = codeBlockRef.value;
    
    // --- SOLUCIÓN CRÍTICA: Limpiar la marca de highlight.js ---
    // 1. Eliminar la marca de "ya resaltado"
    delete element.dataset.highlighted; 
    
    // 2. Limpiar las clases de Highlight.js si las hay (opcional, pero buena práctica)
    element.className = 'language-html'; 
    
    // 3. Aplicar el highlighting de nuevo
    hljs.highlightElement(element); 
  }
}

// Observar los cambios en el código final y re-renderizar
watch(finalCode, async () => {
    // nextTick asegura que el DOM ya se actualizó con el nuevo texto antes de aplicar el highlight
    await nextTick(); 
    highlightCode();
}, { immediate: true });

function copyToClipboard() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(finalCode.value).then(() => {
      buttonText.value = '¡Copiado! ✅';
      setTimeout(() => {
        buttonText.value = 'Copiar Código';
      }, 2000);
    }).catch(err => {
      console.error('Error al copiar:', err);
      buttonText.value = 'Error ❌';
    });
  } else {
    alert("Tu navegador no soporta la API de portapapeles. Copia manualmente.");
  }
}
</script>

<template>
  <div class="code-output">

    <SnippetInput />

    <LiveCodePreview /> 

    <div class="header">
        <h2>Resultado del Snippet</h2>
        <BaseButton :text="buttonText" @click="copyToClipboard" />
    </div>
    
    <pre class="code-block"><code ref="codeBlockRef" class="language-html">{{ finalCode }}</code></pre>
    
    <p class="hint">El código se actualiza automáticamente al cambiar las opciones.</p>
  </div>
</template>

<style scoped>
.code-output {
  padding: 20px;
  height: 100vh;
  overflow-y: auto;
}
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}
.code-block {
  background-color: #2d2d2d;
  color: #cccccc;
  padding: 15px;
  border-radius: 8px;
  overflow-x: auto;
  font-family: monospace;
  white-space: pre; /* Mantiene saltos de línea y espacios */
}
.hint {
    margin-top: 15px;
    font-style: italic;
    color: #666;
}
</style>
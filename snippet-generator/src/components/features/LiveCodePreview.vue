<script setup lang="ts">
import { useGeneratorStore } from '@/composables/store/useGeneratorStore';
import { computed } from 'vue';
import { storeToRefs } from 'pinia'; // Asegúrate de importar storeToRefs

const store = useGeneratorStore();

// Desestructurar para obtener el nombre del componente de forma reactiva
const { componentName, htmlTag, propsDefinitions} = storeToRefs(store); 

// Genera un objeto de estilo dinámico a partir del store
const componentStyles = computed(() => ({
    backgroundColor: store.backgroundColor,
    padding: store.padding,
    border: store.borderStyle,
    color: store.textColor,
    // ... otros estilos
}));

// Genera el texto que se verá dentro del componente
const previewText = computed(() => {
  // return componentName.value.includes('Button') ? store.propsDefinitions.find(p => p.name === 'text')?.defaultValue || 'ButtonComponent' : `Componente: ${componentName.value}`;
    // Usar htmlTag.value para la condición
    if (htmlTag.value === 'button') {
        return propsDefinitions.value.find(p => p.name === 'text')?.defaultValue || 'ButtonComponent';
    }
    return `Elemento: <${htmlTag.value}>`;
});

// Condición para renderizar el botón
const isButton = computed(() => {
    return htmlTag.value === 'button'; 
    // return componentName.value.toLowerCase().includes('button');
});
</script>

<template>
  <div class="live-preview-container">
    <h4>Vista Previa en Vivo</h4>
    
    <div class="preview-wrapper">
        
        <component 
            :is="htmlTag" 
            class="preview-element" 
            :style="componentStyles"
            :disabled="htmlTag === 'button' ? store.propsDefinitions.find(p => p.name === 'isDisabled')?.defaultValue === 'true' : undefined"
        >
            <template v-if="htmlTag === 'div' || htmlTag === 'p'">
                <h1>{{ previewText }}</h1>
            </template>
            <template v-else>
                {{ previewText }}
            </template>
            
        </component>

    </div>
  </div>
</template>

<style scoped>
/* ... (Estilos existentes para .live-preview-container) ... */

.preview-wrapper {
    /* Centra el elemento para que el botón se vea flotante */
    display: flex;
    justify-content: center; 
    align-items: center;
    min-height: 100px;
}

.preview-element {
    /* Estilos base para ambos */
    min-height: 50px;
    width: auto; /* Permite que el botón se ajuste al contenido */
    transition: all 0.2s ease-in-out;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    text-align: center;
    border-radius: 4px; /* Un poco de borde para el botón */
}

button.preview-element {
    /* Sobrescribir el estilo del div para el botón */
    cursor: pointer;
    font-size: 1em;
    font-weight: bold;
    /* Los demás estilos vienen de :style="componentStyles" */
}

button.preview-element:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

h1 {
    font-size: 1.2em;
    margin: 0;
}
</style>
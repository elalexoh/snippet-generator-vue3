<script setup lang="ts">
import BaseInput from '../base/BaseInput.vue';
import BaseButton from '../base/BaseButton.vue';
import PropRow from '../features/PropRow.vue';
import { useGeneratorStore } from '@/composables/store/useGeneratorStore';
import SnippetSelector from './SnippetSelector.vue';
import TagSelector from './TagSelector.vue';

// Acceder al Store (Pinia)
const store = useGeneratorStore();

// Utiliza v-model con las propiedades del Store (¡Recomendado por Pinia!)
// Para evitar escribir (store.setName) en cada input, usamos v-model directo.
</script>

<template>
  <div class="config-form">
    <SnippetSelector /> 

    <h2>⚙️ Configuración del Componente</h2>

    <BaseInput label="Nombre del Componente" v-model="store.componentName" />

    <TagSelector/>

    <div class="checkbox-group">
        <input type="checkbox" id="ts" v-model="store.useTypeScript" />
        <label for="ts">Usar TypeScript</label>
    </div>

    <div class="checkbox-group">
        <input type="checkbox" id="setup" v-model="store.includeScriptSetup" />
        <label for="setup">Usar &lt;script setup&gt;</label>
    </div>

    <h3>Definición de Props (Propiedades)</h3>
    <div class="props-list">
      <PropRow
        v-for="prop in store.propsDefinitions"
        :key="prop.id"
        :prop-data="prop"
        @update:propData="store.updateProp"
        @remove="store.removeProp(prop.id)"
      />
      <BaseButton text="+ Agregar Propiedad" @click="store.addProp" />
    </div>

    <h3>🎨 Estilos Visuales (Live Preview)</h3>
    <BaseInput 
        label="Color de Fondo (Ej: #FFF)" 
        v-model="store.backgroundColor" 
    />
    <BaseInput 
        label="Padding (Ej: 15px)" 
        v-model="store.padding" 
    />
    <BaseInput 
        label="Color de Texto (Ej: #333)" 
        v-model="store.textColor" 
    />
    <BaseInput 
        label="Borde (Ej: 1px solid #ccc)" 
        v-model="store.borderStyle" 
    />

  </div>
</template>

<style scoped>
.config-form {
  padding: 20px;
  border-right: 1px solid #ccc;
  height: 100vh;
  overflow-y: auto;
}
h2, h3 {
  color: #35495e; /* Azul Vue */
}
.checkbox-group {
    margin-bottom: 15px;
}
.checkbox-group input {
    margin-right: 10px;
}
</style>
<script setup lang="ts">
import BaseButton from '../base/BaseButton.vue';
import BaseInput from '../base/BaseInput.vue'; 
import type { PropDefinition } from '@/types/IGenerator';

const props = defineProps<{
  propData: PropDefinition;
}>();

const emit = defineEmits(['update:propData', 'remove']);

// Crea una copia reactiva de la propData para usar con v-model localmente
const propState = computed({
    get: () => props.propData,
    set: (value) => emit('update:propData', value)
});

// Tipos disponibles
const propTypes = ['string', 'number', 'boolean', 'array', 'object', 'any'];

import { computed } from 'vue';
</script>

<template>
  <div class="prop-row">
    <BaseInput v-model="propState.name" label="Nombre" />

    <div class="prop-control">
      <label>Tipo</label>
      <select v-model="propState.type">
        <option v-for="type in propTypes" :key="type" :value="type">{{ type }}</option>
      </select>
    </div>

    <div class="prop-control checkbox">
      <input type="checkbox" v-model="propState.required" :id="`req-${propData.id}`" />
      <label :for="`req-${propData.id}`">Requerida</label>
    </div>

    <BaseButton text="-" @click="$emit('remove')" class="remove-btn" />
  </div>
</template>

<style scoped>
.prop-row {
  display: grid;
  grid-template-columns: 2fr 1.5fr 1fr 0.5fr;
  gap: 10px;
  align-items: center;
  margin-bottom: 10px;
  padding: 10px;
  border: 1px solid #eee;
  border-radius: 4px;
}
.prop-control label {
  font-weight: bold;
  display: block;
}
.checkbox {
  text-align: center;
}
.remove-btn {
  background-color: #e74c3c;
  padding: 8px;
}
</style>
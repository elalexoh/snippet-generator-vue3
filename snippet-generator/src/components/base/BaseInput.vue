<script setup lang="ts">
// V-model en Vue 3 usa 'modelValue' para el valor y 'update:modelValue' para el evento
defineProps<{
  modelValue: string;
  label: string;
}>();

const emit = defineEmits(['update:modelValue']);

function handleInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value);
}
</script>

<template>
  <div class="base-input">
    <label>{{ label }}</label>
    <input :value="modelValue" @input="handleInput" type="text" />
  </div>
</template>

<style scoped>
.base-input {
  margin-bottom: 15px;
}
label {
  display: block;
  font-weight: bold;
  margin-bottom: 5px;
}
input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
</style>
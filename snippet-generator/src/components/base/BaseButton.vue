<script setup lang="ts">
defineProps<{
  text: string;
}>();
</script>

<template>
  <button @click="$emit('click')">
    {{ text }}
  </button>
</template>

<style scoped>
button {
  padding: 10px 15px;
  background-color: #42b883; /* Verde Vue */
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}
button:hover {
  background-color: #33a06f;
}
</style>
// src/composables/useCodeGenerator.ts

import { computed } from 'vue';
import { useGeneratorStore } from '@/composables/store/useGeneratorStore';
import { storeToRefs } from 'pinia'; // Necesario para mantener la reactividad en el composable

export function useCodeGenerator() {
  const store = useGeneratorStore();

  // Desenvuelve TODAS las propiedades reactivas del store para que Vue pueda rastrearlas.
  const { 
    componentName, 
    useTypeScript, 
    propsDefinitions,
    backgroundColor, 
    padding,
    borderStyle,
    textColor
  } = storeToRefs(store); 

  // --- Bloque <script setup> ---

  const scriptBlock = computed(() => {
    // Las variables desenvueltas son Refs, por lo que usamos .value
    let code = `<script setup${useTypeScript.value ? ' lang="ts"' : ''}>\n`;
    
    // 2. Definición de Props
    if (propsDefinitions.value.length > 0) {
      if (useTypeScript.value) {
        // Genera la interfaz de TypeScript para las props
        code += `import type { PropType } from 'vue';\n\n`;
        code += `interface ${componentName.value}Props {\n`; // <-- USAMOS componentName.value
        
        propsDefinitions.value.forEach(p => {
            const required = p.required ? '' : ' | undefined';
            code += `  ${p.name}: ${p.type}${required};\n`;
        });
        code += `}\n\n`;
        
        // Uso de defineProps con el tipo de interfaz
        code += `const props = defineProps<${componentName.value}Props>();\n`;

      } else {
        // Lógica de props sin TypeScript
        code += `const props = defineProps({\n`;
        propsDefinitions.value.forEach(p => {
            code += `  ${p.name}: { type: ${p.type.charAt(0).toUpperCase() + p.type.slice(1)}, required: ${p.required} },\n`;
        });
        code += `});\n`;
      }
      
      // Añadir definición de emits si es un botón (para el evento @click)
      if (componentName.value.toLowerCase().includes('button')) {
        code += `\nconst emits = defineEmits(['click']);\n`;
      }
    }
    
    code += `</script>`;
    return code;
  });

  // --- Bloque <template> ---

  const templateBlock = computed(() => {
    
    // USAMOS componentName.value y propsDefinitions.value
    const kebabCaseName = componentName.value.toLowerCase().replace(/([A-Z])/g, '-$1').toLowerCase();
    let template = `\n<template>\n  <div class="${kebabCaseName}">\n`;

    // Lógica Condicional: Botón vs. Genérico
    if (componentName.value.toLowerCase().includes('button')) { 
      
      // LÓGICA DEL BOTÓN
      template += `    <button\n`;
      template += `      :disabled="props.isDisabled"\n`; 
      template += `      @click="$emit('click')"\n`; // Emitir el evento 'click'
      template += `    >\n`;
      template += `      {{ props.text }}\n`; // Contenido del texto
      template += `    </button>\n`;

    } else {
      // LÓGICA GENÉRICA (h1)
      const firstPropName = propsDefinitions.value.length > 0 ? propsDefinitions.value[0].name : 'propDeEjemplo';
      template += `    <h1>Componente: {{ props.${firstPropName} }}</h1>\n`;
    }

    // Cierra la plantilla
    template += `  </div>\n`;
    template += `</template>`;

    return template;
  });

  // --- Bloque <style> ---

  const styleBlock = computed(() => {
    // USAMOS componentName.value y las props de estilo
    const kebabCaseName = componentName.value.toLowerCase().replace(/([A-Z])/g, '-$1').toLowerCase();
    
    let styles = `\n<style scoped>\n`;
    
    if (componentName.value.toLowerCase().includes('button')) { 
      // Estilos para el botón
      styles += `.${kebabCaseName} button {\n`;
      styles += `  background-color: ${backgroundColor.value};\n`; 
      styles += `  padding: ${padding.value};\n`; 
      styles += `  color: ${textColor.value};\n`; 
      styles += `  border: ${borderStyle.value};\n`; 
      styles += `  border-radius: 4px;\n`;
      styles += `  cursor: pointer;\n`;
      styles += `  transition: background-color 0.3s;\n`;
      styles += `}\n`;
      styles += `.${kebabCaseName} button:hover {\n`;
      styles += `  opacity: 0.9;\n`;
      styles += `}\n`;
      styles += `.${kebabCaseName} button:disabled {\n`;
      styles += `  opacity: 0.5;\n`;
      styles += `  cursor: not-allowed;\n`;
      styles += `}\n`;
      
    } else {
      // Estilos por defecto
      styles += `.${kebabCaseName} {\n`;
      styles += `  background-color: ${backgroundColor.value};\n`;
      styles += `  padding: ${padding.value};\n`;
      styles += `  border: ${borderStyle.value};\n`;
      styles += `  color: ${textColor.value};\n`; 
      styles += `}\n`;
    }
    
    styles += `</style>\n`;
    return styles;
  });

  // --- Código final ---

  const finalCode = computed(() => {
    // La concatenación final, que es rastreada por el componente CodeOutput.vue
    return scriptBlock.value + templateBlock.value + styleBlock.value;
  });

  return { finalCode };
}
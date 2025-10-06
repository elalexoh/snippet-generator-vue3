import { defineStore } from 'pinia';
import type { PropDefinition } from '@/types/IGenerator';
import { baseButtonSnippet } from './defaultSnippets';

import { ref } from 'vue';

export const useGeneratorStore = defineStore('generator', () => {
  // --- ESTADO ---
  const componentName = ref('MyComponent');
  const useTypeScript = ref(true);
  const includeScriptSetup = ref(true);
  const propsDefinitions = ref<PropDefinition[]>([]);

  const backgroundColor = ref('#F3F4F6'); // Gris claro por defecto
  const padding = ref('15px');
  const borderStyle = ref('1px solid #C0C0C0');
  const textColor = ref('#35495E'); // Azul Vue

  const htmlTag = ref('div'); // Valor por defecto

  // let nextPropId = 1; // Contador interno para IDs únicos
  const nextPropId = ref(1);
  

  function setName(name: string) {
    componentName.value = name;
  }
  
  function addProp() {
    propsDefinitions.value.push({
      id: nextPropId.value++,
      name: `prop${nextPropId.value}`,
      type: 'string',
      required: false,
      defaultValue: '',
    });
  }

  function removeProp(id: number) {
    propsDefinitions.value = propsDefinitions.value.filter(prop => prop.id !== id);
  }

  function updateProp(updatedProp: PropDefinition) {
    const index = propsDefinitions.value.findIndex(p => p.id === updatedProp.id);
    if (index !== -1) {
      propsDefinitions.value[index] = updatedProp;
    }
  }

  function setBackgroundColor(color: string) {
    backgroundColor.value = color;
  }

  function setPadding(value: string) {
    padding.value = value;
  }

  function loadDefaultSnippet(snippetData: typeof baseButtonSnippet) {
    // 1. Resetear y aplicar configuraciones generales
    componentName.value = snippetData.componentName;
    useTypeScript.value = snippetData.useTypeScript;
    includeScriptSetup.value = snippetData.includeScriptSetup;
    
    // 2. Aplicar estilos
    backgroundColor.value = snippetData.backgroundColor;
    padding.value = snippetData.padding;
    borderStyle.value = snippetData.borderStyle;
    textColor.value = snippetData.textColor;

    // 3. Cargar Props (IMPORTANTE: actualizar nextPropId)
    propsDefinitions.value = snippetData.propsDefinitions;
    
    // 4. Resetear el contador de IDs para que las nuevas props no choquen
    // Se establece el ID más alto + 1
    const maxId = propsDefinitions.value.reduce((max, prop) => Math.max(max, prop.id), 0);
    nextPropId.value = maxId + 1;

    htmlTag.value = 'button'
  }

  function setHtmlTag(tag: string) {
      htmlTag.value = tag;
  }

  function resetState() {
    componentName.value = 'AnalyzedComponent';
    useTypeScript.value = true;
    includeScriptSetup.value = true;
    propsDefinitions.value = [];
    backgroundColor.value = '#F3F4F6'; 
    padding.value = '15px';
    borderStyle.value = '1px solid #C0C0C0';
    textColor.value = '#35495E';
    nextPropId.value = 1; 
    htmlTag.value = 'div';
  }

  function analyzeSnippet(fullCode: string) {
    // 1. Resetear el estado actual
    resetState(); // (Necesitas crear esta función o simplemente actualizar todos los valores)

    // 2. Extraer el nombre del componente (Busca la clase CSS principal)
    const nameMatch = fullCode.match(/<div class="([a-z0-9-]+)"/i);
    if (nameMatch && nameMatch[1]) {
        // Convierte kebab-case a PascalCase (ej: base-button -> BaseButton)
        const namePascalCase = nameMatch[1].split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
        componentName.value = namePascalCase;
    }

    const tagMatch = fullCode.match(/<template>\s*<div[^>]*>\s*<([a-z0-9]+)/i);
    if (tagMatch && tagMatch[1]) {
        htmlTag.value = tagMatch[1];
    } else {
        htmlTag.value = 'div'; // Fallback
    }
    
    // 3. Extraer Props
    const propsRegex = /interface \w+Props\s*\{([\s\S]*?)\}/i;
    const propsMatch = fullCode.match(propsRegex);
    const newProps: PropDefinition[] = [];
    nextPropId.value = 1;

    console.debug('[propsRegex]',propsRegex)
    
    if (propsMatch && propsMatch[1]) {
        const propsContent = propsMatch[1];
        // Busca cada prop: name: type | undefined;
        const propLineRegex = /(\w+):\s*(\w+)\s*(\s*\|\s*undefined)?;/g;
        
        let lineMatch;
        console.debug('[lineMatch]',lineMatch)

        while ((lineMatch = propLineRegex.exec(propsContent)) !== null) {
            newProps.push({
                id: nextPropId.value++,
                name: lineMatch![1].trim(),
                type: lineMatch[2].trim(),
                required: !lineMatch[3], // Si NO tiene '| undefined', es requerido
                defaultValue: '', // No se puede extraer valor por defecto fácilmente, se deja vacío
            });
        }
    }
    propsDefinitions.value = newProps;

    // 4. Extraer Estilos (Simplemente buscamos los valores de las props de estilo)
    const styleRegex = /background-color:\  s*([^;]+)/i;
    const paddingRegex = /padding:\s*([^;]+)/i;
    const colorRegex = /color:\s*([^;]+)/i;
    const borderRegex = /border:\s*([^;]+)/i;

    const backgroundRegex = /background-color:\s*([^;]+)/i;
    const textColorRegex = /(?<!background-)color:\s*([^;]+)/i; 
    
    console.debug('[backgroundRegex]', fullCode.match(backgroundRegex)?.[1].trim())
    console.debug('[textColorRegex]', fullCode.match(textColorRegex)?.[1].trim())

    backgroundColor.value = fullCode.match(backgroundRegex)?.[1].trim() || '#F3F4F6';
    padding.value = fullCode.match(paddingRegex)?.[1].trim() || '15px';
    textColor.value = fullCode.match(textColorRegex)?.[1].trim() || '#35495E';
    borderStyle.value = fullCode.match(borderRegex)?.[1].trim() || '1px solid #C0C0C0';
    
    // Si queremos ser más precisos con los estilos, buscaríamos dentro del selector button.
  }

  return {
    componentName,
    useTypeScript,
    includeScriptSetup,
    propsDefinitions,
    setName,
    addProp,
    removeProp,
    updateProp,
    backgroundColor,
    padding,
    borderStyle,
    textColor,
    setBackgroundColor,
    setPadding,
    loadDefaultSnippet,
    analyzeSnippet,
    htmlTag,
    setHtmlTag,
  };
});
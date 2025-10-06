import type { PropDefinition } from '@/types/IGenerator';

// Plantilla para un componente BaseButton
export const baseButtonSnippet = {
  // Configuración general
  componentName: 'BaseButton',
  useTypeScript: true,
  includeScriptSetup: true,

  // Definición de Props
  propsDefinitions: [
    {
      id: 1,
      name: 'text',
      type: 'string',
      required: true,
      defaultValue: '',
    },
    {
      id: 2,
      name: 'isDisabled',
      type: 'boolean',
      required: false,
      defaultValue: 'false',
    },
  ] as PropDefinition[], // Aseguramos el tipado

  // Estilos visuales
  backgroundColor: '#42B883', // Verde Vue
  padding: '10px 15px',
  borderStyle: 'none',
  textColor: '#ffffff',
  // ... cualquier otra configuración
};
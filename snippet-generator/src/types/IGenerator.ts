export interface PropDefinition {
  id: number; // Usado para v-for y Pinia
  name: string; // El nombre de la prop (ej: 'title')
  type: 'string' | 'number' | 'boolean' | 'array' | 'object' | 'any'; // El tipo de dato
  required: boolean; // Si es requerida
  defaultValue: string; // Valor por defecto
}
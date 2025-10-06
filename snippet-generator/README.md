🚀 Snippet Gen: Vue Component Reverse Engineer & Code Generator
Descripción de GitHub (188 caracteres):

Herramienta interactiva para desarrolladores Vue.js. Genera snippets de código limpios a partir de una configuración visual de props y estilos. También realiza ingeniería inversa pegando código para reconstruir la configuración del componente. Vista previa en vivo y control del elemento base.

💡 ¿Qué es Snippet Gen?
Snippet Gen es una aplicación web diseñada para acelerar el desarrollo de componentes Vue 3. Transforma la forma en que trabajas con los snippets al ofrecer dos funcionalidades clave:

Ingeniería Inversa: Pega un componente Vue (.vue SFC) existente y la herramienta analiza su código para extraer automáticamente el nombre, las props (tipos y requisitos) y los estilos CSS.

Generación de Código: Configura visualmente los estilos y la estructura de datos, y Snippet Gen genera al instante el código Vue 3, listo para copiar y usar en tu proyecto.

La aplicación te da el control total sobre el elemento HTML base a generar (<button>, <a>, <div>, etc.), desvinculando la estructura del código del nombre del componente.

⚙️ Características Técnicas
Estado Reactivo con Pinia: Utiliza Pinia (Composition API) para una gestión de estado predecible y performante.

Análisis Robusto: Implementa expresiones regulares específicas para el análisis de snippets (analyzeSnippet), extrayendo datos clave como background-color, padding, props tipadas y la etiqueta HTML base.

Generación Condicional: La generación de los bloques <template> y <style> es completamente dinámica, ajustándose al elemento HTML (htmlTag) y a las props definidas.

Sincronización: Uso riguroso de storeToRefs y computed para asegurar que la Vista Previa en Vivo y el Código Final se actualicen en milisegundos.

🛠️ Instalación y Uso
Este proyecto asume que se está ejecutando dentro de un entorno Vue 3/Vite con TypeScript.

1. Requisitos Previos
Necesitas tener Node.js y npm/yarn instalados.

2. Pasos de Instalación
Bash

# 1. Clona el repositorio
git clone https://github.com/elalexoh/snippet-generator
cd SnippetGen

# 2. Instala las dependencias (Vue, Pinia, TypeScript, etc.)
npm install
# o
yarn install

# 3. Inicia el servidor de desarrollo
npm run dev
# o
yarn dev
3. Uso
Configuración: Utiliza el panel de Configuración para definir el nombre del componente, las props, los estilos y el Elemento Base (htmlTag).

Análisis: Pega un componente .vue completo en el área de Analizar Código Existente. La configuración se actualizará automáticamente.

Vista Previa: Observa los cambios en tiempo real en el panel de Vista Previa en Vivo.

Resultado: Copia el código final (<script>, <template>, <style>) generado en el panel Resultado del Snippet.

🤝 Contribuciones
¡Las contribuciones son bienvenidas! Si deseas mejorar la precisión del analizador de snippets (especialmente las expresiones regulares) o añadir más opciones de estilo, por favor, abre un issue o envía un Pull Request.

📄 Licencia
Este proyecto está bajo la Licencia MIT. Consulta el archivo LICENSE para más detalles.
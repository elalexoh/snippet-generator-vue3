// src/router/index.ts

import App from '@/App.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  // 1. Historial: Usa el modo de historial basado en el navegador (URLs limpias)
  history: createWebHistory(import.meta.env.BASE_URL),
  
  // 2. Definición de Rutas
  routes: [
    {
      path: '/',
      name: 'Home',
      component: App,
      // Si quieres redirigir la ruta raíz a tu generador
    },
  ],
});

export default router;
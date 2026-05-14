<script setup>
import { useRoute } from 'vue-router'
import { useAuthStore } from './stores/auth'
import TopNavbar from './components/layout/TopNavbar.vue'

const route = useRoute()
const authStore = useAuthStore()
</script>

<template>
  <div
    class="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-indigo-500/30 selection:text-white flex flex-col overflow-x-hidden"
  >
    <!-- Top Navbar with Tabs (visible only when authenticated) -->
    <TopNavbar v-if="authStore.isAuthenticated" />

    <!-- Main Content Canvas -->
    <main :class="['flex-1 p-6 md:p-8 lg:p-10 mx-auto w-full', authStore.isAuthenticated ? 'max-w-7xl' : '']">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>

    <!-- Bottom Status Bar / Footer (visible only when authenticated) -->
    <footer
      v-if="authStore.isAuthenticated"
      class="flex-none h-10 border-t border-zinc-800 bg-zinc-950 px-8 flex items-center justify-between text-[10px] text-zinc-500 uppercase tracking-widest font-bold"
    >
      <div class="flex items-center gap-4">
        <span class="flex items-center gap-1.5"
          ><div class="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
          Système Connecté</span
        >
        <span>Port: 3000</span>
      </div>
      <div>© 2024 TaskFlow Enterprise</div>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-display: 'Space Grotesk', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

.font-display {
  font-family: var(--font-display);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease-out;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

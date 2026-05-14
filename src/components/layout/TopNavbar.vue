<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import { Bell, Search } from 'lucide-vue-next';

const router = useRouter();
const route = useRoute();

const navItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'Teams', path: '/teams' },
  { name: 'Tasks', path: '/tasks' },
  { name: 'Kanban', path: '/kanban' },
];

const secondaryNav = [
  { name: 'Settings', path: '/settings' },
];

const isActive = (path: string) => {
  if (path === '/') return route.path === '/';
  return route.path.startsWith(path);
};

const navigate = (path: string) => {
  router.push(path);
};
</script>

<template>
  <header class="flex-none border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md px-8 pt-6 sticky top-0 z-50">
    <div class="flex justify-between items-end mb-4">
      <div class="flex items-center gap-3 cursor-pointer" @click="navigate('/')">
        <div class="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">T</div>
        <h1 class="text-xl font-semibold tracking-tight text-white">TaskFlow <span class="text-zinc-500 font-normal text-sm ml-2">v4.2.1</span></h1>
      </div>

      <div class="flex items-center gap-6 mb-1">
        <!-- Compact Search -->
        <div class="hidden md:flex items-center bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 focus-within:ring-1 focus-within:ring-indigo-500 h-9">
          <Search class="w-3.5 h-3.5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search..."
            class="bg-transparent border-none outline-none text-xs text-zinc-300 ml-2 w-32"
          />
        </div>

        <!-- Avatars & Notifications -->
        <div class="flex items-center gap-4">
          <div class="flex -space-x-2">
            <div title="Marcus Chen" class="w-8 h-8 rounded-full border-2 border-zinc-900 bg-emerald-500 flex items-center justify-center text-[10px] font-bold text-white cursor-help">MC</div>
            <div title="Elena Rodriguez" class="w-8 h-8 rounded-full border-2 border-zinc-900 bg-blue-500 flex items-center justify-center text-[10px] font-bold text-white cursor-help">ER</div>
            <div class="w-8 h-8 rounded-full border-2 border-zinc-900 bg-zinc-700 flex items-center justify-center text-[10px] font-bold text-zinc-400">+4</div>
          </div>
          <button class="p-2 rounded-full hover:bg-zinc-800 text-zinc-400 relative">
            <Bell class="w-5 h-5" />
            <span class="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-zinc-900"></span>
          </button>
        </div>
      </div>
    </div>

    <!-- Tabs Navigation -->
    <nav class="flex gap-8">
      <button
        v-for="item in [...navItems, ...secondaryNav]"
        :key="item.path"
        @click="navigate(item.path)"
        class="pb-4 text-sm font-medium transition-colors border-b-2"
        :class="isActive(item.path)
          ? 'text-indigo-400 border-indigo-400'
          : 'text-zinc-400 hover:text-zinc-200 border-transparent'"
      >
        {{ item.name }}
      </button>
    </nav>
  </header>
</template>

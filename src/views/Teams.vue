<script>
import { ref } from 'vue';
import { Users, Plus, Filter, Search, MoreVertical } from 'lucide-vue-next';

const teams = [
  { id: 1, name: 'Design Systems', lead: 'Sarah Jenks', members: 8, project: 'Neural Engine', velocity: 94, avatar: 'SJ' },
  { id: 2, name: 'Core Infrastructure', lead: 'David Kim', members: 12, project: 'Edge Cluster', velocity: 88, avatar: 'DK' },
  { id: 3, name: 'Security Audit', lead: 'Elena Rodriguez', members: 5, project: 'Vault-X', velocity: 100, avatar: 'ER' },
  { id: 4, name: 'Product Marketing', lead: 'Marcus Lee', members: 6, project: 'Global Launch', velocity: 76, avatar: 'ML' },
];
</script>

<template>
  <div class="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div>
        <h2 class="text-3xl font-bold text-white tracking-tight">Équipes de Projet</h2>
        <p class="text-zinc-500 text-sm mt-1">Gérez vos ressources et suivez la vélocité de chaque unité.</p>
      </div>
      <div class="flex gap-3">
        <button class="bg-zinc-900 border border-zinc-800 text-zinc-400 p-2.5 rounded-lg hover:bg-zinc-800 transition-all">
          <Filter class="w-4 h-4" />
        </button>
        <button class="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg text-xs font-bold shadow-lg shadow-indigo-500/20 flex items-center gap-2 transition-all active:scale-95">
          <Plus class="w-4 h-4" /> Nouvelle Équipe
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="team in teams" :key="team.id" class="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-sm hover:border-zinc-700 transition-all group relative overflow-hidden">
        <div class="flex justify-between items-start mb-6">
          <div class="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 font-bold group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
             {{ team.avatar }}
          </div>
          <button class="text-zinc-600 hover:text-zinc-400">
            <MoreVertical class="w-4 h-4" />
          </button>
        </div>

        <h3 class="text-lg font-bold text-white mb-0.5">{{ team.name }}</h3>
        <p class="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-6">{{ team.project }}</p>

        <div class="space-y-4 pt-4 border-t border-zinc-800/50">
          <div class="flex justify-between text-xs">
            <span class="text-zinc-500">Lead</span>
            <span class="text-zinc-200 font-medium">{{ team.lead }}</span>
          </div>
          <div class="flex justify-between text-xs">
            <span class="text-zinc-500">Membres</span>
            <span class="text-zinc-200 font-medium">{{ team.members }}</span>
          </div>
          <div class="pt-2">
            <div class="flex justify-between items-center mb-1.5">
              <span class="text-[10px] font-bold text-zinc-600 uppercase tracking-tighter">Vélocité</span>
              <span class="text-[10px] font-bold text-indigo-400">{{ team.velocity }}%</span>
            </div>
            <div class="h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div :style="{ width: team.velocity + '%' }" class="h-full bg-indigo-500 rounded-full transition-all duration-1000"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { Users, Plus, Globe, Lock } from 'lucide-vue-next';
import { useTeamStore } from '../stores/teams';

const teamStore = useTeamStore();

onMounted(() => {
  teamStore.fetchTeams();
});
</script>

<template>
  <div class="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div>
        <h2 class="text-3xl font-bold text-white tracking-tight">Vos Équipes</h2>
        <p class="text-zinc-500 text-sm mt-1">Gérez vos collaborations et structures d'équipe.</p>
      </div>
      <button class="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg text-xs font-bold shadow-lg shadow-indigo-500/20 flex items-center gap-2 transition-all active:scale-95">
        <Plus class="w-4 h-4" /> Nouvelle Équipe
      </button>
    </div>

    <div v-if="teamStore.loading && teamStore.teams.length === 0" class="flex justify-center py-20">
       <div class="w-8 h-8 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-if="teamStore.teams.length === 0" class="col-span-full py-20 text-center bg-zinc-900/30 border border-zinc-800 rounded-2xl">
         <p class="text-zinc-500 text-sm italic">Vous n'appartenez à aucune équipe pour le moment.</p>
      </div>

      <div
        v-for="team in teamStore.teams"
        :key="team._id"
        class="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all group relative overflow-hidden"
      >
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors"></div>

        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center overflow-hidden border border-zinc-700">
            <img v-if="team.logo" :src="team.logo" :alt="team.name" class="w-full h-full object-cover" />
            <Users v-else class="w-6 h-6 text-zinc-500" />
          </div>
          <div>
            <h3 class="text-white font-bold">{{ team.name }}</h3>
            <p class="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">{{ team.membersCount }} Membres</p>
          </div>
        </div>

        <p class="text-zinc-400 text-xs mb-8 line-clamp-2 h-8 leading-relaxed">
          {{ team.description || 'Aucune description fournie.' }}
        </p>

        <div class="flex items-center justify-between pt-6 border-t border-zinc-800">
          <div class="flex items-center gap-2">
            <component :is="team.visibility === 'public' ? Globe : Lock" class="w-3.5 h-3.5 text-zinc-500" />
            <span class="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{{ team.visibility }}</span>
          </div>

          <div class="flex -space-x-2">
             <div class="w-7 h-7 rounded-full border-2 border-zinc-900 bg-zinc-800 flex items-center justify-center text-[8px] font-bold text-zinc-400">
               +{{ team.membersCount }}
             </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

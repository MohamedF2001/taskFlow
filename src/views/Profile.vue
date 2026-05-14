<script setup>
import { onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { User, Mail, Globe, Shield, Calendar, Edit3 } from 'lucide-vue-next';

const authStore = useAuthStore();

onMounted(() => {
  authStore.fetchProfile();
});

const formatDate = (dateString) => {
  if (!dateString) return 'Membre depuis longtemps';
  return new Date(dateString).toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric'
  });
};
</script>

<template>
  <div class="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div class="flex flex-col md:flex-row gap-8 items-start">
      <!-- Profile Sidebar -->
      <aside class="w-full md:w-80 space-y-6">
        <div class="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center relative overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-1.5 bg-indigo-600"></div>

          <div class="relative inline-block mb-6">
            <div class="w-24 h-24 rounded-full bg-zinc-800 border-4 border-zinc-900 flex items-center justify-center text-3xl font-bold text-white overflow-hidden shadow-2xl mx-auto">
              <img v-if="authStore.user?.avatar" :src="authStore.user.avatar" class="w-full h-full object-cover" />
              <span v-else>{{ authStore.user?.firstName?.charAt(0) }}{{ authStore.user?.lastName?.charAt(0) }}</span>
            </div>
            <button class="absolute bottom-0 right-0 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center border-4 border-zinc-900 text-white hover:bg-indigo-500 transition-colors">
              <Edit3 class="w-3.5 h-3.5" />
            </button>
          </div>

          <h3 class="text-xl font-bold text-white">{{ authStore.user?.firstName }} {{ authStore.user?.lastName }}</h3>
          <p class="text-indigo-400 text-xs font-bold uppercase tracking-widest mt-1">@{{ authStore.user?.username }}</p>

          <div class="flex items-center justify-center gap-2 mt-6">
             <span class="px-2 py-1 bg-indigo-500/10 text-indigo-400 text-[10px] font-bold rounded uppercase tracking-tighter border border-indigo-500/20">
               {{ authStore.user?.role || 'Membre' }}
             </span>
             <span v-if="authStore.user?.isActive" class="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold rounded uppercase tracking-tighter border border-emerald-500/20">
               Actif
             </span>
          </div>
        </div>

        <div class="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4">
          <div class="flex items-center gap-3 text-zinc-400">
            <Mail class="w-4 h-4" />
            <span class="text-xs">{{ authStore.user?.email }}</span>
          </div>
          <div class="flex items-center gap-3 text-zinc-400">
            <Globe class="w-4 h-4" />
            <span class="text-xs">{{ authStore.user?.timezone || 'Europe/Paris' }}</span>
          </div>
          <div class="flex items-center gap-3 text-zinc-400">
            <Calendar class="w-4 h-4" />
            <span class="text-xs">Inscrit en {{ formatDate(authStore.user?.createdAt) }}</span>
          </div>
        </div>
      </aside>

      <!-- Main Profile Content -->
      <div class="flex-1 space-y-6">
        <section class="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
          <h4 class="text-white font-bold mb-6 flex items-center gap-2">
            <User class="w-4 h-4 text-indigo-400" /> Informations Personnelles
          </h4>

          <div class="space-y-6">
            <div>
              <label class="text-[10px] uppercase tracking-widest text-zinc-500 font-bold block mb-2">Biographie</label>
              <p class="text-zinc-300 text-sm leading-relaxed bg-zinc-950 border border-zinc-800 rounded-2xl p-4 min-h-[100px]">
                {{ authStore.user?.bio || 'Aucune biographie disponible. Ajoutez-en une pour vous présenter à votre équipe.' }}
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="text-[10px] uppercase tracking-widest text-zinc-500 font-bold block mb-2">Prénom</label>
                <div class="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-300">
                  {{ authStore.user?.firstName }}
                </div>
              </div>
              <div>
                <label class="text-[10px] uppercase tracking-widest text-zinc-500 font-bold block mb-2">Nom</label>
                <div class="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-300">
                  {{ authStore.user?.lastName }}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
          <h4 class="text-white font-bold mb-6 flex items-center gap-2">
            <Shield class="w-4 h-4 text-indigo-400" /> Préférences Système
          </h4>

          <div class="grid grid-cols-2 gap-4">
             <div class="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 flex justify-between items-center">
                <span class="text-xs text-zinc-400">Notifications</span>
                <div class="w-8 h-4 bg-indigo-600 rounded-full relative">
                  <div class="absolute right-1 top-1 w-2 h-2 bg-white rounded-full"></div>
                </div>
             </div>
             <div class="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 flex justify-between items-center">
                <span class="text-xs text-zinc-400">Mode Sombre</span>
                <div class="w-8 h-4 bg-indigo-600 rounded-full relative">
                  <div class="absolute right-1 top-1 w-2 h-2 bg-white rounded-full"></div>
                </div>
             </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

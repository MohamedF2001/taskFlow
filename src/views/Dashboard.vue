<script>
import { ref } from 'vue';
import {
  ArrowUpRight,
  ChevronRight,
  TrendingUp,
  Users,
  Activity,
  Zap
} from 'lucide-vue-next';

const stats = [
  { label: 'Revenu Mensuel', value: '14,280.00€', change: '+12.5%', trend: 'up', color: 'text-emerald-400' },
  { label: 'Utilisateurs Actifs', value: '2,842', change: '84 new', trend: 'up', color: 'text-indigo-400' },
  { label: 'Taux de Rebond', value: '24.3%', change: '-2.1%', trend: 'down', color: 'text-rose-400' },
];

const recentActivity = [
  { title: 'Déploiement réussi', meta: 'Production v4.2.1 • Il y a 12m', color: 'bg-indigo-500' },
  { title: 'Nouveau client : Alpha Design', meta: 'Abonnement Premium • Il y a 45m', color: 'bg-emerald-500' },
  { title: 'Alerte Performance', meta: 'Latence API élevée • Il y a 2h', color: 'bg-amber-500' },
  { title: 'Mise à jour système', meta: 'Maintenance prévue • Il y a 4h', color: 'bg-zinc-700' },
];

const chartData = [40, 60, 50, 80, 70, 90, 55];
const chartLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
</script>

<template>
  <div class="grid grid-cols-12 gap-6 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
    <!-- Left Column: Primary Stats & Chart -->
    <section class="col-span-12 lg:col-span-8 flex flex-col gap-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl shadow-sm hover:border-zinc-700 transition-all group"
        >
          <p class="text-zinc-500 text-[10px] font-medium uppercase tracking-wider mb-2">{{ stat.label }}</p>
          <h3 class="text-2xl font-bold italic text-white group-hover:text-indigo-300 transition-colors">{{ stat.value }}</h3>
          <span class="text-xs font-bold" :class="stat.color">{{ stat.change }} <span class="font-normal opacity-60">vs last month</span></span>
        </div>
      </div>

      <!-- Main Visual Chart Area -->
      <div class="flex-1 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative flex flex-col min-h-[400px]">
        <div class="flex justify-between items-center mb-12">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <Activity class="w-4 h-4" />
            </div>
            <h4 class="font-medium text-zinc-200">Performance du trafic</h4>
          </div>
          <select class="bg-zinc-800 border-none text-[10px] rounded-lg px-3 py-1.5 text-zinc-300 ring-1 ring-zinc-700 outline-none hover:ring-zinc-600 cursor-pointer">
            <option>7 derniers jours</option>
            <option>30 derniers jours</option>
          </select>
        </div>

        <!-- Mock Chart -->
        <div class="flex-1 flex items-end justify-between gap-4 px-2 pb-2">
          <div
            v-for="(val, i) in chartData"
            :key="i"
            class="w-full bg-indigo-500/10 rounded-t-lg relative group transition-all duration-500 ease-out"
            :style="{ height: val + '%' }"
          >
            <div
              class="absolute bottom-0 w-full bg-indigo-500 rounded-t-lg transition-all duration-700 delay-150"
              :style="{ height: (val - 5) + '%' }"
            ></div>
            <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-800 text-[10px] text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
              {{ val }}k sessions
            </div>
          </div>
        </div>
        <div class="flex justify-between mt-6 text-[10px] text-zinc-600 font-bold uppercase tracking-widest border-t border-zinc-800/10 pt-4">
          <span v-for="lb in chartLabels" :key="lb">{{ lb }}</span>
        </div>
      </div>
    </section>

    <!-- Right Column: Activities/Feed -->
    <section class="col-span-12 lg:col-span-4 flex flex-col gap-6">
      <div class="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex-1 flex flex-col">
        <div class="flex items-center justify-between mb-8">
          <h4 class="font-medium text-zinc-200">Activité Récente</h4>
          <span class="text-[10px] text-indigo-400 bg-indigo-400/10 px-2 py-1 rounded-full font-bold">LIVE</span>
        </div>

        <div class="space-y-8 flex-1">
          <div v-for="(item, i) in recentActivity" :key="i" class="flex gap-4 group">
            <div class="w-1.5 h-1.5 rounded-full mt-1.5 flex-none" :class="item.color"></div>
            <div>
              <p class="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">{{ item.title }}</p>
              <p class="text-xs text-zinc-500 mt-0.5">{{ item.meta }}</p>
            </div>
          </div>
        </div>

        <div class="mt-8">
          <button class="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all border border-zinc-700/50 flex items-center justify-center gap-2 group">
            Voir tout l'historique <ChevronRight class="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <!-- Upgrade Card -->
      <div class="bg-gradient-to-br from-indigo-600 to-violet-800 rounded-2xl p-6 shadow-xl shadow-indigo-500/10 relative overflow-hidden group">
        <div class="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
        <h5 class="text-white font-bold mb-1 flex items-center gap-2">
          <Zap class="w-4 h-4 text-amber-300 fill-amber-300" /> Passez à Pro
        </h5>
        <p class="text-indigo-100 text-xs mb-6 opacity-80 leading-relaxed">Obtenez 1TB de stockage et des analyses avancées pour votre équipe.</p>
        <button class="px-5 py-2.5 bg-white text-indigo-600 text-xs font-bold rounded-lg shadow-lg hover:bg-zinc-100 transition-colors active:scale-95">
          Améliorer maintenant
        </button>
      </div>
    </section>
  </div>
</template>

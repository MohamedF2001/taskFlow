<script setup>
import { onMounted, computed } from 'vue';
import {
  ChevronRight,
  Activity,
  Zap,
  CheckCircle2,
  AlertCircle
} from 'lucide-vue-next';
import { useAnalyticsStore } from '../stores/analytics';

const analyticsStore = useAnalyticsStore();

onMounted(() => {
  analyticsStore.fetchDashboardStats();
});

const stats = computed(() => {
  if (!analyticsStore.dashboardStats) return [];
  const overview = analyticsStore.dashboardStats.overview;
  return [
    { label: 'Tâches Totales', value: overview.totalTasks, change: `${overview.completionRate}%`, sub: 'Taux de complétion', color: 'text-indigo-400', icon: Activity },
    { label: 'Complétées', value: overview.completedTasks, change: 'Total', sub: 'Livrables finis', color: 'text-emerald-400', icon: CheckCircle2 },
    { label: 'En Retard', value: overview.overdueTasks, change: 'Critique', sub: 'Attention requise', color: 'text-rose-400', icon: AlertCircle },
  ];
});

const recentActivity = computed(() => {
  if (!analyticsStore.dashboardStats?.recentActivity) return [];
  return analyticsStore.dashboardStats.recentActivity.map(act => ({
    title: act.message || act.title,
    meta: `${act.type} • ${new Date(act.createdAt).toLocaleDateString()}`,
    color: act.read ? 'bg-zinc-700' : 'bg-indigo-500'
  }));
});

const chartLabels = ['Todo', 'In Progress', 'Review', 'Completed'];
const chartData = computed(() => {
  if (!analyticsStore.dashboardStats?.tasksByStatus) return [0, 0, 0, 0];
  const statuses = ['todo', 'in_progress', 'review', 'completed'];
  return statuses.map(s => {
    const found = analyticsStore.dashboardStats.tasksByStatus.find(ts => ts._id === s);
    return found ? found.count : 0;
  });
});

const maxVal = computed(() => Math.max(...chartData.value, 1));
</script>

<template>
  <div class="grid grid-cols-12 gap-6 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div v-if="analyticsStore.loading" class="col-span-12 flex justify-center py-20">
       <div class="w-8 h-8 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
    </div>

    <template v-else>
      <!-- Left Column: Primary Stats & Chart -->
      <section class="col-span-12 lg:col-span-8 flex flex-col gap-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl shadow-sm hover:border-zinc-700 transition-all group"
          >
            <p class="text-zinc-500 text-[10px] font-medium uppercase tracking-wider mb-2">{{ stat.label }}</p>
            <div class="flex items-end justify-between">
              <h3 class="text-2xl font-bold italic text-white group-hover:text-indigo-300 transition-colors">{{ stat.value }}</h3>
              <stat.icon class="w-4 h-4 mb-1 opacity-20 group-hover:opacity-100 transition-opacity" :class="stat.color" />
            </div>
            <span class="text-xs font-bold" :class="stat.color">{{ stat.change }} <span class="font-normal opacity-60">{{ stat.sub }}</span></span>
          </div>
        </div>

        <!-- Main Visual Chart Area -->
        <div class="flex-1 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative flex flex-col min-h-[400px]">
          <div class="flex justify-between items-center mb-12">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                <Activity class="w-4 h-4" />
              </div>
              <h4 class="font-medium text-zinc-200">Répartition des tâches par statut</h4>
            </div>
          </div>

          <!-- Real Chart Data -->
          <div class="flex-1 flex items-end justify-around gap-4 px-2 pb-2">
            <div
              v-for="(val, i) in chartData"
              :key="i"
              class="w-16 bg-indigo-500/10 rounded-t-xl relative group transition-all duration-500 ease-out"
              :style="{ height: (val / maxVal * 80 + 10) + '%' }"
            >
              <div
                class="absolute bottom-0 w-full bg-indigo-500 rounded-t-xl transition-all duration-700 delay-150"
                :style="{ height: '90%' }"
              ></div>
              <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-800 text-[10px] text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                {{ val }} tâches
              </div>
            </div>
          </div>
          <div class="flex justify-around mt-6 text-[10px] text-zinc-600 font-bold uppercase tracking-widest border-t border-zinc-800/10 pt-4">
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
            <div v-if="recentActivity.length === 0" class="text-center py-10 text-zinc-600 text-xs italic">
              Aucune activité récente.
            </div>
            <div v-for="(item, i) in recentActivity" :key="i" class="flex gap-4 group">
              <div class="w-1.5 h-1.5 rounded-full mt-1.5 flex-none" :class="item.color"></div>
              <div>
                <p class="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">{{ item.title }}</p>
                <p class="text-xs text-zinc-500 mt-0.5">{{ item.meta }}</p>
              </div>
            </div>
          </div>

          <div class="mt-8">
            <button @click="$router.push('/notifications')" class="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all border border-zinc-700/50 flex items-center justify-center gap-2 group">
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
    </template>
  </div>
</template>

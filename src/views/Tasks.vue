<script setup>
import { onMounted, ref, watch } from 'vue';
import { Search, Filter, Plus, ChevronRight } from 'lucide-vue-next';
import { useTaskStore } from '../stores/tasks';

const taskStore = useTaskStore();
const searchQuery = ref('');

onMounted(() => {
  taskStore.fetchTasks();
});

watch(searchQuery, (newVal) => {
  // Simple debounced-like search
  taskStore.fetchTasks({ search: newVal });
});

const formatDate = (dateString) => {
  if (!dateString) return 'No date';
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
  });
};

const getPriorityClass = (priority) => {
  switch (priority?.toLowerCase()) {
    case 'urgent': return 'text-rose-400 bg-rose-400/10';
    case 'high': return 'text-amber-400 bg-amber-400/10';
    case 'medium': return 'text-indigo-400 bg-indigo-400/10';
    case 'low': return 'text-zinc-500 bg-zinc-800';
    default: return 'text-zinc-500 bg-zinc-800';
  }
};

const getStatusLabel = (status) => {
  switch (status) {
    case 'todo': return 'À faire';
    case 'in_progress': return 'En cours';
    case 'review': return 'En révision';
    case 'completed': return 'Terminé';
    default: return status;
  }
};
</script>

<template>
  <div class="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div>
        <h2 class="text-3xl font-bold text-white tracking-tight">Registre des Tâches</h2>
        <p class="text-zinc-500 text-sm mt-1">Orchestration centrale de tous les livrables système.</p>
      </div>
      <button class="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg text-xs font-bold shadow-lg shadow-indigo-500/20 flex items-center gap-2 transition-all active:scale-95">
        <Plus class="w-4 h-4" /> Créer une Tâche
      </button>
    </div>

    <div class="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
      <div class="p-5 border-b border-zinc-800 flex flex-col sm:flex-row justify-between gap-4">
        <div class="flex gap-4 w-full">
           <div class="flex items-center bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 w-full sm:w-64">
            <Search class="w-3.5 h-3.5 text-zinc-500" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Filtrer les tâches..."
              class="bg-transparent border-none outline-none text-xs text-zinc-300 placeholder-zinc-600 ml-3 w-full"
            />
          </div>
          <button class="bg-zinc-800 border border-zinc-700 text-zinc-400 px-4 py-2 rounded-lg text-xs flex items-center gap-2 hover:bg-zinc-700 transition-colors">
            <Filter class="w-3.5 h-3.5" /> Filtres
          </button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <div v-if="taskStore.loading && taskStore.tasks.length === 0" class="p-20 text-center">
           <div class="w-8 h-8 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mx-auto mb-4"></div>
           <p class="text-zinc-500 text-xs">Chargement des données...</p>
        </div>

        <table v-else class="w-full text-left border-collapse">
          <thead>
            <tr class="text-[10px] uppercase tracking-widest text-zinc-500 border-b border-zinc-800 font-bold">
              <th class="px-6 py-4">ID Tâche</th>
              <th class="px-6 py-4">Livrable</th>
              <th class="px-6 py-4">Priorité</th>
              <th class="px-6 py-4">Échéance</th>
              <th class="px-6 py-4">Statut</th>
              <th class="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-zinc-800/50">
            <tr v-if="taskStore.tasks.length === 0" class="text-center">
               <td colspan="6" class="px-6 py-20 text-zinc-600 text-sm italic">Aucune tâche trouvée.</td>
            </tr>
            <tr
              v-for="task in taskStore.tasks"
              :key="task._id"
              class="group hover:bg-zinc-800/30 transition-all cursor-pointer"
              @click="$router.push(`/tasks/${task._id}`)"
            >
              <td class="px-6 py-5 font-mono text-[10px] text-zinc-500 group-hover:text-indigo-400 transition-colors">
                #{{ task._id.substring(task._id.length - 4).toUpperCase() }}
              </td>
              <td class="px-6 py-5">
                <div class="flex flex-col">
                  <span class="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">{{ task.title }}</span>
                  <span class="text-[10px] text-zinc-600">{{ task.team?.name }}</span>
                </div>
              </td>
              <td class="px-6 py-5">
                <span :class="getPriorityClass(task.priority)" class="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter">
                  {{ task.priority }}
                </span>
              </td>
              <td class="px-6 py-5 text-xs text-zinc-500">{{ formatDate(task.dueDate) }}</td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2 text-xs text-zinc-300">
                  <div
                    class="w-1.5 h-1.5 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"
                    :class="task.status === 'completed' ? 'bg-emerald-500' : 'bg-indigo-500'"
                  ></div>
                  {{ getStatusLabel(task.status) }}
                </div>
              </td>
              <td class="px-6 py-5 text-right">
                <button class="text-zinc-500 hover:text-white transition-colors">
                  <ChevronRight class="w-4 h-4" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="taskStore.pagination.totalPages > 1" class="p-4 border-t border-zinc-800 flex justify-between items-center">
         <span class="text-[10px] text-zinc-500 uppercase font-bold">Page {{ taskStore.pagination.page }} sur {{ taskStore.pagination.totalPages }}</span>
         <div class="flex gap-2">
            <button
              :disabled="taskStore.pagination.page === 1"
              @click="taskStore.fetchTasks({ page: taskStore.pagination.page - 1 })"
              class="px-3 py-1 bg-zinc-800 text-white rounded text-[10px] disabled:opacity-30"
            >Précédent</button>
            <button
              :disabled="taskStore.pagination.page === taskStore.pagination.totalPages"
              @click="taskStore.fetchTasks({ page: taskStore.pagination.page + 1 })"
              class="px-3 py-1 bg-zinc-800 text-white rounded text-[10px] disabled:opacity-30"
            >Suivant</button>
         </div>
      </div>
    </div>
  </div>
</template>

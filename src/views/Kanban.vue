<script setup>
import { onMounted } from 'vue';
import { useTaskStore } from '../stores/tasks';
import { Plus, MoreVertical } from 'lucide-vue-next';

const taskStore = useTaskStore();

const columns = [
  { id: 'todo', title: 'À Faire', color: 'bg-zinc-500' },
  { id: 'in_progress', title: 'En Cours', color: 'bg-indigo-500' },
  { id: 'review', title: 'Révision', color: 'bg-amber-500' },
  { id: 'completed', title: 'Terminé', color: 'bg-emerald-500' },
];

onMounted(() => {
  taskStore.fetchTasks({ limit: 100 }); // On récupère plus de tâches pour le Kanban
});

const getTasksByStatus = (status) => {
  return taskStore.tasks.filter(t => t.status === status);
};

const getPriorityClass = (priority) => {
  switch (priority?.toLowerCase()) {
    case 'urgent': return 'text-rose-400';
    case 'high': return 'text-amber-400';
    case 'medium': return 'text-indigo-400';
    default: return 'text-zinc-500';
  }
};
</script>

<template>
  <div class="h-[calc(100vh-12rem)] flex flex-col gap-6 animate-in fade-in duration-500">
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-white tracking-tight">Tableau Kanban</h2>
        <p class="text-zinc-500 text-xs mt-1">Visualisez le flux de travail à travers les différents états.</p>
      </div>
      <div class="flex gap-3">
        <div class="flex -space-x-2 mr-4">
           <div class="w-8 h-8 rounded-full border-2 border-[#09090b] bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-400">+12</div>
        </div>
        <button class="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-lg text-xs font-bold border border-zinc-700 transition-all flex items-center gap-2">
          <Plus class="w-3.5 h-3.5" /> Nouvelle Tâche
        </button>
      </div>
    </div>

    <div class="flex-1 flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
      <div
        v-for="column in columns"
        :key="column.id"
        class="flex-none w-80 flex flex-col gap-4"
      >
        <div class="flex justify-between items-center px-1">
          <div class="flex items-center gap-2">
            <div class="w-1.5 h-1.5 rounded-full" :class="column.color"></div>
            <h3 class="text-xs font-bold uppercase tracking-widest text-zinc-400">{{ column.title }}</h3>
            <span class="bg-zinc-900 text-zinc-500 text-[10px] px-2 py-0.5 rounded-full border border-zinc-800 font-bold">
              {{ getTasksByStatus(column.id).length }}
            </span>
          </div>
          <button class="text-zinc-600 hover:text-zinc-400 transition-colors">
            <MoreVertical class="w-4 h-4" />
          </button>
        </div>

        <div class="flex-1 bg-zinc-950/50 border border-zinc-900 rounded-2xl p-3 space-y-3 overflow-y-auto custom-scrollbar min-h-[200px]">
          <div v-if="taskStore.loading && taskStore.tasks.length === 0" class="flex justify-center py-10">
             <div class="w-5 h-5 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
          </div>

          <div
            v-for="task in getTasksByStatus(column.id)"
            :key="task._id"
            class="bg-zinc-900 border border-zinc-800 p-4 rounded-xl hover:border-zinc-700 transition-all cursor-grab active:cursor-grabbing group shadow-sm hover:shadow-indigo-500/5"
            @click="$router.push(`/tasks/${task._id}`)"
          >
            <div class="flex justify-between items-start mb-3">
              <span class="text-[10px] font-bold uppercase tracking-tighter" :class="getPriorityClass(task.priority)">
                {{ task.priority }}
              </span>
              <button class="text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical class="w-3.5 h-3.5" />
              </button>
            </div>

            <h4 class="text-sm font-medium text-zinc-200 mb-4 group-hover:text-white transition-colors leading-snug">
              {{ task.title }}
            </h4>

            <div class="flex justify-between items-center">
              <div class="flex items-center gap-2">
                 <div class="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[8px] font-bold text-zinc-500 uppercase">
                   {{ task.assignedTo?.[0]?.firstName?.charAt(0) || 'U' }}
                 </div>
                 <span class="text-[10px] text-zinc-600 font-bold">{{ task.team?.name }}</span>
              </div>

              <div v-if="task.dueDate" class="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">
                {{ new Date(task.dueDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) }}
              </div>
            </div>
          </div>

          <button class="w-full py-2.5 border border-dashed border-zinc-800 rounded-xl text-zinc-600 text-[10px] font-bold uppercase tracking-widest hover:border-zinc-700 hover:text-zinc-500 transition-all flex items-center justify-center gap-2">
            <Plus class="w-3.5 h-3.5" /> Ajouter
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #27272a;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #3f3f46;
}
</style>

<script>
import { CheckSquare, Search, Filter, Plus, ChevronRight } from 'lucide-vue-next';

// Component name: TaskList


const tasks = [
  { id: '#001', title: 'Initialize Base Protocol', priority: 'High', deadline: 'Oct 24', status: 'Ready' },
  { id: '#002', title: 'Security Patch Deployment', priority: 'Critical', deadline: 'Oct 25', status: 'Blocked' },
  { id: '#003', title: 'API Documentation Revamp', priority: 'Medium', deadline: 'Oct 28', status: 'Active' },
  { id: '#004', title: 'UI Component Library', priority: 'Low', deadline: 'Nov 02', status: 'Backlog' },
];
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
        <div class="flex gap-4">
           <div class="flex items-center bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 w-full sm:w-64">
            <Search class="w-3.5 h-3.5 text-zinc-500" />
            <input type="text" placeholder="Filtrer les tâches..." class="bg-transparent border-none outline-none text-xs text-zinc-300 placeholder-zinc-600 ml-3 w-full" />
          </div>
          <button class="bg-zinc-800 border border-zinc-700 text-zinc-400 px-4 py-2 rounded-lg text-xs flex items-center gap-2 hover:bg-zinc-700 transition-colors">
            <Filter class="w-3.5 h-3.5" /> Filtres
          </button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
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
            <tr v-for="task in tasks" :key="task.id" class="group hover:bg-zinc-800/30 transition-all cursor-pointer">
              <td class="px-6 py-5 font-mono text-[10px] text-zinc-500 group-hover:text-indigo-400 transition-colors">{{ task.id }}</td>
              <td class="px-6 py-5">
                <span class="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">{{ task.title }}</span>
              </td>
              <td class="px-6 py-5">
                <span :class="{
                  'text-rose-400 bg-rose-400/10': task.priority === 'Critical',
                  'text-amber-400 bg-amber-400/10': task.priority === 'High',
                  'text-indigo-400 bg-indigo-400/10': task.priority === 'Medium',
                  'text-zinc-500 bg-zinc-800': task.priority === 'Low',
                }" class="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tighter">
                  {{ task.priority }}
                </span>
              </td>
              <td class="px-6 py-5 text-xs text-zinc-500">{{ task.deadline }}</td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2 text-xs text-zinc-300">
                  <div class="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>
                  {{ task.status }}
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
    </div>
  </div>
</template>

import { defineStore } from 'pinia';
import apiClient from '../api/axios';

export const useTaskStore = defineStore('tasks', {
  state: () => ({
    tasks: [],
    loading: false,
    error: null,
    pagination: {
      total: 0,
      page: 1,
      limit: 10,
      totalPages: 0,
    },
  }),

  actions: {
    /**
     * Récupère la liste des tâches avec filtres optionnels
     * @param {Object} filters - { team, status, priority, search, page, limit }
     */
    async fetchTasks(filters = {}) {
      this.loading = true;
      try {
        const response = await apiClient.get('/tasks', { params: filters });
        this.tasks = response.data.data.tasks;
        this.pagination = response.data.data.pagination;
      } catch (err) {
        this.error = "Erreur lors de la récupération des tâches";
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    /**
     * Crée une nouvelle tâche
     * @param {Object} taskData - Données de la tâche à créer
     */
    async createTask(taskData) {
      this.loading = true;
      try {
        const response = await apiClient.post('/tasks', taskData);
        // On rafraîchit la liste ou on ajoute localement
        await this.fetchTasks();
        return response.data;
      } catch (err) {
        this.error = "Erreur lors de la création de la tâche";
        throw err;
      } finally {
        this.loading = false;
      }
    },

    /**
     * Met à jour une tâche existante
     * @param {String} id - ID de la tâche
     * @param {Object} updateData - Données à mettre à jour
     */
    async updateTask(id, updateData) {
      try {
        const response = await apiClient.put(`/tasks/${id}`, updateData);
        // Mise à jour locale dans le tableau tasks
        const index = this.tasks.findIndex(t => t._id === id);
        if (index !== -1) {
          // On pourrait avoir besoin de refetcher si le retour de l'API est partiel
          this.tasks[index] = { ...this.tasks[index], ...updateData };
        }
        return response.data;
      } catch (err) {
        this.error = "Erreur lors de la mise à jour de la tâche";
        throw err;
      }
    },

    /**
     * Archive une tâche
     * @param {String} id - ID de la tâche
     */
    async archiveTask(id) {
      try {
        await apiClient.delete(`/tasks/${id}`);
        this.tasks = this.tasks.filter(t => t._id !== id);
      } catch (err) {
        this.error = "Erreur lors de l'archivage de la tâche";
        throw err;
      }
    }
  },
});

import { defineStore } from 'pinia';
import apiClient from '../api/axios';

export const useAnalyticsStore = defineStore('analytics', {
  state: () => ({
    dashboardStats: null,
    loading: false,
    error: null,
  }),

  actions: {
    /**
     * Récupère les statistiques globales du tableau de bord
     */
    async fetchDashboardStats() {
      this.loading = true;
      try {
        const response = await apiClient.get('/analytics/dashboard');
        this.dashboardStats = response.data.data;
      } catch (err) {
        this.error = "Erreur lors de la récupération des statistiques";
        console.error(err);
      } finally {
        this.loading = false;
      }
    }
  },
});

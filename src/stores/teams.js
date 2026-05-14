import { defineStore } from 'pinia';
import apiClient from '../api/axios';

export const useTeamStore = defineStore('teams', {
  state: () => ({
    teams: [],
    loading: false,
    error: null,
  }),

  actions: {
    /**
     * Récupère les équipes de l'utilisateur connecté
     */
    async fetchTeams() {
      this.loading = true;
      try {
        const response = await apiClient.get('/teams');
        this.teams = response.data.data.teams;
      } catch (err) {
        this.error = "Erreur lors de la récupération des équipes";
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    /**
     * Crée une nouvelle équipe
     * @param {FormData|Object} teamData - Données de l'équipe (peut inclure un logo)
     */
    async createTeam(teamData) {
      this.loading = true;
      try {
        const config = teamData instanceof FormData
          ? { headers: { 'Content-Type': 'multipart/form-data' } }
          : {};
        const response = await apiClient.post('/teams', teamData, config);
        await this.fetchTeams();
        return response.data;
      } catch (err) {
        this.error = "Erreur lors de la création de l'équipe";
        throw err;
      } finally {
        this.loading = false;
      }
    }
  },
});

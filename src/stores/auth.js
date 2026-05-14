import { defineStore } from 'pinia';
import apiClient from '../api/axios';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    // Chargement de l'utilisateur et du token depuis le localStorage au démarrage
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null,
  }),

  getters: {
    // Vérifie si l'utilisateur est authentifié
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    /**
     * Authentifie l'utilisateur avec email et mot de passe
     * @param {Object} credentials - { email, password }
     */
    async login(credentials) {
      this.loading = true;
      this.error = null;
      try {
        const response = await apiClient.post('/auth/login', credentials);
        const { user, token } = response.data.data;

        this.user = user;
        this.token = token;

        // Sauvegarde persistante
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        return response.data;
      } catch (err) {
        this.error = err.response?.data?.message || 'Une erreur est survenue lors de la connexion';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    /**
     * Enregistre un nouvel utilisateur
     * @param {Object} userData - { firstName, lastName, username, email, password, timezone }
     */
    async register(userData) {
      this.loading = true;
      this.error = null;
      try {
        const response = await apiClient.post('/auth/register', userData);
        const { user, token } = response.data.data;

        this.user = user;
        this.token = token;

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        return response.data;
      } catch (err) {
        this.error = err.response?.data?.message || "Une erreur est survenue lors de l'inscription";
        throw err;
      } finally {
        this.loading = false;
      }
    },

    /**
     * Déconnecte l'utilisateur et nettoie le stockage
     */
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },

    /**
     * Récupère le profil de l'utilisateur connecté
     */
    async fetchProfile() {
      try {
        const response = await apiClient.get('/auth/profile');
        this.user = response.data.data.user;
        localStorage.setItem('user', JSON.stringify(this.user));
      } catch (err) {
        console.error('Erreur lors de la récupération du profil', err);
      }
    }
  },
});

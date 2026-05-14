import axios from 'axios';

// Instance Axios centrale pour configurer l'URL de base et les en-têtes communs
const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le jeton JWT à chaque requête si disponible
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Intercepteur pour gérer les erreurs globales (ex: expiration du jeton)
apiClient.interceptors.response.use((response) => {
  return response;
}, (error) => {
  if (error.response && error.response.status === 401) {
    // Si non autorisé, on peut rediriger vers la page de connexion ou vider le stockage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // window.location.href = '/login'; // On peut aussi laisser le store gérer cela
  }
  return Promise.reject(error);
});

export default apiClient;

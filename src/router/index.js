import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const Dashboard = () => import('../views/Dashboard.vue')
const Teams = () => import('../views/Teams.vue')
const Tasks = () => import('../views/Tasks.vue')
const Calendar = () => import('../views/Calendar.vue')
const Messages = () => import('../views/Messages.vue')
const Settings = () => import('../views/Settings.vue')
const Profile = () => import('../views/Profile.vue')
const TaskDetail = () => import('../views/TaskDetail.vue')
const Kanban = () => import('../views/Kanban.vue')
const Notifications = () => import('../views/Notifications.vue')
const Login = () => import('../views/Login.vue')
const Register = () => import('../views/Register.vue')

const routes = [
  { path: '/', component: Dashboard, name: 'dashboard', meta: { requiresAuth: true } },
  { path: '/teams', component: Teams, name: 'teams', meta: { requiresAuth: true } },
  { path: '/tasks', component: Tasks, name: 'tasks', meta: { requiresAuth: true } },
  { path: '/tasks/:id', component: TaskDetail, name: 'task-detail', meta: { requiresAuth: true } },
  { path: '/kanban', component: Kanban, name: 'kanban', meta: { requiresAuth: true } },
  { path: '/calendar', component: Calendar, name: 'calendar', meta: { requiresAuth: true } },
  { path: '/messages', component: Messages, name: 'messages', meta: { requiresAuth: true } },
  { path: '/notifications', component: Notifications, name: 'notifications', meta: { requiresAuth: true } },
  { path: '/settings', component: Settings, name: 'settings', meta: { requiresAuth: true } },
  { path: '/profile', component: Profile, name: 'profile', meta: { requiresAuth: true } },
  { path: '/login', component: Login, name: 'login', meta: { guestOnly: true } },
  { path: '/register', component: Register, name: 'register', meta: { guestOnly: true } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Navigation guards pour protéger les routes
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated

  if (to.meta.requiresAuth && !isAuthenticated) {
    // Rediriger vers login si la route nécessite une auth et que l'utilisateur n'est pas connecté
    next({ name: 'login' })
  } else if (to.meta.guestOnly && isAuthenticated) {
    // Rediriger vers le dashboard si l'utilisateur est déjà connecté et essaie d'aller sur login/register
    next({ name: 'dashboard' })
  } else {
    next()
  }
})

export default router

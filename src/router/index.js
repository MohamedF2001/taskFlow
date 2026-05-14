import { createRouter, createWebHistory } from 'vue-router'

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

const routes = [
  { path: '/', component: Dashboard, name: 'dashboard' },
  { path: '/teams', component: Teams, name: 'teams' },
  { path: '/tasks', component: Tasks, name: 'tasks' },
  { path: '/tasks/:id', component: TaskDetail, name: 'task-detail' },
  { path: '/kanban', component: Kanban, name: 'kanban' },
  { path: '/calendar', component: Calendar, name: 'calendar' },
  { path: '/messages', component: Messages, name: 'messages' },
  { path: '/notifications', component: Notifications, name: 'notifications' },
  { path: '/settings', component: Settings, name: 'settings' },
  { path: '/profile', component: Profile, name: 'profile' },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router

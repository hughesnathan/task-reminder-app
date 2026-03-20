import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Task from '../views/Task.vue'
import Location from '../views/Location.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/task', component: Task },
  { path: '/location', component: Location }
]

const router = createRouter({
  history: createWebHashHistory(), 
  routes
})

export default router
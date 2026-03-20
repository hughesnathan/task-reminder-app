import { createRouter, createWebHashHistory } from 'vue-router'
import Dashboard from '../pages/Dashboard.vue'
import TaskDetails from '../pages/TaskDetails.vue'
import LocationReminder from '../pages/LocationReminder.vue'
import Confirmation from '../pages/Confirmation.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/task', component: TaskDetails },
  { path: '/location', component: LocationReminder },
  { path: '/confirm', component: Confirmation }
]

export default createRouter({
  history: createWebHashHistory(),
  routes
})
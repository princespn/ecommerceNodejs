import { createRouter, createWebHistory } from 'vue-router'
//import Login from '../components/Login.vue'
//import Register from '../components/Register.vue'
import Home from '../pages/Home.vue'
import { useAuthStore } from '../store/auth'


const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})


export default router





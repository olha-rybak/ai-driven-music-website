import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../login.vue'
import SignupPage from '../signUp.vue'
import HomePage from '../App.vue'


const routes = [
  { path: '/login', component: LoginPage },
  { path: '/signup', component: SignupPage },
  {
    path: '/',
    component: HomePage,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = !!sessionStorage.getItem('token')

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else if (to.path === '/login' && isAuthenticated) {
    next('/')
  } else {
    next()
  }
})

export default router

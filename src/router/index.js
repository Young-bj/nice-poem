import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import PoemList from '../views/PoemList.vue'
import PoemDetail from '../views/PoemDetail.vue'
import Recite from '../views/Recite.vue'
import Records from '../views/Records.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Settings from '../views/Settings.vue'
import { isLoggedIn } from '../utils/auth'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresGuest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { requiresGuest: true }
  },
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true }
  },
  {
    path: '/grade/:grade',
    name: 'PoemList',
    component: PoemList,
    meta: { requiresAuth: true }
  },
  {
    path: '/poem/:id',
    name: 'PoemDetail',
    component: PoemDetail,
    meta: { requiresAuth: true }
  },
  {
    path: '/recite/:id',
    name: 'Recite',
    component: Recite,
    meta: { requiresAuth: true }
  },
  {
    path: '/records',
    name: 'Records',
    component: Records,
    meta: { requiresAuth: true }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authenticated = isLoggedIn()

  if (to.meta.requiresAuth && !authenticated) {
    next('/login')
  } else if (to.meta.requiresGuest && authenticated) {
    next('/')
  } else {
    next()
  }
})

export default router

import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/auth/Login.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/auth/Register.vue')
  },
  {
    path: '/content',
    name: 'Content',
    component: () => import('../views/content/ContentList.vue')
  },
  {
    path: '/content/poem/:id',
    name: 'PoemDetail',
    component: () => import('../views/content/PoemDetail.vue')
  },
  {
    path: '/content/classical/:id',
    name: 'ClassicalDetail',
    component: () => import('../views/content/ClassicalDetail.vue')
  },
  {
    path: '/recite/:type/:id',
    name: 'Recite',
    component: () => import('../views/recite/Recite.vue')
  },
  {
    path: '/plan',
    name: 'Plan',
    component: () => import('../views/plan/PlanSetting.vue')
  },
  {
    path: '/exercise',
    name: 'Exercise',
    component: () => import('../views/exercise/ExerciseList.vue')
  },
  {
    path: '/exercise/unit/:id',
    name: 'UnitTestDetail',
    component: () => import('../views/exercise/UnitTestDetail.vue')
  },
  {
    path: '/incentive',
    name: 'Incentive',
    component: () => import('../views/incentive/IncentiveCenter.vue')
  },
  {
    path: '/report',
    name: 'Report',
    component: () => import('../views/report/LearningReport.vue')
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../views/settings/Settings.vue')
  }
]

const router = createRouter({
  history: createWebHistory('/nice-poem/'),
  routes
})

export default router
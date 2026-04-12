import Home from '../views/Home.vue'
import Login from '../views/auth/Login.vue'
import Register from '../views/auth/Register.vue'
import ContentList from '../views/content/ContentList.vue'
import PoemDetail from '../views/content/PoemDetail.vue'
import ClassicalDetail from '../views/content/ClassicalDetail.vue'
import ExerciseList from '../views/exercise/ExerciseList.vue'
import UnitTestDetail from '../views/exercise/UnitTestDetail.vue'
import Recite from '../views/recite/Recite.vue'
import LearningReport from '../views/report/LearningReport.vue'
import IncentiveCenter from '../views/incentive/IncentiveCenter.vue'
import Settings from '../views/settings/Settings.vue'
import PlanSetting from '../views/plan/PlanSetting.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  },
  {
    path: '/content',
    name: 'ContentList',
    component: ContentList
  },
  {
    path: '/content/poem/:id',
    name: 'PoemDetail',
    component: PoemDetail
  },
  {
    path: '/content/classical/:id',
    name: 'ClassicalDetail',
    component: ClassicalDetail
  },
  {
    path: '/exercise',
    name: 'ExerciseList',
    component: ExerciseList
  },
  {
    path: '/exercise/unit/:id',
    name: 'UnitTestDetail',
    component: UnitTestDetail
  },
  {
    path: '/recite',
    name: 'Recite',
    component: Recite
  },
  {
    path: '/report',
    name: 'LearningReport',
    component: LearningReport
  },
  {
    path: '/incentive',
    name: 'IncentiveCenter',
    component: IncentiveCenter
  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings
  },
  {
    path: '/plan',
    name: 'PlanSetting',
    component: PlanSetting
  }
]

export default routes
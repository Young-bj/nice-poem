import axios from 'axios'
import { useUserStore } from '../store'

const api = axios.create({
  baseURL: 'http://localhost:3004/api',
  timeout: 10000
})

// 请求拦截器
api.interceptors.request.use(
  config => {
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    if (error.response && error.response.status === 401) {
      const userStore = useUserStore()
      userStore.logout()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// 认证相关
export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  refresh: (data) => api.post('/auth/refresh', data),
  forgot: (data) => api.post('/auth/forgot', data)
}

// 用户相关
export const userApi = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data) => api.put('/user/profile', data),
  updatePassword: (data) => api.put('/user/password', data)
}

// 内容相关
export const contentApi = {
  getPoems: (params) => api.get('/content/poems', { params }),
  getPoemDetail: (id) => api.get(`/content/poems/${id}`),
  getClassicals: (params) => api.get('/content/classicals', { params }),
  getClassicalDetail: (id) => api.get(`/content/classicals/${id}`)
}

// 计划相关
export const planApi = {
  getPlan: () => api.get('/plan'),
  updatePlan: (data) => api.post('/plan', data),
  getTodayTasks: () => api.get('/plan/tasks'),
  updateTaskStatus: (id, data) => api.put(`/plan/tasks/${id}`, data)
}

// 背诵相关
export const reciteApi = {
  saveRecord: (data) => api.post('/recite/record', data),
  getRecords: (params) => api.get('/recite/records', { params }),
  getScore: (data) => api.post('/recite/score', data)
}

// 习题相关
export const exerciseApi = {
  getContentExercises: (id, params) => api.get(`/exercise/content/${id}`, { params }),
  submitAnswer: (data) => api.post('/exercise/submit', data),
  getErrors: () => api.get('/exercise/errors'),
  markReviewed: (id, data) => api.put(`/exercise/error/${id}`, data)
}

// 激励相关
export const incentiveApi = {
  checkin: () => api.post('/incentive/checkin'),
  getCheckins: (params) => api.get('/incentive/checkins', { params }),
  getPoints: (params) => api.get('/incentive/points', { params }),
  getBadges: () => api.get('/incentive/badges'),
  getAchievements: () => api.get('/incentive/achievements')
}

// 报告相关
export const reportApi = {
  getOverview: () => api.get('/report/overview'),
  getWeekReport: (params) => api.get('/report/week', { params }),
  getMonthReport: (params) => api.get('/report/month', { params }),
  getWeakness: () => api.get('/report/weakness')
}

export default api
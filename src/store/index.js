import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || '',
    isLoggedIn: !!localStorage.getItem('token')
  }),
  actions: {
    setUser(user) {
      this.user = user
    },
    setToken(token) {
      this.token = token
      localStorage.setItem('token', token)
      this.isLoggedIn = true
    },
    logout() {
      this.user = null
      this.token = ''
      localStorage.removeItem('token')
      this.isLoggedIn = false
    }
  }
})

export const useContentStore = defineStore('content', {
  state: () => ({
    poems: [],
    classicals: [],
    currentContent: null
  }),
  actions: {
    setPoems(poems) {
      this.poems = poems
    },
    setClassicals(classicals) {
      this.classicals = classicals
    },
    setCurrentContent(content) {
      this.currentContent = content
    }
  }
})

export const usePlanStore = defineStore('plan', {
  state: () => ({
    plan: null,
    tasks: [],
    todayTasks: []
  }),
  actions: {
    setPlan(plan) {
      this.plan = plan
    },
    setTasks(tasks) {
      this.tasks = tasks
    },
    setTodayTasks(tasks) {
      this.todayTasks = tasks
    }
  }
})

export const useIncentiveStore = defineStore('incentive', {
  state: () => ({
    checkins: [],
    points: 0,
    badges: [],
    unlockedBadges: []
  }),
  actions: {
    setCheckins(checkins) {
      this.checkins = checkins
    },
    setPoints(points) {
      this.points = points
    },
    setBadges(badges) {
      this.badges = badges
    },
    setUnlockedBadges(badges) {
      this.unlockedBadges = badges
    }
  }
})
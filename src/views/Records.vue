<template>
  <div class="records-page">
    <header class="records-header">
      <button class="back-btn" @click="goBack">←</button>
      <h1>背诵记录</h1>
      <div class="header-user">
        <img v-if="isImageAvatar(displayAvatar)" :src="displayAvatar" alt="头像" class="user-avatar-img">
        <span v-else class="user-avatar-emoji">{{ displayAvatar }}</span>
        <span class="user-name">{{ currentUser?.username || '用户' }}</span>
      </div>
    </header>
    
    <div class="records-content">
      <div class="stats-overview">
        <div class="stat-card">
          <span class="stat-value">{{ totalRecited }}</span>
          <span class="stat-label">已背诵诗词</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">{{ averageScore }}</span>
          <span class="stat-label">平均分数</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">{{ needReview }}</span>
          <span class="stat-label">待复习</span>
        </div>
      </div>
      
      <div class="reminder-settings">
        <h3>提醒设置</h3>
        <div class="setting-item">
          <span>开启背诵提醒</span>
          <label class="switch">
            <input type="checkbox" v-model="reminders.enabled" @change="saveReminderSettings">
            <span class="slider"></span>
          </label>
        </div>
        <div class="setting-item" v-if="reminders.enabled">
          <span>提醒时间</span>
          <input type="time" v-model="reminders.time" @change="saveReminderSettings" class="time-input">
        </div>
        <div class="setting-item" v-if="reminders.enabled">
          <span>提醒日期</span>
          <div class="day-selector">
            <button 
              v-for="day in days" 
              :key="day.value"
              :class="['day-btn', { active: reminders.days.includes(day.value) }]"
              @click="toggleDay(day.value)"
            >
              {{ day.label }}
            </button>
          </div>
        </div>
      </div>
      
      <div class="review-section" v-if="reviewPoems.length > 0">
        <h3>需要复习的诗词</h3>
        <div class="review-list">
          <div 
            class="review-item" 
            v-for="poem in reviewPoems" 
            :key="poem.id"
            @click="goToRecite(poem.id)"
          >
            <div class="review-info">
              <h4>{{ poem.title }}</h4>
              <p>{{ poem.author }}</p>
            </div>
            <div class="review-score">
              上次: {{ getRecord(poem.id)?.bestScore || 0 }}分
            </div>
          </div>
        </div>
      </div>
      
      <div class="history-section">
        <h3>背诵历史</h3>
        <div class="history-list" v-if="historyList.length > 0">
          <div class="history-item" v-for="item in historyList" :key="item.id">
            <div class="history-info">
              <h4>{{ item.poem.title }}</h4>
              <p>{{ formatDate(item.date) }}</p>
            </div>
            <div class="history-score" :class="getScoreClass(item.score)">
              {{ item.score }}分
            </div>
          </div>
        </div>
        <div class="empty-state" v-else>
          <p>还没有背诵记录</p>
          <p>快去背诵诗词吧！</p>
        </div>
      </div>
    </div>
    
    <nav class="bottom-nav">
      <router-link to="/" class="nav-item">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
      </router-link>
      <router-link to="/records" class="nav-item active">
        <span class="nav-icon">📊</span>
        <span class="nav-text">记录</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getRecords, getLowScorePoems } from '../utils/storage'
import { getCurrentUser, logout } from '../utils/auth'
import { getReminders, saveReminders } from '../utils/reminder'

const router = useRouter()
const currentUser = ref(getCurrentUser())

// 默认头像映射
const defaultAvatars = {
  male: '👦',
  female: '👧'
}

// 获取显示的头像
const displayAvatar = computed(() => {
  if (!currentUser.value) return '👤'
  if (currentUser.value.avatar) return currentUser.value.avatar
  if (currentUser.value.gender) return defaultAvatars[currentUser.value.gender] || '👤'
  return '👤'
})

function isImageAvatar(avatar) {
  return avatar && avatar.startsWith('data:image/')
}

const records = ref({})
const allPoems = ref([])
const reminders = ref({
  enabled: false,
  days: [1, 3, 5],
  time: '19:00'
})

const days = [
  { value: 1, label: '一' },
  { value: 2, label: '二' },
  { value: 3, label: '三' },
  { value: 4, label: '四' },
  { value: 5, label: '五' },
  { value: 6, label: '六' },
  { value: 7, label: '日' }
]

const totalRecited = computed(() => {
  return Object.keys(records.value).length
})

const averageScore = computed(() => {
  const recordList = Object.values(records.value)
  if (recordList.length === 0) return 0
  
  let total = 0
  recordList.forEach(r => {
    total += r.bestScore
  })
  return Math.round(total / recordList.length)
})

const needReview = computed(() => {
  return Object.values(records.value).filter(r => r.needsReview).length
})

const reviewPoems = computed(() => {
  return getLowScorePoems(allPoems.value)
})

const historyList = computed(() => {
  const list = []
  
  Object.entries(records.value).forEach(([poemId, record]) => {
    const poem = allPoems.value.find(p => p.id === parseInt(poemId))
    if (poem && record.scores) {
      record.scores.forEach(s => {
        list.push({
          id: `${poemId}-${s.date}`,
          poem: poem,
          score: s.score,
          date: s.date
        })
      })
    }
  })
  
  return list.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 20)
})

onMounted(async () => {
  records.value = getRecords()
  reminders.value = getReminders()
  await loadAllPoems()
})

async function loadAllPoems() {
  try {
    // 加载所有年级的诗词数据
    const grade4Module = await import('../data/poems-grade4.json')
    const grade5Module = await import('../data/poems-grade5.json')
    const grade6Module = await import('../data/poems-grade6.json')
    
    allPoems.value = [
      ...grade4Module.default,
      ...grade5Module.default,
      ...grade6Module.default
    ]
  } catch (error) {
    console.error('Failed to load poems data:', error)
  }
}

function goBack() {
  router.push('/')
}

function goToRecite(id) {
  router.push(`/recite/${id}`)
}

function getRecord(poemId) {
  return records.value[poemId]
}

function saveReminderSettings() {
  saveReminders(reminders.value)
}

function toggleDay(day) {
  const index = reminders.value.days.indexOf(day)
  if (index > -1) {
    reminders.value.days.splice(index, 1)
  } else {
    reminders.value.days.push(day)
  }
  saveReminderSettings()
}

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`
}

function getScoreClass(score) {
  if (score >= 90) return 'excellent'
  if (score >= 70) return 'good'
  if (score >= 60) return 'pass'
  return 'fail'
}
</script>

<style scoped>
.records-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 80px;
}

.records-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 15px 20px;
  display: flex;
  align-items: center;
  color: white;
}

.back-btn {
  background: linear-gradient(135deg, #ff99cc 0%, #ff6699 100%);
  border: 4px solid #ffffff;
  color: white;
  font-size: 32px;
  cursor: pointer;
  padding: 12px 18px;
  border-radius: 50%;
  box-shadow: 0 6px 20px rgba(255, 102, 153, 0.4);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.back-btn::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent);
  transform: rotate(45deg);
  animation: shine 2s infinite;
}

.back-btn:hover {
  transform: scale(1.15) rotate(-8deg);
  box-shadow: 0 8px 25px rgba(255, 102, 153, 0.6);
  background: linear-gradient(135deg, #ff6699 0%, #ff3366 100%);
}

@keyframes shine {
  0% { transform: translateX(-100%) rotate(45deg); }
  100% { transform: translateX(100%) rotate(45deg); }
}

.records-header h1 {
  flex: 1;
  text-align: center;
  font-size: 18px;
}

.header-spacer {
  width: 44px;
}

.header-user {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.2);
  padding: 8px 16px;
  border-radius: 30px;
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
}

.header-user:hover {
  transform: scale(1.05);
  background: rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 255, 255, 0.5);
}

.header-user .user-avatar {
  font-size: 24px;
  animation: bounce 2s infinite;
}

.header-user .user-avatar-img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.header-user .user-avatar-img:hover {
  transform: scale(1.1) rotate(5deg);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
}

.header-user .user-avatar-emoji {
  font-size: 28px;
  animation: bounce 2s infinite;
}

.header-user .user-name {
  font-size: 14px;
  font-weight: bold;
  color: white;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}

.records-content {
  padding: 20px;
}

.stats-overview {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
  margin-bottom: 20px;
}

.stat-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 20px;
  padding: 25px 20px;
  text-align: center;
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.2);
  transition: all 0.3s ease;
  border: 3px solid transparent;
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(102, 126, 234, 0.1), transparent);
  transform: rotate(45deg);
  animation: cardShine 3s infinite;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px) rotate(1deg);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
  border-color: #667eea;
}

.stat-card:hover::before {
  opacity: 1;
}

.stat-value {
  display: block;
  font-size: 32px;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 8px;
  text-shadow: 2px 2px 4px rgba(102, 126, 234, 0.3);
  animation: bounce 2s infinite;
}

.stat-label {
  font-size: 14px;
  color: #666;
  font-weight: 500;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

@keyframes cardShine {
  0% { transform: translateX(-100%) rotate(45deg); }
  100% { transform: translateX(100%) rotate(45deg); }
}

.reminder-settings {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 20px;
  padding: 25px;
  margin-bottom: 20px;
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.2);
  border: 3px solid transparent;
  transition: all 0.3s ease;
}

.reminder-settings:hover {
  border-color: #667eea;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
}

.reminder-settings h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 20px;
  font-weight: bold;
  text-align: center;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 2px solid #f0f0f0;
  transition: all 0.3s ease;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-item:hover {
  transform: translateX(5px);
}

.setting-item span {
  font-size: 15px;
  color: #333;
  font-weight: 500;
}

.switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 32px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .3s;
  border-radius: 32px;
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.2);
}

.slider:before {
  position: absolute;
  content: "";
  height: 26px;
  width: 26px;
  left: 3px;
  bottom: 3px;
  background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%);
  transition: .3s;
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  animation: slideIn 0.3s ease;
}

input:checked + .slider {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.4);
}

input:checked + .slider:before {
  transform: translateX(28px);
  background: linear-gradient(135deg, #ffffff 0%, #e3f2fd 100%);
}

.time-input {
  padding: 10px 16px;
  border: 3px solid #667eea;
  border-radius: 20px;
  font-size: 15px;
  font-weight: bold;
  color: #333;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
  transition: all 0.3s ease;
}

.time-input:focus {
  outline: none;
  transform: scale(1.05);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
}

.day-selector {
  display: flex;
  gap: 10px;
}

.day-btn {
  width: 40px;
  height: 40px;
  border: 3px solid #e0e0e0;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 50%;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.day-btn:hover {
  transform: scale(1.1) rotate(5deg);
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.day-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: white;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  transform: scale(1.15);
}

@keyframes slideIn {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(0); }
}

.review-section {
  background: linear-gradient(135deg, #ffffff 0%, #fff3e0 100%);
  border-radius: 20px;
  padding: 25px;
  margin-bottom: 20px;
  box-shadow: 0 6px 20px rgba(245, 124, 0, 0.2);
  border: 3px solid transparent;
  transition: all 0.3s ease;
}

.review-section:hover {
  border-color: #f57c00;
  box-shadow: 0 8px 25px rgba(245, 124, 0, 0.3);
}

.review-section h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 20px;
  font-weight: bold;
  text-align: center;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

.review-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.review-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: linear-gradient(135deg, #fff3e0 0%, #ffecb3 100%);
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid #f57c00;
  box-shadow: 0 4px 12px rgba(245, 124, 0, 0.2);
}

.review-item:hover {
  transform: translateY(-3px) rotate(1deg);
  box-shadow: 0 6px 16px rgba(245, 124, 0, 0.4);
  background: linear-gradient(135deg, #ffecb3 0%, #fff3e0 100%);
}

.review-info h4 {
  font-size: 16px;
  color: #333;
  margin-bottom: 4px;
  font-weight: bold;
}

.review-info p {
  font-size: 14px;
  color: #666;
  font-style: italic;
}

.review-score {
  font-size: 16px;
  color: #f57c00;
  font-weight: bold;
  background: white;
  padding: 8px 16px;
  border-radius: 20px;
  box-shadow: 0 2px 8px rgba(245, 124, 0, 0.3);
  transition: all 0.3s ease;
}

.review-score:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(245, 124, 0, 0.4);
}

.history-section {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 20px;
  padding: 25px;
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.2);
  border: 3px solid transparent;
  transition: all 0.3s ease;
}

.history-section:hover {
  border-color: #667eea;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
}

.history-section h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 20px;
  font-weight: bold;
  text-align: center;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: linear-gradient(135deg, #f9f9f9 0%, #e3f2fd 100%);
  border-radius: 15px;
  transition: all 0.3s ease;
  border: 2px solid #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.history-item:hover {
  transform: translateY(-3px) rotate(1deg);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
  background: linear-gradient(135deg, #e3f2fd 0%, #f9f9f9 100%);
}

.history-info h4 {
  font-size: 16px;
  color: #333;
  margin-bottom: 4px;
  font-weight: bold;
}

.history-info p {
  font-size: 14px;
  color: #666;
  font-style: italic;
}

.history-score {
  font-size: 16px;
  font-weight: bold;
  padding: 8px 16px;
  border-radius: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  transition: all 0.3s ease;
}

.history-score:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
}

.history-score.excellent {
  background: linear-gradient(135deg, #4caf50 0%, #81c784 100%);
  color: white;
}

.history-score.good {
  background: linear-gradient(135deg, #2196f3 0%, #64b5f6 100%);
  color: white;
}

.history-score.pass {
  background: linear-gradient(135deg, #ff9800 0%, #ffb74d 100%);
  color: white;
}

.history-score.fail {
  background: linear-gradient(135deg, #f44336 0%, #e57373 100%);
  color: white;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
  background: linear-gradient(135deg, #f8f9ff 0%, #e3f2fd 100%);
  border-radius: 15px;
  border: 2px dashed #667eea;
  margin-top: 20px;
}

.empty-state p {
  margin: 10px 0;
  font-size: 16px;
  font-weight: 500;
}

.empty-state p:first-child {
  font-size: 18px;
  color: #667eea;
  font-weight: bold;
}

.empty-state p:last-child {
  font-size: 14px;
  color: #999;
  font-style: italic;
}

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  display: flex;
  justify-content: space-around;
  padding: 10px 0;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #999;
  font-size: 12px;
}

.nav-item.active {
  color: #667eea;
}

.nav-icon {
  font-size: 24px;
  margin-bottom: 4px;
}
</style>

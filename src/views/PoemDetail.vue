<template>
  <div class="poem-detail">
    <header class="detail-header">
      <button class="back-btn" @click="goBack">←</button>
      <h1>诗词详情</h1>
      <div class="header-user">
        <img v-if="isImageAvatar(displayAvatar)" :src="displayAvatar" alt="头像" class="user-avatar-img">
        <span v-else class="user-avatar-emoji">{{ displayAvatar }}</span>
        <span class="user-name">{{ currentUser?.username || '用户' }}</span>
      </div>
    </header>
    
    <div class="poem-content" v-if="poem">
      <div class="poem-title-section">
        <h2>{{ poem.title }}</h2>
        <p class="poem-meta">{{ poem.dynasty }} · {{ poem.author }}</p>
      </div>
      
      <div class="content-section">
        <div class="section-header">
          <h3>原文</h3>
          <button class="speak-btn" @click="toggleSpeak" :class="{ speaking: isSpeaking }">
            {{ isSpeaking ? '停止' : '朗读' }}
          </button>
        </div>
        <div class="poem-lines">
          <p v-for="(line, index) in poem.contentLines" :key="index" class="poem-line">
            {{ line }}
          </p>
        </div>
      </div>
      
      <div class="content-section">
        <h3>注释</h3>
        <p class="annotation">{{ poem.annotation }}</p>
      </div>
      
      <div class="content-section">
        <h3>译文</h3>
        <p class="translation">{{ poem.translation }}</p>
      </div>
      
      <div class="content-section" v-if="poem.historicalBackground">
        <h3>历史背景</h3>
        <p class="historical-background">{{ poem.historicalBackground }}</p>
      </div>
      
      <div class="content-section" v-if="poem.culturalKnowledge">
        <h3>文化知识</h3>
        <p class="cultural-knowledge">{{ poem.culturalKnowledge }}</p>
      </div>
      
      <div class="record-section" v-if="record">
        <h3>背诵记录</h3>
        <div class="record-info">
          <div class="record-item">
            <span class="record-label">最高分</span>
            <span class="record-value">{{ record.bestScore }}分</span>
          </div>
          <div class="record-item">
            <span class="record-label">背诵次数</span>
            <span class="record-value">{{ record.scores.length }}次</span>
          </div>
          <div class="record-item">
            <span class="record-label">最近背诵</span>
            <span class="record-value">{{ formatDate(record.lastDate) }}</span>
          </div>
        </div>
      </div>
      
      <div class="action-buttons">
        <button class="primary-btn" @click="startRecite">
          {{ record ? '再次背诵' : '开始背诵' }}
        </button>
      </div>
    </div>
    
    <nav class="bottom-nav">
      <router-link to="/" class="nav-item">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
      </router-link>
      <router-link to="/records" class="nav-item">
        <span class="nav-icon">📊</span>
        <span class="nav-text">记录</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getPoemRecord } from '../utils/storage'
import { getCurrentUser } from '../utils/auth'
import { speak, stopSpeak, isSpeaking as checkSpeaking } from '../utils/speech'

const route = useRoute()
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

const poem = ref(null)
const record = ref(null)
const isSpeaking = ref(false)

onMounted(async () => {
  const id = parseInt(route.params.id)
  
  try {
    // 尝试从所有年级的诗词和文言文数据中查找
    // 加载一年级数据
    const poemsModule1 = await import(`../data/poems-grade1.json`)
    const classicsModule1 = await import(`../data/classics-grade1.json`)
    
    // 加载二年级数据
    const poemsModule2 = await import(`../data/poems-grade2.json`)
    const classicsModule2 = await import(`../data/classics-grade2.json`)
    
    // 加载三年级数据
    const poemsModule3 = await import(`../data/poems-grade3.json`)
    const classicsModule3 = await import(`../data/classics-grade3.json`)
    
    // 加载四年级数据
    const poemsModule4 = await import(`../data/poems-grade4.json`)
    const classicsModule4 = await import(`../data/classics-grade4.json`)
    
    // 加载五年级数据
    const poemsModule5 = await import(`../data/poems-grade5.json`)
    const classicsModule5 = await import(`../data/classics-grade5.json`)
    
    // 加载六年级数据
    const poemsModule6 = await import(`../data/poems-grade6.json`)
    const classicsModule6 = await import(`../data/classics-grade6.json`)
    
    // 合并所有数据
    const allPoems = [
      ...poemsModule1.default,
      ...classicsModule1.default,
      ...poemsModule2.default,
      ...classicsModule2.default,
      ...poemsModule3.default,
      ...classicsModule3.default,
      ...poemsModule4.default,
      ...classicsModule4.default,
      ...poemsModule5.default,
      ...classicsModule5.default,
      ...poemsModule6.default,
      ...classicsModule6.default
    ]
    
    // 查找对应的诗词或文言文
    poem.value = allPoems.find(item => item.id === id)
    
    if (poem.value) {
      record.value = getPoemRecord(id)
    }
  } catch (error) {
    console.error('Failed to load poem data:', error)
  }
})

onUnmounted(() => {
  stopSpeak()
})

function goBack() {
  router.back()
}

function startRecite() {
  router.push(`/recite/${poem.value.id}`)
}

function toggleSpeak() {
  if (isSpeaking.value) {
    stopSpeak()
    isSpeaking.value = false
  } else {
    const text = poem.value.contentLines.join('')
    speak(text, () => {
      isSpeaking.value = false
    })
    isSpeaking.value = true
  }
}

function formatDate(dateStr) {
  if (!dateStr) return '无'
  const date = new Date(dateStr)
  return `${date.getMonth() + 1}月${date.getDate()}日`
}
</script>

<style scoped>
.poem-detail {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 100px;
}

.detail-header {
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

.detail-header h1 {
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
  gap: 8px;
}

.header-user .user-avatar {
  font-size: 18px;
}

.header-user .user-avatar-img {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: cover;
}

.header-user .user-avatar-emoji {
  font-size: 18px;
}

.header-user .user-name {
  font-size: 14px;
  font-weight: 500;
}

.poem-content {
  padding: 20px;
}

.poem-title-section {
  text-align: center;
  margin-bottom: 25px;
}

.poem-title-section h2 {
  font-size: 24px;
  color: #333;
  margin-bottom: 8px;
}

.poem-meta {
  color: #666;
  font-size: 14px;
}

.content-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 15px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.content-section h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.section-header h3 {
  margin: 0;
  padding: 0;
  border: none;
}

.speak-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
}

.speak-btn.speaking {
  background: #f44336;
}

.poem-lines {
  text-align: center;
}

.poem-line {
  font-size: 18px;
  color: #333;
  line-height: 2;
  letter-spacing: 2px;
}

.annotation, .translation, .historical-background, .cultural-knowledge {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
}

.historical-background, .cultural-knowledge {
  background: #f8f9fa;
  padding: 12px;
  border-radius: 8px;
  border-left: 4px solid #667eea;
  margin-top: 8px;
}

.record-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 15px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.record-section h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 15px;
}

.record-info {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.record-item {
  text-align: center;
}

.record-label {
  display: block;
  font-size: 12px;
  color: #999;
  margin-bottom: 5px;
}

.record-value {
  font-size: 16px;
  color: #333;
  font-weight: 500;
}

.action-buttons {
  position: fixed;
  bottom: 70px;
  left: 20px;
  right: 20px;
}

.primary-btn {
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px;
  border-radius: 25px;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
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

.nav-item.router-link-active {
  color: #667eea;
}

.nav-icon {
  font-size: 24px;
  margin-bottom: 4px;
}
</style>

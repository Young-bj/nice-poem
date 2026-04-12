<template>
  <div class="poem-list">
    <header class="list-header">
      <button class="back-btn" @click="goBack">←</button>
      <h1>{{ gradeName }}诗词列表</h1>
      <div class="header-user">
        <img v-if="isImageAvatar(displayAvatar)" :src="displayAvatar" alt="头像" class="user-avatar-img">
        <span v-else class="user-avatar-emoji">{{ displayAvatar }}</span>
        <span class="user-name">{{ currentUser?.username || '用户' }}</span>
      </div>
    </header>
    
    <!-- 搜索区域 -->
    <div class="search-section">
      <div class="search-input-wrapper">
        <input
          v-model="searchQuery"
          type="text"
          class="search-input"
          placeholder="搜索古诗标题、作者或内容..."
          @keyup.enter="performSearch"
          @input="onSearchInput"
        />
        <button v-if="searchQuery" class="clear-btn" @click="clearSearch">×</button>
        <button class="search-btn" @click="performSearch">🔍</button>
      </div>
      
      <!-- 搜索历史 -->
      <div class="search-history" v-if="searchHistory.length > 0 && !searchQuery">
        <div class="history-header">
          <span class="history-title">搜索历史</span>
          <button class="clear-history-btn" @click="clearHistory">清除</button>
        </div>
        <div class="history-tags">
          <span
            v-for="(item, index) in searchHistory"
            :key="index"
            class="history-tag"
            @click="searchFromHistory(item)"
          >
            {{ item }}
          </span>
        </div>
      </div>
    </div>
    
    <!-- 加载状态 -->
    <div class="loading-state" v-if="isSearching">
      <div class="skeleton-loader">
        <div class="skeleton-card" v-for="i in 3" :key="i">
          <div class="skeleton-title"></div>
          <div class="skeleton-author"></div>
          <div class="skeleton-content"></div>
        </div>
      </div>
    </div>
    
    <!-- 搜索结果 -->
    <div class="search-results" v-else-if="hasSearched">
      <!-- 搜索结果来源提示 -->
      <div class="search-source-hint" v-if="searchSource !== 'current'">
        <span v-if="searchSource === 'global'">
          在当前年级未找到结果，已为您搜索所有年级
        </span>
        <span v-else-if="searchSource === 'other-grade'">
          以下结果来自其他年级
        </span>
      </div>
      
      <!-- 搜索结果统计 -->
      <div class="search-stats" v-if="searchResults.length > 0">
        找到 {{ searchResults.length }} 首相关古诗
      </div>
      
      <!-- 搜索结果卡片 -->
      <div class="poem-cards" v-if="searchResults.length > 0">
        <div
          class="poem-card"
          v-for="poem in searchResults"
          :key="poem.id"
          @click="viewPoem(poem.id)"
          :class="`grade-${poem.grade}`"
        >
          <div class="poem-header">
            <h3 class="poem-title">{{ poem.title }}</h3>
            <div class="poem-badges">
              <span class="grade-badge" :class="`grade-badge-${poem.grade}`">
                {{ poem.grade }}年级
              </span>
              <span class="poem-dynasty">{{ poem.dynasty }}</span>
            </div>
          </div>
          <p class="poem-author">{{ poem.author }}</p>
          <p class="poem-preview">{{ poem.content.substring(0, 30) }}...</p>
          <div class="poem-footer">
            <div class="poem-status" :class="getStatusClass(poem.id)">
              {{ getStatusText(poem.id) }}
            </div>
            <div class="poem-actions">
              <button class="action-btn" @click.stop="startRecite(poem.id)">
                开始背诵
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 无结果提示 -->
      <div class="no-results" v-else>
        <div class="no-results-icon">🔍</div>
        <p class="no-results-text">未找到相关古诗</p>
        <p class="no-results-hint">请尝试其他关键词，如诗人姓名、诗句片段等</p>
        <div class="recommended-poems" v-if="recommendedPoems.length > 0">
          <p class="recommended-title">为您推荐：</p>
          <div class="poem-cards">
            <div
              class="poem-card"
              v-for="poem in recommendedPoems"
              :key="poem.id"
              @click="viewPoem(poem.id)"
            >
              <div class="poem-header">
                <h3 class="poem-title">{{ poem.title }}</h3>
                <span class="poem-dynasty">{{ poem.dynasty }}</span>
              </div>
              <p class="poem-author">{{ poem.author }}</p>
              <p class="poem-preview">{{ poem.content.substring(0, 20) }}...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 默认列表 -->
    <template v-else>
      <!-- 空状态 -->
      <div class="empty-state" v-if="noData || poems.length === 0">
        <div class="empty-icon">📚</div>
        <h3 class="empty-title">暂无诗词内容</h3>
        <p class="empty-description">{{ gradeName }}的诗词内容正在准备中</p>
      </div>
      
      <!-- 正常列表 -->
      <template v-else>
        <div class="list-stats">
          <span>共 {{ poems.length }} 首</span>
          <span>已背诵 {{ recitedCount }} 首</span>
        </div>
        
        <div class="poem-cards">
          <div
            class="poem-card"
            v-for="poem in poems"
            :key="poem.id"
            @click="viewPoem(poem.id)"
          >
            <div class="poem-header">
              <h3 class="poem-title">{{ poem.title }}</h3>
              <span class="poem-dynasty">{{ poem.dynasty }}</span>
            </div>
            <p class="poem-author">{{ poem.author }}</p>
            <p class="poem-preview">{{ poem.content.substring(0, 20) }}...</p>
            <div class="poem-footer">
              <div class="poem-status" :class="getStatusClass(poem.id)">
                {{ getStatusText(poem.id) }}
              </div>
              <div class="poem-actions">
                <button class="action-btn" @click.stop="startRecite(poem.id)">
                  开始背诵
                </button>
              </div>
            </div>
          </div>
        </div>
      </template>
    </template>
    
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
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getRecords } from '../utils/storage'
import { getCurrentUser } from '../utils/auth'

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

const poems = ref([])
const records = ref({})
const searchQuery = ref('')
const searchResults = ref([])
const searchHistory = ref([])
const isSearching = ref(false)
const hasSearched = ref(false)
const searchSource = ref('current') // 'current', 'global', 'other-grade'
const noData = ref(false)

const gradeName = computed(() => {
  const names = {
    1: '一年级',
    2: '二年级',
    3: '三年级',
    4: '四年级',
    5: '五年级',
    6: '六年级'
  }
  return names[currentGrade.value] || '未知'
})

const currentGrade = computed(() => parseInt(route.params.grade))

const recitedCount = computed(() => {
  return poems.value.filter(p => records.value[p.id]).length
})

// 推荐古诗（随机选择3首）
const recommendedPoems = computed(() => {
  const shuffled = [...poems.value].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, 3)
})

async function loadPoemsForGrade(grade) {
  try {
    noData.value = false
    // 加载诗词数据
    const poemsModule = await import(`../data/poems-grade${grade}.json`)
    const poemsData = poemsModule.default.filter(p => p.grade === grade)
    
    // 加载文言文数据
    let classicsData = []
    try {
      const classicsModule = await import(`../data/classics-grade${grade}.json`)
      classicsData = classicsModule.default.filter(c => c.grade === grade)
    } catch (error) {
      console.log('No classics data for grade:', grade)
    }
    
    // 合并诗词和文言文数据
    poems.value = [...poemsData, ...classicsData]
    records.value = getRecords()
    loadSearchHistory()
  } catch (error) {
    console.error('Failed to load poems for grade:', grade, error)
    poems.value = []
    noData.value = true
  }
}

onMounted(() => {
  const grade = currentGrade.value
  loadPoemsForGrade(grade)
})

watch(currentGrade, (newGrade) => {
  loadPoemsForGrade(newGrade)
})

// 加载搜索历史
function loadSearchHistory() {
  const history = localStorage.getItem('poemSearchHistory')
  if (history) {
    searchHistory.value = JSON.parse(history)
  }
}

// 保存搜索历史
function saveSearchHistory() {
  localStorage.setItem('poemSearchHistory', JSON.stringify(searchHistory.value))
}

// 添加搜索历史
function addToHistory(query) {
  if (!query.trim()) return
  
  // 移除重复项
  searchHistory.value = searchHistory.value.filter(item => item !== query)
  
  // 添加到开头
  searchHistory.value.unshift(query)
  
  // 限制最多10条
  if (searchHistory.value.length > 10) {
    searchHistory.value = searchHistory.value.slice(0, 10)
  }
  
  saveSearchHistory()
}

// 清除搜索历史
function clearHistory() {
  searchHistory.value = []
  saveSearchHistory()
}

// 从历史记录搜索
function searchFromHistory(query) {
  searchQuery.value = query
  performSearch()
}

// 清除搜索
function clearSearch() {
  searchQuery.value = ''
  searchResults.value = []
  hasSearched.value = false
  searchSource.value = 'current'
}

// 搜索输入处理（防抖）
let searchTimeout = null
function onSearchInput() {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
  
  if (!searchQuery.value.trim()) {
    clearSearch()
    return
  }
  
  searchTimeout = setTimeout(() => {
    performSearch()
  }, 300)
}

// 执行搜索
async function performSearch() {
  const query = searchQuery.value.trim()
  if (!query) return
  
  isSearching.value = true
  hasSearched.value = true
  
  // 模拟搜索延迟（实际搜索很快，但为了用户体验添加短暂延迟）
  await new Promise(resolve => setTimeout(resolve, 100))
  
  const startTime = performance.now()
  
  // 1. 首先在当前年级搜索
  let results = searchInPoems(poems.value, query, currentGrade.value)
  
  if (results.length > 0) {
    searchSource.value = 'current'
  } else {
    // 2. 如果当前年级没有结果，搜索所有年级
    results = searchInPoems(poems.value, query)
    if (results.length > 0) {
      // 检查是否包含其他年级的结果
      const hasOtherGrade = results.some(p => p.grade !== currentGrade.value)
      searchSource.value = hasOtherGrade ? 'global' : 'current'
    } else {
      searchSource.value = 'current'
    }
  }
  
  // 按相关度排序
  results = sortByRelevance(results, query)
  
  searchResults.value = results
  isSearching.value = false
  
  // 记录搜索历史
  addToHistory(query)
  
  const endTime = performance.now()
  console.log(`搜索耗时: ${endTime - startTime}ms`)
}

// 在诗词数据中搜索
function searchInPoems(data, query, gradeFilter = null) {
  const queryLower = query.toLowerCase()
  const results = []
  
  data.forEach(poem => {
    // 如果指定了年级过滤，先检查年级
    if (gradeFilter && poem.grade !== gradeFilter) {
      return
    }
    
    // 计算匹配分数
    let score = 0
    let matched = false
    
    // 标题匹配（权重最高）
    if (poem.title.toLowerCase().includes(queryLower)) {
      score += 100
      matched = true
    }
    
    // 作者匹配
    if (poem.author.toLowerCase().includes(queryLower)) {
      score += 80
      matched = true
    }
    
    // 朝代匹配
    if (poem.dynasty.toLowerCase().includes(queryLower)) {
      score += 60
      matched = true
    }
    
    // 内容匹配
    if (poem.content.toLowerCase().includes(queryLower)) {
      score += 40
      matched = true
    }
    
    // 翻译匹配
    if (poem.translation && poem.translation.toLowerCase().includes(queryLower)) {
      score += 20
      matched = true
    }
    
    // 注释匹配
    if (poem.annotation && poem.annotation.toLowerCase().includes(queryLower)) {
      score += 10
      matched = true
    }
    
    if (matched) {
      results.push({ ...poem, relevanceScore: score })
    }
  })
  
  return results
}

// 按相关度排序
function sortByRelevance(results, query) {
  const queryLower = query.toLowerCase()
  
  return results.sort((a, b) => {
    // 首先按相关度分数排序
    if (b.relevanceScore !== a.relevanceScore) {
      return b.relevanceScore - a.relevanceScore
    }
    
    // 分数相同则按标题精确匹配优先
    const aExactMatch = a.title.toLowerCase() === queryLower
    const bExactMatch = b.title.toLowerCase() === queryLower
    
    if (aExactMatch && !bExactMatch) return -1
    if (!aExactMatch && bExactMatch) return 1
    
    // 最后按ID排序
    return a.id - b.id
  })
}

function goBack() {
  router.push('/')
}

function viewPoem(id) {
  router.push(`/poem/${id}`)
}

function startRecite(id) {
  router.push(`/recite/${id}`)
}

function getStatusClass(poemId) {
  const record = records.value[poemId]
  if (!record) return 'status-new'
  if (record.needsReview) return 'status-review'
  return 'status-done'
}

function getStatusText(poemId) {
  const record = records.value[poemId]
  if (!record) return '未背诵'
  if (record.needsReview) return '需复习'
  return `最高${record.bestScore}分`
}
</script>

<style scoped>
.poem-list {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 80px;
}

.list-header {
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

.list-header h1 {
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

/* 搜索区域样式 */
.search-section {
  padding: 15px;
  background: white;
  border-bottom: 1px solid #eee;
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%);
  border-radius: 30px;
  padding: 8px 8px 8px 20px;
  border: 3px solid #667eea;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.2);
}

.search-input-wrapper:focus-within {
  border-color: #764ba2;
  box-shadow: 0 6px 20px rgba(118, 75, 162, 0.3);
  transform: translateY(-2px);
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 15px;
  outline: none;
  padding: 10px 0;
  color: #333;
  font-family: 'Arial Rounded MT Bold', sans-serif;
}

.search-input::placeholder {
  color: #999;
  font-style: italic;
}

.clear-btn {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
  border: 2px solid white;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 50%;
  line-height: 1;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3);
}

.clear-btn:hover {
  background: linear-gradient(135deg, #ee5a6f 0%, #c0392b 100%);
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(238, 90, 111, 0.4);
}

.search-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: 3px solid white;
  color: white;
  padding: 10px 20px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.search-btn:hover {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(118, 75, 162, 0.5);
}

/* 搜索历史样式 */
.search-history {
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #f0f0f0;
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.history-title {
  font-size: 12px;
  color: #999;
}

.clear-history-btn {
  background: none;
  border: none;
  color: #667eea;
  font-size: 12px;
  cursor: pointer;
}

.history-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.history-tag {
  background: #f0f0f0;
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: background 0.2s;
}

.history-tag:hover {
  background: #e0e0e0;
}

/* 加载状态样式 */
.loading-state {
  padding: 15px;
}

.skeleton-loader {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skeleton-card {
  background: white;
  border-radius: 12px;
  padding: 15px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.skeleton-title {
  height: 20px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
  margin-bottom: 10px;
  width: 60%;
}

.skeleton-author {
  height: 14px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
  margin-bottom: 8px;
  width: 40%;
}

.skeleton-content {
  height: 14px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
  width: 80%;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* 搜索结果样式 */
.search-results {
  padding: 15px;
}

.search-source-hint {
  background: #e3f2fd;
  padding: 10px 15px;
  border-radius: 8px;
  margin-bottom: 15px;
  font-size: 13px;
  color: #1976d2;
  text-align: center;
}

.search-stats {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
  padding: 0 5px;
}

/* 无结果样式 */
.no-results {
  text-align: center;
  padding: 40px 20px;
}

.no-results-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

.no-results-text {
  font-size: 16px;
  color: #333;
  margin-bottom: 8px;
}

.no-results-hint {
  font-size: 14px;
  color: #999;
  margin-bottom: 20px;
}

.recommended-title {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
  text-align: left;
}

/* 列表统计样式 */
.list-stats {
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  color: #666;
  font-size: 14px;
  background: white;
  border-bottom: 1px solid #eee;
}

/* 空状态样式 */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: white;
  margin: 15px;
  border-radius: 12px;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 20px;
}

.empty-title {
  font-size: 18px;
  color: #333;
  margin-bottom: 10px;
}

.empty-description {
  font-size: 14px;
  color: #999;
  line-height: 1.6;
}

/* 诗词卡片样式 */
.poem-cards {
  padding: 15px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.poem-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  border: 3px solid transparent;
  position: relative;
  overflow: hidden;
}

.poem-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent);
  transform: rotate(45deg);
  animation: cardShine 3s infinite;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.poem-card:hover {
  transform: translateY(-5px) rotate(1deg);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
  border-color: #667eea;
}

.poem-card:hover::before {
  opacity: 1;
}

@keyframes cardShine {
  0% { transform: translateX(-100%) rotate(45deg); }
  100% { transform: translateX(100%) rotate(45deg); }
}

/* 年级标识样式 */
.poem-card.grade-1 {
  border-left: 6px solid #ff6b6b;
}

.poem-card.grade-2 {
  border-left: 6px solid #4ecdc4;
}

.poem-card.grade-3 {
  border-left: 6px solid #ffd700;
}

.poem-card.grade-4 {
  border-left: 6px solid #4caf50;
}

.poem-card.grade-5 {
  border-left: 6px solid #9c27b0;
}

.poem-card.grade-6 {
  border-left: 6px solid #ff9800;
}

.poem-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.poem-title {
  font-size: 18px;
  color: #333;
  margin: 0;
}

.poem-badges {
  display: flex;
  gap: 8px;
  align-items: center;
}

.grade-badge {
  font-size: 12px;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
}

.grade-badge:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.grade-badge-1 {
  background: linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%);
  color: white;
}

.grade-badge-2 {
  background: linear-gradient(135deg, #4ecdc4 0%, #6ee7b7 100%);
  color: white;
}

.grade-badge-3 {
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  color: #333;
}

.grade-badge-4 {
  background: linear-gradient(135deg, #4caf50 0%, #81c784 100%);
  color: white;
}

.grade-badge-5 {
  background: linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%);
  color: white;
}

.grade-badge-6 {
  background: linear-gradient(135deg, #ff9800 0%, #ffb74d 100%);
  color: white;
}

.poem-dynasty {
  font-size: 12px;
  color: white;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

.poem-author {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.poem-preview {
  font-size: 14px;
  color: #999;
  line-height: 1.5;
  margin-bottom: 10px;
}

.poem-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.poem-status {
  font-size: 12px;
  padding: 6px 14px;
  border-radius: 20px;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
}

.poem-status:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.status-new {
  background: linear-gradient(135deg, #95a5a6 0%, #7f8c8d 100%);
  color: white;
}

.status-review {
  background: linear-gradient(135deg, #f39c12 0%, #f1c40f 100%);
  color: white;
}

.status-done {
  background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
  color: white;
}

.action-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: 3px solid white;
  padding: 10px 20px;
  border-radius: 25px;
  font-size: 13px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.action-btn:hover {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(118, 75, 162, 0.5);
}

/* 底部导航 */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  display: flex;
  justify-content: space-around;
  padding: 10px 0;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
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
  font-size: 20px;
  margin-bottom: 2px;
}
</style>
<template>
  <div class="home-container">
    <div class="hero-section">
      <h1>诗小才</h1>
      <p>小学生必背诗词文言文背诵系统</p>
      <div class="action-buttons">
        <el-button type="primary" size="large" @click="goToContent">开始学习</el-button>
        <el-button size="large" @click="goToPlan">制定计划</el-button>
      </div>
    </div>
    
    <div class="features-section">
      <h2>核心功能</h2>
      <div class="features-grid">
        <div class="feature-card">
          <el-icon class="feature-icon"><Calendar /></el-icon>
          <h3>科学计划</h3>
          <p>基于艾宾浩斯记忆曲线的智能复习系统</p>
        </div>
        <div class="feature-card">
          <el-icon class="feature-icon"><Headset /></el-icon>
          <h3>快乐背诵</h3>
          <p>多模式背诵引擎，提高学习兴趣</p>
        </div>
        <div class="feature-card">
          <el-icon class="feature-icon"><RefreshRight /></el-icon>
          <h3>自动复习</h3>
          <p>智能复习算法，巩固记忆效果</p>
        </div>
        <div class="feature-card">
          <el-icon class="feature-icon"><Document /></el-icon>
          <h3>能力提升</h3>
          <p>习题与测评系统，全面提升语文素养</p>
        </div>
      </div>
    </div>
    
    <div class="progress-section" v-if="userStore.isLoggedIn">
      <h2>学习进度</h2>
      <div class="progress-card">
        <div class="progress-item">
          <span class="progress-label">今日任务</span>
          <el-progress :percentage="todayProgress" :format="formatProgress" />
        </div>
        <div class="progress-item">
          <span class="progress-label">连续打卡</span>
          <div class="checkin-days">{{ continuousDays }} 天</div>
        </div>
        <div class="progress-item">
          <span class="progress-label">总背诵篇目</span>
          <div class="total-poems">{{ totalPoems }}</div>
        </div>
      </div>
    </div>
    
    <div class="nav-section">
      <h2>更多功能</h2>
      <div class="nav-grid">
        <div class="nav-card" @click="goToIncentive">
          <el-icon class="nav-icon"><Star /></el-icon>
          <h3>激励中心</h3>
          <p>打卡、勋章、积分系统</p>
        </div>
        <div class="nav-card" @click="goToReport">
          <el-icon class="nav-icon"><Document /></el-icon>
          <h3>学习报告</h3>
          <p>学习数据与趋势分析</p>
        </div>
        <div class="nav-card" @click="goToSettings">
          <el-icon class="nav-icon"><Setting /></el-icon>
          <h3>系统设置</h3>
          <p>个人信息与偏好设置</p>
        </div>
        <div class="nav-card" @click="goToExercise">
          <el-icon class="nav-icon"><Notebook /></el-icon>
          <h3>习题练习</h3>
          <p>配套练习与单元测试</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store'
import { Calendar, Headset, RefreshRight, Document, Star, Setting, Notebook } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const todayProgress = ref(0)
const continuousDays = ref(0)
const totalPoems = ref(0)

const goToContent = () => {
  router.push('/content')
}

const goToPlan = () => {
  router.push('/plan')
}

const goToIncentive = () => {
  router.push('/incentive')
}

const goToReport = () => {
  router.push('/report')
}

const goToSettings = () => {
  router.push('/settings')
}

const goToExercise = () => {
  router.push('/exercise')
}

const formatProgress = (percentage) => {
  return `${percentage}%`
}

onMounted(() => {
  // 模拟数据
  todayProgress.value = 60
  continuousDays.value = 7
  totalPoems.value = 24
})
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  padding: 20px;
}

.hero-section {
  text-align: center;
  padding: 60px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 20px;
  margin-bottom: 40px;
}

.hero-section h1 {
  font-size: 48px;
  margin-bottom: 10px;
  font-weight: bold;
}

.hero-section p {
  font-size: 20px;
  margin-bottom: 30px;
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.features-section {
  margin-bottom: 40px;
}

.features-section h2 {
  text-align: center;
  font-size: 32px;
  margin-bottom: 30px;
  color: #333;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.feature-card {
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-icon {
  font-size: 48px;
  color: #667eea;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 20px;
  margin-bottom: 10px;
  color: #333;
}

.feature-card p {
  color: #666;
  line-height: 1.5;
}

.progress-section {
  margin-bottom: 40px;
}

.progress-section h2 {
  text-align: center;
  font-size: 32px;
  margin-bottom: 30px;
  color: #333;
}

.progress-card {
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.progress-item {
  margin-bottom: 20px;
}

.progress-label {
  display: block;
  font-size: 16px;
  margin-bottom: 10px;
  color: #333;
}

.checkin-days,
.total-poems {
  font-size: 24px;
  font-weight: bold;
  color: #667eea;
}

.nav-section {
  margin-bottom: 40px;
}

.nav-section h2 {
  text-align: center;
  font-size: 32px;
  margin-bottom: 30px;
  color: #333;
}

.nav-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.nav-card {
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
  cursor: pointer;
}

.nav-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.nav-icon {
  font-size: 48px;
  color: #667eea;
  margin-bottom: 20px;
}

.nav-card h3 {
  font-size: 20px;
  margin-bottom: 10px;
  color: #333;
}

.nav-card p {
  color: #666;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 36px;
  }
  
  .hero-section p {
    font-size: 18px;
  }
  
  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .features-grid,
  .nav-grid {
    grid-template-columns: 1fr;
  }
}
</style>
<template>
  <div class="home">
    <div class="hero-section">
      <div class="hero-content">
        <h1>诗词学习平台</h1>
        <p>探索古典诗词的魅力，提升文学素养</p>
        <div class="hero-buttons">
          <el-button type="primary" @click="goToContent">诗词文库</el-button>
          <el-button @click="goToExercise">习题练习</el-button>
          <el-button @click="goToRecite">背诵打卡</el-button>
        </div>
      </div>
    </div>

    <div class="features-section">
      <div class="feature-card">
        <div class="feature-icon">📚</div>
        <h3>丰富的诗词文库</h3>
        <p>涵盖小学到高中的经典诗词和文言文，详细解析，助你深入理解</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">✏️</div>
        <h3>互动习题练习</h3>
        <p>针对不同年级的知识点，提供丰富的习题，巩固学习成果</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🎯</div>
        <h3>个性化学习计划</h3>
        <p>根据你的学习进度和薄弱环节，定制专属学习计划</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🏆</div>
        <h3>激励体系</h3>
        <p>通过打卡、完成习题获得积分和徽章，激发学习动力</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">📊</div>
        <h3>学习报告</h3>
        <p>实时跟踪学习进度，生成详细的学习报告，帮助你了解学习情况</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">⚙️</div>
        <h3>系统设置</h3>
        <p>个性化设置学习偏好，调整界面主题，提升学习体验</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToContent = () => {
  router.push('/content')
}

const goToExercise = () => {
  router.push('/exercise')
}

const goToRecite = () => {
  router.push('/recite')
}
</script>

<style scoped>
.home {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 120px 0;
  text-align: center;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-content h1 {
  font-size: 48px;
  margin-bottom: 20px;
  font-weight: bold;
}

.hero-content p {
  font-size: 20px;
  margin-bottom: 40px;
  opacity: 0.9;
}

.hero-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.hero-buttons .el-button {
  font-size: 18px;
  padding: 12px 24px;
}

.features-section {
  padding: 80px 0;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
}

.feature-card {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 20px;
  margin-bottom: 15px;
  color: #333;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 36px;
  }
  
  .hero-content p {
    font-size: 18px;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .features-section {
    padding: 40px 20px;
  }
}
</style>
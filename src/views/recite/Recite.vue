<template>
  <div class="recite">
    <div class="recite-header">
      <el-button @click="goBack" icon="ArrowLeft">返回主页</el-button>
      <h1>背诵打卡</h1>
    </div>

    <div class="recite-content">
      <div class="poem-card">
        <h2>{{ currentPoem.title }}</h2>
        <p class="author">{{ currentPoem.author }}</p>
        <div class="poem-text">
          {{ currentPoem.content }}
        </div>
      </div>

      <div class="recite-actions">
        <el-button type="primary" @click="startRecite">开始背诵</el-button>
        <el-button @click="nextPoem">下一首</el-button>
      </div>

      <div class="recite-history">
        <h3>打卡历史</h3>
        <el-table :data="reciteHistory" style="width: 100%">
          <el-table-column prop="date" label="日期" width="180"></el-table-column>
          <el-table-column prop="poem" label="背诵内容"></el-table-column>
          <el-table-column prop="status" label="状态" width="100">
            <template #default="scope">
              <el-tag type="success" v-if="scope.row.status === 'completed'">完成</el-tag>
              <el-tag type="warning" v-else>未完成</el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import poems from '../../data/poems.js'

const router = useRouter()

const currentPoemIndex = ref(0)
const reciteHistory = ref([
  { date: '2026-04-10', poem: '静夜思', status: 'completed' },
  { date: '2026-04-09', poem: '春晓', status: 'completed' },
  { date: '2026-04-08', poem: '望庐山瀑布', status: 'completed' }
])

const currentPoem = ref(poems[0])

const startRecite = () => {
  ElMessage.success('开始背诵：' + currentPoem.value.title)
  // 这里可以添加背诵录音和识别功能
  setTimeout(() => {
    ElMessage.success('背诵完成！')
    reciteHistory.value.unshift({
      date: new Date().toISOString().split('T')[0],
      poem: currentPoem.value.title,
      status: 'completed'
    })
  }, 3000)
}

const nextPoem = () => {
  currentPoemIndex.value = (currentPoemIndex.value + 1) % poems.length
  currentPoem.value = poems[currentPoemIndex.value]
}

const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.recite {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
}

.recite-header {
  display: flex;
  align-items: center;
  margin-bottom: 40px;
}

.recite-header h1 {
  margin: 0 0 0 20px;
  font-size: 28px;
  color: #333;
}

.recite-content {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.poem-card {
  text-align: center;
  margin-bottom: 40px;
}

.poem-card h2 {
  font-size: 24px;
  margin-bottom: 10px;
  color: #333;
}

.author {
  font-size: 16px;
  color: #666;
  margin-bottom: 20px;
}

.poem-text {
  font-size: 18px;
  line-height: 1.8;
  margin-bottom: 30px;
  white-space: pre-wrap;
}

.recite-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 40px;
}

.recite-history {
  margin-top: 40px;
}

.recite-history h3 {
  font-size: 20px;
  margin-bottom: 20px;
  color: #333;
}

@media (max-width: 768px) {
  .recite-content {
    padding: 20px;
  }
  
  .recite-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>
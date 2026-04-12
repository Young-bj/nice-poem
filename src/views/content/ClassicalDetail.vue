<template>
  <div class="classical-detail">
    <el-button @click="goBack" icon="ArrowLeft">返回列表</el-button>
    <div class="classical-content" v-if="classical">
      <h1 class="classical-title">{{ classical.title }}</h1>
      <p class="classical-author">{{ classical.author }}</p>
      <div class="classical-text">
        {{ classical.content }}
      </div>
      <div class="classical-explanation">
        <h3>注释与翻译</h3>
        <p>{{ classical.explanation }}</p>
      </div>
      <div class="classical-appreciation">
        <h3>赏析</h3>
        <p>{{ classical.appreciation }}</p>
      </div>
    </div>
    <div v-else class="loading">
      <el-skeleton style="width: 100%" animated />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import poems from '../../data/poems.js'

const router = useRouter()
const route = useRoute()
const classical = ref(null)

onMounted(() => {
  const id = parseInt(route.params.id)
  classical.value = poems.find(item => item.id === id && item.type === 'classical')
})

const goBack = () => {
  router.push('/content')
}
</script>

<style scoped>
.classical-detail {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
}

.classical-content {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
}

.classical-title {
  font-size: 32px;
  margin-bottom: 15px;
  color: #333;
  text-align: center;
}

.classical-author {
  font-size: 18px;
  color: #666;
  margin-bottom: 30px;
  text-align: center;
}

.classical-text {
  font-size: 18px;
  line-height: 1.8;
  margin-bottom: 40px;
  white-space: pre-wrap;
}

.classical-explanation,
.classical-appreciation {
  margin-bottom: 30px;
}

.classical-explanation h3,
.classical-appreciation h3 {
  font-size: 20px;
  margin-bottom: 15px;
  color: #333;
}

.classical-explanation p,
.classical-appreciation p {
  font-size: 16px;
  line-height: 1.6;
  color: #666;
}

.loading {
  margin-top: 20px;
}

@media (max-width: 768px) {
  .classical-content {
    padding: 20px;
  }
  
  .classical-title {
    font-size: 24px;
  }
  
  .classical-text {
    font-size: 16px;
  }
}
</style>
<template>
  <div class="poem-detail">
    <el-button @click="goBack" icon="ArrowLeft">返回列表</el-button>
    <div class="poem-content" v-if="poem">
      <h1 class="poem-title">{{ poem.title }}</h1>
      <p class="poem-author">{{ poem.author }}</p>
      <div class="poem-text">
        {{ poem.content }}
      </div>
      <div class="poem-explanation">
        <h3>注释与翻译</h3>
        <p>{{ poem.explanation }}</p>
      </div>
      <div class="poem-appreciation">
        <h3>赏析</h3>
        <p>{{ poem.appreciation }}</p>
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
const poem = ref(null)

onMounted(() => {
  const id = parseInt(route.params.id)
  poem.value = poems.find(item => item.id === id && item.type === 'poem')
})

const goBack = () => {
  router.push('/content')
}
</script>

<style scoped>
.poem-detail {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
}

.poem-content {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
}

.poem-title {
  font-size: 32px;
  margin-bottom: 15px;
  color: #333;
  text-align: center;
}

.poem-author {
  font-size: 18px;
  color: #666;
  margin-bottom: 30px;
  text-align: center;
}

.poem-text {
  font-size: 20px;
  line-height: 1.8;
  margin-bottom: 40px;
  white-space: pre-wrap;
  text-align: center;
}

.poem-explanation,
.poem-appreciation {
  margin-bottom: 30px;
}

.poem-explanation h3,
.poem-appreciation h3 {
  font-size: 20px;
  margin-bottom: 15px;
  color: #333;
}

.poem-explanation p,
.poem-appreciation p {
  font-size: 16px;
  line-height: 1.6;
  color: #666;
}

.loading {
  margin-top: 20px;
}

@media (max-width: 768px) {
  .poem-content {
    padding: 20px;
  }
  
  .poem-title {
    font-size: 24px;
  }
  
  .poem-text {
    font-size: 18px;
  }
}
</style>
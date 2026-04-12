<template>
  <div class="content-list">
    <div class="content-header">
      <div class="header-top">
        <el-button @click="goBack" icon="ArrowLeft">返回主页</el-button>
        <h1>诗词文库</h1>
      </div>
      <div class="filter-section">
        <el-select v-model="selectedType" placeholder="选择类型" class="filter-select">
          <el-option label="所有类型" value="all"></el-option>
          <el-option label="诗词" value="poem"></el-option>
          <el-option label="文言文" value="classical"></el-option>
        </el-select>
        <el-select v-model="selectedGrade" placeholder="选择年级" class="filter-select">
          <el-option label="所有年级" value="0"></el-option>
          <el-option label="一年级" value="1"></el-option>
          <el-option label="二年级" value="2"></el-option>
          <el-option label="三年级" value="3"></el-option>
          <el-option label="四年级" value="4"></el-option>
          <el-option label="五年级" value="5"></el-option>
          <el-option label="六年级" value="6"></el-option>
          <el-option label="七年级" value="7"></el-option>
          <el-option label="八年级" value="8"></el-option>
          <el-option label="九年级" value="9"></el-option>
          <el-option label="高一" value="10"></el-option>
          <el-option label="高二" value="11"></el-option>
          <el-option label="高三" value="12"></el-option>
        </el-select>
        <el-input v-model="searchKeyword" placeholder="搜索标题或作者" class="filter-input" clearable>
          <template #append>
            <el-button @click="searchContent">搜索</el-button>
          </template>
        </el-input>
      </div>
    </div>

    <div class="content-grid">
      <div v-for="item in filteredContent" :key="item.id" class="content-card">
        <h3 class="content-title">{{ item.title }}</h3>
        <p class="content-author">{{ item.author }}</p>
        <p class="content-excerpt">{{ item.content.substring(0, 100) }}...</p>
        <div class="content-footer">
          <span class="content-grade">年级：{{ item.grade }}年级</span>
          <el-button type="primary" size="small" @click="viewDetail(item)">查看详情</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import poems from '../../data/poems.js'

const router = useRouter()

const selectedType = ref('all')
const selectedGrade = ref('0')
const searchKeyword = ref('')

const filteredContent = computed(() => {
  let result = poems
  
  if (selectedType.value !== 'all') {
    result = result.filter(item => item.type === selectedType.value)
  }
  
  if (selectedGrade.value !== '0') {
    result = result.filter(item => item.grade.toString() === selectedGrade.value)
  }
  
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(item => 
      item.title.toLowerCase().includes(keyword) || 
      item.author.toLowerCase().includes(keyword)
    )
  }
  
  return result
})

const viewDetail = (item) => {
  if (item.type === 'poem') {
    router.push(`/content/poem/${item.id}`)
  } else {
    router.push(`/content/classical/${item.id}`)
  }
}

const searchContent = () => {
  // 搜索逻辑已在computed中实现
}

const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.content-list {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.content-header {
  margin-bottom: 40px;
}

.header-top {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.header-top h1 {
  margin: 0 0 0 20px;
  font-size: 28px;
  color: #333;
}

.filter-section {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  align-items: center;
}

.filter-select {
  width: 150px;
}

.filter-input {
  flex: 1;
  min-width: 300px;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
}

.content-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.content-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.content-title {
  font-size: 20px;
  margin-bottom: 10px;
  color: #333;
}

.content-author {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
}

.content-excerpt {
  font-size: 14px;
  line-height: 1.6;
  color: #666;
  margin-bottom: 20px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.content-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.content-grade {
  font-size: 14px;
  color: #999;
}

@media (max-width: 768px) {
  .filter-section {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filter-select,
  .filter-input {
    width: 100%;
    min-width: unset;
  }
  
  .content-grid {
    grid-template-columns: 1fr;
  }
}
</style>
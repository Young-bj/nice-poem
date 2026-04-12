<template>
  <div class="exercise-list">
    <div class="exercise-header">
      <el-button @click="goBack" icon="ArrowLeft">返回主页</el-button>
      <h1>习题练习</h1>
    </div>

    <div class="filter-section">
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
      <el-select v-model="selectedType" placeholder="选择类型" class="filter-select">
        <el-option label="所有类型" value="all"></el-option>
        <el-option label="选择题" value="multiple"></el-option>
        <el-option label="填空题" value="fill"></el-option>
        <el-option label="简答题" value="short"></el-option>
      </el-select>
      <el-button @click="applyFilters">应用筛选</el-button>
    </div>

    <div class="unit-tests">
      <h2>单元测试</h2>
      <div class="unit-test-grid">
        <div v-for="test in unitTests" :key="test.id" class="unit-test-card">
          <h3>{{ test.name }}</h3>
          <p>年级：{{ test.grade }}年级</p>
          <p>题目数量：{{ test.questionCount }}题</p>
          <p>时间限制：{{ test.duration }}分钟</p>
          <el-button type="primary" @click="startUnitTest(test)">开始测试</el-button>
        </div>
      </div>
    </div>

    <div class="exercises">
      <h2>习题练习</h2>
      <div class="exercise-grid">
        <div v-for="exercise in filteredExercises" :key="exercise.id" class="exercise-card">
          <h3>{{ exercise.question }}</h3>
          <div v-if="exercise.type === 'multiple'" class="options">
            <div v-for="(option, index) in exercise.options" :key="index" class="option-item">
              <el-radio :label="option" v-model="exercise.selectedAnswer">{{ option }}</el-radio>
            </div>
          </div>
          <div v-else-if="exercise.type === 'fill'" class="fill-blank">
            <el-input v-model="exercise.answer" placeholder="请输入答案"></el-input>
          </div>
          <div v-else-if="exercise.type === 'short'" class="short-answer">
            <el-input type="textarea" v-model="exercise.answer" placeholder="请输入答案" :rows="3"></el-input>
          </div>
          <div class="exercise-footer">
            <span class="exercise-grade">年级：{{ exercise.grade }}年级</span>
            <el-button type="primary" size="small" @click="submitAnswer(exercise)">提交答案</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const selectedGrade = ref('0')
const selectedType = ref('all')

const exercises = ref([
  {
    id: 1,
    question: '《静夜思》的作者是谁？',
    type: 'multiple',
    options: ['李白', '杜甫', '白居易', '孟浩然'],
    correctAnswer: '李白',
    selectedAnswer: '',
    grade: 1
  },
  {
    id: 2,
    question: '《春晓》中"春眠不觉晓"的下一句是什么？',
    type: 'fill',
    correctAnswer: '处处闻啼鸟',
    answer: '',
    grade: 1
  },
  {
    id: 3,
    question: '《望庐山瀑布》中"飞流直下三千尺"的下一句是什么？',
    type: 'multiple',
    options: ['疑是银河落九天', '遥看瀑布挂前川', '日照香炉生紫烟', '横看成岭侧成峰'],
    correctAnswer: '疑是银河落九天',
    selectedAnswer: '',
    grade: 2
  },
  {
    id: 4,
    question: '请简要分析《黄鹤楼送孟浩然之广陵》的艺术特色。',
    type: 'short',
    answer: '',
    grade: 3
  }
])

const unitTests = ref([
  {
    id: 1,
    name: '一年级诗词单元测试',
    grade: 1,
    questionCount: 10,
    duration: 30
  },
  {
    id: 2,
    name: '二年级诗词单元测试',
    grade: 2,
    questionCount: 10,
    duration: 30
  },
  {
    id: 3,
    name: '三年级诗词单元测试',
    grade: 3,
    questionCount: 15,
    duration: 45
  }
])

const filteredExercises = computed(() => {
  let result = exercises.value
  
  if (selectedGrade.value !== '0') {
    result = result.filter(item => item.grade.toString() === selectedGrade.value)
  }
  
  if (selectedType.value !== 'all') {
    result = result.filter(item => item.type === selectedType.value)
  }
  
  return result
})

const applyFilters = () => {
  // 筛选逻辑已在computed中实现
}

const submitAnswer = (exercise) => {
  if (exercise.type === 'multiple') {
    if (exercise.selectedAnswer === exercise.correctAnswer) {
      ElMessage.success('回答正确！')
    } else {
      ElMessage.error(`回答错误，正确答案是：${exercise.correctAnswer}`)
    }
  } else if (exercise.type === 'fill') {
    if (exercise.answer === exercise.correctAnswer) {
      ElMessage.success('回答正确！')
    } else {
      ElMessage.error(`回答错误，正确答案是：${exercise.correctAnswer}`)
    }
  } else if (exercise.type === 'short') {
    ElMessage.info('答案已提交，老师将进行批改')
  }
}

const startUnitTest = (test) => {
  router.push(`/exercise/unit/${test.id}`)
}

const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.exercise-list {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.exercise-header {
  display: flex;
  align-items: center;
  margin-bottom: 40px;
}

.exercise-header h1 {
  margin: 0 0 0 20px;
  font-size: 28px;
  color: #333;
}

.filter-section {
  display: flex;
  gap: 20px;
  margin-bottom: 40px;
  flex-wrap: wrap;
  align-items: center;
}

.filter-select {
  width: 150px;
}

.unit-tests {
  margin-bottom: 60px;
}

.unit-tests h2,
.exercises h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
}

.unit-test-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.unit-test-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.unit-test-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.unit-test-card h3 {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
}

.unit-test-card p {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.exercise-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 30px;
}

.exercise-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.exercise-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.exercise-card h3 {
  font-size: 16px;
  margin-bottom: 20px;
  color: #333;
}

.options {
  margin-bottom: 20px;
}

.option-item {
  margin-bottom: 10px;
}

.fill-blank,
.short-answer {
  margin-bottom: 20px;
}

.exercise-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
}

.exercise-grade {
  font-size: 14px;
  color: #999;
}

@media (max-width: 768px) {
  .filter-section {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filter-select {
    width: 100%;
  }
  
  .unit-test-grid,
  .exercise-grid {
    grid-template-columns: 1fr;
  }
}
</style>
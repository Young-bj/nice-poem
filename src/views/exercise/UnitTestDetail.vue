<template>
  <div class="unit-test-detail">
    <el-button @click="goBack" icon="ArrowLeft">返回列表</el-button>
    <div class="test-content" v-if="test">
      <div class="test-header">
        <h1>{{ test.name }}</h1>
        <div class="test-info">
          <span>年级：{{ test.grade }}年级</span>
          <span>题目数量：{{ test.questionCount }}题</span>
          <span class="time-limit">时间限制：{{ remainingTime }}秒</span>
        </div>
      </div>

      <div v-if="!isTestStarted" class="test-start">
        <el-button type="primary" size="large" @click="startTest">开始测试</el-button>
      </div>

      <div v-else-if="isTestStarted && !isTestEnded" class="test-questions">
        <div v-for="(question, index) in testQuestions" :key="index" class="question-item">
          <h3>第{{ index + 1 }}题：{{ question.question }}</h3>
          <div v-if="question.type === 'multiple'" class="options">
            <div v-for="(option, optionIndex) in question.options" :key="optionIndex" class="option-item">
              <el-radio :label="option" v-model="question.selectedAnswer">{{ option }}</el-radio>
            </div>
          </div>
          <div v-else-if="question.type === 'fill'" class="fill-blank">
            <el-input v-model="question.answer" placeholder="请输入答案"></el-input>
          </div>
        </div>
        <div class="test-footer">
          <el-button type="primary" @click="submitTest">提交测试</el-button>
        </div>
      </div>

      <div v-else-if="isTestEnded" class="test-result">
        <h2>测试结果</h2>
        <div class="result-info">
          <span>得分：{{ score }}分</span>
          <span>正确率：{{ accuracy }}%</span>
          <span>用时：{{ usedTime }}秒</span>
        </div>
        <el-button @click="goBack">返回列表</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const test = ref(null)
const isTestStarted = ref(false)
const isTestEnded = ref(false)
const remainingTime = ref(0)
const testQuestions = ref([])
const score = ref(0)
const usedTime = ref(0)
const startTime = ref(0)
let timer = null

const unitTests = [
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
]

const accuracy = computed(() => {
  if (testQuestions.value.length === 0) return 0
  const correctCount = testQuestions.value.filter(q => q.selectedAnswer === q.correctAnswer || q.answer === q.correctAnswer).length
  return Math.round((correctCount / testQuestions.value.length) * 100)
})

onMounted(() => {
  const id = parseInt(route.params.id)
  test.value = unitTests.find(item => item.id === id)
  if (test.value) {
    remainingTime.value = test.value.duration * 60
  }
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})

const startTest = () => {
  isTestStarted.value = true
  startTime.value = Date.now()
  testQuestions.value = generateTestQuestions(test.value.grade)
  startTimer()
}

const startTimer = () => {
  timer = setInterval(() => {
    remainingTime.value--
    if (remainingTime.value <= 0) {
      clearInterval(timer)
      submitTest()
    }
  }, 1000)
}

const generateTestQuestions = (grade) => {
  // 生成测试题目
  const questions = [
    {
      question: '《静夜思》的作者是谁？',
      type: 'multiple',
      options: ['李白', '杜甫', '白居易', '孟浩然'],
      correctAnswer: '李白',
      selectedAnswer: ''
    },
    {
      question: '《春晓》中"春眠不觉晓"的下一句是什么？',
      type: 'fill',
      correctAnswer: '处处闻啼鸟',
      answer: ''
    },
    {
      question: '《望庐山瀑布》中"飞流直下三千尺"的下一句是什么？',
      type: 'multiple',
      options: ['疑是银河落九天', '遥看瀑布挂前川', '日照香炉生紫烟', '横看成岭侧成峰'],
      correctAnswer: '疑是银河落九天',
      selectedAnswer: ''
    }
  ]
  return questions
}

const submitTest = () => {
  clearInterval(timer)
  isTestEnded.value = true
  usedTime.value = Math.round((Date.now() - startTime.value) / 1000)
  
  // 计算得分
  let totalScore = 0
  testQuestions.value.forEach(question => {
    if (question.type === 'multiple' && question.selectedAnswer === question.correctAnswer) {
      totalScore += 10
    } else if (question.type === 'fill' && question.answer === question.correctAnswer) {
      totalScore += 10
    }
  })
  score.value = totalScore
}

const goBack = () => {
  router.push('/exercise')
}
</script>

<style scoped>
.unit-test-detail {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
}

.test-content {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
}

.test-header {
  margin-bottom: 40px;
}

.test-header h1 {
  font-size: 28px;
  margin-bottom: 20px;
  color: #333;
}

.test-info {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
}

.test-info span {
  font-size: 16px;
  color: #666;
}

.time-limit {
  color: #f56c6c;
  font-weight: bold;
}

.test-start {
  display: flex;
  justify-content: center;
  padding: 60px 0;
}

.test-questions {
  margin-top: 20px;
}

.question-item {
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.question-item h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #333;
}

.options {
  margin-bottom: 20px;
}

.option-item {
  margin-bottom: 10px;
}

.fill-blank {
  margin-bottom: 20px;
}

.test-footer {
  display: flex;
  justify-content: center;
  margin-top: 40px;
}

.test-result {
  text-align: center;
  padding: 40px 0;
}

.test-result h2 {
  font-size: 24px;
  margin-bottom: 30px;
  color: #333;
}

.result-info {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.result-info span {
  font-size: 18px;
  color: #666;
}

@media (max-width: 768px) {
  .test-content {
    padding: 20px;
  }
  
  .test-info {
    flex-direction: column;
    gap: 10px;
  }
  
  .result-info {
    flex-direction: column;
    gap: 10px;
  }
}
</style>
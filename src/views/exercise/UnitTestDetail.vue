<template>
  <div class="unit-test-container">
    <div class="test-header">
      <el-button @click="goBack" icon="ArrowLeft">返回</el-button>
      <h1>{{ test.name }}</h1>
      <div class="test-info">
        <span class="test-questions">{{ test.questions }} 题</span>
        <span class="test-duration">{{ test.duration }} 分钟</span>
        <span v-if="isTestStarted" class="test-timer">剩余时间: {{ remainingTime }} 秒</span>
      </div>
    </div>
    
    <div class="test-content" v-if="!isTestStarted">
      <div class="test-description">
        <p>{{ test.description }}</p>
      </div>
      
      <div class="test-instructions">
        <h3>考试说明</h3>
        <ul>
          <li>本测试包含 {{ test.questions }} 道题目</li>
          <li>考试时间为 {{ test.duration }} 分钟</li>
          <li>请在规定时间内完成所有题目</li>
          <li>提交后将立即显示成绩</li>
        </ul>
      </div>
      
      <div class="test-actions">
        <el-button type="primary" size="large" @click="startTest">开始测试</el-button>
        <el-button size="large" @click="goBack">取消</el-button>
      </div>
    </div>
    
    <div class="test-content" v-else>
      <div class="test-questions">
        <h3>测试题目</h3>
        <div v-for="(question, index) in testQuestions" :key="question.id" class="question-item">
          <div class="question-header">
            <span class="question-number">{{ index + 1 }}.</span>
            <span class="question-text">{{ question.question }}</span>
          </div>
          <div class="question-options" v-if="question.options">
            <el-radio-group v-model="question.userAnswer">
              <div v-for="(option, optIndex) in question.options" :key="optIndex" class="option-item">
                <el-radio :label="option">{{ option }}</el-radio>
              </div>
            </el-radio-group>
          </div>
        </div>
      </div>
      
      <div class="test-submit-actions">
        <el-button type="primary" size="large" @click="submitTest">提交测试</el-button>
        <el-button size="large" @click="goBack">放弃测试</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const testId = route.params.id

// 模拟单元测试数据
const test = ref({
  id: 1,
  name: '单元测试',
  description: '包含本单元所有诗词和文言文的相关习题',
  questions: 10,
  duration: 20
})

// 测试状态
const isTestStarted = ref(false)
const remainingTime = ref(0)
const testQuestions = ref([])
let timer = null

// 模拟单元测试数据列表
const unitTests = [
  {
    id: 1,
    name: '一年级上册第一单元测试',
    description: '包含本单元所有诗词的相关习题',
    questions: 10,
    duration: 20,
    grade: 1
  },
  {
    id: 2,
    name: '二年级上册第二单元测试',
    description: '包含本单元所有诗词的相关习题',
    questions: 15,
    duration: 30,
    grade: 2
  },
  {
    id: 3,
    name: '三年级上册第一单元测试',
    description: '包含本单元所有诗词和文言文的相关习题',
    questions: 20,
    duration: 40,
    grade: 3
  },
  {
    id: 4,
    name: '四年级上册第一单元测试',
    description: '包含本单元所有诗词和文言文的相关习题',
    questions: 20,
    duration: 40,
    grade: 4
  },
  {
    id: 5,
    name: '五年级上册第一单元测试',
    description: '包含本单元所有诗词和文言文的相关习题',
    questions: 25,
    duration: 50,
    grade: 5
  },
  {
    id: 6,
    name: '六年级上册第一单元测试',
    description: '包含本单元所有诗词和文言文的相关习题',
    questions: 25,
    duration: 50,
    grade: 6
  }
]

// 模拟测试题目数据
const generateTestQuestions = (grade) => {
  const baseQuestions = [
    {
      id: 1,
      question: '《咏鹅》的作者是谁？',
      options: ['骆宾王', '李白', '杜甫', '王维'],
      correctAnswer: '骆宾王',
      userAnswer: ''
    },
    {
      id: 2,
      question: '《江南》是哪个朝代的作品？',
      options: ['汉', '唐', '宋', '元'],
      correctAnswer: '汉',
      userAnswer: ''
    },
    {
      id: 3,
      question: '《梅花》的作者是谁？',
      options: ['王安石', '苏轼', '陆游', '杨万里'],
      correctAnswer: '王安石',
      userAnswer: ''
    },
    {
      id: 4,
      question: '《登鹳雀楼》中“欲穷千里目”的下一句是什么？',
      options: ['更上一层楼', '黄河入海流', '白日依山尽', '黄河远上白云间'],
      correctAnswer: '更上一层楼',
      userAnswer: ''
    },
    {
      id: 5,
      question: '《山行》中“停车坐爱枫林晚”的下一句是什么？',
      options: ['霜叶红于二月花', '远上寒山石径斜', '白云生处有人家', '江枫渔火对愁眠'],
      correctAnswer: '霜叶红于二月花',
      userAnswer: ''
    }
  ]
  
  // 根据年级返回不同数量的题目
  return baseQuestions.slice(0, Math.min(grade + 1, 5))
}

const goBack = () => {
  if (isTestStarted.value) {
    if (confirm('确定要放弃测试吗？')) {
      stopTimer()
      router.push('/exercise')
    }
  } else {
    router.push('/exercise')
  }
}

const startTest = () => {
  // 开始测试
  isTestStarted.value = true
  remainingTime.value = test.value.duration * 60
  
  // 生成测试题目
  testQuestions.value = generateTestQuestions(test.value.grade)
  
  // 开始计时
  startTimer()
  
  console.log('开始测试:', test.value.id)
}

const startTimer = () => {
  stopTimer()
  timer = setInterval(() => {
    if (remainingTime.value > 0) {
      remainingTime.value--
    } else {
      stopTimer()
      submitTest()
    }
  }, 1000)
}

const stopTimer = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

const submitTest = () => {
  stopTimer()
  
  // 计算得分
  let score = 0
  testQuestions.value.forEach(question => {
    if (question.userAnswer === question.correctAnswer) {
      score++
    }
  })
  
  const totalQuestions = testQuestions.value.length
  const percentage = Math.round((score / totalQuestions) * 100)
  
  alert(`测试完成！\n得分：${score}/${totalQuestions}\n正确率：${percentage}%`)
  router.push('/exercise')
}

onMounted(() => {
  // 根据ID获取测试数据
  const foundTest = unitTests.find(t => t.id === parseInt(testId))
  if (foundTest) {
    test.value = foundTest
  }
})

onUnmounted(() => {
  stopTimer()
})
</script>

<style scoped>
.unit-test-container {
  padding: 20px;
  min-height: 100vh;
}

.test-header {
  margin-bottom: 30px;
  text-align: center;
}

.test-header h1 {
  font-size: 32px;
  margin-bottom: 10px;
  color: #333;
}

.test-info {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-top: 15px;
}

.test-questions, .test-duration {
  font-size: 18px;
  color: #666;
  background: #f5f5f5;
  padding: 8px 16px;
  border-radius: 20px;
}

.test-content {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.test-description {
  margin-bottom: 30px;
}

.test-description p {
  font-size: 16px;
  line-height: 1.6;
  color: #333;
}

.test-instructions {
  margin-bottom: 40px;
}

.test-instructions h3 {
  font-size: 20px;
  margin-bottom: 15px;
  color: #333;
}

.test-instructions ul {
  list-style: disc;
  padding-left: 20px;
}

.test-instructions li {
  font-size: 14px;
  line-height: 1.5;
  color: #666;
  margin-bottom: 8px;
}

.test-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
}

@media (max-width: 768px) {
  .unit-test-container {
    padding: 10px;
  }
  
  .test-content {
    padding: 20px;
  }
  
  .test-info {
    flex-direction: column;
    gap: 10px;
  }
  
  .test-actions {
    flex-direction: column;
  }
}
</style>
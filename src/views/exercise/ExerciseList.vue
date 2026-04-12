<template>
  <div class="exercise-container">
    <div class="exercise-header">
      <el-button @click="goBack" icon="ArrowLeft">返回</el-button>
      <h1>习题练习</h1>
    </div>
    
    <div class="exercise-filters">
      <el-select v-model="selectedGrade" placeholder="选择年级">
        <el-option label="全部年级" value="0" />
        <el-option label="一年级" value="1" />
        <el-option label="二年级" value="2" />
        <el-option label="三年级" value="3" />
        <el-option label="四年级" value="4" />
        <el-option label="五年级" value="5" />
        <el-option label="六年级" value="6" />
      </el-select>
      <el-select v-model="selectedType" placeholder="选择类型">
        <el-option label="诗词" value="poem" />
        <el-option label="文言文" value="classical" />
      </el-select>
      <el-select v-model="selectedDifficulty" placeholder="选择难度">
        <el-option label="全部难度" value="all" />
        <el-option label="简单" value="easy" />
        <el-option label="中等" value="normal" />
        <el-option label="困难" value="hard" />
      </el-select>
      <el-button type="primary" @click="applyFilters">应用筛选</el-button>
    </div>
    
    <div class="exercise-tabs">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="配套练习" name="content">
          <div class="content-exercises">
            <el-card v-for="exercise in filteredExercises" :key="exercise.id" class="exercise-card">
              <template #header>
                <div class="card-header">
                  <span>{{ exercise.title }}</span>
                  <el-tag :type="getDifficultyType(exercise.difficulty)">{{ getDifficultyText(exercise.difficulty) }}</el-tag>
                </div>
              </template>
              <div class="card-body">
                <p class="exercise-question">{{ exercise.question }}</p>
                <div class="exercise-options" v-if="exercise.options">
                  <el-radio-group v-model="exercise.userAnswer">
                    <div v-for="(option, index) in exercise.options" :key="index" class="option-item">
                      <el-radio :label="option">{{ option }}</el-radio>
                    </div>
                  </el-radio-group>
                </div>
                <div class="card-footer">
                  <el-button type="primary" size="small" @click="submitAnswer(exercise.id)">提交答案</el-button>
                  <el-button size="small" @click="resetAnswer(exercise.id)">重置</el-button>
                </div>
                <div v-if="exercise.isSubmitted" class="answer-result" :class="exercise.isCorrect ? 'correct' : 'incorrect'">
                  <p v-if="exercise.isCorrect">回答正确！</p>
                  <p v-else>回答错误，正确答案是：{{ exercise.correctAnswer }}</p>
                </div>
              </div>
            </el-card>
          </div>
        </el-tab-pane>
        <el-tab-pane label="单元测试" name="unit">
          <div class="unit-tests">
            <el-card v-for="unitTest in unitTests" :key="unitTest.id" class="test-card">
              <template #header>
                <div class="card-header">
                  <span>{{ unitTest.name }}</span>
                  <el-tag type="info">{{ unitTest.questions }} 题</el-tag>
                </div>
              </template>
              <div class="card-body">
                <p class="test-description">{{ unitTest.description }}</p>
                <p class="test-duration">考试时间：{{ unitTest.duration }} 分钟</p>
                <div class="card-footer">
                  <el-button type="primary" size="small" @click="startUnitTest(unitTest.id)">开始测试</el-button>
                </div>
              </div>
            </el-card>
          </div>
        </el-tab-pane>
        <el-tab-pane label="错题本" name="error">
          <div class="error-records">
            <el-card v-for="error in errorRecords" :key="error.id" class="error-card">
              <template #header>
                <div class="card-header">
                  <span>{{ error.title }}</span>
                  <el-tag type="danger">错题</el-tag>
                </div>
              </template>
              <div class="card-body">
                <p class="error-question">{{ error.question }}</p>
                <p class="error-answer">你的答案：{{ error.userAnswer }}</p>
                <p class="correct-answer">正确答案：{{ error.correctAnswer }}</p>
                <p class="error-explanation" v-if="error.explanation">{{ error.explanation }}</p>
                <div class="card-footer">
                  <el-button type="primary" size="small" @click="reviewError(error.id)">重新练习</el-button>
                  <el-button size="small" @click="markAsReviewed(error.id)">标记已复习</el-button>
                </div>
              </div>
            </el-card>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { exerciseApi } from '../../services/api'

const router = useRouter()
const route = useRoute()

const selectedGrade = ref('0')
const selectedType = ref('poem')
const selectedDifficulty = ref('all')
const activeTab = ref('content')

// 模拟数据
const contentExercises = ref([
  // 一年级习题
  {
    id: 1,
    title: '咏鹅 - 配套练习',
    question: '《咏鹅》的作者是谁？',
    options: ['骆宾王', '李白', '杜甫', '王维'],
    correctAnswer: '骆宾王',
    userAnswer: '',
    difficulty: 'easy',
    grade: 1,
    type: 'poem'
  },
  {
    id: 2,
    title: '江南 - 配套练习',
    question: '《江南》是哪个朝代的作品？',
    options: ['汉', '唐', '宋', '元'],
    correctAnswer: '汉',
    userAnswer: '',
    difficulty: 'easy',
    grade: 1,
    type: 'poem'
  },
  // 二年级习题
  {
    id: 3,
    title: '梅花 - 配套练习',
    question: '《梅花》的作者是谁？',
    options: ['王安石', '苏轼', '陆游', '杨万里'],
    correctAnswer: '王安石',
    userAnswer: '',
    difficulty: 'easy',
    grade: 2,
    type: 'poem'
  },
  {
    id: 4,
    title: '登鹳雀楼 - 配套练习',
    question: '《登鹳雀楼》中“欲穷千里目”的下一句是什么？',
    options: ['更上一层楼', '黄河入海流', '白日依山尽', '黄河远上白云间'],
    correctAnswer: '更上一层楼',
    userAnswer: '',
    difficulty: 'normal',
    grade: 2,
    type: 'poem'
  },
  // 三年级习题
  {
    id: 5,
    title: '山行 - 配套练习',
    question: '《山行》中“停车坐爱枫林晚”的下一句是什么？',
    options: ['霜叶红于二月花', '远上寒山石径斜', '白云生处有人家', '江枫渔火对愁眠'],
    correctAnswer: '霜叶红于二月花',
    userAnswer: '',
    difficulty: 'normal',
    grade: 3,
    type: 'poem'
  },
  {
    id: 6,
    title: '司马光 - 配套练习',
    question: '《司马光》中，司马光用什么砸破了瓮？',
    options: ['石头', '木棍', '砖块', '铁棒'],
    correctAnswer: '石头',
    userAnswer: '',
    difficulty: 'easy',
    grade: 3,
    type: 'classical'
  },
  // 四年级习题
  {
    id: 7,
    title: '题西林壁 - 配套练习',
    question: '《题西林壁》的作者是谁？',
    options: ['苏轼', '王安石', '欧阳修', '黄庭坚'],
    correctAnswer: '苏轼',
    userAnswer: '',
    difficulty: 'easy',
    grade: 4,
    type: 'poem'
  },
  {
    id: 8,
    title: '囊萤夜读 - 配套练习',
    question: '《囊萤夜读》中，车胤用什么照明读书？',
    options: ['萤火虫', '蜡烛', '油灯', '月光'],
    correctAnswer: '萤火虫',
    userAnswer: '',
    difficulty: 'easy',
    grade: 4,
    type: 'classical'
  },
  // 五年级习题
  {
    id: 9,
    title: '示儿 - 配套练习',
    question: '《示儿》的作者是谁？',
    options: ['陆游', '杜甫', '李白', '辛弃疾'],
    correctAnswer: '陆游',
    userAnswer: '',
    difficulty: 'easy',
    grade: 5,
    type: 'poem'
  },
  {
    id: 10,
    title: '杨氏之子 - 配套练习',
    question: '《杨氏之子》中，杨氏之子用什么回答了孔君平的问题？',
    options: ['未闻孔雀是夫子家禽', '此是君家果', '孔雀是夫子家禽', '杨梅是君家果'],
    correctAnswer: '未闻孔雀是夫子家禽',
    userAnswer: '',
    difficulty: 'hard',
    grade: 5,
    type: 'classical'
  },
  // 六年级习题
  {
    id: 11,
    title: '宿建德江 - 配套练习',
    question: '《宿建德江》的作者是谁？',
    options: ['孟浩然', '王维', '李白', '杜甫'],
    correctAnswer: '孟浩然',
    userAnswer: '',
    difficulty: 'easy',
    grade: 6,
    type: 'poem'
  },
  {
    id: 12,
    title: '伯牙鼓琴 - 配套练习',
    question: '《伯牙鼓琴》中，锺子期死后，伯牙做了什么？',
    options: ['破琴绝弦', '继续鼓琴', '寻找新的知音', '隐居山林'],
    correctAnswer: '破琴绝弦',
    userAnswer: '',
    difficulty: 'normal',
    grade: 6,
    type: 'classical'
  }
])

const unitTests = ref([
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
])

const errorRecords = ref([
  {
    id: 1,
    title: '静夜思 - 习题',
    question: '《静夜思》的作者是谁？',
    userAnswer: '杜甫',
    correctAnswer: '李白',
    explanation: '《静夜思》是唐代诗人李白所作的一首五言绝句。',
    grade: 1,
    type: 'poem'
  },
  {
    id: 2,
    title: '春晓 - 习题',
    question: '《春晓》中“处处闻啼鸟”的上一句是什么？',
    userAnswer: '夜来风雨声',
    correctAnswer: '春眠不觉晓',
    explanation: '《春晓》的完整诗句是：春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。',
    grade: 1,
    type: 'poem'
  },
  {
    id: 3,
    title: '登鹳雀楼 - 习题',
    question: '《登鹳雀楼》中“欲穷千里目”的下一句是什么？',
    userAnswer: '黄河入海流',
    correctAnswer: '更上一层楼',
    explanation: '《登鹳雀楼》的完整诗句是：白日依山尽，黄河入海流。欲穷千里目，更上一层楼。',
    grade: 2,
    type: 'poem'
  },
  {
    id: 4,
    title: '司马光 - 习题',
    question: '《司马光》中，司马光用什么砸破了瓮？',
    userAnswer: '木棍',
    correctAnswer: '石头',
    explanation: '《司马光》中记载：“光持石击瓮破之，水迸，儿得活。”',
    grade: 3,
    type: 'classical'
  },
  {
    id: 5,
    title: '题西林壁 - 习题',
    question: '《题西林壁》的作者是谁？',
    userAnswer: '王安石',
    correctAnswer: '苏轼',
    explanation: '《题西林壁》是宋代诗人苏轼所作的一首七言绝句。',
    grade: 4,
    type: 'poem'
  },
  {
    id: 6,
    title: '杨氏之子 - 习题',
    question: '《杨氏之子》中，杨氏之子用什么回答了孔君平的问题？',
    userAnswer: '此是君家果',
    correctAnswer: '未闻孔雀是夫子家禽',
    explanation: '《杨氏之子》中，孔君平指着杨梅说“此是君家果”，杨氏之子回答“未闻孔雀是夫子家禽”，表现了他的机智。',
    grade: 5,
    type: 'classical'
  }
])

const goBack = () => {
  router.push('/')
}

const filteredExercises = ref([])

const applyFilters = () => {
  let result = contentExercises.value
  
  // 按年级筛选
  if (selectedGrade.value !== '0') {
    result = result.filter(exercise => exercise.grade === parseInt(selectedGrade.value))
  }
  
  // 按类型筛选
  if (selectedType.value) {
    result = result.filter(exercise => exercise.type === selectedType.value)
  }
  
  // 按难度筛选
  if (selectedDifficulty.value !== 'all') {
    result = result.filter(exercise => exercise.difficulty === selectedDifficulty.value)
  }
  
  filteredExercises.value = result
  console.log('筛选结果:', filteredExercises.value)
}

const getDifficultyType = (difficulty) => {
  switch (difficulty) {
    case 'easy': return 'success'
    case 'normal': return 'warning'
    case 'hard': return 'danger'
    default: return 'info'
  }
}

const getDifficultyText = (difficulty) => {
  switch (difficulty) {
    case 'easy': return '简单'
    case 'normal': return '中等'
    case 'hard': return '困难'
    default: return '未知'
  }
}

const submitAnswer = (exerciseId) => {
  const exercise = contentExercises.value.find(ex => ex.id === exerciseId)
  if (exercise) {
    exercise.isSubmitted = true
    exercise.isCorrect = exercise.userAnswer === exercise.correctAnswer
    console.log('提交答案:', exerciseId, exercise.userAnswer, exercise.isCorrect)
  }
}

const resetAnswer = (exerciseId) => {
  const exercise = contentExercises.value.find(ex => ex.id === exerciseId)
  if (exercise) {
    exercise.userAnswer = ''
    exercise.isSubmitted = false
    exercise.isCorrect = false
    console.log('重置答案:', exerciseId)
  }
}

const startExercise = (exerciseId) => {
  // 实际项目中这里会跳转到习题详情页
  console.log('开始练习:', exerciseId)
}

const startUnitTest = (testId) => {
  // 跳转到单元测试详情页
  router.push(`/exercise/unit/${testId}`)
  console.log('开始单元测试:', testId)
}

const reviewError = (errorId) => {
  // 实际项目中这里会跳转到错题复习页
  console.log('重新练习:', errorId)
}

const markAsReviewed = (errorId) => {
  // 实际项目中这里会标记错题为已复习
  console.log('标记已复习:', errorId)
}

onMounted(() => {
  // 实际项目中这里会调用 API 获取习题数据
  console.log('加载习题数据')
  // 初始化筛选结果为所有习题
  filteredExercises.value = contentExercises.value
})
</script>

<style scoped>
.exercise-container {
  padding: 20px;
  min-height: 100vh;
}

.exercise-header {
  margin-bottom: 30px;
}

.exercise-header h1 {
  font-size: 32px;
  margin-bottom: 20px;
  color: #333;
}

.exercise-filters {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.exercise-tabs {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.exercise-card,
.test-card,
.error-card {
  margin-bottom: 20px;
  border-radius: 10px;
  overflow: hidden;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-body {
  padding: 20px;
}

.exercise-question,
.test-description,
.error-question {
  margin-bottom: 15px;
  font-size: 16px;
  line-height: 1.5;
  color: #333;
}

.exercise-options {
  margin-bottom: 20px;
}

.option-item {
  margin-bottom: 10px;
}

.test-duration {
  color: #666;
  font-size: 14px;
  margin-bottom: 15px;
}

.error-answer,
.correct-answer {
  margin-bottom: 10px;
  font-size: 14px;
}

.error-answer {
  color: #f56c6c;
}

.correct-answer {
  color: #67c23a;
}

.error-explanation {
  margin-bottom: 15px;
  font-size: 14px;
  color: #666;
  background: #f8f9fa;
  padding: 10px;
  border-radius: 5px;
}

.card-footer {
  margin-top: 20px;
  display: flex;
  gap: 10px;
}

.answer-result {
  margin-top: 15px;
  padding: 10px;
  border-radius: 5px;
  font-size: 14px;
}

.answer-result.correct {
  background-color: #f0f9eb;
  color: #67c23a;
  border: 1px solid #e1f3d8;
}

.answer-result.incorrect {
  background-color: #fef0f0;
  color: #f56c6c;
  border: 1px solid #fbc4c4;
}

@media (max-width: 768px) {
  .exercise-container {
    padding: 10px;
  }
  
  .exercise-filters {
    flex-direction: column;
  }
  
  .exercise-tabs {
    padding: 20px;
  }
}
</style>
<template>
  <div class="recite-page">
    <header class="recite-header">
      <button class="back-btn" @click="confirmExit">←</button>
      <h1>背诵模式</h1>
      <div class="header-user">
        <img v-if="isImageAvatar(displayAvatar)" :src="displayAvatar" alt="头像" class="user-avatar-img">
        <span v-else class="user-avatar-emoji">{{ displayAvatar }}</span>
        <span class="user-name">{{ currentUser?.username || '用户' }}</span>
      </div>
    </header>
    
    <!-- 卡通学习伙伴 -->
    <div class="cartoon-partner" :class="partnerState">
      <div class="partner-avatar">{{ partnerEmoji }}</div>
      <div class="partner-speech" v-if="showPartnerSpeech">
        <div class="speech-bubble">{{ partnerMessage }}</div>
      </div>
    </div>
    
    <!-- 动态反馈效果 -->
    <div class="feedback-effects">
      <div v-for="(star, index) in stars" :key="index" class="star" :style="star.style"></div>
      <div v-for="(rainbow, index) in rainbows" :key="index" class="rainbow" :style="rainbow.style"></div>
    </div>
    
    <div class="recite-content" v-if="poem">
      <div class="progress-bar">
        <div class="progress" :style="{ width: progressWidth }"></div>
      </div>
      
      <div class="step-indicator">
        步骤 {{ currentStep + 1 }} / {{ totalSteps }}
        <button class="switch-btn-inline" @click="showSwitchModal = true">换一首</button>
      </div>
      
      <div class="poem-info">
        <h2>{{ poem.title }}</h2>
        <p>{{ poem.dynasty }} · {{ poem.author }}</p>
      </div>
      
      <!-- 第一步：朗读原文 -->
      <div class="step-content" v-if="currentStep === 0">
        <h3>第一步：朗读练习</h3>
        <p class="step-desc">请仔细阅读并朗读以下诗句，朗读完成后点击下方按钮</p>
        <div class="poem-display">
          <p v-for="(line, index) in poem.contentLines" :key="index" class="poem-line">
            {{ line }}
          </p>
        </div>
        <div class="read-actions">
          <button class="speak-btn" @click="toggleSpeak" :class="{ speaking: isSpeaking }">
            {{ isSpeaking ? '停止朗读' : '听朗读' }}
          </button>
          <button class="start-recite-btn" @click="startRecitePractice" :disabled="!hasRead">
            开始背诵
          </button>
        </div>
        <p class="read-hint" v-if="!hasRead">请先朗读或听朗读，完成后才能开始背诵</p>
        <div class="read-check">
          <label class="check-label">
            <input type="checkbox" v-model="hasRead" />
            <span>我已经完成朗读练习</span>
          </label>
        </div>
      </div>
      
      <!-- 第二步：词义测试 -->
      <div class="step-content" v-else-if="currentStep === 1">
        <h3>第二步：词义理解</h3>
        <p class="step-desc">选择正确的词义，检验你对诗词的理解</p>
        
        <div class="quiz-section">
          <div class="quiz-item" v-for="(quiz, index) in wordQuizzes" :key="index">
            <div class="quiz-header">
              <span class="quiz-number">第 {{ index + 1 }} 题</span>
              <span class="quiz-status" :class="getQuizStatus(quiz)">
                {{ getQuizStatusText(quiz) }}
              </span>
            </div>
            <p class="quiz-question">{{ quiz.question || `"${quiz.word}" 的意思是？` }}</p>
            <div class="quiz-options">
              <button 
                v-for="(option, optIndex) in quiz.options" 
                :key="optIndex"
                class="quiz-option"
                :class="getOptionClass(quiz, optIndex)"
                @click="selectQuizOption(quiz, optIndex)"
                :disabled="quiz.answered"
              >
                {{ option }}
              </button>
            </div>
            <p class="quiz-explanation" v-if="quiz.answered">
              <span v-if="quiz.isCorrect" class="correct-exp">回答正确！</span>
              <span v-else class="wrong-exp">回答错误，正确答案是：{{ quiz.correctAnswer }}</span>
            </p>
          </div>
        </div>
        
        <div class="quiz-progress">
          <p>已完成：{{ correctQuizCount }} / {{ wordQuizzes.length }} 题</p>
        </div>
      </div>
      
      <!-- 第三步：填空练习 -->
      <div class="step-content" v-else-if="currentStep === 2">
        <h3>第三步：填空练习</h3>
        <p class="step-desc">根据提示填写诗句，输入错误将需要重新填写</p>
        
        <div class="error-alert" v-if="errorMessage">
          <div class="error-icon">✕</div>
          <div class="error-content">
            <p class="error-title">输入错误！</p>
            <p class="error-detail">{{ errorMessage }}</p>
          </div>
          <button class="error-retry-btn" @click="clearError">重新填写</button>
        </div>
        
        <div class="fill-blank">
          <div class="blank-item" v-for="(item, index) in fillBlankItems" :key="index">
            <div class="blank-header">
              <span class="blank-number">第 {{ index + 1 }} 题</span>
              <span class="blank-status" :class="getItemStatus(item)">
                {{ getItemStatusText(item) }}
              </span>
            </div>
            <p class="blank-hint">{{ item.hint }}</p>
            <input 
              type="text" 
              v-model="item.answer" 
              class="blank-input"
              :class="{ 'input-error': item.hasError, 'input-correct': item.isCorrect }"
              :placeholder="item.placeholder"
              :disabled="item.isCorrect"
              @input="onInputChange(item)"
              @blur="validateItem(item, index)"
              @keyup.enter="validateItem(item, index)"
            />
            <p class="correct-answer" v-if="item.hasError && item.showCorrect">
              正确答案：<span class="correct-text">{{ item.correct }}</span>
            </p>
          </div>
        </div>
        
        <div class="input-tips">
          <p>提示：输入完成后点击其他位置或按回车键验证答案</p>
        </div>
      </div>
      
      <!-- 第四步：完整背诵 -->
      <div class="step-content" v-else-if="currentStep === 3">
        <h3>第四步：完整背诵</h3>
        <p class="step-desc">请将整首诗作为一个完整的语义单元进行整体记忆和背诵，然后点击"开始背诵"按钮进行验证</p>
        
        <div class="recite-verify-section" v-if="!isReciting">
          <div class="recite-tips">
            <p>背诵提示：</p>
            <ul>
              <li>采用整体记忆法：将四句作为一个完整的语义单元</li>
              <li>理解内容的整体逻辑结构和连贯性</li>
              <li>保持自然的停顿和节奏</li>
              <li>点击"开始背诵"后，系统会整体验证</li>
            </ul>
          </div>
          <button class="start-verify-btn" @click="startReciteVerify">
            开始背诵
          </button>
          <button class="show-answer-btn" @click="showAnswer = !showAnswer">
            {{ showAnswer ? '隐藏原文' : '查看原文' }}
          </button>
          <div class="answer-display" v-if="showAnswer">
            <p v-for="(line, index) in poem.contentLines" :key="index">{{ line }}</p>
          </div>
        </div>
        
        <div class="recite-verify-active" v-else>
          <div class="verify-prompt-section">
            <p class="verify-prompt">请完整背诵整首诗（包括题目、作者、朝代和诗句）：</p>
            <div class="poem-info-display" style="display: none;">
              <div class="info-item">
                <span class="info-label">题目：</span>
                <span class="info-value">{{ poem.title }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">作者：</span>
                <span class="info-value">{{ poem.dynasty }} · {{ poem.author }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">诗句：</span>
                <div class="poem-lines">
                  <p v-for="(line, index) in poem.contentLines" :key="index" class="structure-line">
                    <span class="line-number">{{ index + 1 }}.</span>
                    <span class="line-placeholder">________</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="verify-input-section">
            <textarea 
              v-model="verifyAnswer" 
              class="verify-textarea"
              placeholder="请输入完整的诗（每行一句）"
              rows="6"
              @keyup.enter="submitVerifyAnswer"
            ></textarea>
            <div class="verify-actions">
              <button class="verify-voice-btn" @click="toggleVoiceRecognition" :class="{ listening: isListening }">
                {{ isListening ? '停止录音' : '语音输入' }}
              </button>
              <button class="verify-submit-btn" @click="submitVerifyAnswer" :disabled="!verifyAnswer.trim()">
                提交
              </button>
            </div>
            <div class="voice-feedback" v-if="voiceResult">
              <p class="voice-text">
                <span class="voice-label">识别结果：</span>
                <span class="voice-content">{{ voiceResult }}</span>
                <span class="voice-indicator" v-if="isListening">●</span>
              </p>
            </div>
            <div class="voice-status" v-if="isListening && !voiceResult">
              <p class="listening-hint">正在聆听，请开始朗读...</p>
            </div>
          </div>
          
          <div class="verify-results" v-if="verifyResults.length > 0">
            <h4>背诵结果：</h4>
            <div class="verify-result-item" v-for="(result, idx) in verifyResults" :key="idx">
              <span class="result-line-num">
                {{ result.type === 'title' ? '题目' : result.type === 'author' ? '作者' : `第${result.lineIndex - 1}句` }}
              </span>
              <span class="result-status" :class="result.correct ? 'status-correct' : 'status-wrong'">
                {{ result.correct ? '✓ 正确' : '✕ 错误' }}
              </span>
              <span class="result-content" v-if="!result.correct">
                正确：{{ result.correctAnswer }}<br>
                你的：{{ result.userAnswer }}
              </span>
            </div>
            <div class="overall-result" :class="overallCorrect ? 'result-correct' : 'result-wrong'">
              <span>{{ overallCorrect ? '✓ 整体正确' : '✕ 存在错误' }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 第五步：结果展示 -->
      <div class="step-content result" v-else-if="currentStep === 4">
        <h3>背诵完成！</h3>
        
        <!-- 显示背诵错误详情 -->
        <div class="recite-error-details" v-if="verifyResults.length > 0 && !overallCorrect">
          <h4>背诵错误详情：</h4>
          <div class="error-list">
            <div class="error-item" v-for="(result, idx) in verifyResults.filter(r => !r.correct)" :key="idx">
              <div class="error-type">
                {{ result.type === 'title' ? '题目' : result.type === 'author' ? '作者' : `第${result.lineIndex - 1}句` }}
              </div>
              <div class="error-comparison">
                <div class="correct-answer">
                  <span class="label">正确答案：</span>
                  <span class="value">{{ result.correctAnswer }}</span>
                </div>
                <div class="user-answer">
                  <span class="label">你的答案：</span>
                  <span class="value">{{ result.userAnswer }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="score-breakdown">
          <h4>得分详情</h4>
          <div class="score-items">
            <div class="score-item">
              <span>朗读完成</span>
              <span class="score-points">+10分</span>
            </div>
            <div class="score-item">
              <span>词义测试 ({{ correctQuizCount }}/{{ wordQuizzes.length }}题)</span>
              <span class="score-points">+{{ quizScore }}分</span>
            </div>
            <div class="score-item">
              <span>填空练习 ({{ correctFillCount }}/{{ fillBlankItems.length }}题)</span>
              <span class="score-points">+{{ fillScore }}分</span>
            </div>
            <div class="score-item">
              <span>完整背诵</span>
              <span class="score-points">+{{ reciteScore }}分</span>
            </div>
          </div>
        </div>
        <div class="score-display">
          <div class="score-circle" :class="scoreClass">
            <span class="score-number">{{ score }}</span>
            <span class="score-unit">分</span>
          </div>
          <p class="score-comment">{{ scoreComment }}</p>
        </div>
        <div class="result-actions">
          <button class="retry-btn" @click="retry" v-if="score < 100">重新背诵</button>
          <button class="retry-full-btn" @click="retryFromBeginning">从头开始</button>
          <button class="switch-poem-btn" @click="showSwitchModal = true">换一首</button>
          <button class="next-btn" @click="goBack">返回列表</button>
        </div>
      </div>
      
      <div class="step-actions" v-if="currentStep < 4">
        <button 
          class="prev-btn" 
          @click="prevStep" 
          :disabled="currentStep === 0 || isReciting"
        >
          上一步
        </button>
        <button class="next-btn" @click="nextStep" :disabled="!canProceed || isReciting">
          {{ getNextButtonText() }}
        </button>
      </div>
    </div>
    
    <!-- 切换古诗弹窗 -->
    <div class="switch-modal" v-if="showSwitchModal" @click.self="showSwitchModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>选择其他古诗</h3>
          <button class="modal-close" @click="showSwitchModal = false">✕</button>
        </div>
        <div class="modal-search">
          <input 
            type="text" 
            v-model="searchKeyword" 
            placeholder="搜索诗词标题或作者..."
            class="search-input"
          />
        </div>
        <div class="poem-list-modal">
          <div 
            class="poem-option" 
            v-for="p in filteredPoems" 
            :key="p.id"
            :class="{ 'current': p.id === poem?.id }"
            @click="switchPoem(p.id)"
          >
            <div class="poem-option-info">
              <h4>{{ p.title }}</h4>
              <p>{{ p.dynasty }} · {{ p.author }}</p>
            </div>
            <div class="poem-option-status" v-if="p.id === poem?.id">
              当前
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 动物卡片奖励弹窗 -->
    <div class="animal-card-modal" v-if="showAnimalCardReward" @click.self="showAnimalCardReward = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>🎉 恭喜！获得动物卡片奖励</h3>
          <button class="modal-close" @click="showAnimalCardReward = false">✕</button>
        </div>
        <div class="modal-body">
          <p class="reward-message">你太棒了！完成背诵任务并获得90分以上的好成绩，现在可以选择一张动物卡片作为奖励！</p>
          <div class="animal-cards-container">
            <div 
              v-for="card in availableAnimalCards" 
              :key="card.id"
              class="animal-card"
              @click="selectAnimalCard(card)"
            >
              <div class="card-image">{{ card.image }}</div>
              <div class="card-info">
                <h4>{{ card.name }}</h4>
                <p class="card-description">{{ card.description }}</p>
                <p class="card-fact">{{ card.fact }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { saveRecord, addScore, addScoreHistory, addAnimalCard, getAnimalCards } from '../utils/storage'
import { getCurrentUser } from '../utils/auth'
import { speak, stopSpeak } from '../utils/speech'
import animalCards from '../data/animal-cards.json'

const route = useRoute()
const router = useRouter()
const currentUser = ref(getCurrentUser())

// 默认头像映射
const defaultAvatars = {
  male: '👦',
  female: '👧'
}

// 获取显示的头像
const displayAvatar = computed(() => {
  if (!currentUser.value) return '👤'
  if (currentUser.value.avatar) return currentUser.value.avatar
  if (currentUser.value.gender) return defaultAvatars[currentUser.value.gender] || '👤'
  return '👤'
})

function isImageAvatar(avatar) {
  return avatar && avatar.startsWith('data:image/')
}

const poem = ref(null)
const poemsData = ref([])
const currentStep = ref(0)
const totalSteps = 5
const isSpeaking = ref(false)
const showAnswer = ref(false)
const fillBlankItems = ref([])
const score = ref(0)
const showSwitchModal = ref(false)
const searchKeyword = ref('')
const errorMessage = ref('')
const hasError = ref(false)

// 朗读相关
const hasRead = ref(false)

// 词义测试相关
const wordQuizzes = ref([])

// 背诵验证相关
const isReciting = ref(false)
const currentVerifyLine = ref(0)
const verifyAnswer = ref('')
const verifyResults = ref([])

// 语音识别相关
const isListening = ref(false)
const recognition = ref(null)
const voiceResult = ref('')

// 得分明细
const quizScore = ref(0)
const fillScore = ref(0)
const reciteScore = ref(0)

// 卡通伙伴相关
const partnerEmoji = ref('🐰')
const partnerMessage = ref('加油！你可以的！')
const showPartnerSpeech = ref(true)
const partnerState = ref('normal')

// 动态反馈效果
const stars = ref([])
const rainbows = ref([])

// 动物卡片奖励
const showAnimalCardReward = ref(false)
const availableAnimalCards = ref([])
const selectedAnimalCard = ref(null)

const progressWidth = computed(() => {
  return `${((currentStep.value + 1) / totalSteps) * 100}%`
})

const scoreClass = computed(() => {
  if (score.value >= 90) return 'excellent'
  if (score.value >= 70) return 'good'
  if (score.value >= 60) return 'pass'
  return 'fail'
})

const scoreComment = computed(() => {
  if (score.value >= 90) return '太棒了！你已经完全掌握了这首诗！'
  if (score.value >= 70) return '不错！继续努力，争取更好成绩！'
  if (score.value >= 60) return '及格了，但还需要多加练习哦！'
  return '加油！这首诗需要多复习几遍。'
})

const filteredPoems = computed(() => {
  if (!searchKeyword.value) {
    return poemsData.slice(0, 20)
  }
  const keyword = searchKeyword.value.toLowerCase()
  return poemsData.filter(p => 
    p.title.toLowerCase().includes(keyword) || 
    p.author.toLowerCase().includes(keyword)
  ).slice(0, 20)
})

const correctQuizCount = computed(() => {
  return wordQuizzes.value.filter(q => q.isCorrect).length
})

const correctFillCount = computed(() => {
  return fillBlankItems.value.filter(item => item.isCorrect).length
})

const correctReciteCount = computed(() => {
  return verifyResults.value.filter(r => r.correct).length
})

const overallCorrect = computed(() => {
  return verifyResults.value.length > 0 && verifyResults.value.every(r => r.correct)
})

const verifyProgressWidth = computed(() => {
  if (!poem.value) return '0%'
  return `${((currentVerifyLine.value + 1) / poem.value.contentLines.length) * 100}%`
})

const canProceed = computed(() => {
  if (currentStep.value === 0) {
    return hasRead.value
  }
  if (currentStep.value === 1) {
    return wordQuizzes.value.every(q => q.answered)
  }
  if (currentStep.value === 2) {
    return fillBlankItems.value.every(item => item.isCorrect)
  }
  if (currentStep.value === 3) {
    return verifyResults.value.length === poem.value?.contentLines.length
  }
  return true
})

onMounted(async () => {
  const id = parseInt(route.params.id)
  
  // 尝试从所有年级的诗词和文言文数据中查找
  try {
    // 加载一年级数据
    const poemsModule1 = await import(`../data/poems-grade1.json`)
    const classicsModule1 = await import(`../data/classics-grade1.json`)
    
    // 加载二年级数据
    const poemsModule2 = await import(`../data/poems-grade2.json`)
    const classicsModule2 = await import(`../data/classics-grade2.json`)
    
    // 加载三年级数据
    const poemsModule3 = await import(`../data/poems-grade3.json`)
    const classicsModule3 = await import(`../data/classics-grade3.json`)
    
    // 加载四年级数据
    const poemsModule4 = await import(`../data/poems-grade4.json`)
    const classicsModule4 = await import(`../data/classics-grade4.json`)
    
    // 加载五年级数据
    const poemsModule5 = await import(`../data/poems-grade5.json`)
    const classicsModule5 = await import(`../data/classics-grade5.json`)
    
    // 加载六年级数据
    const poemsModule6 = await import(`../data/poems-grade6.json`)
    const classicsModule6 = await import(`../data/classics-grade6.json`)
    
    // 合并所有数据
    const allPoems = [
      ...poemsModule1.default,
      ...classicsModule1.default,
      ...poemsModule2.default,
      ...classicsModule2.default,
      ...poemsModule3.default,
      ...classicsModule3.default,
      ...poemsModule4.default,
      ...classicsModule4.default,
      ...poemsModule5.default,
      ...classicsModule5.default,
      ...poemsModule6.default,
      ...classicsModule6.default
    ]
    
    poemsData.value = allPoems
    
    // 查找对应的诗词或文言文
    poem.value = allPoems.find(item => item.id === id)
    
    if (poem.value) {
      generateFillBlank()
      generateWordQuizzes()
    }
  } catch (error) {
    console.error('Failed to load poem data:', error)
  }
  
  // 初始化语音识别
  initSpeechRecognition()
})

onUnmounted(() => {
  stopSpeak()
})

function generateFillBlank() {
  const lines = poem.value.contentLines
  const items = []
  
  lines.forEach((line) => {
    const chars = line.replace(/[，。？！、]/g, '')
    if (chars.length >= 4) {
      const blankPos = Math.floor(Math.random() * 2) + 1
      const blankChar = chars.substring(blankPos, blankPos + 2)
      const hint = line.replace(blankChar, '____')
      
      items.push({
        hint: hint,
        answer: '',
        correct: blankChar,
        placeholder: '请填写',
        hasError: false,
        isCorrect: false,
        showCorrect: false
      })
    }
  })
  
  fillBlankItems.value = items.slice(0, 4)
}

function generateWordQuizzes() {
  // 辅助函数：获取不重复的选项，单选题最多4个选项
  function getUniqueOptions(correctAnswer, distractors, maxOptions = 4) {
    const options = [correctAnswer, ...distractors]
    const uniqueOptions = []
    const seen = new Set()
    
    for (const option of options) {
      if (!seen.has(option)) {
        seen.add(option)
        uniqueOptions.push(option)
      }
    }
    
    // 如果选项不足maxOptions个，补充更多干扰项
    const moreDistractors = ['李白', '杜甫', '苏轼', '王安石', '白居易', '王维', '孟浩然', '陆游', '辛弃疾']
    for (const distractor of moreDistractors) {
      if (uniqueOptions.length >= maxOptions) break
      if (!seen.has(distractor) && distractor !== correctAnswer) {
        seen.add(distractor)
        uniqueOptions.push(distractor)
      }
    }
    
    // 确保不超过最大选项数
    return uniqueOptions.slice(0, maxOptions)
  }
  
  // 从诗词中提取关键词生成词义测试
  const commonWords = [
    { word: '瑟瑟', meaning: '碧绿色', distractors: ['红色', '蓝色', '黄色'] },
    { word: '可怜', meaning: '可爱', distractors: ['可怜', '可惜', '可悲'] },
    { word: '缘', meaning: '因为', distractors: ['缘分', '缘故', '边缘'] },
    { word: '但使', meaning: '只要', distractors: ['但是', '即使', '假使'] },
    { word: '沙场', meaning: '战场', distractors: ['沙漠', '沙滩', '场地'] }
  ]
  
  const quizzes = []
  const usedWords = []
  
  // 从诗词注释中提取关键词
  const annotation = poem.value.annotation || ''
  const translation = poem.value.translation || ''
  
  commonWords.forEach(item => {
    if ((annotation.includes(item.word) || translation.includes(item.word)) && !usedWords.includes(item.word)) {
      usedWords.push(item.word)
      const options = [item.meaning, ...item.distractors].sort(() => Math.random() - 0.5)
      
      quizzes.push({
        word: item.word,
        correctAnswer: item.meaning,
        options: options,
        selectedIndex: -1,
        answered: false,
        isCorrect: false
      })
    }
  })
  
  // 如果提取的词不够，添加一些通用的
  if (quizzes.length < 3) {
    const genericQuizzes = [
      {
        word: '诗句理解',
        question: '这首诗主要表达了什么情感？',
        // 根据诗句内容设置正确的情感类型
        correctAnswer: function() {
          // 简单的情感分类逻辑
          const title = poem.value.title || ''
          const content = poem.value.contentLines?.join('') || ''
          const translation = poem.value.translation || ''
          
          // 关键词匹配
          if (content.includes('乡') || content.includes('归') || translation.includes('家乡') || translation.includes('回家')) {
            return '思乡怀人'
          } else if (content.includes('愁') || content.includes('悲') || translation.includes('悲伤') || translation.includes('哀愁')) {
            return '悲伤哀愁'
          } else if (content.includes('喜') || content.includes('乐') || translation.includes('欢快') || translation.includes('喜悦')) {
            return '欢快喜悦'
          } else {
            return '咏物言志'
          }
        }(),
        options: ['悲伤哀愁', '欢快喜悦', '思乡怀人', '咏物言志'],
        isGeneric: true
      },
      {
        word: '作者信息',
        question: '这首诗的作者是？',
        correctAnswer: poem.value.author,
        options: getUniqueOptions(poem.value.author, ['李白', '杜甫', '苏轼', '王安石', '白居易', '王维', '孟浩然']),
        isGeneric: true
      }
    ]
    
    genericQuizzes.forEach(q => {
      if (quizzes.length < 3) {
        // 确保选项包含正确答案且不重复
        let options = getUniqueOptions(q.correctAnswer, q.options)
        // 随机排序选项
        options = options.sort(() => Math.random() - 0.5)
        
        quizzes.push({
          word: q.word,
          correctAnswer: q.correctAnswer,
          options: options,
          selectedIndex: -1,
          answered: false,
          isCorrect: false,
          isGeneric: q.isGeneric,
          question: q.question
        })
      }
    })
  }
  
  wordQuizzes.value = quizzes.slice(0, 3)
}

function getQuizStatus(quiz) {
  if (!quiz.answered) return 'status-pending'
  return quiz.isCorrect ? 'status-correct' : 'status-error'
}

function getQuizStatusText(quiz) {
  if (!quiz.answered) return '待回答'
  return quiz.isCorrect ? '正确 ✓' : '错误 ✕'
}

function getOptionClass(quiz, optIndex) {
  if (!quiz.answered) {
    return quiz.selectedIndex === optIndex ? 'option-selected' : ''
  }
  
  if (quiz.options[optIndex] === quiz.correctAnswer) {
    return 'option-correct'
  }
  
  if (quiz.selectedIndex === optIndex && !quiz.isCorrect) {
    return 'option-wrong'
  }
  
  return 'option-disabled'
}

function selectQuizOption(quiz, optIndex) {
  if (quiz.answered) return
  
  quiz.selectedIndex = optIndex
  quiz.answered = true
  quiz.isCorrect = quiz.options[optIndex] === quiz.correctAnswer
  
  // 添加反馈效果
  if (quiz.isCorrect) {
    showSuccessFeedback()
  } else {
    showEncouragementFeedback()
  }
}

function getItemStatus(item) {
  if (item.isCorrect) return 'status-correct'
  if (item.hasError) return 'status-error'
  return 'status-pending'
}

function getItemStatusText(item) {
  if (item.isCorrect) return '正确 ✓'
  if (item.hasError) return '错误 ✕'
  return '待填写'
}

function onInputChange(item) {
  if (item.hasError) {
    item.hasError = false
    item.showCorrect = false
  }
}

function validateItem(item, index) {
  if (item.isCorrect) return
  
  const answer = item.answer.trim()
  if (!answer) return
  
  if (answer !== item.correct) {
    item.hasError = true
    item.showCorrect = true
    errorMessage.value = `第${index + 1}题答案错误！正确答案是"${item.correct}"，请重新输入。`
    hasError.value = true
    showEncouragementFeedback()
  } else {
    item.hasError = false
    item.isCorrect = true
    item.showCorrect = false
    errorMessage.value = ''
    hasError.value = false
    showSuccessFeedback()
  }
}

function clearError() {
  errorMessage.value = ''
  hasError.value = false
  fillBlankItems.value.forEach(item => {
    if (item.hasError) {
      item.hasError = false
      item.showCorrect = false
      item.answer = ''
    }
  })
}

function initSpeechRecognition() {
  // 检查浏览器是否支持语音识别
  if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    recognition.value = new SpeechRecognition()
    recognition.value.continuous = true
  recognition.value.interimResults = true
  recognition.value.lang = 'zh-CN'
  recognition.value.maxAlternatives = 1
    
    recognition.value.onresult = (event) => {
      // 处理连续识别结果，包括临时结果和最终结果
      let fullTranscript = ''
      let interimTranscript = ''
      
      for (let i = 0; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          fullTranscript += transcript + ' '
        } else {
          interimTranscript += transcript
        }
      }
      
      // 实时显示识别结果（包括临时结果）
      voiceResult.value = fullTranscript + interimTranscript
      verifyAnswer.value = fullTranscript + interimTranscript
    }
    
    recognition.value.onerror = (event) => {
      console.error('语音识别错误:', event.error)
      isListening.value = false
      
      // 提供明确的错误提示
      let errorMessage = '语音识别出现错误'
      switch (event.error) {
        case 'no-speech':
          errorMessage = '未检测到语音，请确保麦克风正常工作'
          break
        case 'audio-capture':
          errorMessage = '无法捕获音频，请检查麦克风权限'
          break
        case 'not-allowed':
          errorMessage = '未获得麦克风权限，请在浏览器设置中允许'
          break
        case 'network':
          errorMessage = '网络错误，请检查网络连接'
          break
        case 'aborted':
          errorMessage = '语音识别被中断'
          break
        default:
          errorMessage = `语音识别错误: ${event.error}`
      }
      alert(errorMessage)
    }
    
    recognition.value.onend = () => {
      console.log('语音识别结束，最终结果:', voiceResult.value)
      isListening.value = false
      
      // 如果有识别结果，自动提交答案
      if (voiceResult.value.trim()) {
        submitVerifyAnswer()
      }
    }
    
    recognition.value.onstart = () => {
      console.log('语音识别开始')
      isListening.value = true
    }
    
    recognition.value.onspeechstart = () => {
      console.log('检测到语音输入')
    }
    
    recognition.value.onspeechend = () => {
      console.log('语音输入结束')
    }
    
    recognition.value.onaudiostart = () => {
      console.log('音频捕获开始')
    }
    
    recognition.value.onaudioend = () => {
      console.log('音频捕获结束')
    }
  } else {
    console.warn('浏览器不支持语音识别')
  }
}

function toggleSpeak() {
  if (isSpeaking.value) {
    stopSpeak()
    isSpeaking.value = false
  } else {
    const text = poem.value.contentLines.join('')
    speak(text, () => {
      isSpeaking.value = false
    })
    isSpeaking.value = true
  }
}

function startRecitePractice() {
  if (!hasRead.value) {
    alert('请先完成朗读练习')
    return
  }
  currentStep.value = 1
}

function startReciteVerify() {
  isReciting.value = true
  currentVerifyLine.value = 0
  verifyAnswer.value = ''
  verifyResults.value = []
  voiceResult.value = ''
}

function toggleVoiceRecognition() {
  if (!recognition.value) {
    alert('您的浏览器不支持语音识别功能，请使用Chrome浏览器')
    return
  }
  
  if (isListening.value) {
    // 停止识别
    try {
      recognition.value.stop()
      isListening.value = false
      voiceResult.value = ''
    } catch (error) {
      console.error('停止语音识别时出错:', error)
      isListening.value = false
    }
  } else {
    // 开始识别
    try {
      // 清空之前的识别结果
      voiceResult.value = ''
      verifyAnswer.value = ''
      
      recognition.value.start()
      isListening.value = true
      
      // 设置超时保护，防止长时间无输入
      setTimeout(() => {
        if (isListening.value) {
          console.log('语音识别超时，自动停止')
          try {
            recognition.value.stop()
          } catch (error) {
            console.error('停止超时识别时出错:', error)
          }
          isListening.value = false
          alert('语音识别超时，请重新开始')
        }
      }, 60000) // 60秒超时，适应慢速有感情朗读
    } catch (error) {
      console.error('启动语音识别时出错:', error)
      isListening.value = false
      alert('无法启动语音识别，请检查麦克风权限')
    }
  }
}

function submitVerifyAnswer() {
  if (!verifyAnswer.value.trim()) return
  
  const userInput = verifyAnswer.value.trim()
  const fullStandard = getFullStandardContent()
  
  verifyResults.value = []
  
  // 1. 检查题目
  const titleCheck = checkTitle(userInput, poem.value.title)
  verifyResults.value.push({
    type: 'title',
    lineIndex: 0,
    correct: titleCheck.correct,
    userAnswer: titleCheck.userAnswer,
    correctAnswer: poem.value.title
  })
  
  // 2. 检查作者和朝代
  const authorCheck = checkAuthor(userInput, poem.value.dynasty, poem.value.author)
  verifyResults.value.push({
    type: 'author',
    lineIndex: 1,
    correct: authorCheck.correct,
    userAnswer: authorCheck.userAnswer,
    correctAnswer: `${poem.value.dynasty} · ${poem.value.author}`
  })
  
  // 3. 检查诗句
  const linesCheck = checkLines(userInput, poem.value.contentLines)
  linesCheck.forEach((check, index) => {
    verifyResults.value.push({
      type: 'line',
      lineIndex: index + 2,
      correct: check.correct,
      userAnswer: check.userAnswer,
      correctAnswer: check.correctAnswer
    })
  })
  
  // 背诵完成
  isReciting.value = false
  calculateScore()
  const record = saveRecord(poem.value.id, score.value)
  
  // 计算积分奖励
  let pointsEarned = 10 // 基础积分
  
  // 根据得分额外奖励
  if (score.value >= 90) {
    pointsEarned += 10 // 优秀奖励
  } else if (score.value >= 70) {
    pointsEarned += 5 // 良好奖励
  } else if (score.value >= 60) {
    pointsEarned += 2 // 及格奖励
  }
  
  // 首次完成额外奖励
  if (record.scores.length === 1) {
    pointsEarned += 5 // 首次完成奖励
  }
  
  // 添加积分
  const newTotalScore = addScore(pointsEarned)
  addScoreHistory(poem.value.id, poem.value.title, pointsEarned, newTotalScore)
  
  // 添加反馈效果
  if (overallCorrect.value) {
    showPartnerMessage(`太棒了！你获得了 ${pointsEarned} 积分！`, 'happy')
    createStars()
    createRainbow()
  } else {
    showPartnerMessage(`加油！你获得了 ${pointsEarned} 积分，再接再厉！`, 'encouraging')
  }
  
  // 90分以上奖励动物卡片
  if (score.value >= 90) {
    setTimeout(() => {
      showAnimalCardReward.value = true
      generateAnimalCardOptions()
    }, 1000)
  }
  
  currentStep.value = 4
}

function getFullStandardContent() {
  return `${poem.value.title} ${poem.value.dynasty} ${poem.value.author} ${poem.value.contentLines.join(' ')}`
}

function checkTitle(userInput, correctTitle) {
  const userLower = userInput.toLowerCase()
  const titleLower = correctTitle.toLowerCase()
  
  // 模糊匹配：检查用户输入是否包含标题
  const isCorrect = userLower.includes(titleLower)
  
  // 提取用户输入中的标题部分
  let userAnswer = ''
  if (isCorrect) {
    // 简单提取：找到标题的位置
    const startIndex = userLower.indexOf(titleLower)
    if (startIndex !== -1) {
      userAnswer = userInput.substring(startIndex, startIndex + correctTitle.length)
    }
  }
  
  return { correct: isCorrect, userAnswer: userAnswer || userInput.substring(0, 20) + '...' }
}

function checkAuthor(userInput, dynasty, author) {
  const userLower = userInput.toLowerCase()
  const dynastyLower = dynasty.toLowerCase()
  const authorLower = author.toLowerCase()
  
  // 模糊匹配：检查用户输入是否包含朝代和作者
  const hasDynasty = userLower.includes(dynastyLower)
  const hasAuthor = userLower.includes(authorLower)
  const isCorrect = hasDynasty && hasAuthor
  
  // 提取用户输入中的作者部分
  let userAnswer = ''
  if (isCorrect) {
    // 简单提取：找到作者的位置
    const authorIndex = userLower.indexOf(authorLower)
    if (authorIndex !== -1) {
      // 向前搜索朝代
      const startIndex = userLower.lastIndexOf(dynastyLower, authorIndex)
      if (startIndex !== -1) {
        userAnswer = userInput.substring(startIndex, authorIndex + author.length)
      }
    }
  }
  
  return { correct: isCorrect, userAnswer: userAnswer || '未找到作者信息' }
}

function checkLines(userInput, correctLines) {
  const userLower = userInput.toLowerCase()
  const results = []
  
  correctLines.forEach((line, index) => {
    const lineLower = line.replace(/[，。？！、]/g, '').toLowerCase()
    
    // 模糊匹配：检查用户输入是否包含诗句
    const isCorrect = userLower.includes(lineLower)
    
    // 提取用户输入中的诗句部分
    let userAnswer = ''
    if (isCorrect) {
      // 简单提取：找到诗句的位置
      const startIndex = userLower.indexOf(lineLower)
      if (startIndex !== -1) {
        userAnswer = userInput.substring(startIndex, startIndex + line.length)
      }
    }
    
    results.push({
      correct: isCorrect,
      userAnswer: userAnswer || '未找到此句',
      correctAnswer: line
    })
  })
  
  return results
}

function calculateScore() {
  // 基础分：朗读完成
  let totalScore = 10
  
  // 词义测试得分 (每题10分，共30分)
  const correctQuizzes = wordQuizzes.value.filter(q => q.isCorrect).length
  quizScore.value = correctQuizzes * 10
  totalScore += quizScore.value
  
  // 填空练习得分 (每题10分，共40分)
  const correctFills = fillBlankItems.value.filter(item => item.isCorrect).length
  fillScore.value = correctFills * 10
  totalScore += fillScore.value
  
  // 完整背诵得分 (共20分)
  if (verifyResults.value.length > 0) {
    // 题目和作者各占5分，诗句每句2.5分
    const titleCorrect = verifyResults.value.find(r => r.type === 'title')?.correct || false
    const authorCorrect = verifyResults.value.find(r => r.type === 'author')?.correct || false
    const correctLines = verifyResults.value.filter(r => r.type === 'line' && r.correct).length
    const totalLines = verifyResults.value.filter(r => r.type === 'line').length
    
    reciteScore.value = 0
    if (titleCorrect) reciteScore.value += 5
    if (authorCorrect) reciteScore.value += 5
    if (totalLines > 0) {
      reciteScore.value += Math.round((correctLines / totalLines) * 10)
    }
    totalScore += reciteScore.value
  }
  
  score.value = Math.min(100, totalScore)
}

function getNextButtonText() {
  if (currentStep.value === 0) return '下一步'
  if (currentStep.value === 1) return '下一步'
  if (currentStep.value === 2) return '下一步'
  if (currentStep.value === 3) return isReciting.value ? '背诵中...' : '开始背诵'
  return '下一步'
}

function prevStep() {
  if (currentStep.value > 0 && !isReciting.value) {
    currentStep.value--
    showAnswer.value = false
    errorMessage.value = ''
    hasError.value = false
  }
}

function nextStep() {
  if (currentStep.value === 0) {
    if (!hasRead.value) {
      alert('请先完成朗读练习')
      return
    }
    currentStep.value = 1
  } else if (currentStep.value === 1) {
    const unanswered = wordQuizzes.value.filter(q => !q.answered).length
    if (unanswered > 0) {
      alert(`还有 ${unanswered} 道题未回答`)
      return
    }
    currentStep.value = 2
  } else if (currentStep.value === 2) {
    const incorrectItems = fillBlankItems.value.filter(item => !item.isCorrect)
    if (incorrectItems.length > 0) {
      errorMessage.value = `还有 ${incorrectItems.length} 道题未答对，请完成所有题目后再继续。`
      hasError.value = true
      return
    }
    currentStep.value = 3
  } else if (currentStep.value === 3) {
    if (!isReciting.value) {
      startReciteVerify()
    }
  }
  
  showAnswer.value = false
  errorMessage.value = ''
  hasError.value = false
}

function retry() {
  // 返回到背诵步骤（第三步），保留之前的词义测试和填空练习结果
  currentStep.value = 3
  score.value = score.value - reciteScore.value // 扣除背诵得分
  showAnswer.value = false
  errorMessage.value = ''
  hasError.value = false
  isReciting.value = false
  currentVerifyLine.value = 0
  verifyAnswer.value = ''
  verifyResults.value = []
  voiceResult.value = ''
  reciteScore.value = 0
}

function retryFromBeginning() {
  // 从头开始
  currentStep.value = 0
  score.value = 0
  showAnswer.value = false
  errorMessage.value = ''
  hasError.value = false
  hasRead.value = false
  isReciting.value = false
  currentVerifyLine.value = 0
  verifyAnswer.value = ''
  verifyResults.value = []
  voiceResult.value = ''
  quizScore.value = 0
  fillScore.value = 0
  reciteScore.value = 0
  generateFillBlank()
  generateWordQuizzes()
}

function switchPoem(newId) {
  if (newId === poem.value?.id) {
    showSwitchModal.value = false
    return
  }
  
  if (currentStep.value > 0 && currentStep.value < 4) {
    if (!confirm('切换古诗将丢失当前背诵进度，确定要切换吗？')) {
      return
    }
  }
  
  router.push(`/recite/${newId}`)
  showSwitchModal.value = false
  
  // 重新加载数据
  loadPoemData(newId)
}

function generateAnimalCardOptions() {
  // 获取已拥有的卡片
  const ownedCards = getAnimalCards()
  
  // 过滤出未拥有的卡片
  const availableCards = animalCards.filter(card => !ownedCards.includes(card.id))
  
  // 如果所有卡片都已拥有，就从所有卡片中随机选择
  const sourceCards = availableCards.length > 0 ? availableCards : animalCards
  
  // 随机选择3张卡片
  const shuffled = [...sourceCards].sort(() => 0.5 - Math.random())
  availableAnimalCards.value = shuffled.slice(0, 3)
}

function selectAnimalCard(card) {
  selectedAnimalCard.value = card
  addAnimalCard(card.id)
  showAnimalCardReward.value = false
  showPartnerMessage(`恭喜你获得了${card.name}卡片！`, 'happy')
  createStars()
  createRainbow()
}

async function loadPoemData(id) {
  let grade = 4
  if (id >= 100 && id < 200) grade = 5
  else if (id >= 200) grade = 6
  
  try {
    const module = await import(`../data/poems-grade${grade}.json`)
    poemsData.value = module.default
    poem.value = poemsData.value.find(p => p.id === id)
    if (poem.value) {
      generateFillBlank()
      generateWordQuizzes()
    }
  } catch (error) {
    console.error('Failed to load poem data:', error)
  }
  
  currentStep.value = 0
  score.value = 0
  showAnswer.value = false
  errorMessage.value = ''
  hasError.value = false
  hasRead.value = false
  isReciting.value = false
  currentVerifyLine.value = 0
  verifyAnswer.value = ''
  verifyResults.value = []
  quizScore.value = 0
  fillScore.value = 0
  reciteScore.value = 0
  searchKeyword.value = ''
}

function confirmExit() {
  if (currentStep.value > 0 && currentStep.value < 4) {
    if (confirm('确定要退出背诵吗？当前进度将不会保存。')) {
      router.back()
    }
  } else {
    router.back()
  }
}

function goBack() {
  router.back()
}

// 卡通伙伴方法
function showPartnerMessage(message, state = 'normal') {
  partnerMessage.value = message
  partnerState.value = state
  showPartnerSpeech.value = true
  
  // 3秒后隐藏消息
  setTimeout(() => {
    showPartnerSpeech.value = false
  }, 3000)
}

// 生成星星效果
function createStars() {
  const newStars = []
  for (let i = 0; i < 10; i++) {
    newStars.push({
      style: {
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 2}s`
      }
    })
  }
  stars.value = newStars
  
  // 2秒后清除星星
  setTimeout(() => {
    stars.value = []
  }, 2000)
}

// 生成彩虹效果
function createRainbow() {
  const newRainbow = []
  for (let i = 0; i < 3; i++) {
    newRainbow.push({
      style: {
        left: `${30 + i * 20}%`,
        animationDelay: `${i * 0.5}s`
      }
    })
  }
  rainbows.value = newRainbow
  
  // 3秒后清除彩虹
  setTimeout(() => {
    rainbows.value = []
  }, 3000)
}

// 显示成功反馈
function showSuccessFeedback() {
  showPartnerMessage('太棒了！你做得很好！', 'happy')
  createStars()
  createRainbow()
}

// 显示鼓励反馈
function showEncouragementFeedback() {
  showPartnerMessage('加油！再试一次！', 'encouraging')
}
</script>

<style scoped>
.recite-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.recite-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 15px 20px;
  display: flex;
  align-items: center;
  color: white;
}

.back-btn {
  background: linear-gradient(135deg, #ff99cc 0%, #ff6699 100%);
  border: 4px solid #ffffff;
  color: white;
  font-size: 32px;
  cursor: pointer;
  padding: 12px 18px;
  border-radius: 50%;
  box-shadow: 0 6px 20px rgba(255, 102, 153, 0.4);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.back-btn:hover {
  transform: scale(1.1) rotate(-5deg);
  box-shadow: 0 8px 25px rgba(255, 102, 153, 0.6);
  background: linear-gradient(135deg, #ff6699 0%, #ff99cc 100%);
}

.back-btn:active {
  transform: scale(0.95);
}

.back-btn::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.2), transparent);
  transform: rotate(45deg);
  animation: shine 3s infinite;
}

@keyframes shine {
  0% {
    transform: translateX(-100%) rotate(45deg);
  }
  100% {
    transform: translateX(100%) rotate(45deg);
  }
}

.recite-header h1 {
  flex: 1;
  text-align: center;
  font-size: 18px;
}

.header-user {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-user .user-avatar {
  font-size: 18px;
}

.header-user .user-avatar-img {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: cover;
}

.header-user .user-avatar-emoji {
  font-size: 18px;
}

.header-user .user-name {
  font-size: 14px;
  font-weight: 500;
}

.recite-content {
  padding: 20px;
  padding-bottom: 120px;
}

.progress-bar {
  height: 6px;
  background: #e0e0e0;
  border-radius: 3px;
  margin-bottom: 15px;
}

.progress {
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 3px;
  transition: width 0.3s;
}

.step-indicator {
  text-align: center;
  color: #666;
  font-size: 14px;
  margin-bottom: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
}

/* 卡通学习伙伴 */
.cartoon-partner {
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  align-items: flex-end;
  gap: 10px;
  z-index: 1000;
  transition: all 0.3s ease;
}

.partner-avatar {
  font-size: 48px;
  animation: bounce 2s infinite;
}

.partner-speech {
  position: relative;
}

.speech-bubble {
  background: white;
  padding: 12px 16px;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  max-width: 200px;
  font-size: 14px;
  font-weight: 500;
  color: #333;
  animation: slideIn 0.3s ease;
}

.speech-bubble::after {
  content: '';
  position: absolute;
  bottom: 8px;
  right: -8px;
  width: 0;
  height: 0;
  border-left: 8px solid white;
  border-top: 8px solid transparent;
  border-bottom: 8px solid transparent;
}

.cartoon-partner.happy .partner-avatar {
  animation: happyBounce 1s ease;
}

.cartoon-partner.encouraging .partner-avatar {
  animation: encouragingBounce 1.5s ease;
}

/* 动态反馈效果 */
.feedback-effects {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 999;
  overflow: hidden;
}

.star {
  position: absolute;
  top: 100%;
  color: #FFD700;
  font-size: 24px;
  animation: starFall 2s ease-out forwards;
}

.rainbow {
  position: absolute;
  top: 100%;
  width: 60px;
  height: 30px;
  background: linear-gradient(90deg, red, orange, yellow, green, blue, indigo, violet);
  border-radius: 15px;
  opacity: 0.7;
  animation: rainbowRise 3s ease-out forwards;
}

/* 动画效果 */
@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

@keyframes happyBounce {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2) rotate(10deg);
  }
}

@keyframes encouragingBounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(20px) translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateX(0) translateY(0);
  }
}

@keyframes starFall {
  0% {
    top: 100%;
    opacity: 1;
    transform: scale(0);
  }
  10% {
    opacity: 1;
    transform: scale(1);
  }
  90% {
    opacity: 1;
  }
  100% {
    top: -50px;
    opacity: 0;
    transform: scale(0.8) rotate(720deg);
  }
}

@keyframes rainbowRise {
  0% {
    top: 100%;
    opacity: 0;
    transform: scale(0) rotate(0deg);
  }
  10% {
    opacity: 0.7;
    transform: scale(1) rotate(0deg);
  }
  90% {
    opacity: 0.7;
  }
  100% {
    top: -100px;
    opacity: 0;
    transform: scale(1.2) rotate(360deg);
  }
}

.switch-btn-inline {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 15px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.switch-btn-inline:hover {
  transform: scale(1.05);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

.poem-info {
  text-align: center;
  margin-bottom: 25px;
}

.poem-info h2 {
  font-size: 22px;
  color: #333;
  margin-bottom: 5px;
}

.poem-info p {
  color: #666;
  font-size: 14px;
}

.step-content {
  background: white;
  border-radius: 16px;
  padding: 25px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.step-content h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 10px;
}

.step-desc {
  color: #666;
  font-size: 14px;
  margin-bottom: 20px;
}

.poem-display {
  text-align: center;
  margin-bottom: 20px;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 12px;
}

.poem-line {
  font-size: 20px;
  color: #333;
  line-height: 2.2;
  letter-spacing: 2px;
}

.read-actions {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
}

.speak-btn, .start-recite-btn {
  flex: 1;
  padding: 12px;
  border-radius: 25px;
  font-size: 16px;
  cursor: pointer;
  border: none;
}

.speak-btn {
  background: #667eea;
  color: white;
}

.speak-btn.speaking {
  background: #f44336;
}

.start-recite-btn {
  background: linear-gradient(135deg, #4caf50 0%, #66bb6a 100%);
  color: white;
}

.start-recite-btn:disabled {
  background: #e0e0e0;
  color: #999;
  cursor: not-allowed;
}

.read-hint {
  text-align: center;
  color: #f44336;
  font-size: 14px;
  margin-bottom: 10px;
}

.read-check {
  display: flex;
  justify-content: center;
  padding: 15px;
  background: #f5f7fa;
  border-radius: 12px;
}

.check-label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 14px;
  color: #333;
}

.check-label input {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

/* 词义测试样式 */
.quiz-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.quiz-item {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 12px;
}

.quiz-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.quiz-number {
  font-size: 12px;
  color: #667eea;
  font-weight: 500;
}

.quiz-status {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 10px;
}

.quiz-question {
  font-size: 16px;
  color: #333;
  margin-bottom: 15px;
  font-weight: 500;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.quiz-option {
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  background: white;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  transition: all 0.3s;
  text-align: left;
}

.quiz-option:hover:not(:disabled) {
  border-color: #667eea;
  background: #f5f7fa;
}

.quiz-option.option-selected {
  border-color: #667eea;
  background: #e3f2fd;
}

.quiz-option.option-correct {
  border-color: #4caf50;
  background: #e8f5e9;
  color: #2e7d32;
}

.quiz-option.option-wrong {
  border-color: #f44336;
  background: #ffebee;
  color: #c62828;
}

.quiz-option.option-disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.quiz-explanation {
  margin-top: 12px;
  padding: 10px;
  border-radius: 8px;
  font-size: 14px;
}

.correct-exp {
  color: #2e7d32;
  font-weight: 500;
}

.wrong-exp {
  color: #c62828;
}

.quiz-progress {
  text-align: center;
  margin-top: 20px;
  padding: 15px;
  background: #e3f2fd;
  border-radius: 12px;
}

.quiz-progress p {
  color: #1565c0;
  font-size: 14px;
  font-weight: 500;
}

/* 填空练习样式 */
.error-alert {
  background: #ffebee;
  border: 1px solid #ffcdd2;
  border-radius: 12px;
  padding: 15px;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  animation: shake 0.5s ease-in-out;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.error-icon {
  width: 36px;
  height: 36px;
  background: #f44336;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
}

.error-content {
  flex: 1;
}

.error-title {
  font-size: 14px;
  color: #c62828;
  font-weight: bold;
  margin-bottom: 4px;
}

.error-detail {
  font-size: 13px;
  color: #c62828;
}

.error-retry-btn {
  background: #f44336;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
}

.fill-blank {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.blank-item {
  background: #f9f9f9;
  padding: 15px;
  border-radius: 12px;
  transition: all 0.3s;
}

.blank-item:has(.input-error) {
  background: #fff5f5;
  border: 1px solid #ffcdd2;
}

.blank-item:has(.input-correct) {
  background: #f1f8e9;
  border: 1px solid #c5e1a5;
}

.blank-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.blank-number {
  font-size: 12px;
  color: #667eea;
  font-weight: 500;
}

.blank-status {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
}

.status-pending {
  background: #e0e0e0;
  color: #666;
}

.status-correct {
  background: #c8e6c9;
  color: #2e7d32;
}

.status-error {
  background: #ffcdd2;
  color: #c62828;
}

.blank-hint {
  font-size: 16px;
  color: #333;
  margin-bottom: 10px;
  letter-spacing: 1px;
}

.blank-input {
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
  transition: all 0.3s;
}

.blank-input:focus {
  border-color: #667eea;
}

.blank-input.input-error {
  border-color: #f44336;
  background: #fff5f5;
}

.blank-input.input-correct {
  border-color: #4caf50;
  background: #f1f8e9;
}

.blank-input:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.correct-answer {
  margin-top: 8px;
  font-size: 13px;
  color: #c62828;
}

.correct-text {
  font-weight: bold;
  color: #2e7d32;
}

.input-tips {
  margin-top: 15px;
  padding: 10px;
  background: #e3f2fd;
  border-radius: 8px;
  text-align: center;
}

.input-tips p {
  font-size: 12px;
  color: #1565c0;
}

/* 背诵验证样式 */
.recite-verify-section {
  text-align: center;
}

.recite-tips {
  background: #f5f7fa;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  text-align: left;
}

.recite-tips p {
  font-size: 14px;
  color: #333;
  margin-bottom: 10px;
}

.recite-tips ul {
  margin: 0;
  padding-left: 20px;
}

.recite-tips li {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
}

.start-verify-btn {
  background: linear-gradient(135deg, #4caf50 0%, #66bb6a 100%);
  color: white;
  border: none;
  padding: 15px 40px;
  border-radius: 25px;
  font-size: 16px;
  cursor: pointer;
  margin-bottom: 15px;
}

.show-answer-btn {
  background: #f0f0f0;
  color: #666;
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  margin-bottom: 15px;
}

.answer-display {
  background: #fff9e6;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
}

.answer-display p {
  font-size: 16px;
  color: #333;
  line-height: 2;
}

.recite-verify-active {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 12px;
}

.verify-progress {
  margin-bottom: 20px;
}

.verify-progress p {
  font-size: 14px;
  color: #333;
  margin-bottom: 10px;
}

.verify-progress-bar {
  height: 8px;
  background: #e0e0e0;
  border-radius: 4px;
}

.verify-progress-fill {
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
  transition: width 0.3s;
}

.verify-line-section {
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.verify-prompt {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.verify-hint {
  font-size: 18px;
  color: #333;
  line-height: 2;
  letter-spacing: 2px;
  margin-bottom: 15px;
  padding: 15px;
  background: #f5f7fa;
  border-radius: 8px;
}

.verify-input {
  width: 100%;
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
  margin-bottom: 15px;
}

.verify-input:focus {
  border-color: #667eea;
}

.verify-submit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 20px;
  font-size: 16px;
  cursor: pointer;
}

.verify-voice-btn {
  background: linear-gradient(135deg, #ff9800 0%, #ffc107 100%);
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  margin-right: 10px;
}

.verify-voice-btn.listening {
  background: linear-gradient(135deg, #f44336 0%, #e91e63 100%);
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

.verify-submit-btn:disabled {
  background: #e0e0e0;
  cursor: not-allowed;
}

.voice-feedback {
  margin-top: 15px;
  padding: 15px;
  background: #e3f2fd;
  border-radius: 8px;
  border-left: 4px solid #2196f3;
}

.voice-text {
  font-size: 14px;
  color: #1565c0;
  margin: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

.voice-label {
  font-weight: 500;
  margin-right: 8px;
}

.voice-content {
  flex: 1;
  word-break: break-all;
}

.voice-indicator {
  color: #f44336;
  font-size: 20px;
  margin-left: 10px;
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}

.voice-status {
  margin-top: 15px;
  padding: 15px;
  background: #fff3e0;
  border-radius: 8px;
  border-left: 4px solid #ff9800;
}

.listening-hint {
  font-size: 14px;
  color: #e65100;
  margin: 0;
  text-align: center;
}

.verify-prompt-section {
  background: #f5f7fa;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.verify-prompt {
  font-size: 16px;
  color: #333;
  font-weight: 500;
  margin: 0 0 15px 0;
}

.poem-info-display {
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.info-item {
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.info-item:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.info-label {
  font-size: 14px;
  color: #666;
  font-weight: 500;
  display: block;
  margin-bottom: 8px;
}

.info-value {
  font-size: 16px;
  color: #333;
  font-weight: 500;
}

.poem-lines {
  margin-top: 10px;
}

.poem-structure {
  margin-top: 15px;
}

.structure-line {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  font-size: 16px;
  color: #333;
}

.line-number {
  width: 30px;
  color: #667eea;
  font-weight: 500;
}

.line-placeholder {
  flex: 1;
  border-bottom: 2px dashed #e0e0e0;
  min-height: 24px;
}

.verify-input-section {
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.verify-textarea {
  width: 100%;
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
  resize: vertical;
  font-family: inherit;
  margin-bottom: 15px;
}

.verify-textarea:focus {
  border-color: #667eea;
}

.verify-results {
  background: white;
  padding: 15px;
  border-radius: 12px;
}

.verify-results h4 {
  font-size: 14px;
  color: #333;
  margin-bottom: 10px;
}

.verify-result-item {
  display: flex;
  flex-direction: column;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
  align-items: flex-start;
}

.result-line-num {
  font-size: 14px;
  color: #666;
  margin-bottom: 4px;
}

.result-status {
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 4px;
}

.result-content {
  font-size: 12px;
  color: #666;
  background: #f5f7fa;
  padding: 8px;
  border-radius: 6px;
  margin-top: 4px;
  align-self: stretch;
}

.result-status.status-correct {
  color: #4caf50;
}

.result-status.status-wrong {
  color: #f44336;
}

.overall-result {
  margin-top: 15px;
  padding: 12px;
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
  font-size: 14px;
}

.overall-result.result-correct {
  background: #e8f5e9;
  color: #2e7d32;
}

.overall-result.result-wrong {
  background: #ffebee;
  color: #c62828;
}

/* 结果页样式 */
.step-content.result {
  text-align: center;
}

.score-breakdown {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  text-align: left;
}

.score-breakdown h4 {
  font-size: 16px;
  color: #333;
  margin-bottom: 15px;
  text-align: center;
}

.score-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.score-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px dashed #e0e0e0;
}

.score-item:last-child {
  border-bottom: none;
}

.score-points {
  color: #667eea;
  font-weight: 500;
}

.score-display {
  margin: 30px 0;
}

.score-circle {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.score-circle.excellent {
  background: linear-gradient(135deg, #4caf50, #8bc34a);
}

.score-circle.good {
  background: linear-gradient(135deg, #2196f3, #03a9f4);
}

.score-circle.pass {
  background: linear-gradient(135deg, #ff9800, #ffc107);
}

.score-circle.fail {
  background: linear-gradient(135deg, #f44336, #e91e63);
}

.score-number {
  font-size: 36px;
  font-weight: bold;
  color: white;
}

.score-unit {
  font-size: 14px;
  color: white;
  opacity: 0.8;
}

.score-comment {
  font-size: 16px;
  color: #666;
}

.recite-error-details {
  background: #fff3e0;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  border-left: 4px solid #ff9800;
}

.recite-error-details h4 {
  font-size: 16px;
  color: #e65100;
  margin: 0 0 15px 0;
}

.error-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.error-item {
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.error-type {
  font-size: 14px;
  font-weight: 500;
  color: #e65100;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid #ffe0b2;
}

.error-comparison {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.correct-answer, .user-answer {
  display: flex;
  align-items: flex-start;
  font-size: 14px;
}

.correct-answer .label, .user-answer .label {
  color: #666;
  min-width: 80px;
}

.correct-answer .value {
  color: #4caf50;
  font-weight: 500;
}

.user-answer .value {
  color: #f44336;
  font-weight: 500;
}

.result-actions {
  display: flex;
  gap: 10px;
  margin-top: 30px;
  flex-wrap: wrap;
}

.retry-btn, .retry-full-btn, .switch-poem-btn, .next-btn {
  flex: 1;
  min-width: 100px;
  padding: 15px;
  border-radius: 25px;
  font-size: 14px;
  cursor: pointer;
}

.retry-btn {
  background: linear-gradient(135deg, #ff9800 0%, #f57c00 100%);
  color: white;
  border: none;
}

.retry-full-btn {
  background: #f0f0f0;
  color: #666;
  border: none;
}

.switch-poem-btn {
  background: #e3f2fd;
  color: #1976d2;
  border: 1px solid #90caf9;
}

.next-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
}

.step-actions {
  display: flex;
  gap: 15px;
  position: fixed;
  bottom: 20px;
  left: 20px;
  right: 20px;
}

.step-actions .prev-btn,
.step-actions .next-btn {
  flex: 1;
  padding: 15px;
  border-radius: 25px;
  font-size: 16px;
  cursor: pointer;
}

.step-actions .prev-btn {
  background: #f0f0f0;
  color: #666;
  border: none;
}

.step-actions .prev-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.step-actions .next-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
}

.step-actions .next-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 弹窗样式 */
.switch-modal, .animal-card-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  animation: modalFadeIn 0.3s ease;
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal-content {
  background: white;
  border-radius: 16px;
  width: 100%;
  max-width: 400px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: modalSlideIn 0.3s ease;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.modal-header h3 {
  font-size: 18px;
  color: #333;
}

.animal-card-modal .modal-header h3 {
  color: #FF6B6B;
  font-weight: 700;
}

.modal-close {
  background: none;
  border: none;
  font-size: 20px;
  color: #999;
  cursor: pointer;
  padding: 5px;
  transition: all 0.2s ease;
}

.modal-close:hover {
  color: #333;
  transform: scale(1.1);
}

.modal-search {
  padding: 15px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.search-input {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #e0e0e0;
  border-radius: 25px;
  font-size: 14px;
  outline: none;
}

.search-input:focus {
  border-color: #667eea;
}

.poem-list-modal {
  flex: 1;
  overflow-y: auto;
  padding: 10px;
}

.poem-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s;
}

.poem-option:hover {
  background: #f5f5f5;
}

.poem-option.current {
  background: #e3f2fd;
}

.poem-option-info h4 {
  font-size: 16px;
  color: #333;
  margin-bottom: 4px;
}

.poem-option-info p {
  font-size: 12px;
  color: #666;
}

.poem-option-status {
  background: #667eea;
  color: white;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 10px;
}

/* 动物卡片奖励弹窗样式 */
.animal-card-modal .modal-body {
  padding: 20px;
  flex: 1;
  overflow-y: auto;
}

.animal-card-modal .reward-message {
  font-size: 16px;
  color: #2F2F2F;
  margin-bottom: 24px;
  line-height: 1.5;
  text-align: center;
  font-weight: 500;
}

.animal-cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 16px;
}

.animal-card {
  background: linear-gradient(135deg, #FFE66D 0%, #FFD166 100%);
  border-radius: 20px;
  padding: 16px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 3px solid transparent;
  box-shadow: 0 4px 12px rgba(255, 230, 109, 0.3);
}

.animal-card:hover {
  transform: translateY(-4px) scale(1.05);
  border-color: #FF6B6B;
  box-shadow: 0 8px 24px rgba(255, 107, 107, 0.3);
}

.animal-card .card-image {
  font-size: 48px;
  margin-bottom: 12px;
  animation: cardFloat 2s ease-in-out infinite;
}

@keyframes cardFloat {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

.animal-card .card-info h4 {
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 700;
  color: #333;
}

.animal-card .card-description {
  margin: 0 0 8px 0;
  font-size: 12px;
  color: #666;
  line-height: 1.4;
}

.animal-card .card-fact {
  margin: 0;
  font-size: 10px;
  color: #888;
  font-style: italic;
}

/* 滚动条样式 */
.poem-list-modal::-webkit-scrollbar, .animal-card-modal .modal-body::-webkit-scrollbar {
  width: 8px;
}

.poem-list-modal::-webkit-scrollbar-track, .animal-card-modal .modal-body::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.poem-list-modal::-webkit-scrollbar-thumb, .animal-card-modal .modal-body::-webkit-scrollbar-thumb {
  background: #FF6B6B;
  border-radius: 10px;
}

.poem-list-modal::-webkit-scrollbar-thumb:hover, .animal-card-modal .modal-body::-webkit-scrollbar-thumb:hover {
  background: #FF8E8E;
}
</style>

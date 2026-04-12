<template>
  <div class="recite-container">
    <div class="recite-header">
      <el-button @click="goBack" icon="ArrowLeft">返回</el-button>
      <h1>{{ content.title }}</h1>
      <p class="content-meta">{{ content.author }} · {{ content.dynasty }}</p>
    </div>
    
    <div class="recite-mode-selector">
      <h2>选择背诵模式</h2>
      <el-tabs v-model="activeMode" @tab-click="handleModeChange">
        <el-tab-pane label="跟读模式" name="follow" />
        <el-tab-pane label="填空背诵" name="fill" />
        <el-tab-pane label="闯关背诵" name="challenge" />
        <el-tab-pane label="录音背诵" name="record" />
        <el-tab-pane label="默写模式" name="write" />
      </el-tabs>
    </div>
    
    <!-- 跟读模式 -->
    <div v-if="activeMode === 'follow'" class="mode-content">
      <h3>跟读模式</h3>
      <div class="audio-controls">
        <el-button @click="playAudio" :icon="isPlaying ? 'Pause' : 'VideoPlay'">
          {{ isPlaying ? '暂停' : '播放' }}
        </el-button>
        <el-button @click="playLine" icon="RefreshLeft">逐句播放</el-button>
        <el-select v-model="playbackRate" placeholder="播放速度" @change="changePlaybackRate">
          <el-option label="0.5x" value="0.5" />
          <el-option label="1.0x" value="1.0" />
          <el-option label="1.5x" value="1.5" />
          <el-option label="2.0x" value="2.0" />
        </el-select>
      </div>
      <div class="audio-progress">
        <el-slider
          v-model="currentTime"
          :min="0"
          :max="duration"
          @input="seekAudio"
        />
        <div class="time-display">
          <span>{{ formatTime(currentTime) }}</span>
          <span>/</span>
          <span>{{ formatTime(duration) }}</span>
        </div>
      </div>
      <div class="content-display">
        <p v-for="(line, index) in contentLines" :key="index" class="content-line">
          {{ line }}
          <span v-if="contentPinyin[index]" class="pinyin">{{ contentPinyin[index] }}</span>
        </p>
      </div>
    </div>
    
    <!-- 填空背诵 -->
    <div v-if="activeMode === 'fill'" class="mode-content">
      <h3>填空背诵</h3>
      <div class="fill-content">
        <div v-for="(line, index) in contentLines" :key="index" class="fill-line">
          <span v-for="(word, wordIndex) in line.split('')" :key="wordIndex" class="fill-word">
            <template v-if="shouldHide(index, wordIndex)">
              <el-input
                v-model="fillAnswers[index][wordIndex]"
                size="small"
                @blur="checkFillAnswer(index, wordIndex)"
                :class="{ 'correct': fillResults[index][wordIndex] === 'correct', 'incorrect': fillResults[index][wordIndex] === 'incorrect' }"
              />
            </template>
            <template v-else>
              {{ word }}
            </template>
          </span>
        </div>
        <el-button type="primary" @click="checkAllFillAnswers">检查答案</el-button>
        <el-button @click="resetFillAnswers">重置</el-button>
      </div>
    </div>
    
    <!-- 闯关背诵 -->
    <div v-if="activeMode === 'challenge'" class="mode-content">
      <h3>闯关背诵</h3>
      <div class="challenge-content">
        <div class="challenge-level">
          <h4>关卡 {{ currentLevel + 1 }} / {{ contentLines.length }}</h4>
          <p class="challenge-prompt">请背诵第 {{ currentLevel + 1 }} 句：</p>
          <p class="challenge-line">{{ challengePrompt }}</p>
          <el-input v-model="challengeAnswer" placeholder="请输入完整句子" @keyup.enter="checkChallengeAnswer" />
          <el-button type="primary" @click="checkChallengeAnswer">提交</el-button>
          <el-button @click="showHint">提示</el-button>
        </div>
        <div class="challenge-progress">
          <el-progress :percentage="(currentLevel / contentLines.length) * 100" />
        </div>
      </div>
    </div>
    
    <!-- 录音背诵 -->
    <div v-if="activeMode === 'record'" class="mode-content">
      <h3>录音背诵</h3>
      <div class="record-content">
        <el-button type="primary" @click="startRecording" :disabled="isRecording">开始录音</el-button>
        <el-button type="danger" @click="stopRecording" :disabled="!isRecording">停止录音</el-button>
        <el-button @click="playRecording" :disabled="!recordingUrl">播放录音</el-button>
        <el-button @click="submitRecording" :disabled="!recordingUrl">提交评分</el-button>
        <div class="recording-status" v-if="isRecording">
          <el-icon class="recording-icon"><WarningFilled /></el-icon>
          <span>正在录音...</span>
        </div>
        <div class="recording-result" v-if="recordingScore">
          <h4>评分结果</h4>
          <p>准确率：{{ recordingScore.accuracy }}%</p>
          <p>流利度：{{ recordingScore.fluency }}%</p>
          <p>总分：{{ recordingScore.score }}</p>
        </div>
      </div>
    </div>
    
    <!-- 默写模式 -->
    <div v-if="activeMode === 'write'" class="mode-content">
      <h3>默写模式</h3>
      <div class="write-content">
        <el-textarea v-model="writeAnswer" placeholder="请默写全文" :rows="10" />
        <el-button type="primary" @click="checkWriteAnswer">检查答案</el-button>
        <el-button @click="resetWriteAnswer">重置</el-button>
        <div class="write-result" v-if="writeScore">
          <h4>评分结果</h4>
          <p>正确率：{{ writeScore.accuracy }}%</p>
          <p>错误：{{ writeScore.errors }} 处</p>
          <p>建议：{{ writeScore.suggestion }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { contentApi } from '../../services/api'
import { useContentStore } from '../../store'
import { WarningFilled } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const contentStore = useContentStore()

const contentType = route.params.type
const contentId = route.params.id
const initialMode = route.query.mode || 'follow'

const content = ref({
  id: 1,
  title: '静夜思',
  author: '李白',
  dynasty: '唐',
  content: '床前明月光，疑是地上霜。举头望明月，低头思故乡。',
  pinyin: 'chuáng qián míng yuè guāng, yí shì dì shàng shuāng. jǔ tóu wàng míng yuè, dī tóu sī gù xiāng.',
  audio_male: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  audio_female: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
})

const activeMode = ref(initialMode)
const isPlaying = ref(false)
const playbackRate = ref('1.0')
const contentLines = ref([])
const contentPinyin = ref([])

// 音频相关
const audioElement = ref(null)
const currentTime = ref(0)
const duration = ref(0)
const volume = ref(0.7)

// 填空背诵
const fillAnswers = ref([])
const fillResults = ref([])

// 闯关背诵
const currentLevel = ref(0)
const challengeAnswer = ref('')
const challengePrompt = ref('')

// 录音背诵
const isRecording = ref(false)
const recordingUrl = ref('')
const recordingScore = ref(null)

// 默写模式
const writeAnswer = ref('')
const writeScore = ref(null)

const goBack = () => {
  if (contentType === 'poem') {
    router.push(`/content/poem/${contentId}`)
  } else {
    router.push(`/content/classical/${contentId}`)
  }
}

const handleModeChange = (tab) => {
  activeMode.value = tab.props.name
}

// 初始化音频元素
const initAudio = () => {
  if (!audioElement.value) {
    audioElement.value = new Audio()
    audioElement.value.src = content.value.audio_male
    audioElement.value.volume = volume.value
    audioElement.value.playbackRate = parseFloat(playbackRate.value)
    
    // 监听音频事件
    audioElement.value.addEventListener('timeupdate', handleTimeUpdate)
    audioElement.value.addEventListener('loadedmetadata', handleLoadedMetadata)
    audioElement.value.addEventListener('ended', handleEnded)
  }
}

// 处理音频时间更新
const handleTimeUpdate = () => {
  if (audioElement.value) {
    currentTime.value = audioElement.value.currentTime
  }
}

// 处理音频元数据加载完成
const handleLoadedMetadata = () => {
  if (audioElement.value) {
    duration.value = audioElement.value.duration
  }
}

// 处理音频播放结束
const handleEnded = () => {
  isPlaying.value = false
  currentTime.value = 0
}

// 播放/暂停音频
const playAudio = () => {
  if (!audioElement.value) {
    initAudio()
  }
  
  if (isPlaying.value) {
    audioElement.value.pause()
  } else {
    audioElement.value.play().catch(error => {
      console.error('音频播放失败:', error)
      // 处理播放失败的情况
    })
  }
  isPlaying.value = !isPlaying.value
}

// 调整播放速度
const changePlaybackRate = () => {
  if (audioElement.value) {
    audioElement.value.playbackRate = parseFloat(playbackRate.value)
  }
}

// 跳转到指定时间
const seekAudio = () => {
  if (audioElement.value) {
    audioElement.value.currentTime = currentTime.value
  }
}

// 格式化时间
const formatTime = (time) => {
  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
}

// 逐句播放
const playLine = () => {
  // 实际项目中这里会实现逐句播放功能
  console.log('逐句播放')
}

const shouldHide = (lineIndex, wordIndex) => {
  // 简单的填空逻辑，每句隐藏第2-4个字符
  return wordIndex >= 1 && wordIndex <= 3
}

const checkFillAnswer = (lineIndex, wordIndex) => {
  const correctWord = contentLines.value[lineIndex][wordIndex]
  const userAnswer = fillAnswers.value[lineIndex][wordIndex]
  fillResults.value[lineIndex][wordIndex] = userAnswer === correctWord ? 'correct' : 'incorrect'
}

const checkAllFillAnswers = () => {
  // 实际项目中这里会实现全部检查功能
  console.log('检查全部答案')
}

const resetFillAnswers = () => {
  fillAnswers.value = contentLines.value.map(line => line.split('').map(() => ''))
  fillResults.value = contentLines.value.map(line => line.split('').map(() => ''))
}

const checkChallengeAnswer = () => {
  const correctAnswer = contentLines.value[currentLevel.value]
  if (challengeAnswer.value === correctAnswer) {
    if (currentLevel.value < contentLines.value.length - 1) {
      currentLevel.value++
      challengeAnswer.value = ''
      updateChallengePrompt()
    } else {
      // 通关
      console.log('通关成功！')
    }
  } else {
    console.log('答案错误，请重试')
  }
}

const showHint = () => {
  // 实际项目中这里会实现提示功能
  console.log('显示提示')
}

const updateChallengePrompt = () => {
  // 实际项目中这里会生成提示
  challengePrompt.value = contentLines.value[currentLevel.value].substring(0, 2) + '...'
}

const startRecording = () => {
  isRecording.value = true
  // 实际项目中这里会开始录音
}

const stopRecording = () => {
  isRecording.value = false
  // 实际项目中这里会停止录音并保存
  recordingUrl.value = 'audio/recordings/test.mp3'
}

const playRecording = () => {
  // 实际项目中这里会播放录音
  console.log('播放录音')
}

const submitRecording = () => {
  // 实际项目中这里会提交录音进行评分
  recordingScore.value = {
    accuracy: 95,
    fluency: 90,
    score: 92
  }
}

const checkWriteAnswer = () => {
  // 实际项目中这里会检查默写答案
  writeScore.value = {
    accuracy: 85,
    errors: 2,
    suggestion: '继续加油！'
  }
}

const resetWriteAnswer = () => {
  writeAnswer.value = ''
  writeScore.value = null
}

onMounted(() => {
  // 初始化内容
  contentLines.value = content.value.content.split('，')
  contentPinyin.value = content.value.pinyin.split(', ')
  
  // 初始化填空答案
  fillAnswers.value = contentLines.value.map(line => line.split('').map(() => ''))
  fillResults.value = contentLines.value.map(line => line.split('').map(() => ''))
  
  // 初始化闯关提示
  updateChallengePrompt()
  
  // 初始化音频元素
  initAudio()
  
  // 实际项目中这里会调用 API 获取内容详情
  contentStore.setCurrentContent(content.value)
})

onUnmounted(() => {
  // 清理音频元素和事件监听器
  if (audioElement.value) {
    audioElement.value.pause()
    audioElement.value.removeEventListener('timeupdate', handleTimeUpdate)
    audioElement.value.removeEventListener('loadedmetadata', handleLoadedMetadata)
    audioElement.value.removeEventListener('ended', handleEnded)
    audioElement.value = null
  }
})
</script>

<style scoped>
.recite-container {
  padding: 20px;
  min-height: 100vh;
}

.recite-header {
  text-align: center;
  margin-bottom: 40px;
}

.recite-header h1 {
  font-size: 36px;
  margin-bottom: 10px;
  color: #333;
}

.content-meta {
  font-size: 18px;
  color: #666;
  margin-bottom: 20px;
}

.recite-mode-selector {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.recite-mode-selector h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.mode-content {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.mode-content h3 {
  font-size: 20px;
  margin-bottom: 20px;
  color: #333;
}

.audio-controls {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.audio-progress {
  margin-bottom: 30px;
}

.time-display {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  font-size: 14px;
  color: #666;
}

.content-display {
  text-align: center;
}

.content-line {
  font-size: 18px;
  line-height: 2.5;
  margin-bottom: 10px;
}

.pinyin {
  display: block;
  font-size: 14px;
  color: #666;
  margin-top: 5px;
}

.fill-content {
  margin-bottom: 20px;
}

.fill-line {
  margin-bottom: 15px;
  line-height: 2;
}

.fill-word {
  margin: 0 2px;
}

.fill-word .el-input {
  width: 40px;
  display: inline-block;
}

.fill-word .el-input.correct input {
  border-color: #67c23a;
}

.fill-word .el-input.incorrect input {
  border-color: #f56c6c;
}

.challenge-content {
  margin-bottom: 20px;
}

.challenge-level {
  margin-bottom: 30px;
}

.challenge-prompt {
  margin-bottom: 10px;
  font-size: 16px;
  color: #666;
}

.challenge-line {
  font-size: 18px;
  margin-bottom: 20px;
  padding: 10px;
  background: #f8f9fa;
  border-radius: 5px;
}

.challenge-progress {
  margin-top: 30px;
}

.record-content {
  margin-bottom: 20px;
}

.recording-status {
  margin-top: 20px;
  padding: 10px;
  background: #f56c6c;
  color: white;
  border-radius: 5px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.recording-icon {
  font-size: 20px;
}

.recording-result {
  margin-top: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 5px;
}

.write-content {
  margin-bottom: 20px;
}

.write-result {
  margin-top: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 5px;
}

@media (max-width: 768px) {
  .recite-container {
    padding: 10px;
  }
  
  .recite-mode-selector,
  .mode-content {
    padding: 20px;
  }
  
  .audio-controls {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
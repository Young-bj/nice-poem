<template>
  <div class="poem-detail-container">
    <el-backtop :right="40" :bottom="40" />
    
    <div class="poem-header">
      <el-button @click="goBack" icon="ArrowLeft">返回</el-button>
      <h1>{{ poem.title }}</h1>
      <p class="poem-meta">{{ poem.author }} · {{ poem.dynasty }}</p>
    </div>
    
    <div class="poem-content">
      <div class="content-section">
        <h2>原文</h2>
        <div class="original-text" :class="{ 'traditional': isTraditional }">
          <p v-for="(line, index) in poemContent" :key="index">
            {{ line }}
            <span v-if="poemPinyin[index]" class="pinyin">{{ poemPinyin[index] }}</span>
          </p>
        </div>
        <div class="text-toggle">
          <el-button @click="toggleText" size="small">
            {{ isTraditional ? '切换到简体' : '切换到繁体' }}
          </el-button>
        </div>
      </div>
      
      <div class="content-section">
        <h2>注释</h2>
        <div class="notes">
          <p v-for="(note, index) in poem.notes" :key="index">{{ note }}</p>
        </div>
      </div>
      
      <div class="content-section">
        <h2>译文</h2>
        <div class="translation">
          <p>{{ poem.translation }}</p>
        </div>
      </div>
      
      <div class="content-section">
        <h2>作者介绍</h2>
        <div class="author-intro">
          <p>{{ poem.author_intro }}</p>
        </div>
      </div>
      
      <div class="content-section">
        <h2>创作背景</h2>
        <div class="background">
          <p>{{ poem.background }}</p>
        </div>
      </div>
    </div>
    
    <div class="audio-section">
      <h2>朗读音频</h2>
      <div class="audio-controls">
        <el-radio-group v-model="audioType">
          <el-radio-button label="male">男声</el-radio-button>
          <el-radio-button label="female">女声</el-radio-button>
        </el-radio-group>
        <div class="audio-settings">
          <el-form :inline="true" size="small">
            <el-form-item label="语速">
              <el-slider v-model="speechRate" :min="0.5" :max="1.5" :step="0.1" />
            </el-form-item>
            <el-form-item label="音调">
              <el-slider v-model="speechPitch" :min="0.5" :max="1.5" :step="0.1" />
            </el-form-item>
          </el-form>
        </div>
        <div class="audio-player">
          <el-button @click="playAudio" :icon="isPlaying ? 'Pause' : 'VideoPlay'">
            {{ isPlaying ? '暂停' : '播放' }}
          </el-button>
          <el-slider v-model="audioProgress" :min="0" :max="100" @change="seekAudio" />
          <span class="audio-time">{{ formatTime(currentTime) }} / {{ formatTime(duration) }}</span>
        </div>
      </div>
    </div>
    
    <div class="recite-section">
      <h2>背诵模式</h2>
      <div class="recite-modes">
        <el-button type="primary" @click="goToRecite('follow')">跟读模式</el-button>
        <el-button type="primary" @click="goToRecite('fill')">填空背诵</el-button>
        <el-button type="primary" @click="goToRecite('challenge')">闯关背诵</el-button>
        <el-button type="primary" @click="goToRecite('record')">录音背诵</el-button>
        <el-button type="primary" @click="goToRecite('write')">默写模式</el-button>
      </div>
    </div>
    
    <div class="exercise-section">
      <h2>配套练习</h2>
      <el-button type="success" @click="goToExercise">开始练习</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { contentApi } from '../../services/api'
import { useContentStore } from '../../store'
import { poems } from '../../data/poems.js'

const route = useRoute()
const router = useRouter()
const contentStore = useContentStore()

const poemId = route.params.id

const poem = ref(poems.find(p => p.id === parseInt(poemId)) || poems[0])

const isTraditional = ref(false)
const audioType = ref('male')
const speechRate = ref(0.9)
const speechPitch = ref(1.0)
const isPlaying = ref(false)
const audioProgress = ref(0)
const currentTime = ref(0)
const duration = ref(0)

const audioElement = ref(null)

const poemContent = computed(() => {
  return (isTraditional.value ? poem.value.content_traditional : poem.value.content).split('，')
})

const poemPinyin = computed(() => {
  return poem.value.pinyin.split(', ')
})

const goBack = () => {
  router.push('/content')
}

const toggleText = () => {
  isTraditional.value = !isTraditional.value
}

const synth = window.speechSynthesis

const utterance = ref(null)

const initSpeech = () => {
  if (!synth) {
    console.error('浏览器不支持语音合成')
    return
  }
  console.log('语音合成已初始化')
}

const voices = ref([])

const initVoices = () => {
  if (!synth) return
  
  const getVoices = () => {
    const availableVoices = synth.getVoices()
    voices.value = availableVoices
    console.log('可用语音列表:', availableVoices.map(v => v.name))
  }
  
  if (synth.onvoiceschanged !== undefined) {
    synth.onvoiceschanged = getVoices
  }
  
  getVoices()
}

const selectVoice = () => {
  console.log('选择语音，类型:', audioType.value)
  console.log('可用语音列表:', voices.value)
  
  for (const voice of voices.value) {
    if (voice.lang === 'zh-CN' || voice.lang === 'zh') {
      console.log('检查语音:', voice.name, voice.lang, voice.gender)
      
      if (audioType.value === 'male' && (voice.gender === 'male' || voice.name.includes('Male') || voice.name.includes('男') || voice.name.includes('男声'))) {
        console.log('选择男声:', voice.name)
        return voice
      } else if (audioType.value === 'female' && (voice.gender === 'female' || voice.name.includes('Female') || voice.name.includes('女') || voice.name.includes('女声'))) {
        console.log('选择女声:', voice.name)
        return voice
      }
    }
  }
  
  for (const voice of voices.value) {
    if (voice.lang === 'zh-CN' || voice.lang === 'zh') {
      console.log('返回第一个中文语音:', voice.name)
      return voice
    }
  }
  
  console.log('没有找到中文语音，返回 null')
  return null
}

const preprocessText = (text, title) => {
  let processedText = text
  
  processedText = processedText.replace(/，/g, '，\u00A0\u00A0')
  processedText = processedText.replace(/。/g, '。\u00A0\u00A0\u00A0')
  processedText = processedText.replace(/！/g, '！\u00A0\u00A0\u00A0')
  processedText = processedText.replace(/？/g, '？\u00A0\u00A0\u00A0')
  
  let emotion = 'neutral'
  let pitch = 1.0
  let rate = 0.9
  
  const emotionalKeywords = {
    '豪放': ['李白', '杜甫', '壮观', '豪放', '大气', '壮志'],
    '婉约': ['李清照', '李煜', '柔情', '婉约', '细腻', '忧伤'],
    '悲伤': ['愁', '悲', '伤', '泪', '苦', '哀'],
    '欢快': ['喜', '乐', '笑', '欢', '春', '花']
  }
  
  const fullText = title + text
  for (const [emotionType, keywords] of Object.entries(emotionalKeywords)) {
    for (const keyword of keywords) {
      if (fullText.includes(keyword)) {
        emotion = emotionType
        break
      }
    }
    if (emotion !== 'neutral') break
  }
  
  switch (emotion) {
    case '豪放':
      pitch = 1.2
      rate = 1.0
      break
    case '婉约':
      pitch = 0.9
      rate = 0.8
      break
    case '悲伤':
      pitch = 0.8
      rate = 0.7
      break
    case '欢快':
      pitch = 1.1
      rate = 1.0
      break
  }
  
  return {
    processedText,
    emotion,
    pitch,
    rate
  }
}

const playAudio = () => {
  if (!synth) {
    initSpeech()
    return
  }
  
  if (isPlaying.value) {
    synth.pause()
    stopProgressUpdate()
  } else {
    synth.cancel()
    
    currentTime.value = 0
    audioProgress.value = 0
    
    initVoices()
    
    setTimeout(() => {
      const { processedText, pitch: emotionPitch, rate: emotionRate } = preprocessText(poem.value.content, poem.value.title)
      
      utterance.value = new SpeechSynthesisUtterance(processedText)
      
      utterance.value.lang = 'zh-CN'
      
      if (audioType.value === 'male') {
        utterance.value.pitch = speechPitch.value * emotionPitch * 0.8
        utterance.value.rate = speechRate.value * emotionRate * 0.95
      } else {
        utterance.value.pitch = speechPitch.value * emotionPitch * 1.2
        utterance.value.rate = speechRate.value * emotionRate * 1.05
      }
      
      utterance.value.volume = 1
      
      const voice = selectVoice()
      if (voice) {
        utterance.value.voice = voice
        console.log('使用语音:', voice.name)
      } else {
        console.log('没有找到合适的语音，使用默认语音，但已设置不同的音调')
      }
      
      utterance.value.onend = handleSpeechEnd
      
      synth.speak(utterance.value)
      console.log('开始播放语音，类型:', audioType.value)
      
      startProgressUpdate()
    }, 100)
  }
  
  isPlaying.value = !isPlaying.value
}

const handleSpeechEnd = () => {
  isPlaying.value = false
  stopProgressUpdate()
  currentTime.value = 0
  audioProgress.value = 0
}

const seekAudio = (value) => {
  audioProgress.value = value
}

let progressInterval = null

const startProgressUpdate = () => {
  if (progressInterval) {
    clearInterval(progressInterval)
  }
  
  progressInterval = setInterval(() => {
    if (isPlaying.value) {
      currentTime.value += 0.5
      const estimatedDuration = poem.value.content.length / 2
      duration.value = estimatedDuration
      audioProgress.value = Math.min((currentTime.value / estimatedDuration) * 100, 100)
      
      if (currentTime.value >= estimatedDuration) {
        clearInterval(progressInterval)
        handleSpeechEnd()
      }
    }
  }, 500)
}

const stopProgressUpdate = () => {
  if (progressInterval) {
    clearInterval(progressInterval)
    progressInterval = null
  }
}

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

const goToRecite = (mode) => {
  router.push(`/recite/poem/${poemId}?mode=${mode}`)
}

const goToExercise = () => {
  router.push(`/exercise?contentId=${poemId}&contentType=poem`)
}

const handleAudioTypeChange = () => {
  if (isPlaying.value && synth) {
    synth.cancel()
    isPlaying.value = false
    stopProgressUpdate()
  }
  
  initVoices()
}

watch(audioType, () => {
  handleAudioTypeChange()
})

onMounted(() => {
  initSpeech()
  
  initVoices()
  
  contentStore.setCurrentContent(poem.value)
})

watch(() => route.params.id, (newId) => {
  const newPoem = poems.find(p => p.id === parseInt(newId))
  if (newPoem) {
    poem.value = newPoem
    contentStore.setCurrentContent(newPoem)
  }
})

onUnmounted(() => {
  if (synth) {
    synth.cancel()
  }
  
  stopProgressUpdate()
})
</script>

<style scoped>
.poem-detail-container {
  padding: 20px;
  min-height: 100vh;
}

.poem-header {
  text-align: center;
  margin-bottom: 40px;
}

.poem-header h1 {
  font-size: 36px;
  margin-bottom: 10px;
  color: #333;
}

.poem-meta {
  font-size: 18px;
  color: #666;
  margin-bottom: 20px;
}

.poem-content {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.content-section {
  margin-bottom: 30px;
}

.content-section h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.original-text {
  font-size: 18px;
  line-height: 2.5;
  text-align: center;
  margin-bottom: 20px;
}

.original-text p {
  margin-bottom: 10px;
}

.pinyin {
  display: block;
  font-size: 14px;
  color: #666;
  margin-top: 5px;
}

.text-toggle {
  text-align: center;
  margin-top: 10px;
}

.notes p,
.translation p,
.author-intro p,
.background p {
  font-size: 16px;
  line-height: 1.8;
  color: #333;
}

.audio-section {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.audio-section h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.audio-controls {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.audio-settings {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 15px;
}

.audio-settings .el-form-item {
  margin-right: 20px;
}

.audio-settings .el-slider {
  width: 150px;
}

.audio-player {
  display: flex;
  align-items: center;
  gap: 20px;
}

.audio-time {
  font-size: 14px;
  color: #666;
  min-width: 100px;
}

.recite-section {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.recite-section h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.recite-modes {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.exercise-section {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.exercise-section h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

@media (max-width: 768px) {
  .poem-detail-container {
    padding: 10px;
  }
  
  .poem-content,
  .audio-section,
  .recite-section,
  .exercise-section {
    padding: 20px;
  }
  
  .recite-modes {
    flex-direction: column;
  }
  
  .audio-player {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>

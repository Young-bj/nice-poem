<template>
  <div class="ai-chat-container" :class="{ 'chat-open': isChatOpen }">
    <!-- 聊天按钮 -->
    <button 
      class="chat-toggle-btn" 
      @click="toggleChat"
      :title="isChatOpen ? '关闭AI聊天' : '打开AI聊天'"
    >
      🤖
    </button>
    
    <!-- 聊天窗口 -->
    <div class="chat-window">
      <div class="chat-header">
        <h3>AI 助手</h3>
        <div class="header-actions">
          <button class="voice-select-btn" @click="toggleVoiceSelect">
            🔊
          </button>
          <button class="close-btn" @click="toggleChat">×</button>
        </div>
      </div>
      
      <!-- 语音引擎选择下拉菜单 -->
      <div class="voice-select-dropdown" v-if="showVoiceSelect">
        <div class="voice-select-header">
          <h4>选择语音引擎</h4>
          <button class="close-select-btn" @click="showVoiceSelect = false">×</button>
        </div>
        <div class="voice-select-list">
          <div 
            v-for="voice in availableVoices" 
            :key="voice.voiceURI"
            class="voice-option"
            :class="{ 'selected': isVoiceSelected(voice) }"
            @click="selectVoice(voice)"
          >
            <div class="voice-name">{{ voice.name }}</div>
            <div class="voice-lang">{{ voice.lang }}</div>
            <button class="test-voice-btn" @click.stop="testVoice(voice)">测试</button>
          </div>
          <div v-if="availableVoices.length === 0" class="no-voices">
            没有可用的语音引擎
          </div>
        </div>
      </div>
      
      <div class="chat-messages">
        <!-- 系统消息 -->
        <div class="message system-message" v-if="messages.length === 0">
          <div class="message-content">
            <p>你好！我是你的AI助手，有什么可以帮助你的吗？</p>
            <p>你可以问我关于诗词的问题，或者寻求学习建议。</p>
          </div>
        </div>
        
        <!-- 聊天消息 -->
        <div 
          v-for="(message, index) in messages" 
          :key="index"
          :class="['message', message.role]"
        >
          <div class="message-avatar">{{ message.role === 'user' ? '👤' : '🤖' }}</div>
          <div class="message-content">
            <p>{{ message.content }}</p>
          </div>
        </div>
        
        <!-- 加载状态 -->
        <div class="message assistant-message" v-if="isLoading">
          <div class="message-avatar">🤖</div>
          <div class="message-content">
            <div class="loading-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="chat-input-area">
        <input
          v-model="inputMessage"
          type="text"
          placeholder="输入你的问题..."
          @keyup.enter="sendMessage"
          :disabled="isLoading"
        >
        <button 
          class="voice-btn" 
          @click="toggleVoiceInput"
          :class="{ 'voice-active': isVoiceRecording }"
          :disabled="isLoading || !hasSpeechSupport"
          :title="hasSpeechSupport ? (isVoiceRecording ? '停止录音' : '语音输入') : '语音输入不可用'"
        >
          {{ isVoiceRecording ? '🎤' : '🎙️' }}
        </button>
        <button 
          class="send-btn" 
          @click="sendMessage"
          :disabled="!inputMessage.trim() || isLoading"
        >
          发送
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, watch } from 'vue'
import { callAIAPI, callAIAPIFallback, API_CONFIG } from '../utils/api'
import { loadVoices, getAvailableVoices, setVoice, speak } from '../utils/speech'

const isChatOpen = ref(false)
const messages = ref([])
const inputMessage = ref('')
const isLoading = ref(false)
const conversationHistory = ref([])
const messagesContainer = ref(null)

// 语音输入相关状态
const isVoiceRecording = ref(false)
const hasSpeechSupport = ref(false)
const speechRecognition = ref(null)
const availableVoices = ref([])

// 语音引擎选择状态
const showVoiceSelect = ref(false)
const selectedVoice = ref(null)

function toggleChat() {
  isChatOpen.value = !isChatOpen.value
  if (isChatOpen.value) {
    nextTick(() => {
      scrollToBottom()
    })
  }
}

function scrollToBottom() {
  const container = document.querySelector('.chat-messages')
  if (container) {
    container.scrollTop = container.scrollHeight
  }
}

// 初始化语音识别
function initSpeechRecognition() {
  // 检查浏览器是否支持语音识别
  if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    speechRecognition.value = new SpeechRecognition()
    speechRecognition.value.continuous = false
    speechRecognition.value.interimResults = false
    speechRecognition.value.lang = 'zh-CN' // 设置为中文
    
    // 语音识别结果处理
    speechRecognition.value.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      inputMessage.value = transcript
    }
    
    // 语音识别结束处理
    speechRecognition.value.onend = () => {
      isVoiceRecording.value = false
    }
    
    // 语音识别错误处理
    speechRecognition.value.onerror = (event) => {
      console.error('语音识别错误:', event.error)
      isVoiceRecording.value = false
      if (event.error === 'no-speech') {
        messages.value.push({ 
          role: 'assistant', 
          content: '抱歉，我没有听到你的声音，请再试一次。' 
        })
      } else if (event.error === 'not-allowed') {
        messages.value.push({ 
          role: 'assistant', 
          content: '请在浏览器设置中允许麦克风权限，以便使用语音输入功能。' 
        })
      } else {
        messages.value.push({ 
          role: 'assistant', 
          content: '语音识别失败，请稍后再试。' 
        })
      }
    }
    
    hasSpeechSupport.value = true
  } else {
    hasSpeechSupport.value = false
  }
}

// 切换语音输入
function toggleVoiceInput() {
  if (!hasSpeechSupport.value) return
  
  if (isVoiceRecording.value) {
    // 停止录音
    speechRecognition.value.stop()
    isVoiceRecording.value = false
  } else {
    // 开始录音
    try {
      speechRecognition.value.start()
      isVoiceRecording.value = true
      // 添加系统消息提示
      messages.value.push({ 
        role: 'assistant', 
        content: '请开始说话...' 
      })
      scrollToBottom()
    } catch (error) {
      console.error('语音输入启动失败:', error)
      isVoiceRecording.value = false
      messages.value.push({ 
        role: 'assistant', 
        content: '语音输入启动失败，请检查麦克风权限。' 
      })
    }
  }
}

// 语音引擎选择相关方法
function toggleVoiceSelect() {
  showVoiceSelect.value = !showVoiceSelect.value
  if (showVoiceSelect.value) {
    // 加载可用的语音引擎
    loadVoices()
    availableVoices.value = getAvailableVoices()
  }
}

function isVoiceSelected(voice) {
  // 检查是否是当前选中的语音
  const savedVoice = localStorage.getItem('preferred_voice')
  return voice.name === savedVoice || voice.voiceURI === savedVoice
}

function selectVoice(voice) {
  setVoice(voice)
  selectedVoice.value = voice
  showVoiceSelect.value = false
  // 添加系统消息提示
  messages.value.push({ 
    role: 'assistant', 
    content: `已选择语音引擎: ${voice.name}` 
  })
  scrollToBottom()
}

function testVoice(voice) {
  // 测试选中的语音
  speak('但使龙城飞将在，万里长征人未还', () => {
    console.log('测试语音完成')
  })
}

async function sendMessage() {
  const message = inputMessage.value.trim()
  if (!message || isLoading.value) return
  
  // 添加用户消息
  messages.value.push({ role: 'user', content: message })
  conversationHistory.value.push({ role: 'user', content: message })
  inputMessage.value = ''
  isLoading.value = true
  
  scrollToBottom()
  
  try {
    let response
    if (API_CONFIG.useRealAI) {
      // 使用真实 AI
      response = await callAIAPI(message, conversationHistory.value)
    } else {
      // 使用模拟回复
      response = await callAIAPIFallback(message)
    }
    
    // 添加 AI 回复
    messages.value.push({ role: 'assistant', content: response })
    conversationHistory.value.push({ role: 'assistant', content: response })
    
    // 限制历史记录长度（最多 20 条）
    if (conversationHistory.value.length > 20) {
      conversationHistory.value = conversationHistory.value.slice(-20)
    }
  } catch (error) {
    console.error('AI API error:', error)
    // 如果真实 AI 失败，尝试使用模拟回复
    try {
      const fallbackResponse = await callAIAPIFallback(message)
      messages.value.push({ role: 'assistant', content: fallbackResponse })
    } catch (fallbackError) {
      messages.value.push({ 
        role: 'assistant', 
        content: '抱歉，我暂时无法回答你的问题，请稍后再试。' 
      })
    }
  } finally {
    isLoading.value = false
    nextTick(() => {
      scrollToBottom()
    })
  }
}

onMounted(() => {
  // 初始化语音识别
  initSpeechRecognition()
  
  // 加载本地存储的聊天记录
  const savedMessages = localStorage.getItem('ai_chat_history')
  if (savedMessages) {
    try {
      const parsed = JSON.parse(savedMessages)
      messages.value = parsed.messages || []
      conversationHistory.value = parsed.history || []
    } catch (e) {
      console.error('Failed to load chat history:', e)
    }
  }
  
  // 加载语音引擎
  loadVoices()
  availableVoices.value = getAvailableVoices()
})

// 监听消息变化，保存到本地存储
watch(messages, (newMessages) => {
  localStorage.setItem('ai_chat_history', JSON.stringify({
    messages: newMessages,
    history: conversationHistory.value
  }))
}, { deep: true })
</script>

<style scoped>
.ai-chat-container {
  position: fixed;
  bottom: 100px;
  right: 30px;
  z-index: 1000;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

.chat-toggle-btn {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;
  position: absolute;
  bottom: 0;
  right: 0;
}

.chat-toggle-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}

.chat-window {
  width: 350px;
  max-height: 450px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  opacity: 0;
  transform: translateY(20px) scale(0.95);
  transition: all 0.3s ease;
  pointer-events: none;
}

.ai-chat-container.chat-open .chat-window {
  opacity: 1;
  transform: translateY(0) scale(1);
  pointer-events: auto;
}

.chat-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 15px 20px;
  border-radius: 15px 15px 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background 0.2s;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.voice-select-btn {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  font-size: 16px;
  cursor: pointer;
  color: white;
  transition: all 0.3s ease;
}

.voice-select-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.1);
}

.voice-select-dropdown {
  position: absolute;
  top: 70px;
  right: 10px;
  width: 300px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  max-height: 400px;
  overflow-y: auto;
}

.voice-select-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #e0e0e0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px 8px 0 0;
}

.voice-select-header h4 {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}

.close-select-btn {
  background: none;
  border: none;
  color: white;
  font-size: 18px;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.voice-select-list {
  padding: 10px;
}

.voice-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border-radius: 6px;
  margin-bottom: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid #e0e0e0;
}

.voice-option:hover {
  background: #f5f5f5;
  transform: translateY(-1px);
}

.voice-option.selected {
  background: #e3f2fd;
  border-color: #2196f3;
}

.voice-name {
  font-weight: 500;
  font-size: 14px;
}

.voice-lang {
  font-size: 12px;
  color: #666;
  margin-top: 2px;
}

.test-voice-btn {
  background: #f0f0f0;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.test-voice-btn:hover {
  background: #e0e0e0;
}

.no-voices {
  text-align: center;
  padding: 20px;
  color: #666;
  font-size: 14px;
}

.chat-messages {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.message {
  display: flex;
  gap: 10px;
  max-width: 85%;
  animation: fadeIn 0.3s ease;
}

.message.user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.message.assistant, .message.system-message {
  align-self: flex-start;
}

.message-avatar {
  font-size: 20px;
  flex-shrink: 0;
  margin-top: 2px;
}

.message-content {
  background: #f5f7fa;
  padding: 12px 16px;
  border-radius: 18px;
  line-height: 1.4;
}

.message.user .message-content {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-bottom-right-radius: 4px;
}

.message.assistant .message-content {
  background: #f0f0f0;
  border-bottom-left-radius: 4px;
}

.message.system-message .message-content {
  background: #e3f2fd;
  border: 1px solid #bbdefb;
  font-style: italic;
}

.loading-indicator {
  display: flex;
  gap: 5px;
  padding: 5px 0;
}

.loading-indicator span {
  width: 8px;
  height: 8px;
  background: #667eea;
  border-radius: 50%;
  animation: loading 1.5s ease-in-out infinite;
}

.loading-indicator span:nth-child(2) {
  animation-delay: 0.2s;
}

.loading-indicator span:nth-child(3) {
  animation-delay: 0.4s;
}

.chat-input-area {
  padding: 15px;
  border-top: 1px solid #e0e0e0;
  display: flex;
  gap: 10px;
  align-items: center;
}

.chat-input-area input {
  flex: 1;
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 25px;
  font-size: 14px;
  transition: all 0.3s;
}

.chat-input-area input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.send-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;
}

.send-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.send-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.voice-btn {
  background: #f0f0f0;
  color: #333;
  border: none;
  padding: 12px;
  border-radius: 50%;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  height: 40px;
}

.voice-btn:hover:not(:disabled) {
  background: #e0e0e0;
  transform: scale(1.1);
}

.voice-btn.voice-active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  animation: pulse 1.5s ease-in-out infinite;
}

.voice-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(102, 126, 234, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(102, 126, 234, 0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes loading {
  0%, 100% {
    transform: scale(0.5);
    opacity: 0.5;
  }
  50% {
    transform: scale(1);
    opacity: 1;
  }
}

/* 响应式设计 */
@media (max-width: 480px) {
  .chat-window {
    width: 300px;
    max-height: 400px;
  }
  
  .ai-chat-container {
    bottom: 90px;
    right: 20px;
  }
}
</style>

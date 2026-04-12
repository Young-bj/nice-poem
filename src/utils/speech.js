let speechSynthesis = null
let currentUtterance = null
let availableVoices = []
let selectedVoice = null

// 初始化语音合成
export function initSpeech() {
  if ('speechSynthesis' in window) {
    speechSynthesis = window.speechSynthesis
    // 加载可用的语音引擎
    loadVoices()
    // 监听语音引擎加载完成事件
    speechSynthesis.onvoiceschanged = loadVoices
    return true
  }
  return false
}

// 加载可用的语音引擎
export function loadVoices() {
  if (!speechSynthesis) {
    initSpeech()
  }
  
  availableVoices = speechSynthesis.getVoices()
  
  // 尝试加载保存的语音偏好
  const savedVoice = localStorage.getItem('preferred_voice')
  if (savedVoice) {
    const voice = availableVoices.find(v => v.name === savedVoice || v.voiceURI === savedVoice)
    if (voice) {
      selectedVoice = voice
    }
  }
  
  // 如果没有选择语音，尝试选择一个中文语音
  if (!selectedVoice) {
    const chineseVoice = availableVoices.find(voice => 
      voice.lang.includes('zh') || voice.name.includes('Chinese')
    )
    if (chineseVoice) {
      selectedVoice = chineseVoice
    }
  }
  
  return availableVoices
}

// 获取可用的语音引擎
export function getAvailableVoices() {
  return availableVoices
}

// 设置选中的语音引擎
export function setVoice(voice) {
  selectedVoice = voice
  if (voice) {
    localStorage.setItem('preferred_voice', voice.name || voice.voiceURI)
  }
}

// 朗读文本
export function speak(text, onEnd = null) {
  if (!speechSynthesis) {
    if (!initSpeech()) {
      alert('您的浏览器不支持语音朗读功能')
      return false
    }
  }
  
  speechSynthesis.cancel()
  
  // 使用原始文本，不做任何修改
  currentUtterance = new SpeechSynthesisUtterance(text)
  currentUtterance.lang = 'zh-CN'
  currentUtterance.rate = 0.8
  currentUtterance.pitch = 1
  currentUtterance.volume = 1
  
  // 使用选中的语音引擎
  if (selectedVoice) {
    currentUtterance.voice = selectedVoice
  }
  
  if (onEnd) {
    currentUtterance.onend = onEnd
  }
  
  speechSynthesis.speak(currentUtterance)
  return true
}

export function stopSpeak() {
  if (speechSynthesis) {
    speechSynthesis.cancel()
  }
}

export function isSpeaking() {
  return speechSynthesis && speechSynthesis.speaking
}

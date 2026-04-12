const REMINDER_KEY = 'poem_reminders'

export function getReminders() {
  const data = localStorage.getItem(REMINDER_KEY)
  return data ? JSON.parse(data) : {
    enabled: false,
    days: [1, 3, 5],
    time: '19:00',
    soundType: 'default',
    customSoundUrl: ''
  }
}

export function saveReminders(reminders) {
  localStorage.setItem(REMINDER_KEY, JSON.stringify(reminders))
}

export function checkReminderToday() {
  const reminders = getReminders()
  if (!reminders.enabled) return false
  
  const today = new Date().getDay()
  const adjustedToday = today === 0 ? 7 : today
  
  return reminders.days.includes(adjustedToday)
}

export function shouldShowReminderNow() {
  const reminders = getReminders()
  if (!reminders.enabled) return false
  
  const today = new Date().getDay()
  const adjustedToday = today === 0 ? 7 : today
  
  if (!reminders.days.includes(adjustedToday)) return false
  
  const now = new Date()
  const currentTime = now.getHours() * 60 + now.getMinutes()
  const [hours, minutes] = reminders.time.split(':').map(Number)
  const reminderTime = hours * 60 + minutes
  
  // 允许5分钟的时间窗口（提醒时间后的5分钟内都可以触发）
  if (currentTime < reminderTime || currentTime > reminderTime + 5) return false
  
  const lastReminder = localStorage.getItem('last_reminder_date')
  const todayStr = now.toDateString()
  
  if (lastReminder === todayStr) return false
  
  return true
}

export function shouldShowReminder() {
  const reminders = getReminders()
  if (!reminders.enabled) return false
  
  const today = new Date().getDay()
  const adjustedToday = today === 0 ? 7 : today
  
  if (!reminders.days.includes(adjustedToday)) return false
  
  const lastReminder = localStorage.getItem('last_reminder_date')
  const todayStr = new Date().toDateString()
  
  if (lastReminder === todayStr) return false
  
  return true
}

export function markReminderShown() {
  localStorage.setItem('last_reminder_date', new Date().toDateString())
}

export function clearTodayReminder() {
  localStorage.removeItem('last_reminder_date')
}

export function getTimeUntilReminder() {
  const reminders = getReminders()
  if (!reminders.enabled) return null
  
  const now = new Date()
  const today = now.getDay()
  const adjustedToday = today === 0 ? 7 : today
  
  if (!reminders.days.includes(adjustedToday)) {
    let nextDay = adjustedToday + 1
    let daysToAdd = 1
    while (!reminders.days.includes(nextDay > 7 ? nextDay - 7 : nextDay)) {
      nextDay++
      daysToAdd++
      if (daysToAdd > 7) return null
    }
    const nextDate = new Date(now)
    nextDate.setDate(nextDate.getDate() + daysToAdd)
    const [hours, minutes] = reminders.time.split(':').map(Number)
    nextDate.setHours(hours, minutes, 0, 0)
    return nextDate.getTime() - now.getTime()
  }
  
  const [hours, minutes] = reminders.time.split(':').map(Number)
  const reminderTime = new Date(now)
  reminderTime.setHours(hours, minutes, 0, 0)
  
  if (reminderTime > now) {
    return reminderTime.getTime() - now.getTime()
  }
  
  return 0
}

export const SOUND_OPTIONS = [
  { id: 'default', name: '默认铃声', type: 'builtin' },
  { id: 'bell', name: '清脆铃声', type: 'builtin' },
  { id: 'chime', name: '风铃声', type: 'builtin' },
  { id: 'alarm', name: '闹钟声', type: 'builtin' },
  { id: 'gentle', name: '温柔提示', type: 'builtin' },
  { id: 'custom', name: '自定义音频', type: 'custom' }
]

let audioInstance = null
let audioTimeout = null
let audioContext = null
let reminderInterval = null

function createAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)()
  }
  return audioContext
}

function playBuiltinSound(soundId) {
  const ctx = createAudioContext()
  const now = ctx.currentTime
  
  const sounds = {
    default: () => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.setValueAtTime(880, now)
      osc.frequency.setValueAtTime(660, now + 0.1)
      osc.frequency.setValueAtTime(880, now + 0.2)
      gain.gain.setValueAtTime(0.5, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5)
      osc.start(now)
      osc.stop(now + 0.5)
    },
    bell: () => {
      for (let i = 0; i < 3; i++) {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.type = 'sine'
        osc.frequency.setValueAtTime(1200, now + i * 0.3)
        gain.gain.setValueAtTime(0.4, now + i * 0.3)
        gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.3 + 0.4)
        osc.start(now + i * 0.3)
        osc.stop(now + i * 0.3 + 0.4)
      }
    },
    chime: () => {
      const freqs = [523, 659, 784, 1047]
      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, now + i * 0.15)
        gain.gain.setValueAtTime(0.3, now + i * 0.15)
        gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.15 + 0.5)
        osc.start(now + i * 0.15)
        osc.stop(now + i * 0.15 + 0.5)
      })
    },
    alarm: () => {
      for (let i = 0; i < 6; i++) {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.type = 'square'
        osc.frequency.setValueAtTime(i % 2 === 0 ? 800 : 600, now + i * 0.1)
        gain.gain.setValueAtTime(0.2, now + i * 0.1)
        gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.1)
        osc.start(now + i * 0.1)
        osc.stop(now + i * 0.1 + 0.1)
      }
    },
    gentle: () => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'sine'
      osc.frequency.setValueAtTime(440, now)
      osc.frequency.linearRampToValueAtTime(880, now + 0.3)
      osc.frequency.linearRampToValueAtTime(440, now + 0.6)
      gain.gain.setValueAtTime(0.3, now)
      gain.gain.linearRampToValueAtTime(0.01, now + 0.8)
      osc.start(now)
      osc.stop(now + 0.8)
    }
  }
  
  if (sounds[soundId]) {
    sounds[soundId]()
  }
}

function playBuiltinSoundLoop(soundId) {
  playBuiltinSound(soundId)
  const intervalId = setInterval(() => {
    playBuiltinSound(soundId)
  }, 1000)
  return intervalId
}

export async function playReminderSound(soundType = null, customUrl = null) {
  stopReminderSound()
  
  const reminders = getReminders()
  const actualSoundType = soundType || reminders.soundType || 'default'
  const actualCustomUrl = customUrl || reminders.customSoundUrl
  
  if (actualSoundType === 'custom' && actualCustomUrl) {
    audioInstance = new Audio(actualCustomUrl)
    audioInstance.volume = 0.9
    audioInstance.loop = true
    
    try {
      await audioInstance.play()
    } catch (err) {
      throw new Error('音频播放失败: ' + (err.message || '浏览器阻止了自动播放'))
    }
  } else if (actualSoundType !== 'custom') {
    const intervalId = playBuiltinSoundLoop(actualSoundType)
    audioInstance = { 
      pause: () => clearInterval(intervalId),
      paused: false
    }
  } else {
    const intervalId = playBuiltinSoundLoop('default')
    audioInstance = { 
      pause: () => clearInterval(intervalId),
      paused: false
    }
  }
  
  const TWO_MINUTES = 2 * 60 * 1000
  audioTimeout = setTimeout(() => {
    stopReminderSound()
  }, TWO_MINUTES)
  
  return { success: true }
}

export function stopReminderSound() {
  if (audioInstance) {
    audioInstance.pause()
    audioInstance = null
  }
  if (audioTimeout) {
    clearTimeout(audioTimeout)
    audioTimeout = null
  }
}

export function isReminderSoundPlaying() {
  return audioInstance !== null && !audioInstance.paused
}

export function startReminderScheduler(callback) {
  stopReminderScheduler()
  
  const checkAndTrigger = () => {
    if (shouldShowReminderNow()) {
      markReminderShown()
      if (callback) callback()
    }
  }
  
  checkAndTrigger()
  
  reminderInterval = setInterval(checkAndTrigger, 30000)
  
  return reminderInterval
}

export function stopReminderScheduler() {
  if (reminderInterval) {
    clearInterval(reminderInterval)
    reminderInterval = null
  }
}

export function triggerReminder() {
  if (shouldShowReminderNow()) {
    playReminderSound()
    markReminderShown()
    return true
  }
  return false
}

export function saveCustomSound(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const dataUrl = e.target.result
      resolve(dataUrl)
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

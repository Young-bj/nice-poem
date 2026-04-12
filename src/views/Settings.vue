<template>
  <div class="settings-page">
    <header class="settings-header">
      <button class="back-btn" @click="goBack">←</button>
      <h1>个人设置</h1>
      <div class="header-spacer"></div>
    </header>

    <div class="settings-content">
      <!-- 头像设置 -->
      <div class="settings-section">
        <h2 class="section-title">头像设置</h2>
        <div class="avatar-container">
          <div class="avatar-preview">
            <img v-if="isImageAvatar(avatarPreview)" :src="avatarPreview" alt="头像" class="avatar-img">
            <span v-else class="avatar-emoji">{{ avatarPreview || '👤' }}</span>
          </div>
          <div class="avatar-actions">
            <button class="avatar-btn default" @click="useDefaultAvatar">
              使用默认头像
            </button>
            <label class="avatar-btn upload">
              上传自定义头像
              <input 
                type="file" 
                accept="image/*" 
                @change="handleAvatarUpload"
                style="display: none"
              >
            </label>
          </div>
        </div>
      </div>

      <!-- 基本信息 -->
      <div class="settings-section">
        <h2 class="section-title">基本信息</h2>
        <form class="settings-form" @submit.prevent="saveSettings">
          <!-- 年龄设置 -->
          <div class="form-group">
            <label for="age">年龄</label>
            <div class="input-with-unit">
              <input
                id="age"
                v-model.number="userInfo.age"
                type="number"
                min="1"
                max="120"
                placeholder="请输入年龄"
                required
              >
              <span class="unit">岁</span>
            </div>
            <div v-if="errors.age" class="error-message">
              {{ errors.age }}
            </div>
          </div>

          <!-- 年级选择 -->
          <div class="form-group">
            <label for="grade">年级</label>
            <select
              id="grade"
              v-model="userInfo.grade"
              required
            >
              <option value="">请选择年级</option>
              <option value="primary">小学</option>
              <option value="middle">初中</option>
              <option value="high">高中</option>
              <option value="other">其他</option>
            </select>
            <div v-if="errors.grade" class="error-message">
              {{ errors.grade }}
            </div>
          </div>

          <!-- 性别选择 -->
          <div class="form-group">
            <label>性别</label>
            <div class="gender-options">
              <label class="gender-option">
                <input
                  type="radio"
                  value="male"
                  v-model="userInfo.gender"
                  @change="updateDefaultAvatar"
                >
                <span class="gender-label">男</span>
              </label>
              <label class="gender-option">
                <input
                  type="radio"
                  value="female"
                  v-model="userInfo.gender"
                  @change="updateDefaultAvatar"
                >
                <span class="gender-label">女</span>
              </label>
            </div>
            <div v-if="errors.gender" class="error-message">
              {{ errors.gender }}
            </div>
          </div>

          <div class="form-actions">
            <button type="submit" class="save-btn" :disabled="isSaving">
              {{ isSaving ? '保存中...' : '保存设置' }}
            </button>
          </div>
        </form>
      </div>

      <!-- 主题设置 -->
      <div class="settings-section">
        <h2 class="section-title">主题设置</h2>
        <div class="theme-container">
          <div class="theme-options">
            <div 
              v-for="theme in themes" 
              :key="theme.id"
              :class="['theme-option', { active: selectedTheme === theme.id }]"
              @click="selectTheme(theme.id)"
            >
              <div class="theme-preview" :style="{ background: theme.gradient }"></div>
              <span class="theme-name">{{ theme.name }}</span>
              <span class="theme-emoji">{{ theme.emoji }}</span>
            </div>
          </div>
          <div class="theme-description">
            <p>选择一个你喜欢的主题，让学习更有趣！</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getCurrentUser, updateUserInfo } from '../utils/auth'

const router = useRouter()

const userInfo = ref({
  age: '',
  grade: '',
  gender: '',
  avatar: '',
  theme: 'default'
})

const errors = ref({})
const isSaving = ref(false)
const avatarPreview = ref('')
const selectedTheme = ref('default')

const defaultAvatars = {
  male: '👦',
  female: '👧'
}

const themes = [
  { id: 'default', name: '默认主题', emoji: '🌈', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { id: 'cute', name: '可爱主题', emoji: '🎀', gradient: 'linear-gradient(135deg, #ff99cc 0%, #ff6699 100%)' },
  { id: 'nature', name: '自然主题', emoji: '🌿', gradient: 'linear-gradient(135deg, #4caf50 0%, #81c784 100%)' },
  { id: 'ocean', name: '海洋主题', emoji: '🌊', gradient: 'linear-gradient(135deg, #2196f3 0%, #64b5f6 100%)' },
  { id: 'sunny', name: '阳光主题', emoji: '☀️', gradient: 'linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)' },
  { id: 'purple', name: '梦幻主题', emoji: '💜', gradient: 'linear-gradient(135deg, #9c27b0 0%, #ba68c8 100%)' }
]

function selectTheme(themeId) {
  selectedTheme.value = themeId
  userInfo.value.theme = themeId
}

function applyTheme(themeId) {
  const theme = themes.find(t => t.id === themeId)
  if (theme) {
    document.documentElement.style.setProperty('--primary-gradient', theme.gradient)
  }
}

function goBack() {
  router.push('/')
}

function updateDefaultAvatar() {
  if (userInfo.value.gender && !userInfo.value.avatar) {
    avatarPreview.value = defaultAvatars[userInfo.value.gender] || '👤'
  }
}

function useDefaultAvatar() {
  if (userInfo.value.gender) {
    userInfo.value.avatar = ''
    avatarPreview.value = defaultAvatars[userInfo.value.gender] || '👤'
  } else {
    errors.value.gender = '请先选择性别'
  }
}

function handleAvatarUpload(event) {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      userInfo.value.avatar = e.target.result
      avatarPreview.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

function isImageAvatar(avatar) {
  return avatar && avatar.startsWith('data:image/')
}

function validateForm() {
  const newErrors = {}
  
  if (!userInfo.value.age || userInfo.value.age < 1 || userInfo.value.age > 120) {
    newErrors.age = '请输入1-120岁的有效年龄'
  }
  
  if (!userInfo.value.grade) {
    newErrors.grade = '请选择年级'
  }
  
  if (!userInfo.value.gender) {
    newErrors.gender = '请选择性别'
  }
  
  errors.value = newErrors
  return Object.keys(newErrors).length === 0
}

function saveSettings() {
  if (validateForm()) {
    isSaving.value = true
    
    const result = updateUserInfo(userInfo.value)
    
    isSaving.value = false
    
    if (result.success) {
      alert('设置保存成功！')
      goBack()
    } else {
      alert('保存失败：' + result.message)
    }
  }
}

onMounted(() => {
  const currentUser = getCurrentUser()
  if (currentUser) {
    userInfo.value = {
      age: currentUser.age || '',
      grade: currentUser.grade || '',
      gender: currentUser.gender || '',
      avatar: currentUser.avatar || '',
      theme: currentUser.theme || 'default'
    }
    
    selectedTheme.value = userInfo.value.theme
    applyTheme(userInfo.value.theme)
    
    if (userInfo.value.avatar) {
      avatarPreview.value = userInfo.value.avatar
    } else if (userInfo.value.gender) {
      avatarPreview.value = defaultAvatars[userInfo.value.gender] || '👤'
    } else {
      avatarPreview.value = '👤'
    }
  }
})
</script>

<style scoped>
.settings-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 80px;
}

.settings-header {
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

.back-btn::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent);
  transform: rotate(45deg);
  animation: shine 2s infinite;
}

.back-btn:hover {
  transform: scale(1.15) rotate(-8deg);
  box-shadow: 0 8px 25px rgba(255, 102, 153, 0.6);
  background: linear-gradient(135deg, #ff6699 0%, #ff3366 100%);
}

@keyframes shine {
  0% { transform: translateX(-100%) rotate(45deg); }
  100% { transform: translateX(100%) rotate(45deg); }
}

.settings-header h1 {
  flex: 1;
  text-align: center;
  font-size: 18px;
}

.header-spacer {
  width: 44px;
}

.settings-content {
  padding: 20px;
}

.settings-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

/* 头像设置 */
.avatar-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.avatar-preview {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid #e0e0e0;
  overflow: hidden;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-emoji {
  font-size: 48px;
  text-align: center;
  line-height: 120px;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-actions {
  display: flex;
  gap: 10px;
}

.avatar-btn {
  padding: 8px 16px;
  border: 1px solid #667eea;
  border-radius: 8px;
  background: white;
  color: #667eea;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 14px;
}

.avatar-btn:hover {
  background: #667eea;
  color: white;
}

.avatar-btn.upload {
  position: relative;
  overflow: hidden;
}

/* 表单样式 */
.settings-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.form-group input[type="number"],
.form-group select {
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 16px;
  transition: all 0.3s;
}

.form-group input[type="number"]:focus,
.form-group select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.input-with-unit {
  position: relative;
  display: flex;
  align-items: center;
}

.input-with-unit input {
  flex: 1;
  padding-right: 50px;
}

.input-with-unit .unit {
  position: absolute;
  right: 15px;
  color: #666;
  font-size: 14px;
}

/* 性别选择 */
.gender-options {
  display: flex;
  gap: 20px;
}

.gender-option {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.gender-option input[type="radio"] {
  accent-color: #667eea;
}

.gender-label {
  font-size: 14px;
  color: #333;
}

.error-message {
  font-size: 12px;
  color: #c62828;
  margin-top: 4px;
}

.form-actions {
  margin-top: 10px;
}

.save-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 14px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.save-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.save-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 主题设置样式 */
.theme-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.theme-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 15px;
}

.theme-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 15px;
  border-radius: 20px;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
  border: 3px solid transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.theme-option:hover {
  transform: translateY(-5px) rotate(2deg);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  border-color: #667eea;
}

.theme-option.active {
  border-color: #667eea;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
  transform: scale(1.05);
}

.theme-preview {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.theme-preview::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent);
  transform: rotate(45deg);
  animation: themeShine 3s infinite;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.theme-option:hover .theme-preview::before {
  opacity: 1;
}

.theme-name {
  font-size: 14px;
  font-weight: bold;
  color: #333;
  text-align: center;
}

.theme-emoji {
  font-size: 24px;
  animation: bounce 2s infinite;
}

.theme-description {
  text-align: center;
  padding: 15px;
  background: linear-gradient(135deg, #f8f9ff 0%, #e3f2fd 100%);
  border-radius: 15px;
  border: 2px dashed #667eea;
}

.theme-description p {
  font-size: 14px;
  color: #666;
  margin: 0;
  font-style: italic;
}

@keyframes themeShine {
  0% { transform: translateX(-100%) rotate(45deg); }
  100% { transform: translateX(100%) rotate(45deg); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}
</style>

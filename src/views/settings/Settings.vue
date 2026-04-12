<template>
  <div class="settings-container">
    <div class="settings-header">
      <el-button @click="goBack" icon="ArrowLeft">返回</el-button>
      <h1>系统设置</h1>
    </div>
    
    <div class="settings-content">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="个人设置" name="personal">
          <div class="setting-section">
            <h3>个人信息</h3>
            <el-form :model="userInfo" label-width="100px">
              <el-form-item label="用户名">
                <el-input v-model="userInfo.username" disabled />
              </el-form-item>
              <el-form-item label="昵称">
                <el-input v-model="userInfo.nickname" />
              </el-form-item>
              <el-form-item label="头像">
                <el-upload
                  class="avatar-uploader"
                  action="#"
                  :show-file-list="false"
                  :on-change="handleAvatarChange"
                  :before-upload="beforeAvatarUpload"
                >
                  <img v-if="userInfo.avatar" :src="userInfo.avatar" class="avatar" />
                  <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
                </el-upload>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="updateProfile">保存修改</el-button>
              </el-form-item>
            </el-form>
          </div>
          
          <div class="setting-section">
            <h3>密码设置</h3>
            <el-form :model="passwordForm" label-width="100px">
              <el-form-item label="旧密码">
                <el-input v-model="passwordForm.oldPassword" type="password" />
              </el-form-item>
              <el-form-item label="新密码">
                <el-input v-model="passwordForm.newPassword" type="password" />
              </el-form-item>
              <el-form-item label="确认新密码">
                <el-input v-model="passwordForm.confirmPassword" type="password" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="updatePassword">修改密码</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="学习设置" name="learning">
          <div class="setting-section">
            <h3>背诵设置</h3>
            <el-form :model="learningSettings" label-width="150px">
              <el-form-item label="默认背诵模式">
                <el-select v-model="learningSettings.defaultReciteMode">
                  <el-option label="跟读模式" value="follow" />
                  <el-option label="填空背诵" value="fill" />
                  <el-option label="闯关背诵" value="challenge" />
                  <el-option label="录音背诵" value="record" />
                  <el-option label="默写模式" value="write" />
                </el-select>
              </el-form-item>
              <el-form-item label="每日背诵目标">
                <el-input-number v-model="learningSettings.dailyGoal" :min="1" :max="10" />
                <span class="unit">篇</span>
              </el-form-item>
              <el-form-item label="复习提醒">
                <el-switch v-model="learningSettings.reviewReminder" />
              </el-form-item>
              <el-form-item label="提醒时间">
                <el-time-select
                  v-model="learningSettings.reminderTime"
                  start="08:00"
                  step="00:30"
                  end="22:00"
                />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="updateLearningSettings">保存设置</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="系统设置" name="system">
          <div class="setting-section">
            <h3>界面设置</h3>
            <el-form :model="systemSettings" label-width="150px">
              <el-form-item label="主题模式">
                <el-radio-group v-model="systemSettings.theme">
                  <el-radio label="light">浅色模式</el-radio>
                  <el-radio label="dark">深色模式</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="字体大小">
                <el-select v-model="systemSettings.fontSize">
                  <el-option label="小" value="small" />
                  <el-option label="中" value="medium" />
                  <el-option label="大" value="large" />
                </el-select>
              </el-form-item>
              <el-form-item label="语言">
                <el-select v-model="systemSettings.language">
                  <el-option label="中文" value="zh-CN" />
                  <el-option label="English" value="en-US" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="updateSystemSettings">保存设置</el-button>
              </el-form-item>
            </el-form>
          </div>
          
          <div class="setting-section">
            <h3>数据管理</h3>
            <el-button type="info" @click="exportData">导出数据</el-button>
            <el-button type="warning" @click="clearCache">清除缓存</el-button>
            <el-button type="danger" @click="confirmDeleteAccount">删除账户</el-button>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="关于" name="about">
          <div class="about-section">
            <h3>关于诗小才</h3>
            <p>诗小才是一款专为小学生设计的诗词及文言文学习工具，帮助学生科学计划、快乐背诵、自动复习、能力提升。</p>
            <p>版本：1.0.0</p>
            <p>开发者：诗小才团队</p>
            <p>联系方式：contact@shixiaocai.com</p>
          </div>
          <div class="about-section">
            <h3>使用条款</h3>
            <p>使用本应用即表示您同意我们的使用条款和隐私政策。</p>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { userApi } from '../../services/api'
import { useUserStore } from '../../store'
import { Plus } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const activeTab = ref('personal')

// 个人信息
const userInfo = ref({
  username: 'student123',
  nickname: '小学生',
  avatar: ''
})

// 密码表单
const passwordForm = ref({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

// 学习设置
const learningSettings = ref({
  defaultReciteMode: 'follow',
  dailyGoal: 3,
  reviewReminder: true,
  reminderTime: '19:00'
})

// 系统设置
const systemSettings = ref({
  theme: 'light',
  fontSize: 'medium',
  language: 'zh-CN'
})

const goBack = () => {
  router.push('/')
}

const handleAvatarChange = (file) => {
  // 实际项目中这里会处理头像上传
  userInfo.value.avatar = URL.createObjectURL(file.raw)
}

const beforeAvatarUpload = (file) => {
  const isJPG = file.type === 'image/jpeg' || file.type === 'image/png'
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isJPG) {
    ElMessage.error('只能上传 JPG/PNG 图片!')
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB!')
  }
  return isJPG && isLt2M
}

const updateProfile = async () => {
  try {
    await userApi.updateProfile(userInfo.value)
    ElMessage.success('个人信息更新成功')
  } catch (error) {
    ElMessage.error('个人信息更新失败')
  }
}

const updatePassword = async () => {
  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    ElMessage.error('两次输入的密码不一致')
    return
  }

  try {
    await userApi.updatePassword({
      oldPassword: passwordForm.value.oldPassword,
      newPassword: passwordForm.value.newPassword
    })
    ElMessage.success('密码修改成功')
    passwordForm.value = {
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
    }
  } catch (error) {
    ElMessage.error('密码修改失败')
  }
}

const updateLearningSettings = () => {
  // 实际项目中这里会保存学习设置
  ElMessage.success('学习设置保存成功')
}

const updateSystemSettings = () => {
  // 实际项目中这里会保存系统设置
  ElMessage.success('系统设置保存成功')
}

const exportData = () => {
  // 实际项目中这里会导出用户数据
  ElMessage.success('数据导出成功')
}

const clearCache = () => {
  // 实际项目中这里会清除缓存
  ElMessage.success('缓存清除成功')
}

const confirmDeleteAccount = () => {
  ElMessageBox.confirm('确定要删除账户吗？此操作不可恢复。', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    // 实际项目中这里会删除账户
    ElMessage.success('账户删除成功')
    userStore.logout()
    router.push('/login')
  }).catch(() => {
    ElMessage.info('取消删除')
  })
}

onMounted(() => {
  // 实际项目中这里会获取用户信息和设置
  console.log('加载设置数据')
})
</script>

<style scoped>
.settings-container {
  padding: 20px;
  min-height: 100vh;
}

.settings-header {
  margin-bottom: 30px;
}

.settings-header h1 {
  font-size: 32px;
  margin-bottom: 20px;
  color: #333;
}

.settings-content {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
}

.setting-section {
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.setting-section:last-child {
  border-bottom: none;
}

.setting-section h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #999;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.avatar-uploader-icon:hover {
  border-color: #667eea;
  color: #667eea;
}

.unit {
  margin-left: 10px;
  color: #666;
}

.about-section {
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
}

.about-section:last-child {
  border-bottom: none;
}

.about-section h3 {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.about-section p {
  margin-bottom: 10px;
  color: #666;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .settings-container {
    padding: 10px;
  }
  
  .settings-content {
    padding: 20px;
  }
  
  .setting-section h3 {
    font-size: 16px;
  }
  
  .avatar-uploader .avatar,
  .avatar-uploader-icon {
    width: 120px;
    height: 120px;
    line-height: 120px;
  }
}
</style>
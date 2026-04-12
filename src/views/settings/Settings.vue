<template>
  <div class="settings">
    <div class="settings-header">
      <el-button @click="goBack" icon="ArrowLeft">返回主页</el-button>
      <h1>系统设置</h1>
    </div>

    <div class="settings-content">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="个人信息" name="profile">
          <div class="setting-section">
            <h3>个人信息</h3>
            <el-form :model="userInfo" label-width="100px">
              <el-form-item label="用户名">
                <el-input v-model="userInfo.username"></el-input>
              </el-form-item>
              <el-form-item label="邮箱">
                <el-input v-model="userInfo.email"></el-input>
              </el-form-item>
              <el-form-item label="年级">
                <el-select v-model="userInfo.grade" placeholder="选择年级">
                  <el-option label="一年级" value="1"></el-option>
                  <el-option label="二年级" value="2"></el-option>
                  <el-option label="三年级" value="3"></el-option>
                  <el-option label="四年级" value="4"></el-option>
                  <el-option label="五年级" value="5"></el-option>
                  <el-option label="六年级" value="6"></el-option>
                  <el-option label="七年级" value="7"></el-option>
                  <el-option label="八年级" value="8"></el-option>
                  <el-option label="九年级" value="9"></el-option>
                  <el-option label="高一" value="10"></el-option>
                  <el-option label="高二" value="11"></el-option>
                  <el-option label="高三" value="12"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="saveProfile">保存</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>

        <el-tab-pane label="学习偏好" name="preferences">
          <div class="setting-section">
            <h3>学习偏好</h3>
            <el-form :model="learningPreferences" label-width="150px">
              <el-form-item label="每日学习目标">
                <el-input-number v-model="learningPreferences.dailyGoal" :min="1" :max="10" label="首行文字"></el-input-number>
              </el-form-item>
              <el-form-item label="学习提醒">
                <el-switch v-model="learningPreferences.reminder"></el-switch>
              </el-form-item>
              <el-form-item label="提醒时间">
                <el-time-picker v-model="learningPreferences.reminderTime" format="HH:mm"></el-time-picker>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="savePreferences">保存</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>

        <el-tab-pane label="界面设置" name="interface">
          <div class="setting-section">
            <h3>界面设置</h3>
            <el-form :model="interfaceSettings" label-width="150px">
              <el-form-item label="主题">
                <el-radio-group v-model="interfaceSettings.theme">
                  <el-radio label="light">浅色</el-radio>
                  <el-radio label="dark">深色</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="字体大小">
                <el-slider v-model="interfaceSettings.fontSize" :min="12" :max="20"></el-slider>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="saveInterfaceSettings">保存</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>

        <el-tab-pane label="账号安全" name="security">
          <div class="setting-section">
            <h3>账号安全</h3>
            <el-form label-width="150px">
              <el-form-item label="修改密码">
                <el-button type="primary" @click="changePassword">修改密码</el-button>
              </el-form-item>
              <el-form-item label="绑定邮箱">
                <el-button type="primary" @click="bindEmail">绑定邮箱</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const activeTab = ref('profile')

const userInfo = ref({
  username: '学生',
  email: '',
  grade: '1'
})

const learningPreferences = ref({
  dailyGoal: 3,
  reminder: true,
  reminderTime: new Date(2026, 3, 12, 19, 0)
})

const interfaceSettings = ref({
  theme: 'light',
  fontSize: 14
})

const saveProfile = () => {
  ElMessage.success('个人信息保存成功！')
}

const savePreferences = () => {
  ElMessage.success('学习偏好保存成功！')
}

const saveInterfaceSettings = () => {
  ElMessage.success('界面设置保存成功！')
}

const changePassword = () => {
  ElMessage.info('修改密码功能开发中...')
}

const bindEmail = () => {
  ElMessage.info('绑定邮箱功能开发中...')
}

const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.settings {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
}

.settings-header {
  display: flex;
  align-items: center;
  margin-bottom: 40px;
}

.settings-header h1 {
  margin: 0 0 0 20px;
  font-size: 28px;
  color: #333;
}

.settings-content {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.setting-section {
  margin-top: 20px;
}

.setting-section h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #333;
}

@media (max-width: 768px) {
  .settings-content {
    padding: 20px;
  }
}
</style>
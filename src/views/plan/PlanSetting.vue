<template>
  <div class="plan-setting-container">
    <h1>学习计划设置</h1>
    
    <div class="plan-form">
      <el-form :model="planForm" :rules="rules" ref="planFormRef" label-width="150px">
        <el-form-item label="每日新诗数量" prop="newPoemsPerDay">
          <el-slider v-model="planForm.newPoemsPerDay" :min="1" :max="3" :step="1" :marks="{ 1: '1首', 2: '2首', 3: '3首' }" />
          <div class="slider-value">{{ planForm.newPoemsPerDay }} 首</div>
        </el-form-item>
        
        <el-form-item label="每日复习数量" prop="reviewPerDay">
          <el-slider v-model="planForm.reviewPerDay" :min="1" :max="5" :step="1" :marks="{ 1: '1首', 3: '3首', 5: '5首' }" />
          <div class="slider-value">{{ planForm.reviewPerDay }} 首</div>
        </el-form-item>
        
        <el-form-item label="每日学习时长上限" prop="maxStudyTime">
          <el-slider v-model="planForm.maxStudyTime" :min="5" :max="30" :step="5" :marks="{ 5: '5分钟', 15: '15分钟', 30: '30分钟' }" />
          <div class="slider-value">{{ planForm.maxStudyTime }} 分钟</div>
        </el-form-item>
        
        <el-form-item label="难度偏好" prop="difficulty">
          <el-radio-group v-model="planForm.difficulty">
            <el-radio-button label="easy">简单</el-radio-button>
            <el-radio-button label="normal">正常</el-radio-button>
            <el-radio-button label="hard">挑战</el-radio-button>
          </el-radio-group>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="savePlan" :loading="loading">保存计划</el-button>
        </el-form-item>
      </el-form>
    </div>
    
    <div class="today-tasks" v-if="todayTasks.length > 0">
      <h2>今日任务</h2>
      <el-table :data="todayTasks" style="width: 100%">
        <el-table-column prop="contentType" label="类型" width="100">
          <template #default="scope">
            {{ scope.row.contentType === 'poem' ? '诗词' : '文言文' }}
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="taskType" label="任务类型" width="120">
          <template #default="scope">
            {{ scope.row.taskType === 'new' ? '新诗' : '复习' }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'completed' ? 'success' : 'info'">{{ scope.row.status === 'completed' ? '已完成' : '待完成' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button type="primary" size="small" @click="startTask(scope.row)">
              {{ scope.row.status === 'completed' ? '再次学习' : '开始学习' }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <div class="task-empty" v-else>
      <el-empty description="今日任务为空" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { planApi } from '../../services/api'
import { usePlanStore } from '../../store'
import { ElMessage } from 'element-plus'

const router = useRouter()
const planStore = usePlanStore()
const planFormRef = ref(null)
const loading = ref(false)

const planForm = ref({
  newPoemsPerDay: 1,
  reviewPerDay: 3,
  maxStudyTime: 10,
  difficulty: 'normal'
})

const rules = {
  newPoemsPerDay: [
    { required: true, message: '请设置每日新诗数量', trigger: 'change' }
  ],
  reviewPerDay: [
    { required: true, message: '请设置每日复习数量', trigger: 'change' }
  ],
  maxStudyTime: [
    { required: true, message: '请设置每日学习时长上限', trigger: 'change' }
  ],
  difficulty: [
    { required: true, message: '请选择难度偏好', trigger: 'change' }
  ]
}

const todayTasks = ref([
  {
    id: 1,
    contentId: 1,
    contentType: 'poem',
    title: '静夜思',
    taskType: 'new',
    status: 'pending'
  },
  {
    id: 2,
    contentId: 2,
    contentType: 'poem',
    title: '春晓',
    taskType: 'review',
    status: 'completed'
  }
])

const savePlan = async () => {
  if (!planFormRef.value) return
  
  await planFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        const response = await planApi.updatePlan(planForm.value)
        planStore.setPlan(response.plan)
        ElMessage.success('计划保存成功')
      } catch (error) {
        console.error('保存计划失败:', error)
        ElMessage.error('保存计划失败')
      } finally {
        loading.value = false
      }
    }
  })
}

const startTask = (task) => {
  if (task.contentType === 'poem') {
    router.push(`/content/poem/${task.contentId}`)
  } else {
    router.push(`/content/classical/${task.contentId}`)
  }
}

onMounted(async () => {
  try {
    // 实际项目中这里会调用 API 获取计划和今日任务
    const planResponse = await planApi.getPlan()
    if (planResponse.plan) {
      planForm.value = planResponse.plan
      planStore.setPlan(planResponse.plan)
    }
    
    const tasksResponse = await planApi.getTodayTasks()
    if (tasksResponse.tasks) {
      todayTasks.value = tasksResponse.tasks
      planStore.setTodayTasks(tasksResponse.tasks)
    }
  } catch (error) {
    console.error('获取计划和任务失败:', error)
  }
})
</script>

<style scoped>
.plan-setting-container {
  padding: 20px;
  min-height: 100vh;
}

.plan-setting-container h1 {
  font-size: 32px;
  margin-bottom: 30px;
  color: #333;
}

.plan-form {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 40px;
}

.slider-value {
  margin-top: 10px;
  font-size: 14px;
  color: #666;
  text-align: center;
}

.today-tasks {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.today-tasks h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.task-empty {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 60px 30px;
  margin-bottom: 30px;
  text-align: center;
}

@media (max-width: 768px) {
  .plan-setting-container {
    padding: 10px;
  }
  
  .plan-form,
  .today-tasks,
  .task-empty {
    padding: 20px;
  }
  
  .plan-form .el-form-item__label {
    width: 120px;
  }
}
</style>
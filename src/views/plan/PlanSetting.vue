<template>
  <div class="plan-setting">
    <div class="plan-header">
      <el-button @click="goBack" icon="ArrowLeft">返回主页</el-button>
      <h1>学习计划</h1>
    </div>

    <div class="plan-content">
      <div class="plan-section">
        <h2>我的学习计划</h2>
        <el-form :model="planForm" label-width="150px">
          <el-form-item label="计划名称">
            <el-input v-model="planForm.name"></el-input>
          </el-form-item>
          <el-form-item label="学习目标">
            <el-select v-model="planForm.target" multiple placeholder="选择学习目标">
              <el-option label="学习诗词" value="poem"></el-option>
              <el-option label="学习文言文" value="classical"></el-option>
              <el-option label="完成习题" value="exercise"></el-option>
              <el-option label="参加测试" value="test"></el-option>
              <el-option label="背诵打卡" value="recite"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="计划时长">
            <el-input-number v-model="planForm.duration" :min="1" :max="365" label="天数"></el-input-number>
          </el-form-item>
          <el-form-item label="每日学习时间">
            <el-time-picker v-model="planForm.dailyTime" format="HH:mm"></el-time-picker>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="savePlan">保存计划</el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="plan-list">
        <h2>已创建的计划</h2>
        <el-table :data="plans" style="width: 100%">
          <el-table-column prop="name" label="计划名称"></el-table-column>
          <el-table-column prop="target" label="学习目标">
            <template #default="scope">
              <span v-for="(item, index) in scope.row.target" :key="index" class="target-tag">
                {{ item }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="duration" label="计划时长" width="120">
            <template #default="scope">
              {{ scope.row.duration }}天
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="100">
            <template #default="scope">
              <el-tag type="success" v-if="scope.row.status === 'active'">进行中</el-tag>
              <el-tag type="info" v-else-if="scope.row.status === 'completed'">已完成</el-tag>
              <el-tag type="warning" v-else>未开始</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="150">
            <template #default="scope">
              <el-button size="small" @click="viewPlan(scope.row)">查看</el-button>
              <el-button size="small" type="danger" @click="deletePlan(scope.row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const planForm = ref({
  name: '',
  target: [],
  duration: 30,
  dailyTime: new Date(2026, 3, 12, 30, 0)
})

const plans = ref([
  {
    id: 1,
    name: '每日学习计划',
    target: ['学习诗词', '完成习题'],
    duration: 30,
    status: 'active'
  },
  {
    id: 2,
    name: '假期学习计划',
    target: ['学习诗词', '学习文言文', '背诵打卡'],
    duration: 60,
    status: 'completed'
  }
])

const savePlan = () => {
  if (!planForm.value.name) {
    ElMessage.error('请输入计划名称！')
    return
  }
  if (planForm.value.target.length === 0) {
    ElMessage.error('请选择学习目标！')
    return
  }
  
  plans.value.unshift({
    id: Date.now(),
    name: planForm.value.name,
    target: planForm.value.target,
    duration: planForm.value.duration,
    status: 'inactive'
  })
  
  ElMessage.success('计划保存成功！')
  planForm.value = {
    name: '',
    target: [],
    duration: 30,
    dailyTime: new Date(2026, 3, 12, 30, 0)
  }
}

const viewPlan = (plan) => {
  ElMessage.info('查看计划：' + plan.name)
}

const deletePlan = (id) => {
  plans.value = plans.value.filter(item => item.id !== id)
  ElMessage.success('计划删除成功！')
}

const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.plan-setting {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.plan-header {
  display: flex;
  align-items: center;
  margin-bottom: 40px;
}

.plan-header h1 {
  margin: 0 0 0 20px;
  font-size: 28px;
  color: #333;
}

.plan-content {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.plan-section,
.plan-list {
  margin-bottom: 60px;
}

.plan-section h2,
.plan-list h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
}

.target-tag {
  background: #f0f9eb;
  color: #67c23a;
  padding: 4px 12px;
  border-radius: 10px;
  font-size: 12px;
  margin-right: 8px;
}

@media (max-width: 768px) {
  .plan-content {
    padding: 20px;
  }
}
</style>
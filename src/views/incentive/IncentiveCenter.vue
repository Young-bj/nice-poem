<template>
  <div class="incentive-center">
    <div class="incentive-header">
      <el-button @click="goBack" icon="ArrowLeft">返回主页</el-button>
      <h1>激励中心</h1>
    </div>

    <div class="incentive-content">
      <div class="points-section">
        <h2>我的积分</h2>
        <div class="points-card">
          <div class="points-value">{{ totalPoints }}</div>
          <div class="points-label">总积分</div>
        </div>
        <div class="points-history">
          <h3>积分历史</h3>
          <el-table :data="pointsHistory" style="width: 100%">
            <el-table-column prop="date" label="日期" width="180"></el-table-column>
            <el-table-column prop="event" label="事件"></el-table-column>
            <el-table-column prop="points" label="积分" width="100">
              <template #default="scope">
                <span :class="scope.row.points > 0 ? 'points-gain' : 'points-loss'">
                  {{ scope.row.points > 0 ? '+' + scope.row.points : scope.row.points }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>

      <div class="badges-section">
        <h2>我的徽章</h2>
        <div class="badges-grid">
          <div v-for="badge in badges" :key="badge.id" class="badge-card" :class="{ 'badge-unlocked': badge.unlocked }">
            <div class="badge-icon">{{ badge.icon }}</div>
            <h3>{{ badge.name }}</h3>
            <p>{{ badge.description }}</p>
            <p v-if="!badge.unlocked" class="badge-lock">未解锁</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const totalPoints = ref(1250)

const pointsHistory = ref([
  { date: '2026-04-10', event: '完成习题练习', points: 50 },
  { date: '2026-04-09', event: '背诵打卡', points: 30 },
  { date: '2026-04-08', event: '单元测试优秀', points: 100 },
  { date: '2026-04-07', event: '学习新诗词', points: 20 }
])

const badges = ref([
  {
    id: 1,
    name: '初学者',
    icon: '🌟',
    description: '完成第一次学习',
    unlocked: true
  },
  {
    id: 2,
    name: '坚持者',
    icon: '🏆',
    description: '连续学习7天',
    unlocked: true
  },
  {
    id: 3,
    name: '诗词达人',
    icon: '📚',
    description: '学习100首诗词',
    unlocked: false
  },
  {
    id: 4,
    name: '测试高手',
    icon: '🎯',
    description: '单元测试满分',
    unlocked: false
  }
])

const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.incentive-center {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.incentive-header {
  display: flex;
  align-items: center;
  margin-bottom: 40px;
}

.incentive-header h1 {
  margin: 0 0 0 20px;
  font-size: 28px;
  color: #333;
}

.incentive-content {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.points-section,
.badges-section {
  margin-bottom: 60px;
}

.points-section h2,
.badges-section h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
}

.points-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 40px;
  text-align: center;
  color: white;
  margin-bottom: 30px;
}

.points-value {
  font-size: 48px;
  font-weight: bold;
  margin-bottom: 10px;
}

.points-label {
  font-size: 18px;
}

.points-history h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #333;
}

.points-gain {
  color: #67c23a;
  font-weight: bold;
}

.points-loss {
  color: #f56c6c;
  font-weight: bold;
}

.badges-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
}

.badge-card {
  background: #f5f7fa;
  border-radius: 12px;
  padding: 30px;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
}

.badge-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.badge-unlocked {
  background: white;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.badge-icon {
  font-size: 64px;
  margin-bottom: 20px;
}

.badge-card h3 {
  font-size: 18px;
  margin-bottom: 10px;
  color: #333;
}

.badge-card p {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.badge-lock {
  color: #999;
  font-size: 14px;
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.1);
  padding: 5px 10px;
  border-radius: 10px;
}

@media (max-width: 768px) {
  .incentive-content {
    padding: 20px;
  }
  
  .badges-grid {
    grid-template-columns: 1fr;
  }
}
</style>
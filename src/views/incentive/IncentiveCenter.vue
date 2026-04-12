<template>
  <div class="incentive-container">
    <div class="incentive-header">
      <el-button @click="goBack" icon="ArrowLeft">返回</el-button>
      <h1>激励中心</h1>
    </div>
    
    <div class="incentive-tabs">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="打卡记录" name="checkin">
          <div class="checkin-section">
            <div class="checkin-stats">
              <el-card class="stat-card">
                <div class="stat-item">
                  <div class="stat-value">{{ continuousDays }}</div>
                  <div class="stat-label">连续打卡</div>
                </div>
              </el-card>
              <el-card class="stat-card">
                <div class="stat-item">
                  <div class="stat-value">{{ totalCheckins }}</div>
                  <div class="stat-label">总打卡次数</div>
                </div>
              </el-card>
              <el-card class="stat-card">
                <div class="stat-item">
                  <div class="stat-value">{{ checkinStreakRecord }}</div>
                  <div class="stat-label">最长连续</div>
                </div>
              </el-card>
            </div>
            
            <div class="checkin-calendar">
              <h3>打卡日历</h3>
              <el-calendar v-model="currentDate">
                <template #dateCell="{ date, data }">
                  <div class="calendar-cell" :class="{ 'checked': isChecked(date) }">
                    {{ data.day }}
                  </div>
                </template>
              </el-calendar>
            </div>
            
            <div class="checkin-button">
              <el-button type="primary" size="large" @click="checkin" :disabled="todayChecked">{{ todayChecked ? '今日已打卡' : '立即打卡' }}</el-button>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="勋章系统" name="badge">
          <div class="badge-section">
            <h3>我的勋章</h3>
            <div class="badge-grid">
              <el-card v-for="badge in badges" :key="badge.id" class="badge-card" :class="{ 'unlocked': badge.unlocked }">
                <div class="badge-icon">
                  <el-icon :size="48"><Trophy /></el-icon>
                </div>
                <div class="badge-info">
                  <h4>{{ badge.name }}</h4>
                  <p>{{ badge.description }}</p>
                  <div class="badge-status" v-if="!badge.unlocked">
                    <el-progress :percentage="badge.progress" />
                    <span>{{ badge.condition }}</span>
                  </div>
                  <div class="badge-unlocked" v-else>
                    <el-tag type="success">已解锁</el-tag>
                  </div>
                </div>
              </el-card>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="积分系统" name="point">
          <div class="point-section">
            <div class="point-header">
              <h3>我的积分</h3>
              <div class="point-value">{{ totalPoints }}</div>
            </div>
            
            <div class="point-history">
              <h4>积分历史</h4>
              <el-table :data="pointHistory" style="width: 100%">
                <el-table-column prop="date" label="日期" width="180" />
                <el-table-column prop="points" label="积分" width="100" />
                <el-table-column prop="reason" label="原因" />
              </el-table>
            </div>
            
            <div class="point-exchange">
              <h4>积分兑换</h4>
              <div class="exchange-items">
                <el-card v-for="item in exchangeItems" :key="item.id" class="exchange-item">
                  <div class="item-info">
                    <h5>{{ item.name }}</h5>
                    <p>{{ item.description }}</p>
                  </div>
                  <div class="item-price">
                    <span class="price">{{ item.price }} 积分</span>
                    <el-button type="primary" size="small" @click="exchangeItem(item.id)" :disabled="totalPoints < item.price">兑换</el-button>
                  </div>
                </el-card>
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="成就系统" name="achievement">
          <div class="achievement-section">
            <div class="achievement-header">
              <h3>我的成就</h3>
              <div class="level-info">
                <span class="level">等级 {{ currentLevel }}</span>
                <el-progress :percentage="levelProgress" />
                <span class="next-level">距离下一等级还需 {{ pointsToNextLevel }} 积分</span>
              </div>
            </div>
            
            <div class="achievement-list">
              <el-card v-for="achievement in achievements" :key="achievement.id" class="achievement-card" :class="{ 'completed': achievement.completed }">
                <div class="achievement-info">
                  <h4>{{ achievement.name }}</h4>
                  <p>{{ achievement.description }}</p>
                  <div class="achievement-progress" v-if="!achievement.completed">
                    <el-progress :percentage="achievement.progress" />
                    <span>{{ achievement.current }} / {{ achievement.target }}</span>
                  </div>
                  <div class="achievement-completed" v-else>
                    <el-tag type="success">已完成</el-tag>
                  </div>
                </div>
              </el-card>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { incentiveApi } from '../../services/api'
import { Trophy } from '@element-plus/icons-vue'

const router = useRouter()

const activeTab = ref('checkin')
const currentDate = ref(new Date())

// 模拟数据
const continuousDays = ref(7)
const totalCheckins = ref(24)
const checkinStreakRecord = ref(15)
const todayChecked = ref(false)
const totalPoints = ref(1250)
const currentLevel = ref(5)
const levelProgress = ref(60)
const pointsToNextLevel = ref(750)

const badges = ref([
  {
    id: 1,
    name: '初出茅庐',
    description: '完成首次打卡',
    unlocked: true,
    progress: 100,
    condition: '完成首次打卡'
  },
  {
    id: 2,
    name: '坚持不懈',
    description: '连续打卡7天',
    unlocked: true,
    progress: 100,
    condition: '连续打卡7天'
  },
  {
    id: 3,
    name: '诗词达人',
    description: '背诵10首诗词',
    unlocked: false,
    progress: 60,
    condition: '背诵10首诗词'
  },
  {
    id: 4,
    name: '学霸养成',
    description: '连续打卡30天',
    unlocked: false,
    progress: 23,
    condition: '连续打卡30天'
  }
])

const pointHistory = ref([
  { date: '2026-04-10', points: 50, reason: '每日打卡' },
  { date: '2026-04-09', points: 30, reason: '完成背诵' },
  { date: '2026-04-08', points: 50, reason: '每日打卡' },
  { date: '2026-04-07', points: 20, reason: '完成练习' },
  { date: '2026-04-06', points: 50, reason: '每日打卡' }
])

const exchangeItems = ref([
  { id: 1, name: '头像框', description: '可爱的卡通头像框', price: 200 },
  { id: 2, name: '背景皮肤', description: '精美的背景皮肤', price: 300 },
  { id: 3, name: '书架皮肤', description: '漂亮的书架皮肤', price: 250 },
  { id: 4, name: '称号', description: '特殊的荣誉称号', price: 500 }
])

const achievements = ref([
  {
    id: 1,
    name: '诗童',
    description: '背诵10首诗词',
    completed: true,
    current: 12,
    target: 10
  },
  {
    id: 2,
    name: '诗士',
    description: '背诵30首诗词',
    completed: false,
    current: 12,
    target: 30,
    progress: 40
  },
  {
    id: 3,
    name: '诗侠',
    description: '背诵50首诗词',
    completed: false,
    current: 12,
    target: 50,
    progress: 24
  },
  {
    id: 4,
    name: '诗圣',
    description: '背诵100首诗词',
    completed: false,
    current: 12,
    target: 100,
    progress: 12
  }
])

const goBack = () => {
  router.push('/')
}

const isChecked = (date) => {
  // 模拟打卡日期
  const checkedDates = ['2026-04-04', '2026-04-05', '2026-04-06', '2026-04-07', '2026-04-08', '2026-04-09', '2026-04-10']
  const dateStr = date.toISOString().split('T')[0]
  return checkedDates.includes(dateStr)
}

const checkin = async () => {
  try {
    const response = await incentiveApi.checkin()
    continuousDays.value = response.continuousDays
    totalCheckins.value = response.totalCheckins
    todayChecked.value = true
    console.log('打卡成功')
  } catch (error) {
    console.error('打卡失败:', error)
  }
}

const exchangeItem = (itemId) => {
  // 实际项目中这里会调用 API 进行积分兑换
  console.log('兑换物品:', itemId)
}

onMounted(() => {
  // 实际项目中这里会调用 API 获取激励数据
  console.log('加载激励数据')
})
</script>

<style scoped>
.incentive-container {
  padding: 20px;
  min-height: 100vh;
}

.incentive-header {
  margin-bottom: 30px;
}

.incentive-header h1 {
  font-size: 32px;
  margin-bottom: 20px;
  color: #333;
}

.incentive-tabs {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.checkin-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  text-align: center;
  padding: 20px;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.checkin-calendar {
  margin-bottom: 30px;
}

.checkin-calendar h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #333;
}

.calendar-cell {
  width: 100%;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.calendar-cell.checked {
  background: #667eea;
  color: white;
}

.checkin-button {
  text-align: center;
  margin-top: 20px;
}

.badge-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.badge-card {
  padding: 20px;
  text-align: center;
}

.badge-card.unlocked {
  border: 2px solid #67c23a;
}

.badge-icon {
  margin-bottom: 15px;
  color: #667eea;
}

.badge-info h4 {
  margin-bottom: 10px;
  color: #333;
}

.badge-info p {
  margin-bottom: 15px;
  color: #666;
  font-size: 14px;
}

.badge-status {
  margin-top: 10px;
}

.badge-status span {
  display: block;
  margin-top: 10px;
  font-size: 12px;
  color: #666;
}

.point-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.point-value {
  font-size: 32px;
  font-weight: bold;
  color: #667eea;
}

.point-history {
  margin-bottom: 30px;
}

.point-history h4 {
  margin-bottom: 15px;
  color: #333;
}

.point-exchange h4 {
  margin-bottom: 15px;
  color: #333;
}

.exchange-items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.exchange-item {
  padding: 20px;
}

.item-info h5 {
  margin-bottom: 10px;
  color: #333;
}

.item-info p {
  margin-bottom: 15px;
  color: #666;
  font-size: 14px;
}

.item-price {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 15px;
}

.price {
  font-size: 16px;
  font-weight: bold;
  color: #f56c6c;
}

.achievement-header {
  margin-bottom: 30px;
}

.level-info {
  margin-top: 15px;
}

.level {
  display: block;
  font-size: 18px;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 10px;
}

.next-level {
  display: block;
  font-size: 14px;
  color: #666;
  margin-top: 10px;
}

.achievement-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.achievement-card {
  padding: 20px;
}

.achievement-card.completed {
  border: 2px solid #67c23a;
}

.achievement-info h4 {
  margin-bottom: 10px;
  color: #333;
}

.achievement-info p {
  margin-bottom: 15px;
  color: #666;
  font-size: 14px;
}

.achievement-progress {
  margin-top: 10px;
}

.achievement-progress span {
  display: block;
  margin-top: 10px;
  font-size: 12px;
  color: #666;
  text-align: right;
}

@media (max-width: 768px) {
  .incentive-container {
    padding: 10px;
  }
  
  .incentive-tabs {
    padding: 20px;
  }
  
  .checkin-stats {
    grid-template-columns: 1fr;
  }
  
  .badge-grid,
  .exchange-items,
  .achievement-list {
    grid-template-columns: 1fr;
  }
  
  .point-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>
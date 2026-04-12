<template>
  <div class="report-container">
    <div class="report-header">
      <el-button @click="goBack" icon="ArrowLeft">返回</el-button>
      <h1>学习报告</h1>
    </div>
    
    <div class="report-overview">
      <h2>学习概览</h2>
      <div class="overview-cards">
        <el-card class="overview-card">
          <div class="card-icon">
            <el-icon :size="32"><Reading /></el-icon>
          </div>
          <div class="card-content">
            <div class="card-value">{{ totalPoems }}</div>
            <div class="card-label">总背诵篇目</div>
          </div>
        </el-card>
        <el-card class="overview-card">
          <div class="card-icon">
            <el-icon :size="32"><Check /></el-icon>
          </div>
          <div class="card-content">
            <div class="card-value">{{ completionRate }}%</div>
            <div class="card-label">今日完成率</div>
          </div>
        </el-card>
        <el-card class="overview-card">
          <div class="card-icon">
            <el-icon :size="32"><Calendar /></el-icon>
          </div>
          <div class="card-content">
            <div class="card-value">{{ continuousDays }}</div>
            <div class="card-label">连续打卡天数</div>
          </div>
        </el-card>
        <el-card class="overview-card">
          <div class="card-icon">
            <el-icon :size="32"><Star /></el-icon>
          </div>
          <div class="card-content">
            <div class="card-value">{{ averageScore }}</div>
            <div class="card-label">平均准确率</div>
          </div>
        </el-card>
      </div>
    </div>
    
    <div class="report-charts">
      <h2>学习趋势</h2>
      <div class="charts-grid">
        <el-card class="chart-card">
          <h3>周学习时长</h3>
          <div ref="weekChart" class="chart"></div>
        </el-card>
        <el-card class="chart-card">
          <h3>准确率趋势</h3>
          <div ref="accuracyChart" class="chart"></div>
        </el-card>
        <el-card class="chart-card">
          <h3>背诵进度</h3>
          <div ref="progressChart" class="chart"></div>
        </el-card>
        <el-card class="chart-card">
          <h3>薄弱环节</h3>
          <div ref="weaknessChart" class="chart"></div>
        </el-card>
      </div>
    </div>
    
    <div class="report-details">
      <h2>详细数据</h2>
      <div class="details-tabs">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="周报告" name="week">
            <div class="week-report">
              <el-table :data="weekData" style="width: 100%">
                <el-table-column prop="date" label="日期" width="120" />
                <el-table-column prop="poems" label="背诵篇目" width="100" />
                <el-table-column prop="time" label="学习时长" width="120" />
                <el-table-column prop="accuracy" label="准确率" width="100" />
                <el-table-column prop="checkin" label="打卡" width="80">
                  <template #default="scope">
                    <el-tag :type="scope.row.checkin ? 'success' : 'danger'">{{ scope.row.checkin ? '是' : '否' }}</el-tag>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-tab-pane>
          <el-tab-pane label="月报告" name="month">
            <div class="month-report">
              <el-table :data="monthData" style="width: 100%">
                <el-table-column prop="week" label="周" width="80" />
                <el-table-column prop="poems" label="背诵篇目" width="100" />
                <el-table-column prop="time" label="学习时长" width="120" />
                <el-table-column prop="accuracy" label="准确率" width="100" />
                <el-table-column prop="checkins" label="打卡次数" width="100" />
              </el-table>
            </div>
          </el-tab-pane>
          <el-tab-pane label="薄弱篇目" name="weakness">
            <div class="weakness-report">
              <el-table :data="weaknessData" style="width: 100%">
                <el-table-column prop="title" label="篇目" />
                <el-table-column prop="author" label="作者" width="100" />
                <el-table-column prop="accuracy" label="准确率" width="100" />
                <el-table-column prop="attempts" label="尝试次数" width="100" />
                <el-table-column label="操作" width="120">
                  <template #default="scope">
                    <el-button type="primary" size="small" @click="reviewPoem(scope.row.id)">复习</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { reportApi } from '../../services/api'
import * as echarts from 'echarts'
import { Reading, Check, Calendar, Star } from '@element-plus/icons-vue'

const router = useRouter()
const activeTab = ref('week')

// 图表引用
const weekChart = ref(null)
const accuracyChart = ref(null)
const progressChart = ref(null)
const weaknessChart = ref(null)

// 模拟数据
const totalPoems = ref(24)
const completionRate = ref(60)
const continuousDays = ref(7)
const averageScore = ref(85)

const weekData = ref([
  { date: '2026-04-05', poems: 3, time: '25分钟', accuracy: '80%', checkin: true },
  { date: '2026-04-06', poems: 2, time: '18分钟', accuracy: '85%', checkin: true },
  { date: '2026-04-07', poems: 4, time: '32分钟', accuracy: '90%', checkin: true },
  { date: '2026-04-08', poems: 1, time: '10分钟', accuracy: '75%', checkin: true },
  { date: '2026-04-09', poems: 3, time: '22分钟', accuracy: '88%', checkin: true },
  { date: '2026-04-10', poems: 2, time: '15分钟', accuracy: '92%', checkin: true },
  { date: '2026-04-11', poems: 1, time: '8分钟', accuracy: '85%', checkin: false }
])

const monthData = ref([
  { week: '第1周', poems: 10, time: '80分钟', accuracy: '82%', checkins: 6 },
  { week: '第2周', poems: 14, time: '100分钟', accuracy: '86%', checkins: 7 },
  { week: '第3周', poems: 8, time: '60分钟', accuracy: '80%', checkins: 5 },
  { week: '第4周', poems: 12, time: '90分钟', accuracy: '88%', checkins: 7 }
])

const weaknessData = ref([
  { id: 1, title: '望庐山瀑布', author: '李白', accuracy: '60%', attempts: 3 },
  { id: 2, title: '黄鹤楼送孟浩然之广陵', author: '李白', accuracy: '65%', attempts: 2 },
  { id: 3, title: '凉州词', author: '王之涣', accuracy: '70%', attempts: 2 },
  { id: 4, title: '出塞', author: '王昌龄', accuracy: '75%', attempts: 2 }
])

const goBack = () => {
  router.push('/')
}

const reviewPoem = (poemId) => {
  router.push(`/content/poem/${poemId}`)
}

const initCharts = () => {
  // 周学习时长图表
  if (weekChart.value) {
    const chart = echarts.init(weekChart.value)
    chart.setOption({
      tooltip: {
        trigger: 'axis'
      },
      xAxis: {
        type: 'category',
        data: weekData.value.map(item => item.date)
      },
      yAxis: {
        type: 'value',
        name: '分钟'
      },
      series: [{
        data: weekData.value.map(item => parseInt(item.time.replace('分钟', ''))),
        type: 'bar',
        color: '#667eea'
      }]
    })
  }

  // 准确率趋势图表
  if (accuracyChart.value) {
    const chart = echarts.init(accuracyChart.value)
    chart.setOption({
      tooltip: {
        trigger: 'axis'
      },
      xAxis: {
        type: 'category',
        data: weekData.value.map(item => item.date)
      },
      yAxis: {
        type: 'value',
        name: '准确率 (%)'
      },
      series: [{
        data: weekData.value.map(item => parseInt(item.accuracy.replace('%', ''))),
        type: 'line',
        color: '#67c23a'
      }]
    })
  }

  // 背诵进度图表
  if (progressChart.value) {
    const chart = echarts.init(progressChart.value)
    chart.setOption({
      tooltip: {
        trigger: 'item'
      },
      legend: {
        top: '5%',
        left: 'center'
      },
      series: [{
        name: '背诵进度',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: [
          { value: 24, name: '已背诵' },
          { value: 76, name: '未背诵' }
        ]
      }]
    })
  }

  // 薄弱环节图表
  if (weaknessChart.value) {
    const chart = echarts.init(weaknessChart.value)
    chart.setOption({
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      xAxis: {
        type: 'category',
        data: weaknessData.value.map(item => item.title)
      },
      yAxis: {
        type: 'value',
        name: '准确率 (%)'
      },
      series: [{
        data: weaknessData.value.map(item => parseInt(item.accuracy.replace('%', ''))),
        type: 'bar',
        color: '#f56c6c'
      }]
    })
  }
}

onMounted(async () => {
  try {
    // 实际项目中这里会调用 API 获取学习报告数据
    const response = await reportApi.getOverview()
    if (response) {
      totalPoems.value = response.totalPoems || totalPoems.value
      completionRate.value = response.completionRate || completionRate.value
      continuousDays.value = response.continuousDays || continuousDays.value
      averageScore.value = response.averageScore || averageScore.value
    }
  } catch (error) {
    console.error('获取学习报告失败:', error)
  }

  // 初始化图表
  nextTick(() => {
    initCharts()
  })
})
</script>

<style scoped>
.report-container {
  padding: 20px;
  min-height: 100vh;
}

.report-header {
  margin-bottom: 30px;
}

.report-header h1 {
  font-size: 32px;
  margin-bottom: 20px;
  color: #333;
}

.report-overview {
  margin-bottom: 40px;
}

.report-overview h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.overview-card {
  display: flex;
  align-items: center;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card-icon {
  margin-right: 20px;
  color: #667eea;
}

.card-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.card-label {
  font-size: 14px;
  color: #666;
}

.report-charts {
  margin-bottom: 40px;
}

.report-charts h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
}

.chart-card {
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.chart-card h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #333;
}

.chart {
  width: 100%;
  height: 300px;
}

.report-details {
  margin-bottom: 40px;
}

.report-details h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.details-tabs {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
}

.week-report,
.month-report,
.weakness-report {
  margin-top: 20px;
}

@media (max-width: 768px) {
  .report-container {
    padding: 10px;
  }
  
  .overview-cards {
    grid-template-columns: 1fr;
  }
  
  .charts-grid {
    grid-template-columns: 1fr;
  }
  
  .chart {
    height: 250px;
  }
  
  .details-tabs {
    padding: 20px;
  }
}
</style>
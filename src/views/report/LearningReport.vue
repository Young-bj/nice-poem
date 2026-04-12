<template>
  <div class="learning-report">
    <div class="report-header">
      <el-button @click="goBack" icon="ArrowLeft">返回主页</el-button>
      <h1>学习报告</h1>
    </div>

    <div class="report-content">
      <div class="report-overview">
        <h2>学习概览</h2>
        <div class="overview-cards">
          <div class="overview-card">
            <div class="card-icon">📚</div>
            <div class="card-content">
              <div class="card-value">{{ totalPoems }}</div>
              <div class="card-label">已学习诗词</div>
            </div>
          </div>
          <div class="overview-card">
            <div class="card-icon">✏️</div>
            <div class="card-content">
              <div class="card-value">{{ totalExercises }}</div>
              <div class="card-label">已完成习题</div>
            </div>
          </div>
          <div class="overview-card">
            <div class="card-icon">🎯</div>
            <div class="card-content">
              <div class="card-value">{{ totalTests }}</div>
              <div class="card-label">已完成测试</div>
            </div>
          </div>
          <div class="overview-card">
            <div class="card-icon">🏆</div>
            <div class="card-content">
              <div class="card-value">{{ totalBadges }}</div>
              <div class="card-label">获得徽章</div>
            </div>
          </div>
        </div>
      </div>

      <div class="report-charts">
        <h2>学习进度</h2>
        <div class="chart-container">
          <div id="progressChart" class="chart"></div>
        </div>

        <h2>学习趋势</h2>
        <div class="chart-container">
          <div id="trendChart" class="chart"></div>
        </div>
      </div>

      <div class="report-details">
        <h2>最近学习</h2>
        <el-table :data="recentActivities" style="width: 100%">
          <el-table-column prop="date" label="日期" width="180"></el-table-column>
          <el-table-column prop="activity" label="活动"></el-table-column>
          <el-table-column prop="details" label="详情"></el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'

const router = useRouter()

const totalPoems = ref(15)
const totalExercises = ref(45)
const totalTests = ref(10)
const totalBadges = ref(5)

const recentActivities = ref([
  { date: '2026-04-10', activity: '学习诗词', details: '学习了《静夜思》' },
  { date: '2026-04-09', activity: '完成习题', details: '完成了5道选择题' },
  { date: '2026-04-08', activity: '单元测试', details: '完成了一年级诗词单元测试' },
  { date: '2026-04-07', activity: '背诵打卡', details: '背诵了《望庐山瀑布》' },
  { date: '2026-04-06', activity: '学习文言文', details: '学习了《桃花源记》' }
])

onMounted(() => {
  initProgressChart()
  initTrendChart()
})

const initProgressChart = () => {
  const chartDom = document.getElementById('progressChart')
  if (chartDom) {
    const myChart = echarts.init(chartDom)
    const option = {
      tooltip: {
        trigger: 'item'
      },
      legend: {
        top: '5%',
        left: 'center'
      },
      series: [
        {
          name: '学习进度',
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
            { value: 60, name: '已完成' },
            { value: 40, name: '未完成' }
          ]
        }
      ]
    }
    myChart.setOption(option)
  }
}

const initTrendChart = () => {
  const chartDom = document.getElementById('trendChart')
  if (chartDom) {
    const myChart = echarts.init(chartDom)
    const option = {
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        data: ['学习时长']
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: '学习时长',
          type: 'line',
          stack: 'Total',
          data: [30, 40, 25, 50, 45, 60, 55]
        }
      ]
    }
    myChart.setOption(option)
  }
}

const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.learning-report {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.report-header {
  display: flex;
  align-items: center;
  margin-bottom: 40px;
}

.report-header h1 {
  margin: 0 0 0 20px;
  font-size: 28px;
  color: #333;
}

.report-content {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.report-overview {
  margin-bottom: 60px;
}

.report-overview h2,
.report-charts h2,
.report-details h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.overview-card {
  background: #f5f7fa;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 20px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.overview-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.card-icon {
  font-size: 48px;
}

.card-content {
  flex: 1;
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
  margin-bottom: 60px;
}

.chart-container {
  margin-bottom: 40px;
}

.chart {
  width: 100%;
  height: 400px;
}

.report-details {
  margin-top: 40px;
}

@media (max-width: 768px) {
  .report-content {
    padding: 20px;
  }
  
  .overview-cards {
    grid-template-columns: 1fr;
  }
  
  .chart {
    height: 300px;
  }
}
</style>
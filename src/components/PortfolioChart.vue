<script setup lang="ts">
import { computed } from 'vue'
import { Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { usePortfolioStore } from '../stores/portfolio'

ChartJS.register(ArcElement, Tooltip, Legend)

const portfolioStore = usePortfolioStore()

const chartData = computed(() => {
  const assets = portfolioStore.assets
  
  return {
    labels: assets.map(a => a.coin?.name || 'Unknown'),
    datasets: [
      {
        data: assets.map(a => a.currentValue),
        backgroundColor: [
          '#42d392', // Vue Green
          '#3fb984', // Slightly darker green
          '#64748b', // Slate
          '#35495e', // Vue Navy
          '#475569', // Gray
          '#2dd4bf'  // Teal
        ],
        borderWidth: 0,
        hoverOffset: 10
      }
    ]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        color: '#94a3b8',
        usePointStyle: true,
        padding: 20,
        font: {
          family: 'Outfit'
        }
      }
    },
    tooltip: {
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      padding: 12,
      bodyFont: {
        family: 'Outfit'
      },
      titleFont: {
        family: 'Outfit',
        weight: 'bold' as const
      }
    }
  }
}
</script>

<template>
  <div class="chart-container">
    <Doughnut v-if="portfolioStore.assets.length > 0" :data="chartData" :options="chartOptions" />
    <div v-else class="no-data">
      <p>Add transactions to see distribution</p>
    </div>
  </div>
</template>

<style scoped>
.chart-container {
  height: 300px;
  position: relative;
}

.no-data {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-dim);
  font-size: 0.875rem;
}
</style>

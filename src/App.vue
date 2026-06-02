<script setup>
import ChartComponent from './components/ChartComponent.vue'
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <h1>Arena Charts</h1>
      <p>Custom Chart Package for Vue.js</p>
    </header>

    <main class="charts-grid">
      <div class="chart-section">
        <ChartComponent 
          chartPath="/src/chartDefs/piechart.html" 
          chartId="pie-chart-1"
        />
      </div>

      <div class="chart-section">
        <ChartComponent 
          chartPath="/src/chartDefs/barchart.html" 
          chartId="bar-chart-1"
        />
      </div>

      <div class="chart-section">
        <ChartComponent 
          chartPath="/src/chartDefs/linechart.html" 
          chartId="line-chart-1"
        />
      </div>
    </main>

    <footer class="app-footer">
      <p>Edit the HTML chart definition files in <code>src/chartDefs/</code> to customize your charts!</p>
    </footer>
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 40px 20px;
}

.app-header {
  text-align: center;
  margin-bottom: 50px;
  color: #333;
}

.app-header h1 {
  font-size: 48px;
  font-weight: bold;
  margin: 0 0 10px 0;
}

.app-header p {
  font-size: 18px;
  color: #666;
  margin: 0;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto 50px;
}

.chart-section {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.app-footer {
  text-align: center;
  color: #666;
  font-size: 14px;
  margin-top: 40px;
}

.app-footer code {
  background: rgba(0, 0, 0, 0.1);
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
}

@media (max-width: 768px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }

  .app-header h1 {
    font-size: 32px;
  }
}
</style>

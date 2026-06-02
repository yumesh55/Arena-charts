<template>
  <div class="chart-wrapper">
    <div class="chart-title" v-if="chartData?.title">{{ chartData.title }}</div>
    <div class="chart-description" v-if="chartData?.description">{{ chartData.description }}</div>
    
    <div :id="`chart-container-${chartId}`" class="chart-container">
      <div v-if="loading" class="loading">Loading chart...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      
      <!-- Pie Chart -->
      <div v-if="chartData?.type === 'pie'" class="pie-chart-container">
        <div class="pie-chart" :style="{ background: generatePieGradient() }"></div>
        <div class="pie-legend">
          <div v-for="(item, index) in chartData.data" :key="index" class="legend-item">
            <div class="legend-color" :style="{ backgroundColor: chartData.config?.colors?.[index] || getDefaultColor(index) }"></div>
            <span>{{ item.label }}: {{ item.value }}</span>
          </div>
        </div>
      </div>

      <!-- Bar Chart -->
      <div v-else-if="chartData?.type === 'bar'" class="bar-chart-container">
        <div class="chart-wrapper">
          <div class="bar-chart">
            <div v-for="(item, index) in chartData.data" :key="index" class="bar-item">
              <div 
                class="bar" 
                :style="{ 
                  height: (item.value / maxBarValue * 100) + '%',
                  backgroundColor: chartData.config?.colors?.[index % chartData.config?.colors?.length] || getDefaultColor(index)
                }"
                :title="`${item.label}: ${item.value}`"
              ></div>
              <div class="bar-label">{{ item.label }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Line Chart -->
      <div v-else-if="chartData?.type === 'line'" class="line-chart-container">
        <svg :viewBox="`0 0 ${chartData.data.length * 80} 400`" class="line-chart" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" :stop-color="chartData.config?.lineColor || '#4ECDC4'" stop-opacity="0.4"/>
              <stop offset="100%" :stop-color="chartData.config?.lineColor || '#4ECDC4'" stop-opacity="0"/>
            </linearGradient>
          </defs>
          
          <!-- Grid lines -->
          <g v-if="chartData.config?.showGrid" class="grid">
            <line v-for="i in 5" :key="`grid-${i}`" 
              :x1="0" :y1="i * 80" :x2="chartData.data.length * 80" :y2="i * 80" 
              class="grid-line"/>
          </g>

          <!-- Line and fill -->
          <polyline 
            :points="generateLinePoints()" 
            class="chart-fill"/>
          <polyline 
            :points="generateLinePoints()" 
            class="chart-line"/>

          <!-- Dots -->
          <g v-if="chartData.config?.showDots" class="dots">
            <circle v-for="(item, index) in chartData.data" :key="`dot-${index}`"
              :cx="index * 80 + 40" 
              :cy="350 - (item.value / maxLineValue * 300)"
              r="4"
              class="chart-dot"
              @mouseover="showLineTooltip(item, $event)"
              @mouseleave="hideLineTooltip"/>
          </g>

          <!-- Labels -->
          <g class="labels">
            <text v-for="(item, index) in chartData.data" :key="`label-${index}`"
              :x="index * 80 + 40" 
              y="380"
              text-anchor="middle"
              class="axis-label">{{ item.label }}</text>
          </g>
        </svg>
      </div>
    </div>
  </div>
</template>

<script>
import { loadChartDefinition, injectChartStyles } from '../utils/chartLoader.js';

export default {
  name: 'ChartComponent',
  props: {
    chartPath: {
      type: String,
      required: true
    },
    chartId: {
      type: String,
      default: () => `chart-${Math.random().toString(36).substr(2, 9)}`
    }
  },
  data() {
    return {
      chartData: null,
      loading: true,
      error: null,
      removeStyles: null,
      maxBarValue: 100000,
      maxLineValue: 3000
    };
  },
  async mounted() {
    try {
      this.chartData = await loadChartDefinition(this.chartPath);
      
      if (!this.chartData) {
        this.error = 'Failed to load chart definition';
        return;
      }

      // Calculate max values for scaling
      if (this.chartData.data.length > 0) {
        const values = this.chartData.data.map(item => item.value);
        this.maxBarValue = Math.max(...values) * 1.2;
        this.maxLineValue = Math.max(...values);
      }

      // Inject styles
      if (this.chartData.css) {
        this.removeStyles = this.injectChartStyles(this.chartData.css);
      }

      this.loading = false;
    } catch (err) {
      this.error = err.message;
      console.error('Chart loading error:', err);
    }
  },
  beforeUnmount() {
    if (this.removeStyles) {
      this.removeStyles();
    }
  },
  methods: {
    getDefaultColor(index) {
      const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#95E1D3', '#F38181'];
      return colors[index % colors.length];
    },
    generatePieGradient() {
      if (!this.chartData?.data || !this.chartData?.config?.colors) return '';
      
      const colors = this.chartData.config.colors;
      const total = this.chartData.data.reduce((sum, item) => sum + item.value, 0);
      let gradientString = 'conic-gradient(from 0deg,';
      let currentDeg = 0;

      this.chartData.data.forEach((item, index) => {
        const percentage = (item.value / total) * 360;
        const color = colors[index % colors.length];
        gradientString += `${color} ${currentDeg}deg ${currentDeg + percentage}deg,`;
        currentDeg += percentage;
      });

      return gradientString.slice(0, -1) + ')';
    },
    generateLinePoints() {
      if (!this.chartData?.data) return '';
      
      return this.chartData.data
        .map((item, index) => `${index * 80 + 40},${350 - (item.value / this.maxLineValue * 300)}`)
        .join(' ');
    },
    injectChartStyles(css) {
      const styleElement = document.createElement('style');
      styleElement.id = `chart-style-${this.chartId}`;
      styleElement.textContent = css;
      document.head.appendChild(styleElement);
      
      return () => {
        styleElement.remove();
      };
    },
    showLineTooltip(item, event) {
      // Can be implemented to show tooltips
      console.log('Hover:', item);
    },
    hideLineTooltip() {
      // Tooltip hide logic
    }
  }
};
</script>

<style scoped>
.chart-wrapper {
  width: 100%;
  padding: 20px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.chart-title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 10px;
}

.chart-description {
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
}

.chart-container {
  width: 100%;
  min-height: 350px;
}

.loading, .error {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 350px;
  font-size: 16px;
}

.error {
  color: #e74c3c;
}

.pie-chart-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px;
}

.pie-chart {
  width: 300px;
  height: 300px;
  border-radius: 50%;
  position: relative;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.pie-legend {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
}

.legend-color {
  width: 20px;
  height: 20px;
  border-radius: 3px;
}

.bar-chart-container {
  padding: 20px;
}

.bar-chart {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 300px;
  border-bottom: 2px solid #333;
  padding-bottom: 20px;
}

.bar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.bar {
  width: 100%;
  border-radius: 5px 5px 0 0;
  transition: all 0.3s ease;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.bar:hover {
  filter: brightness(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.bar-label {
  font-size: 12px;
  font-weight: 500;
  color: #333;
}

.line-chart-container {
  padding: 20px;
}

.line-chart {
  width: 100%;
  height: 300px;
}

.chart-line {
  stroke: #4ECDC4;
  stroke-width: 2;
  fill: none;
  filter: drop-shadow(0 2px 4px rgba(78, 205, 196, 0.3));
}

.chart-fill {
  fill: url(#lineGradient);
  opacity: 0.2;
}

.chart-dot {
  fill: #45B7D1;
  stroke: white;
  stroke-width: 2;
  cursor: pointer;
}

.chart-dot:hover {
  filter: drop-shadow(0 0 4px rgba(69, 183, 209, 0.6));
}

.grid-line {
  stroke: #e0e0e0;
  stroke-width: 1;
  stroke-dasharray: 5,5;
}

.axis-label {
  font-size: 12px;
  fill: #666;
}
</style>

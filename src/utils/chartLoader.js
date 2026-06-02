/**
 * Chart Loader Utility
 * Loads and parses HTML-based chart definition files
 */

export async function loadChartDefinition(defPath) {
  try {
    const response = await fetch(defPath);
    const html = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    // Extract chart metadata
    const chartData = {
      type: doc.querySelector('meta[name="chart-type"]')?.getAttribute('content') || 'pie',
      title: doc.querySelector('meta[name="chart-title"]')?.getAttribute('content') || '',
      description: doc.querySelector('meta[name="chart-description"]')?.getAttribute('content') || '',
      css: doc.querySelector('style')?.textContent || '',
      config: {},
      data: []
    };
    
    // Extract configuration
    const configScript = doc.querySelector('script[type="application/json"][id="chart-config"]');
    if (configScript) {
      try {
        chartData.config = JSON.parse(configScript.textContent);
      } catch (e) {
        console.error('Failed to parse chart config:', e);
      }
    }
    
    // Extract data
    const dataScript = doc.querySelector('script[type="application/json"][id="chart-data"]');
    if (dataScript) {
      try {
        chartData.data = JSON.parse(dataScript.textContent);
      } catch (e) {
        console.error('Failed to parse chart data:', e);
      }
    }
    
    return chartData;
  } catch (error) {
    console.error('Failed to load chart definition:', error);
    return null;
  }
}

export function injectChartStyles(css, chartId) {
  const styleElement = document.createElement('style');
  styleElement.id = `chart-style-${chartId}`;
  // Scope styles to chart container
  styleElement.textContent = `#${chartId} { ${css} }`;
  document.head.appendChild(styleElement);
  
  return () => {
    styleElement.remove();
  };
}

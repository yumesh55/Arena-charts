# Arena Charts - Custom Chart Package for Vue.js

## Project Overview

A custom chart package system for Vue.js that allows chart definitions to be stored in separate HTML files with embedded configurations, CSS, and data values. This approach makes chart management and customization easier and more maintainable.

## ✅ Setup Complete

- [x] Create copilot-instructions.md file
- [x] Scaffold Vue.js project structure
- [x] Create custom chart package framework
- [x] Create example chart components (Pie, Bar, Line)
- [x] Install dependencies and compile
- [x] Create and run dev server
- [x] Complete documentation

## Project Structure

### Core Directories

```
src/
  ├── components/
  │   ├── ChartComponent.vue          # Main reusable chart component
  │   └── charts/                     # (Future) Additional chart-specific components
  ├── chartDefs/                      # Chart definition HTML files
  │   ├── piechart.html               # Pie chart with legend
  │   ├── barchart.html               # Vertical bar chart
  │   └── linechart.html              # Line chart with grid
  ├── utils/
  │   └── chartLoader.js              # Chart definition loader
  ├── App.vue                         # Main app showcasing all charts
  └── main.js                         # Entry point
```

## Key Features Implemented

✅ **Separate Chart Definition Files** - Each chart is a standalone HTML file
✅ **Embedded Configuration** - JSON config with colors, animation settings
✅ **Embedded Data** - Chart data in JSON format, easy to edit
✅ **Embedded Styles** - Custom CSS for each chart type
✅ **Chart Loader Utility** - Parses and loads chart definitions
✅ **Vue Components** - Reusable ChartComponent for rendering
✅ **Three Example Charts** - Pie, Bar, and Line charts with full styling
✅ **Responsive Design** - Charts adapt to different screen sizes
✅ **Easy Customization** - Edit chart files to change data, colors, and styles

## Chart Definition Format

Each chart HTML file contains:

1. **Meta Tags** - Chart type, title, description
2. **Styles** - CSS styling for the chart
3. **Config Script** - JSON with colors, animation settings, chart-specific options
4. **Data Script** - JSON array with chart data (label, value, etc.)

## Build & Run Commands

### Development

```bash
npm install      # Install dependencies
npm run dev      # Start development server (Port: 5173)
```

### Production

```bash
npm run build    # Build optimized bundle
npm run preview  # Preview production build
```

## How to Use Charts

### Import in Vue Component

```vue
<script setup>
import ChartComponent from "./components/ChartComponent.vue";
</script>

<template>
  <ChartComponent
    chartPath="/src/chartDefs/piechart.html"
    chartId="pie-chart-1"
  />
</template>
```

### Creating New Charts

1. Create new HTML file in `src/chartDefs/`
2. Add meta tags, styles, config, and data
3. Import ChartComponent and use in your Vue component
4. Update ChartComponent.vue if new chart type needs rendering logic

### Editing Existing Charts

- **Change colors**: Edit `colors` array in chart-config script
- **Change data**: Update data array in chart-data script
- **Change styling**: Modify CSS in style tag
- **Change animation**: Update config properties

## Supported Chart Types

- **pie** - Pie chart with legend and colored segments
- **bar** - Vertical bar chart with labels
- **line** - Line chart with grid, dots, and smooth curves

## Development Server Status

✅ Dev server running on `http://localhost:5173/`
✅ Hot module replacement enabled
✅ Three example charts visible and functional
✅ Real-time updates when editing chart files

## Next Steps / Enhancements

Potential improvements:

- Add more chart types (donut, scatter, area)
- Create chart editing UI
- Add export functionality (PNG, SVG)
- Create chart templates library
- Add animation options panel
- Implement tooltips and interactions
- Add data import from CSV/JSON

## Documentation

📚 See [README.md](../README.md) for:

- Detailed chart definition format
- Step-by-step guide to creating charts
- Troubleshooting tips
- Best practices for chart management

## Technology Stack

- Vue 3 with Composition API
- Vite (build tool and dev server)
- Native DOM manipulation for chart rendering
- SVG for line charts
- CSS for styling

## Notes

- Chart definitions are loaded dynamically at runtime
- Styles are injected into the page when chart loads
- Components are fully responsive and mobile-friendly
- Easy to extend with new chart types

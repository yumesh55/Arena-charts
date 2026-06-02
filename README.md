# Arena Charts - Custom Chart Package for Vue.js

A custom chart package system that allows you to define charts in separate HTML files with embedded configurations, CSS, and data. This approach makes chart management and customization easier and more maintainable.

## Project Structure

```
arena-charts/
├── src/
│   ├── components/
│   │   ├── ChartComponent.vue       # Main chart component
│   │   └── charts/                  # Additional chart-specific components
│   ├── chartDefs/
│   │   ├── piechart.html            # Pie chart definition
│   │   ├── barchart.html            # Bar chart definition
│   │   └── linechart.html           # Line chart definition
│   ├── utils/
│   │   └── chartLoader.js           # Utility to load and parse chart definitions
│   ├── App.vue                      # Main application component
│   └── main.js                      # Entry point
├── public/                          # Static assets
├── package.json
├── vite.config.js
└── index.html
```

## Chart Definition Files (HTML)

Each chart is defined in a separate HTML file located in `src/chartDefs/`. These files contain:

### Structure

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <!-- Chart metadata -->
    <meta name="chart-type" content="pie" />
    <meta name="chart-title" content="Sales Distribution" />
    <meta
      name="chart-description"
      content="Distribution of sales across regions"
    />

    <!-- Embedded CSS styles -->
    <style>
      /* Chart-specific styling */
    </style>
  </head>
  <body>
    <!-- Chart configuration as JSON -->
    <script type="application/json" id="chart-config">
      {
        "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A"],
        "animation": true,
        "animationDuration": 800
      }
    </script>

    <!-- Chart data as JSON -->
    <script type="application/json" id="chart-data">
      [
        { "label": "Region A", "value": 35 },
        { "label": "Region B", "value": 25 }
      ]
    </script>
  </body>
</html>
```

### Key Sections

1. **Meta Tags**
   - `chart-type`: Type of chart (pie, bar, line, etc.)
   - `chart-title`: Display title
   - `chart-description`: Brief description

2. **Styles** (inside `<style>` tag)
   - Define all CSS for the chart
   - Used by the ChartComponent to style the rendered chart

3. **Configuration** (JSON script with id="chart-config")
   - `colors`: Array of color hex codes
   - `animation`: Enable/disable animations
   - `animationDuration`: Duration in milliseconds
   - Other chart-specific settings

4. **Data** (JSON script with id="chart-data")
   - Array of data objects
   - Each object typically has `label` and `value` properties
   - Can include additional properties as needed

## How to Use

### Import and Use in Vue Component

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

### Props

- `chartPath` (String, required): Path to the chart definition HTML file
- `chartId` (String, optional): Unique identifier for the chart instance

## Creating a New Chart

### Step 1: Create Chart Definition File

Create a new file in `src/chartDefs/` (e.g., `donutchart.html`):

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="chart-type" content="donut" />
    <meta name="chart-title" content="My Donut Chart" />
    <meta name="chart-description" content="A custom donut chart" />

    <style id="donut-chart-style">
      .donut-container {
        display: flex;
        justify-content: center;
        padding: 20px;
      }
      /* Add your custom CSS here */
    </style>
  </head>
  <body>
    <script type="application/json" id="chart-config">
      {
        "colors": ["#FF6B6B", "#4ECDC4"],
        "animation": true,
        "animationDuration": 800
      }
    </script>

    <script type="application/json" id="chart-data">
      [
        { "label": "Category A", "value": 100 },
        { "label": "Category B", "value": 75 }
      ]
    </script>
  </body>
</html>
```

### Step 2: Update ChartComponent (if needed)

Add rendering logic in `ChartComponent.vue` to handle your new chart type.

### Step 3: Use in Your App

```vue
<ChartComponent
  chartPath="/src/chartDefs/donutchart.html"
  chartId="donut-chart-1"
/>
```

## Editing Existing Charts

Simply edit the corresponding HTML file in `src/chartDefs/`:

- **Change colors**: Update the `colors` array in the config
- **Change data**: Update the data array with new values
- **Change styling**: Modify the CSS in the `<style>` tag
- **Change animation**: Update `animation` and `animationDuration` in config

All changes are reflected automatically when the component reloads!

## Available Chart Types

Currently supported:

- **pie**: Pie charts with legend
- **bar**: Vertical bar charts
- **line**: Line charts with grid and dots

## Utility Functions

### chartLoader.js

- `loadChartDefinition(defPath)`: Loads and parses a chart definition HTML file
  - Returns: Promise with chart data object
  - Extracts metadata, config, CSS, and data

- `injectChartStyles(css, chartId)`: Injects scoped styles into the page
  - Returns: Cleanup function to remove styles

## Development

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Features

✅ Separate chart definition files for easy management
✅ Embedded CSS for chart-specific styling
✅ Embedded JSON configuration and data
✅ Easy to customize colors, animations, and values
✅ Reusable Vue components
✅ Responsive design
✅ Support for multiple chart types

## Example Use Cases

1. **Dashboard**: Create multiple charts on one dashboard
2. **Reports**: Generate dynamic reports with customizable charts
3. **Analytics**: Display analytics data with interactive charts
4. **Data Visualization**: Create complex data visualizations easily

## Tips for Best Results

1. Keep chart definitions organized by type in `src/chartDefs/`
2. Use consistent naming conventions for chart files
3. Test CSS thoroughly before deploying
4. Validate JSON in config and data sections
5. Use meaningful labels and titles
6. Keep color palettes consistent with your design system

## Troubleshooting

### Chart Not Loading

- Check that the chart path is correct
- Ensure the chart definition file exists
- Check browser console for errors

### Styles Not Applied

- Verify the CSS is inside the `<style>` tag
- Check that class names match in the component and CSS
- Inspect element to debug CSS issues

### Data Not Displaying

- Ensure JSON in chart-data script is valid
- Verify required properties (label, value) are present
- Check that data array is not empty

## License

MIT

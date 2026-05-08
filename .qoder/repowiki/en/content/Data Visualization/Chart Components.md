# Chart Components

<cite>
**Referenced Files in This Document**
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [context.js](file://src/store/context.js)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [index.css](file://src/index.css)
- [package.json](file://package.json)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This document provides a comprehensive guide to the chart components used for ISS speed history visualization and news source distribution analysis. It covers Recharts configuration, custom tooltip creation, responsive container setup, and Framer Motion animations. It also documents configuration options for colors, styling, tooltips, and responsive behavior, along with data transformation patterns, chart customization techniques, and integration with the application’s theme system. Performance considerations for real-time data updates and chart rendering optimization are addressed.

## Project Structure
The chart components are located under the charts directory and are integrated into the Dashboard page. They rely on the global application context for data and leverage Tailwind CSS and CSS variables for theming.

```mermaid
graph TB
subgraph "Charts"
SLC["SpeedLineChart.jsx"]
NPC["NewsPieChart.jsx"]
end
subgraph "State Management"
AC["AppContext.jsx"]
UC["useAppContext.js"]
CTX["context.js"]
end
subgraph "UI Integration"
DASH["Dashboard.jsx"]
LYT["Layout.jsx"]
CSS["index.css"]
end
subgraph "Dependencies"
RECHARTS["Recharts"]
FRAMER["Framer Motion"]
TAILWIND["Tailwind CSS"]
end
DASH --> SLC
DASH --> NPC
SLC --> UC
NPC --> UC
UC --> AC
AC --> CTX
SLC --> CSS
NPC --> CSS
SLC --> RECHARTS
NPC --> RECHARTS
SLC --> FRAMER
NPC --> FRAMER
CSS --> TAILWIND
```

**Diagram sources**
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [context.js](file://src/store/context.js)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [index.css](file://src/index.css)
- [package.json](file://package.json)

**Section sources**
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [context.js](file://src/store/context.js)
- [index.css](file://src/index.css)
- [package.json](file://package.json)

## Core Components
- SpeedLineChart: Renders a Recharts LineChart to visualize ISS speed history readings. It transforms the global speed history array into a format suitable for Recharts, applies a custom tooltip, and wraps the chart in a responsive container with Framer Motion animation.
- NewsPieChart: Renders a Recharts PieChart to show the distribution of news articles by source. It aggregates source counts from global news data, computes percentages, and renders a custom tooltip with percentage breakdown.

Both components:
- Use the global app context via a custom hook to access state.
- Apply theme-aware styling using CSS variables.
- Are responsive and animated using Framer Motion and Recharts’ ResponsiveContainer.
- Provide graceful empty-state messaging when data is unavailable.

**Section sources**
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [index.css](file://src/index.css)

## Architecture Overview
The charts are standalone components that consume data from the global application context. They render Recharts primitives and apply Tailwind utility classes backed by CSS variables for theming. The Dashboard page composes these charts alongside other UI elements.

```mermaid
sequenceDiagram
participant User as "User"
participant Dash as "Dashboard.jsx"
participant Speed as "SpeedLineChart.jsx"
participant News as "NewsPieChart.jsx"
participant Ctx as "AppContext.jsx"
participant CSS as "index.css"
User->>Dash : Render dashboard
Dash->>Speed : Mount component
Dash->>News : Mount component
Speed->>Ctx : useAppContext()
News->>Ctx : useAppContext()
Speed->>CSS : Read CSS variables (--text-*, --border-color)
News->>CSS : Read CSS variables (--text-*, --color-*)
Speed-->>User : Animated Recharts LineChart
News-->>User : Animated Recharts PieChart
```

**Diagram sources**
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [index.css](file://src/index.css)

## Detailed Component Analysis

### SpeedLineChart.jsx
Purpose:
- Visualize ISS speed history over recent readings.
- Provide a custom tooltip with formatted speed values.
- Wrap the chart in a responsive container and animate on mount.

Key Implementation Details:
- Data Transformation:
  - Maps the global speed history array to a Recharts-friendly structure with an index and speed value.
- Recharts Configuration:
  - Uses LineChart, XAxis, YAxis, CartesianGrid, Tooltip, and Line.
  - Applies theme-aware stroke and fill via CSS variables.
- Custom Tooltip:
  - Displays the reading number and speed in km/h with a glass-like tooltip.
- Responsive Container:
  - Wraps the chart in ResponsiveContainer to adapt to container width and maintain fixed height.
- Animation:
  - Uses Framer Motion to animate opacity and vertical position on mount.

```mermaid
flowchart TD
Start(["Mount SpeedLineChart"]) --> GetData["Read issSpeedHistory from context"]
GetData --> Transform["Map to {index, speed}"]
Transform --> HasData{"Has data?"}
HasData --> |No| Empty["Show 'Collecting speed data...' message"]
HasData --> |Yes| Render["Render ResponsiveContainer + LineChart"]
Render --> Axes["Configure XAxis/YAxis with theme colors"]
Axes --> Grid["Add CartesianGrid"]
Grid --> Tooltip["Attach CustomTooltip"]
Tooltip --> Line["Render Line with dot styling"]
Line --> End(["Component Ready"])
Empty --> End
```

**Diagram sources**
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)

**Section sources**
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [index.css](file://src/index.css)

### NewsPieChart.jsx
Purpose:
- Visualize the distribution of news articles by source.
- Compute counts and percentages dynamically from global news data.
- Provide a custom tooltip with source name, article count, and percentage.

Key Implementation Details:
- Data Transformation:
  - Aggregates article sources into a counts map, then converts to an array with name, value, and total for percentage computation.
- Recharts Configuration:
  - Uses PieChart, Pie, Cell, Tooltip.
  - Configures inner and outer radii, padding angle, and dataKey.
- Color Palette:
  - Defines a static color array for Cells to ensure consistent coloring across segments.
- Custom Tooltip:
  - Shows source name, article count, and computed percentage.
- Responsive Container:
  - Wraps the chart in ResponsiveContainer for adaptive sizing.
- Animation:
  - Uses Framer Motion to animate opacity and vertical position on mount.

```mermaid
flowchart TD
Start(["Mount NewsPieChart"]) --> GetNews["Read newsData from context"]
GetNews --> Aggregate["Aggregate source counts"]
Aggregate --> ComputeTotal["Compute total article count"]
ComputeTotal --> BuildData["Build [{name, value, total}]"]
BuildData --> HasData{"Has data?"}
HasData --> |No| Empty["Show 'No news data available' message"]
HasData --> |Yes| Render["Render ResponsiveContainer + PieChart"]
Render --> PieCfg["Configure Pie with radii and padding"]
PieCfg --> Cells["Render Cells with COLORS palette"]
Cells --> Tooltip["Attach CustomTooltip"]
Tooltip --> End(["Component Ready"])
Empty --> End
```

**Diagram sources**
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)

**Section sources**
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [index.css](file://src/index.css)

### Theming and Styling
- CSS Variables:
  - The theme toggles CSS variables for text, borders, backgrounds, and accent colors. Charts consume these variables for strokes, fills, and text colors.
- Tailwind Utilities:
  - The glass utility class provides backdrop blur, border, and shadow effects consistent with the theme.
- Recharts Tooltip:
  - A global Recharts tooltip wrapper class is defined to remove default outlines and align with the glass theme.

**Section sources**
- [index.css](file://src/index.css)

### Responsive Behavior
- ResponsiveContainer:
  - Both charts wrap their Recharts components in ResponsiveContainer with a fixed height to ensure consistent aspect ratios across screen sizes.
- Layout Composition:
  - The Dashboard page arranges charts responsively using CSS grid and column spans, ensuring optimal layout on small and large screens.

**Section sources**
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)

### Integration with Application Context
- Global State:
  - The AppProvider manages issSpeedHistory and newsData arrays, exposing them via the AppContext. Components use useAppContext to read these arrays.
- Data Updates:
  - Speed history is appended with new readings and capped to a fixed length to keep memory usage bounded.
  - News data is stored globally and transformed on-demand for visualization.

```mermaid
classDiagram
class AppProvider {
+theme
+issSpeedHistory
+newsData
+addSpeed(speed)
+setNewsData(data)
+toggleTheme()
}
class useAppContext {
+returns context object
}
class SpeedLineChart {
+reads issSpeedHistory
+renders LineChart
}
class NewsPieChart {
+reads newsData
+renders PieChart
}
AppProvider --> SpeedLineChart : "provides data"
AppProvider --> NewsPieChart : "provides data"
useAppContext --> AppProvider : "consumes"
```

**Diagram sources**
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)

**Section sources**
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)

## Dependency Analysis
- Recharts:
  - Used by both components for chart primitives and responsive containers.
- Framer Motion:
  - Provides lightweight animations for chart containers on mount.
- Tailwind CSS:
  - Supplies utility classes for theming and glass effects.
- Application Context:
  - Provides shared state consumed by both charts.

```mermaid
graph LR
SpeedLineChart["SpeedLineChart.jsx"] --> Recharts["Recharts"]
SpeedLineChart --> Framer["Framer Motion"]
SpeedLineChart --> Tailwind["Tailwind CSS"]
SpeedLineChart --> Context["AppContext"]
NewsPieChart["NewsPieChart.jsx"] --> Recharts
NewsPieChart --> Framer
NewsPieChart --> Tailwind
NewsPieChart --> Context
```

**Diagram sources**
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [package.json](file://package.json)

**Section sources**
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [package.json](file://package.json)

## Performance Considerations
- Data Volume Limits:
  - Speed history is capped to a fixed number of entries to prevent unbounded growth and maintain rendering performance.
- Efficient Transforms:
  - Data transformations are performed once per render; memoization can be considered if computations become expensive.
- Rendering Optimization:
  - Recharts components are mounted conditionally when data is present to avoid unnecessary rendering.
  - ResponsiveContainer ensures efficient redraws on viewport changes.
- Animation Overhead:
  - Framer Motion animations are minimal and triggered only on mount; they do not impact chart rendering performance.
- Theme Switching:
  - CSS variable updates are instantaneous and do not require re-rendering of chart components.

**Section sources**
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)

## Troubleshooting Guide
- Empty States:
  - Both charts display friendly messages when data is unavailable. Verify that the global state is populated before expecting charts to render.
- Tooltip Styling:
  - Ensure the glass utility class and Recharts tooltip wrapper class are applied consistently for a cohesive look.
- Theme Mismatch:
  - Confirm that the theme class is applied to the root element so CSS variables resolve correctly.
- Responsive Issues:
  - Ensure parent containers have defined widths and heights for ResponsiveContainer to compute aspect ratios properly.

**Section sources**
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [index.css](file://src/index.css)

## Conclusion
The chart components demonstrate clean separation of concerns, leveraging Recharts for visualization, Framer Motion for subtle animations, and Tailwind CSS with CSS variables for theming. They integrate seamlessly with the global application context, transform data efficiently, and remain responsive and performant. The modular design allows for easy customization of colors, tooltips, and styling while maintaining consistency with the application’s theme system.
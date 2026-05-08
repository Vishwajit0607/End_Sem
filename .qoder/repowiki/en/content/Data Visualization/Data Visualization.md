# Data Visualization

<cite>
**Referenced Files in This Document**
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [IssMap.jsx](file://src/map/IssMap.jsx)
- [haversine.js](file://src/utils/haversine.js)
- [formatters.js](file://src/utils/formatters.js)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [iss.js](file://src/api/iss.js)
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
This document explains the data visualization subsystem of the ISS Intelligence Dashboard with a focus on:
- Recharts-based charts for ISS speed history and news source distribution
- A Leaflet-based interactive map for ISS tracking
- Geospatial calculations using the Haversine formula for distance and speed
- Chart configuration, data formatting, responsive design, and performance optimizations for real-time updates

## Project Structure
The visualization stack is organized around three primary areas:
- Charts: SpeedLineChart.jsx and NewsPieChart.jsx
- Map: IssMap.jsx
- Utilities: haversine.js for geospatial math and formatters.js for consistent display formatting
- Hooks and state: useIssTracking.js orchestrates live updates, while AppContext.jsx stores shared state

```mermaid
graph TB
subgraph "UI Pages"
D["Dashboard.jsx"]
T["IssTracker.jsx"]
end
subgraph "Charts"
SLC["SpeedLineChart.jsx"]
NPC["NewsPieChart.jsx"]
end
subgraph "Map"
IM["IssMap.jsx"]
end
subgraph "Hooks & State"
UIT["useIssTracking.js"]
UAC["useAppContext.js"]
AC["AppContext.jsx"]
CTX["context.js"]
end
subgraph "Utilities"
HV["haversine.js"]
FM["formatters.js"]
end
subgraph "API"
ISSAPI["iss.js"]
end
D --> T
T --> IM
T --> SLC
T --> NPC
UIT --> ISSAPI
UIT --> HV
UIT --> AC
SLC --> UAC
NPC --> UAC
UAC --> CTX
```

**Diagram sources**
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [NewsPieChart.jsx:1-77](file://src/charts/NewsPieChart.jsx#L1-L77)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)

**Section sources**
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [NewsPieChart.jsx:1-77](file://src/charts/NewsPieChart.jsx#L1-L77)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)

## Core Components
- SpeedLineChart.jsx: Renders ISS speed history as a responsive line chart with a custom tooltip and animated entrance.
- NewsPieChart.jsx: Visualizes news source distribution as a pie chart with custom tooltips and color-coded segments.
- IssMap.jsx: Interactive Leaflet map showing ISS current position, orbital path, and animated camera pan.
- haversine.js: Provides distance calculation and speed computation for real-time updates.
- useIssTracking.js: Orchestrates periodic updates, computes speed deltas, and updates global state.
- AppContext.jsx: Global state for ISS positions, speed history, and news data.

**Section sources**
- [SpeedLineChart.jsx:28-82](file://src/charts/SpeedLineChart.jsx#L28-L82)
- [NewsPieChart.jsx:22-77](file://src/charts/NewsPieChart.jsx#L22-L77)
- [IssMap.jsx:33-67](file://src/map/IssMap.jsx#L33-L67)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [useIssTracking.js:7-80](file://src/hooks/useIssTracking.js#L7-L80)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)

## Architecture Overview
The system follows a unidirectional data flow:
- useIssTracking periodically fetches ISS coordinates via iss.js, computes speed using haversine.js, and pushes updates to AppContext.
- SpeedLineChart and NewsPieChart subscribe to AppContext to render charts.
- IssTracker composes the map and stats, delegating live updates to useIssTracking.

```mermaid
sequenceDiagram
participant Timer as "useIssTracking.js"
participant API as "iss.js"
participant Geo as "haversine.js"
participant Ctx as "AppContext.jsx"
participant Speed as "SpeedLineChart.jsx"
participant Map as "IssMap.jsx"
Timer->>API : "fetchIssLocation()"
API-->>Timer : "{ lat, lon }"
Timer->>Geo : "haversine(prev, curr)"
Geo-->>Timer : "distance km"
Timer->>Ctx : "addIssPosition({lat,lon,...})"
Timer->>Ctx : "addSpeed(speed km/h)"
Ctx-->>Speed : "issSpeedHistory"
Ctx-->>Map : "issCurrent, issPositions"
```

**Diagram sources**
- [useIssTracking.js:22-52](file://src/hooks/useIssTracking.js#L22-L52)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)
- [SpeedLineChart.jsx:29](file://src/charts/SpeedLineChart.jsx#L29)
- [IssMap.jsx:33](file://src/map/IssMap.jsx#L33)

## Detailed Component Analysis

### SpeedLineChart.jsx
- Purpose: Visualize ISS instantaneous speed over recent readings.
- Data source: issSpeedHistory from AppContext.
- Transformation: Converts array entries to { index, speed } for Recharts.
- Configuration highlights:
  - Responsive container for adaptive sizing
  - Monotone line with custom dot styling
  - Custom tooltip displaying speed in km/h
  - Animated entrance using Framer Motion
- Formatting: Speed values are formatted to one decimal place in the tooltip.
- Empty state: Displays a placeholder message when no data is present.

```mermaid
flowchart TD
Start(["Render SpeedLineChart"]) --> GetData["Read issSpeedHistory from context"]
GetData --> Transform["Map to {index,speed}"]
Transform --> HasData{"Has data?"}
HasData --> |No| Empty["Show 'Collecting speed data...'"]
HasData --> |Yes| Chart["Render Recharts LineChart<br/>with custom tooltip"]
Chart --> End(["Done"])
Empty --> End
```

**Diagram sources**
- [SpeedLineChart.jsx:29-78](file://src/charts/SpeedLineChart.jsx#L29-L78)
- [AppContext.jsx:7-8](file://src/store/AppContext.jsx#L7-L8)

**Section sources**
- [SpeedLineChart.jsx:14-26](file://src/charts/SpeedLineChart.jsx#L14-L26)
- [SpeedLineChart.jsx:31-34](file://src/charts/SpeedLineChart.jsx#L31-L34)
- [SpeedLineChart.jsx:54-78](file://src/charts/SpeedLineChart.jsx#L54-L78)
- [formatters.js:23-26](file://src/utils/formatters.js#L23-L26)

### NewsPieChart.jsx
- Purpose: Show distribution of news articles by source.
- Data source: newsData from AppContext.
- Computation: Aggregates counts per source, computes percentages, and builds Recharts data.
- Configuration highlights:
  - Pie chart with inner/outer radii and spacing
  - Color palette applied cyclically
  - Custom tooltip with source name, article count, and percentage
  - Responsive container
- Empty state: Displays a placeholder when no news data exists.

```mermaid
flowchart TD
Start(["Render NewsPieChart"]) --> GetNews["Read newsData from context"]
GetNews --> Aggregate["Count articles per source"]
Aggregate --> Build["Build [{name,value,total}]"]
Build --> HasData{"Has data?"}
HasData --> |No| Empty["Show 'No news data available'"]
HasData --> |Yes| Pie["Render Recharts PieChart<br/>with cells and tooltip"]
Pie --> End(["Done"])
Empty --> End
```

**Diagram sources**
- [NewsPieChart.jsx:22-77](file://src/charts/NewsPieChart.jsx#L22-L77)
- [AppContext.jsx:12](file://src/store/AppContext.jsx#L12)

**Section sources**
- [NewsPieChart.jsx:25-36](file://src/charts/NewsPieChart.jsx#L25-L36)
- [NewsPieChart.jsx:57-70](file://src/charts/NewsPieChart.jsx#L57-L70)

### IssMap.jsx
- Purpose: Render an interactive map centered on the ISS, show the current position marker, and draw the orbital path.
- Features:
  - Custom ISS marker icon with styled SVG
  - Smooth camera pan to current position
  - Dark-themed base layer from CARTO
  - Polyline path connecting recent positions
- Props:
  - current: latest ISS coordinates
  - positions: recent coordinate history for the orbital trail

```mermaid
classDiagram
class IssMap {
+prop current
+prop positions
+render()
}
class MapController {
+prop center
+useEffect()
}
IssMap --> MapController : "uses"
```

**Diagram sources**
- [IssMap.jsx:33-67](file://src/map/IssMap.jsx#L33-L67)
- [IssMap.jsx:23-31](file://src/map/IssMap.jsx#L23-L31)

**Section sources**
- [IssMap.jsx:6-21](file://src/map/IssMap.jsx#L6-L21)
- [IssMap.jsx:23-31](file://src/map/IssMap.jsx#L23-L31)
- [IssMap.jsx:33-67](file://src/map/IssMap.jsx#L33-L67)

### Geospatial Calculations (haversine.js)
- haversine: Computes great-circle distance between two WGS84 coordinates in kilometers.
- calculateSpeed: Converts distance and elapsed time into km/h, guarding against zero/negative time.
- Used by useIssTracking to compute instantaneous speed between successive ISS positions.

```mermaid
flowchart TD
A["Previous Position (lat1,lon1)"] --> H["haversine(lat1,lon1,lat2,lon2)"]
B["Current Position (lat2,lon2)"] --> H
H --> D["Distance (km)"]
D --> T["Elapsed time (seconds)"]
T --> S["calculateSpeed(distance,time) -> km/h"]
S --> Ctx["Add speed to issSpeedHistory"]
```

**Diagram sources**
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [useIssTracking.js:32-42](file://src/hooks/useIssTracking.js#L32-L42)

**Section sources**
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [useIssTracking.js:32-42](file://src/hooks/useIssTracking.js#L32-L42)

### Data Flow and State Management
- AppProvider maintains:
  - issPositions: recent coordinate history (bounded length)
  - issSpeedHistory: recent speed readings (bounded length)
  - issCurrent and issLastUpdated
  - newsData
- useIssTracking:
  - Fetches coordinates
  - Computes speed using haversine.js
  - Updates state via addIssPosition and addSpeed
  - Exposes currentSpeed, positions, and lastUpdated to UI
- SpeedLineChart and NewsPieChart read from AppContext via useAppContext.

```mermaid
sequenceDiagram
participant Hook as "useIssTracking.js"
participant Store as "AppContext.jsx"
participant Speed as "SpeedLineChart.jsx"
participant News as "NewsPieChart.jsx"
Hook->>Store : "addIssPosition({lat,lon,...})"
Hook->>Store : "addSpeed(speed)"
Store-->>Speed : "issSpeedHistory"
Store-->>News : "newsData"
```

**Diagram sources**
- [AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)
- [useIssTracking.js:44-52](file://src/hooks/useIssTracking.js#L44-L52)
- [SpeedLineChart.jsx:29](file://src/charts/SpeedLineChart.jsx#L29)
- [NewsPieChart.jsx:23](file://src/charts/NewsPieChart.jsx#L23)

**Section sources**
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [useIssTracking.js:7-80](file://src/hooks/useIssTracking.js#L7-L80)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)

## Dependency Analysis
External libraries and their roles:
- recharts: Line and Pie chart rendering
- react-leaflet: Interactive map and markers
- leaflet: Base mapping engine
- date-fns: Date/time formatting helpers
- framer-motion: Animations
- axios: HTTP requests to ISS API
- lucide-react: Icons
- react-hot-toast: Toast notifications

```mermaid
graph LR
Pkg["package.json"] --> RC["recharts"]
Pkg --> RL["react-leaflet"]
Pkg --> L["leaflet"]
Pkg --> DF["date-fns"]
Pkg --> FM["framer-motion"]
Pkg --> AX["axios"]
Pkg --> LC["lucide-react"]
Pkg --> RHT["react-hot-toast"]
```

**Diagram sources**
- [package.json:12-25](file://package.json#L12-L25)

**Section sources**
- [package.json:12-25](file://package.json#L12-L25)

## Performance Considerations
- Data windowing:
  - Position history capped to a fixed number of entries to limit memory and rendering cost.
  - Speed history capped similarly to keep chart responsive.
- Real-time update cadence:
  - Automatic refresh every 15 seconds; manual refresh disabled during loading.
- Rendering optimizations:
  - Recharts containers are responsive; avoid unnecessary re-renders by passing stable data shapes.
  - Leaflet map uses controlled center updates via a dedicated controller component.
- Network resilience:
  - Fallback to simulated ISS data when the external API fails, ensuring continuous operation.
- Formatting:
  - Precomputed formatted values reduce repeated computations in UI.

Practical tips:
- Prefer memoization for derived datasets (already handled implicitly via state updates).
- Debounce or throttle frequent UI interactions if extending the dashboard.
- Consider virtualization for very long histories if needed.

**Section sources**
- [AppContext.jsx:22-26](file://src/store/AppContext.jsx#L22-L26)
- [AppContext.jsx:30-34](file://src/store/AppContext.jsx#L30-L34)
- [useIssTracking.js:54-61](file://src/hooks/useIssTracking.js#L54-L61)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)

## Troubleshooting Guide
Common issues and resolutions:
- No speed data displayed:
  - Ensure at least two positions exist so the first speed delta can be computed.
  - Verify that addSpeed is being called after a valid previous position.
- Empty pie chart:
  - Confirm newsData contains entries with source.name populated.
- Map not updating:
  - Check that current and positions props are passed to IssMap and that center updates occur.
- API failures:
  - The ISS API call falls back to simulated data; confirm fallback is functioning when network errors occur.
- Toast errors:
  - useIssTracking triggers a toast on fetch failure; inspect browser console for underlying error messages.

Operational checks:
- Confirm AppProvider wraps the app so hooks can access context.
- Validate that Recharts and react-leaflet dependencies are installed and up to date.

**Section sources**
- [useIssTracking.js:46-52](file://src/hooks/useIssTracking.js#L46-L52)
- [NewsPieChart.jsx:25-36](file://src/charts/NewsPieChart.jsx#L25-L36)
- [IssMap.jsx:33-67](file://src/map/IssMap.jsx#L33-L67)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)

## Conclusion
The ISS Intelligence Dashboard integrates Recharts and Leaflet to deliver real-time, responsive visualizations:
- SpeedLineChart and NewsPieChart provide clear insights from structured state.
- IssMap offers immersive, animated tracking with a custom marker and orbital path.
- haversine.js ensures accurate geospatial computations for speed estimation.
- useIssTracking and AppContext maintain a clean separation of concerns, enabling scalable enhancements and robust error handling.
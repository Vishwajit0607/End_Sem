# ISS Tracking System

<cite>
**Referenced Files in This Document**
- [README.md](file://README.md)
- [package.json](file://package.json)
- [src/main.jsx](file://src/main.jsx)
- [src/App.jsx](file://src/App.jsx)
- [src/components/Layout.jsx](file://src/components/Layout.jsx)
- [src/components/Navbar.jsx](file://src/components/Navbar.jsx)
- [src/pages/Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [src/components/IssTracker.jsx](file://src/components/IssTracker.jsx)
- [src/hooks/useIssTracking.js](file://src/hooks/useIssTracking.js)
- [src/api/iss.js](file://src/api/iss.js)
- [src/map/IssMap.jsx](file://src/map/IssMap.jsx)
- [src/utils/haversine.js](file://src/utils/haversine.js)
- [src/utils/formatters.js](file://src/utils/formatters.js)
- [src/store/AppContext.jsx](file://src/store/AppContext.jsx)
- [src/store/context.js](file://src/store/context.js)
- [src/data/fallback.js](file://src/data/fallback.js)
- [src/charts/SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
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
10. [Appendices](#appendices)

## Introduction
This document explains the ISS Tracking System, focusing on real-time position tracking via the Open Notify ISS API, coordinate calculations using the Haversine formula, orbital mechanics approximations, and the interactive world map built with Leaflet. It documents speed calculation algorithms, historical position storage, performance metrics, error handling strategies, loading states, and user interface components. Examples of API integration patterns and real-time update mechanisms are included to help developers extend or maintain the system.

## Project Structure
The application follows a modular React architecture with clear separation of concerns:
- API layer: centralized fetching and fallback logic
- Hooks: reusable logic for tracking and state updates
- Store: global state management for ISS data and UI state
- UI components: tracker widget, map, charts, and layout
- Utilities: math and formatting helpers
- Pages: dashboard composition

```mermaid
graph TB
subgraph "Entry Point"
MAIN["main.jsx"]
APP["App.jsx"]
end
subgraph "Layout"
LAYOUT["Layout.jsx"]
NAV["Navbar.jsx"]
end
subgraph "Pages"
DASH["Dashboard.jsx"]
end
subgraph "Components"
TRACKER["IssTracker.jsx"]
end
subgraph "Hooks"
USE_ISS["useIssTracking.js"]
end
subgraph "API"
ISS_API["iss.js"]
FALLBACK["fallback.js"]
end
subgraph "Store"
CTX["AppContext.jsx"]
CTX_DEF["context.js"]
end
subgraph "Map"
MAP["IssMap.jsx"]
end
subgraph "Utils"
HAV["haversine.js"]
FMT["formatters.js"]
end
subgraph "Charts"
SPEED_CHART["SpeedLineChart.jsx"]
end
MAIN --> APP
APP --> LAYOUT
LAYOUT --> NAV
LAYOUT --> DASH
DASH --> TRACKER
TRACKER --> USE_ISS
USE_ISS --> ISS_API
ISS_API --> FALLBACK
USE_ISS --> CTX
TRACKER --> MAP
MAP --> HAV
TRACKER --> FMT
CTX --> SPEED_CHART
```

**Diagram sources**
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx](file://src/App.jsx)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/components/Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/components/IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/store/context.js:1-4](file://src/store/context.js#L1-L4)
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [src/utils/haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [src/utils/formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)

**Section sources**
- [README.md:1-96](file://README.md#L1-L96)
- [package.json:1-39](file://package.json#L1-L39)
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx](file://src/App.jsx)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/components/Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/components/IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/store/context.js:1-4](file://src/store/context.js#L1-L4)
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [src/utils/haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [src/utils/formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)

## Core Components
- ISS Tracker Widget: displays live coordinates, speed, last updated time, and triggers manual refresh. Renders the interactive map and shows simulated mode indicator when API fails.
- ISS Tracking Hook: orchestrates periodic polling, calculates instantaneous speed using Haversine distance and time delta, manages loading/error states, and updates global store.
- API Layer: fetches from Open Notify ISS API with a timeout and falls back to simulated data when unavailable.
- Global Store: maintains current ISS position, recent position history, speed readings, and last updated timestamps.
- Interactive Map: renders a Leaflet map with a custom ISS marker icon, animated camera pan to current position, and a dashed orbital path visualization.
- Speed Chart: Recharts-based line chart displaying ISS speed history with tooltips and responsive sizing.
- Formatters and Math Utilities: convert coordinates and speeds to readable formats and compute distances and speeds.

**Section sources**
- [src/components/IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [src/utils/haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [src/utils/formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

## Architecture Overview
The system uses a unidirectional data flow:
- The tracker component requests data via a custom hook.
- The hook fetches from the ISS API and computes speed deltas.
- Results are stored in the global context and consumed by the map and charts.
- The map animates to the current position and draws a path from historical positions.

```mermaid
sequenceDiagram
participant UI as "IssTracker.jsx"
participant Hook as "useIssTracking.js"
participant API as "iss.js"
participant Fallback as "fallback.js"
participant Store as "AppContext.jsx"
participant Map as "IssMap.jsx"
UI->>Hook : "trigger refresh()"
Hook->>API : "fetchIssLocation()"
alt "API success"
API-->>Hook : "{ data, fallback : false }"
else "API failure"
API-->>Hook : "{ data : simulated, fallback : true }"
Hook->>Fallback : "getSimulatedIssPosition()"
Fallback-->>Hook : "simulated data"
end
Hook->>Store : "addIssPosition(current)"
Hook->>Store : "addSpeed(instantaneous)"
Store-->>UI : "current, positions, speedHistory"
UI->>Map : "pass current and positions"
Map-->>UI : "render map with marker and path"
```

**Diagram sources**
- [src/components/IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)

## Detailed Component Analysis

### Real-Time Position Tracking and Polling
- Polling Interval: The tracker initiates a refresh cycle every 15 seconds using a timer established on mount.
- Data Fetching: The hook calls the ISS API endpoint with a timeout and switches to simulated data on failure.
- Position Storage: Each fetched position is pushed to the global store, capped at a fixed window size to control memory usage.
- Speed Calculation: Instantaneous speed is computed using the Haversine distance between the previous and current positions divided by the elapsed time in seconds, converted to km/h.

```mermaid
flowchart TD
Start(["Hook mounted"]) --> FirstFetch["Call fetchIssLocation()"]
FirstFetch --> APICheck{"API response ok?"}
APICheck --> |Yes| Parse["Parse lat/lon and timestamp"]
APICheck --> |No| Simulate["Use simulated position"]
Parse --> ComputeDist["Compute Haversine distance"]
Simulate --> ComputeDist
ComputeDist --> DeltaT["Delta time in seconds"]
DeltaT --> SpeedCalc["Speed = distance / delta_t * 3600"]
SpeedCalc --> StorePos["Store current position"]
StorePos --> StoreSpeed["Store speed reading"]
StoreSpeed --> Schedule["Schedule next poll in 15s"]
Schedule --> FirstFetch
```

**Diagram sources**
- [src/hooks/useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [src/api/iss.js:6-14](file://src/api/iss.js#L6-L14)
- [src/utils/haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [src/store/AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)

**Section sources**
- [src/hooks/useIssTracking.js:61-67](file://src/hooks/useIssTracking.js#L61-L67)
- [src/hooks/useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [src/api/iss.js:6-14](file://src/api/iss.js#L6-L14)
- [src/utils/haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [src/store/AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)

### Interactive World Map with Leaflet
- Map Container: Configured with a tile layer and centered on the current ISS position with smooth pan animation.
- ISS Marker: A custom styled marker icon representing the ISS, with a pulsating red glow effect.
- Path Visualization: A dashed blue polyline connects recent positions to visualize the orbital track.
- Auto-Pan: The map controller smoothly pans to the current position on each update.

```mermaid
classDiagram
class IssMap {
+props current
+props positions
+render()
}
class MapContainer {
+center
+zoom
+scrollWheelZoom
}
class TileLayer {
+attribution
+url
}
class Marker {
+position
+icon
}
class Polyline {
+positions
+color
+weight
+opacity
+dashArray
}
class MapController {
+center
+useMap()
}
IssMap --> MapContainer : "contains"
MapContainer --> TileLayer : "renders"
MapContainer --> Marker : "renders"
MapContainer --> Polyline : "renders"
IssMap --> MapController : "controls pan"
```

**Diagram sources**
- [src/map/IssMap.jsx:33-66](file://src/map/IssMap.jsx#L33-L66)

**Section sources**
- [src/map/IssMap.jsx:33-66](file://src/map/IssMap.jsx#L33-L66)

### Speed Calculation Using Haversine Formula
- Distance: The Haversine formula computes the great-circle distance between two latitude/longitude pairs on Earth.
- Speed: Instantaneous speed is derived by dividing the distance by the time delta in seconds and converting to km/h.
- Edge Cases: If time delta is zero or negative, speed is treated as zero to avoid division errors.

```mermaid
flowchart TD
A["Two positions (lat1,lon1), (lat2,lon2)"] --> B["Compute Δlat and Δlon in radians"]
B --> C["Apply Haversine components a and c"]
C --> D["Distance = R * c"]
D --> E["Δt = (t2 - t1) in seconds"]
E --> F{"Δt > 0?"}
F --> |No| G["Speed = 0"]
F --> |Yes| H["Speed = (Distance / Δt) * 3600"]
G --> I["Return km/h"]
H --> I
```

**Diagram sources**
- [src/utils/haversine.js:9-31](file://src/utils/haversine.js#L9-L31)

**Section sources**
- [src/utils/haversine.js:9-31](file://src/utils/haversine.js#L9-L31)

### Historical Position Storage and Performance Metrics
- Position Window: The store appends each new position and prunes older entries beyond a fixed limit to cap memory usage.
- Speed History: Up to a fixed number of speed readings are retained, enabling trend visualization.
- Last Updated: A timestamp tracks the most recent update for display and diagnostics.
- Metrics: The tracker exposes total tracked positions and auto-update cadence for user awareness.

```mermaid
flowchart TD
NewPos["New position"] --> Append["Append to positions"]
Append --> Cap{"Length > max?"}
Cap --> |Yes| Shift["Remove oldest position"]
Cap --> |No| Keep["Keep current window"]
NewSpeed["New speed reading"] --> AppendSpeed["Append to speedHistory"]
AppendSpeed --> CapSpeed{"Length > max?"}
CapSpeed --> |Yes| ShiftSpeed["Remove oldest speed"]
CapSpeed --> |No| KeepSpeed["Keep current window"]
```

**Diagram sources**
- [src/store/AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)

**Section sources**
- [src/store/AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)
- [src/components/IssTracker.jsx:64-67](file://src/components/IssTracker.jsx#L64-L67)

### Error Handling Strategies and Loading States
- API Timeout: Requests to the ISS API use a timeout to prevent hanging network calls.
- Fallback Mechanism: On failure, the system uses simulated ISS positions to keep the UI responsive.
- User Feedback: Toast notifications inform users when simulated data is in use.
- Loading States: The tracker disables the refresh button and shows an animated spinner during fetches.
- Error Propagation: Errors are caught, displayed via toast, and surfaced to the UI for visibility.

```mermaid
sequenceDiagram
participant UI as "IssTracker.jsx"
participant Hook as "useIssTracking.js"
participant API as "iss.js"
participant Toast as "react-hot-toast"
UI->>Hook : "onClick refresh"
Hook->>Hook : "setLoading(true)"
Hook->>API : "fetchIssLocation()"
alt "Success"
API-->>Hook : "data"
Hook->>Hook : "setError(null)"
Hook->>Toast : "clear"
else "Failure"
API-->>Hook : "error"
Hook->>Toast : "show error"
Hook->>Hook : "setError(message)"
Hook->>API : "fallback simulation"
end
Hook->>Hook : "setLoading(false)"
```

**Diagram sources**
- [src/hooks/useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [src/api/iss.js:6-14](file://src/api/iss.js#L6-L14)

**Section sources**
- [src/hooks/useIssTracking.js:17-19](file://src/hooks/useIssTracking.js#L17-L19)
- [src/hooks/useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [src/api/iss.js:6-14](file://src/api/iss.js#L6-L14)

### User Interface Components and Real-Time Updates
- Tracker Widget: Displays latitude, longitude, speed, and last updated time; includes a refresh button and simulated mode indicator.
- Map Rendering: Shows the ISS marker and orbital path; auto-centers on the current position.
- Charts: Visualizes speed history with tooltips and responsive container sizing.
- Navigation and Layout: Provides theme toggle, navigation links, and a toast container for notifications.

```mermaid
graph LR
Tracker["IssTracker.jsx"] --> Stats["Stats Grid"]
Tracker --> Map["IssMap.jsx"]
Tracker --> Refresh["Refresh Button"]
Map --> Marker["ISS Marker"]
Map --> Path["Dashed Path"]
Charts["SpeedLineChart.jsx"] --> SpeedData["issSpeedHistory"]
```

**Diagram sources**
- [src/components/IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [src/map/IssMap.jsx:33-66](file://src/map/IssMap.jsx#L33-L66)
- [src/charts/SpeedLineChart.jsx:28-81](file://src/charts/SpeedLineChart.jsx#L28-L81)

**Section sources**
- [src/components/IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [src/map/IssMap.jsx:33-66](file://src/map/IssMap.jsx#L33-L66)
- [src/charts/SpeedLineChart.jsx:28-81](file://src/charts/SpeedLineChart.jsx#L28-L81)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/components/Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)

## Dependency Analysis
External libraries and their roles:
- axios: HTTP client for API requests with timeout support.
- leaflet and react-leaflet: Interactive map rendering and React bindings.
- recharts: Line chart for speed history visualization.
- date-fns: Date/time formatting utilities.
- lucide-react: Icons for UI elements.
- framer-motion: Smooth animations for page transitions and cards.
- react-hot-toast: Non-blocking toast notifications.

```mermaid
graph TB
AX["axios"] --> ISSAPI["iss.js"]
LEAF["leaflet"] --> MAP["IssMap.jsx"]
RLEAF["react-leaflet"] --> MAP
RECHARTS["recharts"] --> SPEED["SpeedLineChart.jsx"]
DATEFNS["date-fns"] --> FMT["formatters.js"]
LUCIDE["lucide-react"] --> UI["IssTracker.jsx"]
MOTION["framer-motion"] --> UI
TOAST["react-hot-toast"] --> UI
```

**Diagram sources**
- [package.json:12-26](file://package.json#L12-L26)
- [src/api/iss.js:1](file://src/api/iss.js#L1)
- [src/map/IssMap.jsx:2](file://src/map/IssMap.jsx#L2)
- [src/charts/SpeedLineChart.jsx:1-9](file://src/charts/SpeedLineChart.jsx#L1-L9)
- [src/utils/formatters.js:1](file://src/utils/formatters.js#L1)
- [src/components/IssTracker.jsx:1-5](file://src/components/IssTracker.jsx#L1-L5)

**Section sources**
- [package.json:12-26](file://package.json#L12-L26)

## Performance Considerations
- Polling Interval: 15-second intervals balance responsiveness with API rate limits and client performance.
- Data Windowing: Fixed-size arrays for positions and speed history prevent unbounded growth and memory pressure.
- Rendering Efficiency: The map and charts rely on minimal props updates; path rendering uses precomputed coordinates.
- Network Resilience: Timeout and fallback ensure the UI remains functional under network issues.
- UI Responsiveness: Toast notifications and loading indicators provide immediate feedback without blocking interactions.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- API Unavailable: When the ISS API is unreachable, the system automatically switches to simulated positions and notifies the user via a toast. Verify network connectivity and API availability.
- Slow or Stuck Updates: Confirm the polling interval is active and the refresh button is not stuck in a loading state. Check for console errors and toast messages.
- Map Not Centering: Ensure the current position exists and the map controller receives the updated center prop.
- Speed Spikes: Validate that time deltas are positive and that the Haversine distance is calculated correctly. Review recent positions for anomalies.
- Memory Growth: Confirm that the position and speed histories are pruned after exceeding configured limits.

**Section sources**
- [src/hooks/useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [src/api/iss.js:6-14](file://src/api/iss.js#L6-L14)
- [src/data/fallback.js:8-25](file://src/data/fallback.js#L8-L25)
- [src/store/AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)
- [src/map/IssMap.jsx:23-31](file://src/map/IssMap.jsx#L23-L31)
- [src/utils/haversine.js:28-31](file://src/utils/haversine.js#L28-L31)

## Conclusion
The ISS Tracking System integrates real-time data from the Open Notify API with robust fallback logic, accurate orbital mechanics computations using the Haversine formula, and a polished interactive map powered by Leaflet. Its modular architecture, global state management, and performance-conscious design enable reliable, responsive tracking with clear user feedback and diagnostic capabilities.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### API Integration Patterns and Real-Time Update Mechanisms
- Periodic Polling: A timer triggers refresh cycles at a fixed interval, ensuring continuous updates.
- Conditional Rendering: The map and stats update only when new data arrives, minimizing unnecessary re-renders.
- Error-Resilient Fetching: A timeout and fallback path guarantee continuity even when external services are down.
- Manual Refresh: Users can trigger an immediate update via the refresh button, with loading states and error messaging.

**Section sources**
- [src/hooks/useIssTracking.js:61-67](file://src/hooks/useIssTracking.js#L61-L67)
- [src/components/IssTracker.jsx:29-36](file://src/components/IssTracker.jsx#L29-L36)
- [src/api/iss.js:6-14](file://src/api/iss.js#L6-L14)
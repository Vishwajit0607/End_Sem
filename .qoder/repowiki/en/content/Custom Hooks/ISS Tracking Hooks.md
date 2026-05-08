# ISS Tracking Hooks

<cite>
**Referenced Files in This Document**
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [iss.js](file://src/api/iss.js)
- [haversine.js](file://src/utils/haversine.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [IssMap.jsx](file://src/map/IssMap.jsx)
- [formatters.js](file://src/utils/formatters.js)
- [fallback.js](file://src/data/fallback.js)
- [App.jsx](file://src/App.jsx)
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
This document provides comprehensive documentation for the ISS tracking custom hooks, focusing on the real-time position polling mechanism, geospatial calculations, circular buffer management, and error handling with user notifications. The implementation centers around the useIssTracking.js hook that integrates with Open Notify's ISS API, computes instantaneous speed using the Haversine formula, maintains bounded historical position and speed data, and exposes a clean interface for components to consume live ISS telemetry.

## Project Structure
The ISS tracking functionality spans several modules:
- Hook implementation: useIssTracking.js orchestrates polling, API integration, and state updates
- API client: iss.js encapsulates network requests and fallback logic
- Geospatial utilities: haversine.js provides distance and speed calculations
- Global state: AppContext.jsx manages circular buffers for positions and speeds
- UI components: IssTracker.jsx and IssMap.jsx render current data and visualization
- Utilities: formatters.js handles coordinate and speed formatting
- Fallback data: fallback.js generates simulated ISS positions when APIs fail

```mermaid
graph TB
subgraph "Hooks"
H1["useIssTracking.js"]
end
subgraph "API Layer"
A1["iss.js"]
end
subgraph "Utilities"
U1["haversine.js"]
U2["formatters.js"]
end
subgraph "Global State"
S1["AppContext.jsx"]
C1["context.js"]
end
subgraph "UI Components"
V1["IssTracker.jsx"]
V2["IssMap.jsx"]
end
subgraph "Data"
D1["fallback.js"]
end
H1 --> A1
H1 --> U1
H1 --> S1
H1 --> V1
V1 --> V2
A1 --> D1
S1 --> C1
```

**Diagram sources**
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

**Section sources**
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)

## Core Components
- useIssTracking.js: Implements real-time polling, speed computation, and state updates
- iss.js: Encapsulates API fetching with graceful fallback to simulated data
- haversine.js: Provides Haversine distance and speed calculation utilities
- AppContext.jsx: Manages circular buffers for positions and speeds with bounded growth
- IssTracker.jsx: Consumes hook data and renders statistics and controls
- IssMap.jsx: Visualizes ISS trajectory and current position on a map
- formatters.js: Formats coordinates, speed, and timestamps for display
- fallback.js: Generates deterministic simulated ISS positions for resilience

Key return values exposed by the hook:
- current: Current ISS position object with lat, lon, timestamp
- positions: Circular buffer of recent positions (bounded to 15 entries)
- speedHistory: Circular buffer of recent speed measurements (bounded to 30 entries)
- currentSpeed: Instantaneous speed derived from latest position pair
- lastUpdated: Timestamp of last successful update
- totalTracked: Count of tracked positions
- loading: Loading state during polling
- error: Error message if polling fails
- usingFallback: Flag indicating fallback mode activation
- refresh: Manual refresh function

**Section sources**
- [useIssTracking.js:7-86](file://src/hooks/useIssTracking.js#L7-L86)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [IssTracker.jsx:8-9](file://src/components/IssTracker.jsx#L8-L9)

## Architecture Overview
The ISS tracking system follows a layered architecture:
- Presentation layer: Components render UI and trigger manual refresh
- Hook layer: Centralized logic for polling, calculations, and state updates
- API layer: Network abstraction with fallback simulation
- State layer: Global circular buffers for positions and speeds
- Utility layer: Geospatial math and formatting helpers

```mermaid
sequenceDiagram
participant UI as "IssTracker.jsx"
participant Hook as "useIssTracking.js"
participant API as "iss.js"
participant Util as "haversine.js"
participant State as "AppContext.jsx"
participant Map as "IssMap.jsx"
UI->>Hook : "useIssTracking()"
Hook->>API : "fetchIssLocation()"
API-->>Hook : "{ data, fallback }"
Hook->>Util : "haversine(prevLat, prevLon, lat, lon)"
Util-->>Hook : "distance km"
Hook->>Util : "calculateSpeed(distance, dt)"
Util-->>Hook : "speed km/h"
Hook->>State : "addSpeed(speed)"
Hook->>State : "addIssPosition(position)"
State-->>Hook : "updated positions/speeds"
Hook-->>UI : "current, positions, speedHistory, loading, error"
UI->>Map : "render with current and positions"
```

**Diagram sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [IssTracker.jsx:8-9](file://src/components/IssTracker.jsx#L8-L9)
- [IssMap.jsx:33-66](file://src/map/IssMap.jsx#L33-L66)

## Detailed Component Analysis

### useIssTracking.js Implementation
The hook coordinates real-time polling, error handling, and state updates:
- Real-time polling: Executes an initial fetch and subsequent polls every 15 seconds
- API integration: Calls fetchIssLocation and handles fallback mode
- Speed computation: Uses Haversine distance and elapsed time to compute instantaneous speed
- State updates: Pushes new positions and speeds into global circular buffers
- User feedback: Displays notifications for fallback mode and errors

```mermaid
flowchart TD
Start(["Hook Initialization"]) --> Poll["Initial Fetch"]
Poll --> TryFetch{"API Success?"}
TryFetch --> |Yes| Parse["Parse Position<br/>lat/lon/timestamp"]
TryFetch --> |No| Fallback["Use Simulated Data<br/>fallback=true"]
Parse --> PrevExists{"Previous Position Exists?"}
Fallback --> PrevExists
PrevExists --> |Yes| Dist["Compute Haversine Distance"]
Dist --> SpeedCalc["Calculate Speed (km/h)"]
SpeedCalc --> AddSpeed["Add Speed to History"]
PrevExists --> |No| SkipSpeed["Skip Speed Calculation"]
AddSpeed --> SavePos["Save Position to Buffer"]
SkipSpeed --> SavePos
SavePos --> UpdatePrev["Update Previous Position"]
UpdatePrev --> Done(["Ready for Next Poll"])
```

**Diagram sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)

**Section sources**
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)

### API Integration with Open Notify and Fallback
The API module encapsulates network requests and graceful degradation:
- Network request: Fetches ISS position from Open Notify with a timeout
- Fallback logic: On failure, returns simulated ISS data generated deterministically
- Fallback flag: Propagated to the hook to enable user notifications

```mermaid
sequenceDiagram
participant Hook as "useIssTracking.js"
participant API as "iss.js"
participant Net as "Open Notify API"
participant FB as "fallback.js"
Hook->>API : "fetchIssLocation()"
API->>Net : "GET /iss-now.json (timeout 8s)"
alt "Network Success"
Net-->>API : "ISS data"
API-->>Hook : "{ data, fallback : false }"
else "Network Failure"
API->>FB : "getSimulatedIssPosition()"
FB-->>API : "Simulated ISS data"
API-->>Hook : "{ data, fallback : true }"
end
```

**Diagram sources**
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [fallback.js:8-25](file://src/data/fallback.js#L8-L25)

**Section sources**
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

### Geospatial Calculations with Haversine Formula
The geospatial utilities compute distances and speeds:
- Haversine distance: Great-circle distance between two lat/lon pairs in kilometers
- Speed calculation: Converts distance and elapsed time to km/h, handling zero-time edge cases

```mermaid
flowchart TD
A["Input: lat1, lon1, lat2, lon2"] --> B["Convert degrees to radians"]
B --> C["Compute dLat, dLon"]
C --> D["Compute a = sin²(dLat/2) + cos(lat1)*cos(lat2)*sin²(dLon/2)"]
D --> E["Compute c = 2*atan2(sqrt(a), sqrt(1-a))"]
E --> F["Distance = R * c (R = 6371 km)"]
F --> G["Speed = (distance / dt) * 3600"]
```

**Diagram sources**
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)

**Section sources**
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)

### Circular Buffer Management in Global State
The AppContext manages bounded histories:
- Positions buffer: Stores up to 15 recent positions; oldest removed when capacity exceeded
- Speed history buffer: Stores up to 30 recent speed measurements; oldest removed when capacity exceeded
- Current position: Latest position for immediate rendering
- Last updated: Timestamp of the most recent successful update

```mermaid
classDiagram
class AppContext {
+issPositions : Position[]
+issSpeedHistory : SpeedEntry[]
+issCurrent : Position
+issLastUpdated : Date
+addIssPosition(position)
+addSpeed(speed)
}
class Position {
+lat : number
+lon : number
+timestamp : number
}
class SpeedEntry {
+time : string
+speed : number
}
AppContext --> Position : "stores"
AppContext --> SpeedEntry : "stores"
```

**Diagram sources**
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)

**Section sources**
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)

### UI Consumption and Rendering
Components consume hook data and render:
- IssTracker.jsx: Displays current coordinates, speed, last updated time, and total tracked positions; provides manual refresh button and fallback indicator
- IssMap.jsx: Renders a Leaflet map centered on the ISS, shows a marker for the current position, and draws the historical path

```mermaid
sequenceDiagram
participant Tracker as "IssTracker.jsx"
participant Hook as "useIssTracking.js"
participant Formatter as "formatters.js"
participant Map as "IssMap.jsx"
Tracker->>Hook : "useIssTracking()"
Hook-->>Tracker : "current, positions, speedHistory, loading, error"
Tracker->>Formatter : "formatCoordinate, formatSpeed, formatTime"
Formatter-->>Tracker : "formatted values"
Tracker->>Map : "current, positions"
Map-->>Tracker : "rendered map"
```

**Diagram sources**
- [IssTracker.jsx:8-9](file://src/components/IssTracker.jsx#L8-L9)
- [formatters.js:23-32](file://src/utils/formatters.js#L23-L32)
- [IssMap.jsx:33-66](file://src/map/IssMap.jsx#L33-L66)

**Section sources**
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

## Dependency Analysis
The system exhibits clear separation of concerns:
- useIssTracking.js depends on iss.js for data acquisition, haversine.js for calculations, AppContext.jsx for state, and react-hot-toast for notifications
- iss.js depends on axios for networking and fallback.js for simulated data
- AppContext.jsx provides shared state to multiple consumers
- UI components depend on the hook for data and on formatters for display formatting

```mermaid
graph LR
Hook["useIssTracking.js"] --> API["iss.js"]
Hook --> Utils["haversine.js"]
Hook --> State["AppContext.jsx"]
API --> Fallback["fallback.js"]
Tracker["IssTracker.jsx"] --> Hook
Map["IssMap.jsx"] --> Tracker
Tracker --> Formatter["formatters.js"]
```

**Diagram sources**
- [useIssTracking.js:1-5](file://src/hooks/useIssTracking.js#L1-L5)
- [iss.js:1-2](file://src/api/iss.js#L1-L2)
- [AppContext.jsx:1-3](file://src/store/AppContext.jsx#L1-L3)
- [IssTracker.jsx:3-5](file://src/components/IssTracker.jsx#L3-L5)
- [IssMap.jsx:1-4](file://src/map/IssMap.jsx#L1-L4)
- [formatters.js:1](file://src/utils/formatters.js#L1)
- [fallback.js:1](file://src/data/fallback.js#L1)

**Section sources**
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

## Performance Considerations
- Polling interval: 15-second intervals balance responsiveness with network efficiency
- Circular buffers: Fixed-size arrays prevent memory growth; shift operations remove oldest entries
- Computation cost: Haversine and speed calculations are lightweight; performed only when previous position exists
- UI updates: Formatters avoid heavy computations; Leaflet efficiently renders markers and polylines
- Network timeouts: API requests include a timeout to prevent hanging; fallback ensures continuity
- Toast notifications: Minimal overhead; only triggered on fallback or error events

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- API failures: When Open Notify is unavailable, the hook switches to simulated data and notifies the user
- Zero-time intervals: Speed calculation guards against division by zero when timestamps are equal
- Memory leaks: Interval cleanup occurs on hook unmount to prevent lingering timers
- UI freezes: Large position histories are bounded; rendering optimizations in map component ensure smooth pan-to animations

**Section sources**
- [useIssTracking.js:53-58](file://src/hooks/useIssTracking.js#L53-L58)
- [haversine.js:28-31](file://src/utils/haversine.js#L28-L31)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [IssMap.jsx:25-29](file://src/map/IssMap.jsx#L25-L29)

## Conclusion
The ISS tracking hooks provide a robust, resilient, and efficient solution for real-time ISS telemetry. By combining reliable polling, precise geospatial calculations, bounded memory usage, and user-friendly notifications, the system delivers a seamless experience across network conditions. The modular design allows easy extension and maintenance while keeping UI components focused on presentation.
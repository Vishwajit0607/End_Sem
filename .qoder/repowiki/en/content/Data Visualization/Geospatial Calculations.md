# Geospatial Calculations

<cite>
**Referenced Files in This Document**
- [haversine.js](file://src/utils/haversine.js)
- [formatters.js](file://src/utils/formatters.js)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [IssMap.jsx](file://src/map/IssMap.jsx)
- [iss.js](file://src/api/iss.js)
- [fallback.js](file://src/data/fallback.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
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
This document explains the geospatial calculation utilities powering the ISS live tracker. It focuses on:
- The Haversine formula implementation for great-circle distance computation between ISS positions
- Coordinate conversion and Earth radius constants
- Precision considerations for floating-point arithmetic
- Utility formatters for coordinates, speeds, and time formatting
- Mathematical algorithms for ISS speed calculation, distance measurement between consecutive positions, and coordinate interpolation
- Performance optimization techniques for frequent calculations
- Error mitigation strategies
- Examples of calculation workflows, unit conversion patterns, and integration with the real-time tracking system

## Project Structure
The geospatial utilities are part of a modular React/Vite application. The relevant pieces are:
- Utilities: haversine.js and formatters.js
- Real-time tracking: useIssTracking.js orchestrates fetching, calculating, and storing ISS data
- UI integration: IssTracker.jsx displays formatted coordinates, speed, and last update time
- Visualization: IssMap.jsx renders the ISS path and current position
- Data sources: iss.js fetches real-time data or falls back to simulated data
- State management: AppContext.jsx stores positions, speed history, and timestamps
- Visualization: SpeedLineChart.jsx renders ISS speed history

```mermaid
graph TB
subgraph "Real-time Tracking"
Hook["useIssTracking.js"]
API["iss.js"]
Fallback["fallback.js"]
end
subgraph "Geospatial Utils"
Haversine["haversine.js"]
Formatters["formatters.js"]
end
subgraph "UI & State"
Tracker["IssTracker.jsx"]
Map["IssMap.jsx"]
Context["AppContext.jsx"]
Chart["SpeedLineChart.jsx"]
end
API --> Hook
Hook --> Haversine
Hook --> Context
Hook --> Tracker
Tracker --> Formatters
Tracker --> Map
Context --> Chart
Fallback -.-> API
```

**Diagram sources**
- [useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [fallback.js:1-25](file://src/data/fallback.js#L1-L25)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)

**Section sources**
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [fallback.js:1-25](file://src/data/fallback.js#L1-L25)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)

## Core Components
- Haversine distance calculator: Computes the great-circle distance between two latitude/longitude pairs using the Haversine formula with Earth’s mean radius.
- Speed calculator: Converts distance and time delta into km/h, with a guard against zero or negative time.
- Formatter utilities: Provide consistent formatting for coordinates (degrees with direction), speed (fixed decimals), and time/date strings.

Key responsibilities:
- Distance calculation: haversine.js
- Speed calculation: haversine.js
- Formatting: formatters.js
- Real-time integration: useIssTracking.js
- UI presentation: IssTracker.jsx, IssMap.jsx, SpeedLineChart.jsx
- Data source: iss.js and fallback.js

**Section sources**
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [formatters.js:3-32](file://src/utils/formatters.js#L3-L32)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [IssTracker.jsx:8-69](file://src/components/IssTracker.jsx#L8-L69)
- [IssMap.jsx:33-66](file://src/map/IssMap.jsx#L33-L66)
- [SpeedLineChart.jsx:28-81](file://src/charts/SpeedLineChart.jsx#L28-L81)

## Architecture Overview
The real-time ISS tracker follows a straightforward pipeline:
- Fetch ISS position from a remote API or a simulated fallback
- Convert raw string coordinates to numeric values
- Compute distance between the previous and current positions using the Haversine formula
- Compute instantaneous speed from distance and elapsed time
- Store positions and speed history in global state
- Render formatted coordinates, speed, and time, and draw the ISS path on the map
- Visualize speed history over time

```mermaid
sequenceDiagram
participant Timer as "Interval Timer"
participant Hook as "useIssTracking.js"
participant API as "iss.js"
participant Fallback as "fallback.js"
participant Haversine as "haversine.js"
participant Context as "AppContext.jsx"
participant UI as "IssTracker.jsx"
Timer->>Hook : "Trigger refresh()"
Hook->>API : "fetchIssLocation()"
alt "API success"
API-->>Hook : "{ data, fallback : false }"
else "API failure"
API-->>Hook : "{ data : getSimulatedIssPosition(), fallback : true }"
Hook->>Fallback : "getSimulatedIssPosition()"
Fallback-->>Hook : "Simulated position"
end
Hook->>Hook : "Parse lat/lon to numbers"
Hook->>Haversine : "haversine(prev.lat, prev.lon, lat, lon)"
Haversine-->>Hook : "distanceKm"
Hook->>Haversine : "calculateSpeed(distanceKm, timeSeconds)"
Haversine-->>Hook : "speed km/h"
Hook->>Context : "addIssPosition(position)"
Hook->>Context : "addSpeed(speed)"
Hook-->>UI : "Expose current, positions, speedHistory"
```

**Diagram sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [fallback.js:8-25](file://src/data/fallback.js#L8-L25)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [IssTracker.jsx:8-69](file://src/components/IssTracker.jsx#L8-L69)

## Detailed Component Analysis

### Haversine Formula Implementation
The Haversine formula computes the great-circle distance between two points on a sphere given their longitudes and latitudes. The implementation:
- Accepts decimal degrees for both points
- Converts degrees to radians internally
- Uses the standard spherical law of cosines identity rearranged into the Haversine form
- Applies Earth’s mean radius in kilometers
- Returns the distance in kilometers

Precision considerations:
- Uses radians conversion via multiplication by π/180
- Employs Math.atan2 to compute the central angle, which is numerically stable for small angles
- Squaring and square root operations are performed with JavaScript’s Math library

Performance characteristics:
- Constant-time operations with minimal allocations
- Suitable for repeated calls in short intervals

Edge cases handled:
- No explicit checks for antipodal points; numerical stability via atan2 mitigates typical issues
- No normalization of longitude ranges; input values are assumed to be valid degrees

Integration points:
- Called by useIssTracking.js during each refresh cycle
- Used alongside time deltas to compute instantaneous speed

**Section sources**
- [haversine.js:9-20](file://src/utils/haversine.js#L9-L20)

### Speed Calculation
Speed is computed from distance and elapsed time:
- Distance is provided in kilometers
- Time is provided in seconds
- Speed is returned in km/h by multiplying by 3600 and dividing by time
- Guard against non-positive time prevents division by zero

Behavior:
- Returns 0 when time is zero or negative
- Produces a positive speed otherwise

**Section sources**
- [haversine.js:28-31](file://src/utils/haversine.js#L28-L31)
- [useIssTracking.js:46-48](file://src/hooks/useIssTracking.js#L46-L48)

### Formatter Utilities
The formatter module provides consistent formatting for display:
- Coordinates: converts numeric degrees to a string with direction suffix (N/S/E/W) and four decimal places
- Speed: formats numeric speed to one decimal place
- Time: formats timestamps to HH:mm:ss or MMM dd, yyyy HH:mm with robust error handling

Error handling:
- Gracefully handles null, undefined, or invalid inputs by returning safe defaults
- Uses date parsing with try/catch to prevent runtime errors on malformed dates

**Section sources**
- [formatters.js:3-32](file://src/utils/formatters.js#L3-L32)
- [IssTracker.jsx:40-59](file://src/components/IssTracker.jsx#L40-L59)

### Real-time Tracking Integration
The tracking hook coordinates data fetching, calculations, and state updates:
- Periodic polling every 15 seconds
- Stores the last position and speed history
- Emits a fallback indicator when the API is unavailable
- Uses a ref to retain the previous position for distance and speed computations

Workflow highlights:
- Parses latitude and longitude from the fetched data
- Computes distance using the Haversine formula
- Calculates elapsed time in seconds from timestamps
- Updates global state with the new position and speed reading

**Section sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [fallback.js:8-25](file://src/data/fallback.js#L8-L25)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)

### UI Integration and Visualization
- IssTracker.jsx displays formatted coordinates, speed, and last update time
- IssMap.jsx renders the ISS path as a polyline and centers the map on the current position
- SpeedLineChart.jsx visualizes speed history over recent readings

Data flow:
- Formatters transform numeric values for display
- Map consumes arrays of coordinates to render the path
- Chart consumes speed history to render a trend line

**Section sources**
- [IssTracker.jsx:8-69](file://src/components/IssTracker.jsx#L8-L69)
- [IssMap.jsx:33-66](file://src/map/IssMap.jsx#L33-L66)
- [SpeedLineChart.jsx:28-81](file://src/charts/SpeedLineChart.jsx#L28-L81)

### Mathematical Algorithms Summary
- Distance: Haversine great-circle distance with Earth radius constant
- Speed: Distance divided by time, scaled to km/h
- Interpolation: Not implemented in the current code; positions are discrete snapshots

Complexity:
- Distance calculation: O(1)
- Speed calculation: O(1)
- Path rendering: O(n) for n positions

**Section sources**
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [IssMap.jsx:34](file://src/map/IssMap.jsx#L34)

## Dependency Analysis
The following diagram shows how the geospatial utilities depend on each other and integrate with the rest of the system.

```mermaid
graph LR
API["iss.js"] --> Hook["useIssTracking.js"]
Fallback["fallback.js"] --> API
Hook --> Haversine["haversine.js"]
Hook --> Context["AppContext.jsx"]
Hook --> Tracker["IssTracker.jsx"]
Tracker --> Formatters["formatters.js"]
Tracker --> Map["IssMap.jsx"]
Context --> Chart["SpeedLineChart.jsx"]
```

**Diagram sources**
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [fallback.js:1-25](file://src/data/fallback.js#L1-L25)
- [useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)

**Section sources**
- [useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [fallback.js:1-25](file://src/data/fallback.js#L1-L25)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)

## Performance Considerations
- Minimize allocations: The Haversine implementation performs constant-time operations with no object creation; suitable for frequent calls.
- Avoid redundant conversions: Degrees-to-radians conversion is computed inline; keep units consistent upstream.
- Limit state growth: The context maintains bounded histories (positions and speed history) to cap memory usage.
- Batch UI updates: React batching occurs naturally; avoid unnecessary re-renders by passing memoized props.
- Floating-point precision: JavaScript doubles are sufficient for geographic distances; rounding is handled in formatters to reduce noise.
- Network resilience: The fallback mechanism ensures continuous operation when the API fails, preventing UI stalls.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and mitigations:
- Invalid coordinates: Ensure latitude and longitude are parsed as numbers before calling the Haversine function.
- Zero or negative time deltas: The speed calculator guards against non-positive time; verify timestamps are monotonic.
- API failures: The system falls back to simulated data; confirm fallback logic is triggered and displayed.
- Formatting errors: Formatters handle null/undefined gracefully; ensure inputs are validated upstream.

Operational checks:
- Verify that the interval timer triggers periodic updates.
- Confirm that positions and speed history are appended and trimmed appropriately.
- Ensure the map receives valid coordinate arrays and centers on the current position.

**Section sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [haversine.js:28-31](file://src/utils/haversine.js#L28-L31)
- [formatters.js:3-32](file://src/utils/formatters.js#L3-L32)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [fallback.js:8-25](file://src/data/fallback.js#L8-L25)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)

## Conclusion
The geospatial utilities provide a compact, efficient foundation for real-time ISS tracking:
- The Haversine formula delivers accurate great-circle distances with minimal overhead
- Speed calculation is straightforward and guarded against invalid inputs
- Formatter utilities ensure consistent, readable output
- The integration with the tracking hook, UI, and visualization components forms a cohesive pipeline
- Robust fallback and bounded state management improve reliability and performance
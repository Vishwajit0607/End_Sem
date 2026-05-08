# Speed Calculation Algorithms

<cite>
**Referenced Files in This Document**
- [haversine.js](file://src/utils/haversine.js)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [formatters.js](file://src/utils/formatters.js)
- [iss.js](file://src/api/iss.js)
- [fallback.js](file://src/data/fallback.js)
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
This document provides comprehensive documentation for the speed calculation system used to track the International Space Station (ISS). The system calculates instantaneous speed by measuring the great-circle distance between consecutive ISS positions using the Haversine formula and dividing by the time interval. It includes mathematical foundations, implementation details, circular buffer management for historical data, and practical examples of speed calculations under various conditions.

## Project Structure
The speed calculation system spans several modules:
- Mathematical utilities for distance and speed computation
- React hooks for real-time ISS tracking and speed updates
- Application state management for position and speed history
- Visualization components for displaying speed trends
- Formatting utilities for user-facing displays

```mermaid
graph TB
subgraph "Mathematical Utilities"
H["haversine.js<br/>Haversine formula & speed calculation"]
end
subgraph "React Hooks"
UT["useIssTracking.js<br/>Real-time tracking & speed updates"]
end
subgraph "Application State"
AC["AppContext.jsx<br/>Circular buffers for positions & speeds"]
end
subgraph "Visualization"
SL["SpeedLineChart.jsx<br/>Speed history chart"]
IT["IssTracker.jsx<br/>Speed display & controls"]
end
subgraph "Data Sources"
API["iss.js<br/>ISS API client"]
FB["fallback.js<br/>Simulated ISS data"]
end
subgraph "Formatting"
FM["formatters.js<br/>Speed & coordinate formatting"]
end
API --> UT
FB --> UT
UT --> H
UT --> AC
AC --> SL
AC --> IT
IT --> FM
```

**Diagram sources**
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

**Section sources**
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

## Core Components
This section explains the fundamental building blocks of the speed calculation system.

### Haversine Formula Implementation
The Haversine formula computes the great-circle distance between two points on Earth given their latitude and longitude coordinates. The implementation:
- Uses Earth's mean radius (6371 km)
- Converts degrees to radians for trigonometric functions
- Applies the spherical law of cosines variant
- Returns distance in kilometers

Key mathematical steps:
1. Convert latitude and longitude differences to radians
2. Compute the square of half-chord lengths using sine and cosine terms
3. Apply atan2 to handle quadrant ambiguity
4. Multiply by Earth's radius for final distance

**Section sources**
- [haversine.js:9-20](file://src/utils/haversine.js#L9-L20)

### Speed Calculation Algorithm
Speed is calculated as distance divided by time interval:
- Input distance: kilometers from Haversine formula
- Input time: seconds between consecutive readings
- Output speed: kilometers per hour (km/h)
- Includes zero-time protection to prevent division by zero

Unit conversion:
- Seconds to hours: multiply by 3600 (60 seconds × 60 minutes)
- Ensures consistent units for orbital mechanics applications

**Section sources**
- [haversine.js:28-31](file://src/utils/haversine.js#L28-L31)

### Circular Buffer Management
The application maintains bounded histories using shift-based circular buffers:
- Position history: maximum 15 entries, oldest removed when capacity exceeded
- Speed history: maximum 30 entries, oldest removed when capacity exceeded
- Both use immutable update patterns to preserve referential transparency

**Section sources**
- [AppContext.jsx:20-28](file://src/store/AppContext.jsx#L20-L28)
- [AppContext.jsx:30-36](file://src/store/AppContext.jsx#L30-L36)

## Architecture Overview
The speed calculation pipeline integrates data acquisition, mathematical computation, state management, and visualization.

```mermaid
sequenceDiagram
participant API as "ISS API Client"
participant Hook as "useIssTracking Hook"
participant Math as "Haversine Utils"
participant State as "AppContext Store"
participant Chart as "SpeedLineChart"
participant UI as "IssTracker UI"
API->>Hook : Fetch ISS location
Hook->>Hook : Parse coordinates & timestamp
alt Previous position exists
Hook->>Math : Calculate Haversine distance
Math-->>Hook : Distance in km
Hook->>Hook : Compute time delta (seconds)
Hook->>Math : Calculate speed (km/h)
Math-->>Hook : Speed value
Hook->>State : Add speed to history
else No previous position
Hook->>Hook : Skip speed calculation
end
Hook->>State : Add position to history
State-->>Chart : Provide speed history
State-->>UI : Provide current speed & positions
Chart-->>UI : Render speed trend
```

**Diagram sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [SpeedLineChart.jsx:28-34](file://src/charts/SpeedLineChart.jsx#L28-L34)
- [IssTracker.jsx:7-9](file://src/components/IssTracker.jsx#L7-L9)

## Detailed Component Analysis

### Mathematical Foundation: Haversine Formula
The Haversine formula is derived from spherical trigonometry and provides accurate great-circle distances for small to medium separations. The implementation follows standard numerical practices:
- Uses atan2 for robust angle computation
- Handles edge cases through careful argument ordering
- Employs degree-to-radian conversion for trigonometric functions

```mermaid
flowchart TD
Start(["Function Entry"]) --> ValidateInputs["Validate lat/lon inputs"]
ValidateInputs --> ConvertDeg["Convert degrees to radians"]
ConvertDeg --> ComputeDeltas["Compute Δlat & Δlon"]
ComputeDeltas --> ComputeA["Calculate 'a' term<br/>sin²(Δlat/2) + cos(lat1)cos(lat2)sin²(Δlon/2)"]
ComputeA --> ComputeC["Calculate 'c' term<br/>2atan2(√a, √(1-a))"]
ComputeC --> Distance["Distance = R × c"]
Distance --> End(["Return distance (km)"])
```

**Diagram sources**
- [haversine.js:9-20](file://src/utils/haversine.js#L9-L20)

**Section sources**
- [haversine.js:9-20](file://src/utils/haversine.js#L9-L20)

### Speed Computation Pipeline
The speed calculation process transforms raw positional data into meaningful velocity metrics:
1. Distance computation using Haversine formula
2. Time interval calculation from timestamps
3. Unit conversion from m/s to km/h
4. Historical data storage with circular buffer management

```mermaid
flowchart TD
A["New Position Received"] --> B{"Previous Position<br/>Available?"}
B --> |No| C["Skip Speed Calculation"]
B --> |Yes| D["Compute Haversine Distance"]
D --> E["Calculate Time Delta (seconds)"]
E --> F{"Time > 0?"}
F --> |No| G["Set Speed = 0"]
F --> |Yes| H["Compute Speed = Distance/Time × 3600"]
G --> I["Add Speed to History"]
H --> I
C --> J["Update Current Position"]
I --> K["Circular Buffer Management"]
K --> L["Store Speed Entry"]
J --> K
L --> M["Update UI Components"]
```

**Diagram sources**
- [useIssTracking.js:39-49](file://src/hooks/useIssTracking.js#L39-L49)
- [haversine.js:28-31](file://src/utils/haversine.js#L28-L31)
- [AppContext.jsx:30-36](file://src/store/AppContext.jsx#L30-L36)

**Section sources**
- [useIssTracking.js:39-49](file://src/hooks/useIssTracking.js#L39-L49)
- [haversine.js:28-31](file://src/utils/haversine.js#L28-L31)
- [AppContext.jsx:30-36](file://src/store/AppContext.jsx#L30-L36)

### Circular Buffer Implementation Details
The application employs shift-based circular buffers for efficient memory management:
- Position buffer: maintains up to 15 recent positions
- Speed buffer: maintains up to 30 recent speed readings
- Immutable updates ensure predictable state transitions
- Automatic eviction removes oldest entries when capacity is exceeded

```mermaid
classDiagram
class CircularBuffer {
+entries : Array
+capacity : Number
+push(item) void
+shift() void
+length() Number
+isEmpty() Boolean
+isFull() Boolean
}
class PositionBuffer {
+entries : Position[]
+capacity : 15
+push(position) void
+evictOld() void
}
class SpeedBuffer {
+entries : SpeedEntry[]
+capacity : 30
+push(speedEntry) void
+evictOld() void
}
class SpeedEntry {
+time : String
+speed : Number
}
class Position {
+lat : Number
+lon : Number
+timestamp : Number
}
CircularBuffer <|-- PositionBuffer
CircularBuffer <|-- SpeedBuffer
SpeedBuffer --> SpeedEntry : "stores"
PositionBuffer --> Position : "stores"
```

**Diagram sources**
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)

**Section sources**
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)

### Real-time Tracking Integration
The tracking hook orchestrates the entire speed calculation workflow:
- Periodic data fetching every 15 seconds
- Graceful fallback to simulated data when API fails
- Toast notifications for fallback mode activation
- Immutable state updates for predictable rendering

```mermaid
sequenceDiagram
participant Timer as "Interval Timer"
participant Hook as "useIssTracking"
participant Prev as "Previous Position Ref"
participant Math as "Haversine Utils"
participant State as "AppContext Store"
Timer->>Hook : Trigger refresh
Hook->>Hook : Fetch ISS data
Hook->>Prev : Access previous position
alt Previous exists
Hook->>Math : Calculate distance
Math-->>Hook : Distance value
Hook->>Hook : Compute time delta
Hook->>Math : Calculate speed
Math-->>Hook : Speed value
Hook->>State : Add speed entry
end
Hook->>State : Add position entry
Hook->>Prev : Update reference
```

**Diagram sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)

**Section sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [useIssTracking.js:61-68](file://src/hooks/useIssTracking.js#L61-L68)

### Visualization and Display
The system provides multiple views of speed data:
- Real-time speed display in the tracker interface
- Historical speed trend chart with smooth curves
- Formatted speed values with consistent decimal precision
- Responsive chart rendering with custom tooltips

**Section sources**
- [IssTracker.jsx:7-9](file://src/components/IssTracker.jsx#L7-L9)
- [SpeedLineChart.jsx:28-34](file://src/charts/SpeedLineChart.jsx#L28-L34)
- [formatters.js:23-26](file://src/utils/formatters.js#L23-L26)

## Dependency Analysis
The speed calculation system exhibits clean separation of concerns with minimal coupling between modules.

```mermaid
graph LR
H["haversine.js"] --> UT["useIssTracking.js"]
UT --> AC["AppContext.jsx"]
AC --> SL["SpeedLineChart.jsx"]
AC --> IT["IssTracker.jsx"]
IT --> FM["formatters.js"]
API["iss.js"] --> UT
FB["fallback.js"] --> API
```

**Diagram sources**
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

**Section sources**
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

## Performance Considerations
The system is designed for real-time performance with the following characteristics:
- Constant-time mathematical operations for distance and speed calculations
- Efficient circular buffer management with O(1) insertion and eviction
- Minimal memory footprint with bounded history sizes
- Debounced initialization to prevent immediate redundant calculations
- Graceful degradation to simulated data during API failures

Optimization opportunities:
- Consider memoization for repeated distance calculations
- Implement batch processing for high-frequency updates
- Add smoothing filters for noisy orbital data
- Optimize chart rendering for large datasets

## Troubleshooting Guide

### Common Edge Cases and Resolutions
**Initial Position Tracking**
- Issue: Speed calculation skipped on first position
- Cause: No previous position reference available
- Resolution: Expected behavior; speed computed on subsequent updates

**Zero-Time Intervals**
- Issue: Division by zero errors
- Cause: Identical timestamps or extremely fast updates
- Resolution: Zero-time protection returns speed of 0

**API Failures**
- Issue: Data fetching timeouts or errors
- Cause: Network issues or service unavailability
- Resolution: Automatic fallback to simulated ISS data with user notification

**Memory Management**
- Issue: Memory growth over extended operation
- Cause: Unbounded history accumulation
- Resolution: Circular buffers automatically evict oldest entries

**Precision Handling**
- Issue: Floating-point representation inconsistencies
- Cause: JavaScript number precision limitations
- Resolution: Consistent rounding to appropriate decimal places

**Section sources**
- [useIssTracking.js:39-49](file://src/hooks/useIssTracking.js#L39-L49)
- [haversine.js:28-31](file://src/utils/haversine.js#L28-L31)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)

### Example Scenarios

**Scenario 1: Normal Operation**
- Time interval: 15 seconds
- Typical ISS movement: ~2.5° longitude per update
- Expected speed: 27,000+ km/h (orbital velocity)
- Behavior: Speed calculated and added to history

**Scenario 2: Rapid Position Changes**
- Time interval: 1-2 seconds
- Movement: Large angular displacement
- Expected speed: High instantaneous values
- Behavior: Speed calculation proceeds normally with smaller time windows

**Scenario 3: Initial Position Capture**
- Previous position: null
- Action: Position stored without speed calculation
- Next update: Speed computed using current and previous positions

**Scenario 4: API Failure Recovery**
- Event: Network timeout or service error
- Action: Fallback to simulated ISS data
- Impact: Maintains continuous operation with realistic orbital patterns

**Section sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [fallback.js:8-25](file://src/data/fallback.js#L8-L25)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)

## Conclusion
The speed calculation system provides a robust foundation for real-time ISS tracking with accurate orbital mechanics computations. The implementation balances mathematical precision with practical performance considerations, employing circular buffers for efficient memory management and graceful fallback mechanisms for reliability. The modular architecture ensures maintainability while the visualization components deliver clear insights into ISS operational dynamics. Future enhancements could include advanced filtering techniques and expanded historical analysis capabilities.
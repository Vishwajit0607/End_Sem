# Data Persistence and State Management

<cite>
**Referenced Files in This Document**
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [IssMap.jsx](file://src/map/IssMap.jsx)
- [iss.js](file://src/api/iss.js)
- [haversine.js](file://src/utils/haversine.js)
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
This document explains the ISS tracking data persistence and state management system. It covers how position data is stored in React Context, the circular buffer implementation for recent positions, speed history management with timestamped entries and automatic cleanup, integration with AppContext for global state sharing, and data serialization for localStorage persistence with state restoration on page reload. It also includes examples of state updates, performance considerations for large datasets, and memory management strategies for long-running tracking sessions.

## Project Structure
The ISS tracking system is organized around a central React Context provider that manages global state, hooks that encapsulate tracking logic and persistence, and UI components that render live data. Key areas:
- Global state provider and context definition
- Hook for ISS tracking and speed computation
- Local storage hook for persistence
- API module for fetching ISS location (with fallback)
- Utility functions for distance and speed calculation
- UI components for displaying ISS position and path

```mermaid
graph TB
subgraph "State Layer"
AC["AppContext.jsx<br/>Global state provider"]
Ctx["context.js<br/>AppContext.createContext"]
UAC["useAppContext.js<br/>Context consumer hook"]
end
subgraph "Tracking Layer"
UIT["IssTracker.jsx<br/>UI component"]
IM["IssMap.jsx<br/>Leaflet map"]
UIT --> UT["useIssTracking.js<br/>Tracking logic"]
UT --> API["iss.js<br/>Fetch ISS location"]
UT --> H["haversine.js<br/>Distance & speed"]
UT --> AC
end
subgraph "Persistence Layer"
LS["useLocalStorage.js<br/>localStorage hook"]
AC --> LS
end
App["App.jsx<br/>AppProvider wrapper"] --> AC
UAC --> Ctx
```

**Diagram sources**
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)

**Section sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)

## Core Components
- AppProvider: Manages global state, including ISS positions, speed history, current ISS data, last update timestamp, and chat messages. It integrates localStorage persistence for theme and chat messages and exposes memoized actions to update state.
- useIssTracking: Encapsulates the tracking loop, fetching ISS location, computing speed using the Haversine formula, and updating the global state with new positions and speed entries.
- useLocalStorage: Provides a reusable hook to persist and restore values in localStorage with safe JSON serialization.
- IssTracker and IssMap: UI components that consume the tracking state and render current position, speed, and the ISS path on a Leaflet map.

Key state structures:
- issPositions: Array of recent positions. Each entry is an object containing latitude, longitude, and timestamp.
- issSpeedHistory: Array of timestamped speed entries. Each entry is an object with a time ISO string and a numeric speed value.
- issCurrent: Latest position object.
- issLastUpdated: Timestamp of the last update.
- chatMessages: Persisted array of chat messages with timestamps.

Circular buffer behavior:
- Positions: When the length exceeds 15, the oldest entry is removed using shift().
- Speed history: When the length exceeds 30, the oldest entry is removed using shift().

**Section sources**
- [AppContext.jsx:5-48](file://src/store/AppContext.jsx#L5-L48)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)

## Architecture Overview
The system follows a unidirectional data flow:
- AppProvider initializes state and exposes actions.
- useIssTracking drives periodic updates, computes speed, and calls AppProvider actions.
- UI components subscribe to state via useAppContext and re-render on updates.
- useLocalStorage persists selected values to localStorage automatically.

```mermaid
sequenceDiagram
participant Timer as "Interval Timer"
participant Tracker as "useIssTracking.refresh()"
participant API as "fetchIssLocation()"
participant Provider as "AppProvider.addIssPosition/addSpeed"
participant UI as "IssTracker/IllMap"
Timer->>Tracker : "Trigger every 15s"
Tracker->>API : "GET ISS location"
API-->>Tracker : "{ data, fallback }"
Tracker->>Tracker : "Compute distance & speed"
Tracker->>Provider : "addIssPosition({lat,lon,timestamp})"
Provider-->>UI : "issPositions updated"
Tracker->>Provider : "addSpeed({time, speed})"
Provider-->>UI : "issSpeedHistory updated"
UI-->>UI : "Re-render stats & map"
```

**Diagram sources**
- [useIssTracking.js:61-68](file://src/hooks/useIssTracking.js#L61-L68)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)

## Detailed Component Analysis

### AppProvider and Global State
AppProvider defines and manages:
- Theme state persisted via localStorage
- ISS tracking arrays: positions and speed history
- Current ISS data and last update timestamp
- Astro news and selected news source
- Chat messages persisted via localStorage

Actions:
- addIssPosition: Updates current ISS data, last updated timestamp, and appends a new position to the positions array while enforcing a circular buffer size of 15.
- addSpeed: Appends a new speed entry with an ISO timestamp to the speed history array while enforcing a circular buffer size of 30.
- addChatMessage: Appends a new chat message with an ISO timestamp to the chat messages array while enforcing a circular buffer size of 30.
- clearChat: Resets chat messages to an empty array.

Memoization:
- The context value is memoized to prevent unnecessary re-renders of consumers.

Integration with localStorage:
- Theme and chat messages are initialized from and persisted to localStorage using the useLocalStorage hook.

**Section sources**
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)

### useIssTracking Hook
Responsibilities:
- Fetches ISS location periodically (initially and every 15 seconds).
- Computes distance using the Haversine formula and calculates speed in km/h.
- Updates global state with the latest position and speed history.
- Handles fallback mode when the API fails.
- Exposes loading, error, and UI-friendly derived values.

Key behaviors:
- Uses a ref to store the previous position for speed calculation.
- Calculates time delta in seconds between consecutive positions.
- Emits toast notifications when using fallback data.
- Provides current speed from the latest entry in speed history.

**Section sources**
- [useIssTracking.js:7-87](file://src/hooks/useIssTracking.js#L7-L87)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)

### Circular Buffer Implementation
Both positions and speed history arrays act as circular buffers:
- Positions: Enforced by appending and removing the oldest element when length exceeds 15.
- Speed history: Enforced by appending and removing the oldest element when length exceeds 30.

This ensures bounded memory usage and predictable performance for long-running sessions.

**Section sources**
- [AppContext.jsx:23-27](file://src/store/AppContext.jsx#L23-L27)
- [AppContext.jsx:31-35](file://src/store/AppContext.jsx#L31-L35)

### Data Serialization and localStorage Persistence
The useLocalStorage hook:
- Reads initial values from localStorage during initialization, parsing JSON safely.
- Serializes state to JSON and writes to localStorage on changes.
- Wraps operations in try/catch to handle errors gracefully.

Persisted values:
- Theme preference
- Chat messages

Restoration on reload:
- On mount, the hook reads stored values from localStorage and initializes state accordingly.

**Section sources**
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [AppContext.jsx:6](file://src/store/AppContext.jsx#L6)
- [AppContext.jsx:14](file://src/store/AppContext.jsx#L14)

### Integration with AppContext
Components and hooks access global state via useAppContext:
- IssTracker consumes current position, positions array, current speed, last updated timestamp, and total tracked count.
- IssMap renders the ISS marker and path using the positions array.

The hook useIssTracking subscribes to the same context and updates state through the exposed actions.

**Section sources**
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [IssTracker.jsx:8-16](file://src/components/IssTracker.jsx#L8-L16)
- [IssMap.jsx:33-66](file://src/map/IssMap.jsx#L33-L66)

### API Integration and Fallback
The fetchIssLocation function:
- Attempts to fetch real ISS data from an external API.
- Falls back to simulated ISS data when the API call fails, returning a flag indicating fallback mode.

Simulated data:
- Provides latitude, longitude, and timestamp for ISS-like movement.

**Section sources**
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [fallback.js:8-25](file://src/data/fallback.js#L8-L25)

### UI Components
IssTracker:
- Displays latitude, longitude, current speed, and last updated time.
- Shows a “Simulated” indicator when fallback mode is active.
- Provides a manual refresh button and auto-refresh cycle.

IssMap:
- Renders a Leaflet map centered on the current ISS position.
- Draws a dashed polyline connecting recent positions.

**Section sources**
- [IssTracker.jsx:8-69](file://src/components/IssTracker.jsx#L8-L69)
- [IssMap.jsx:33-66](file://src/map/IssMap.jsx#L33-L66)

## Dependency Analysis
The system exhibits clear separation of concerns:
- State management is centralized in AppProvider.
- Tracking logic is encapsulated in useIssTracking.
- Persistence is handled by useLocalStorage.
- UI components depend on context consumers and props.

```mermaid
graph LR
App["App.jsx"] --> AC["AppContext.jsx"]
AC --> Ctx["context.js"]
AC --> LS["useLocalStorage.js"]
UT["useIssTracking.js"] --> AC
UT --> API["iss.js"]
UT --> H["haversine.js"]
UIT["IssTracker.jsx"] --> UT
IM["IssMap.jsx"] --> UIT
UAC["useAppContext.js"] --> Ctx
```

**Diagram sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)

**Section sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)

## Performance Considerations
- Circular buffer sizing:
  - Positions: 15 entries limit memory footprint and rendering cost for the path.
  - Speed history: 30 entries balance historical insight with memory usage.
- Computation efficiency:
  - Haversine distance and speed calculation occur only when a previous position exists.
  - Time delta is computed in milliseconds and converted to seconds for speed.
- Rendering optimization:
  - Memoized context value prevents unnecessary re-renders of consumers.
  - Map rendering uses a precomputed path array from positions.
- Network resilience:
  - API requests timeout and fallback to simulated data to keep the UI responsive.
- Memory management:
  - Automatic cleanup via shift() keeps arrays bounded.
  - No manual cleanup timers are needed; updates naturally evict old entries.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and remedies:
- API failures:
  - Symptom: Toast notification indicates fallback mode and simulated data is used.
  - Cause: External API request timed out or failed.
  - Action: Retry occurs automatically; ensure network connectivity.
- Out-of-memory warnings:
  - Symptom: Slowdown or excessive memory usage.
  - Cause: Unexpected growth of arrays or large datasets.
  - Action: Verify circular buffer sizes and avoid pushing unrelated data into positions/speedHistory arrays.
- Incorrect speed spikes:
  - Symptom: Sudden high or zero speed readings.
  - Cause: Very small time deltas or invalid positions.
  - Action: Ensure positions include valid timestamps and are not duplicated.
- localStorage errors:
  - Symptom: Persistence not working or console warnings.
  - Cause: Browser security restrictions or quota exceeded.
  - Action: Clear browser cache or disable extensions blocking localStorage.

**Section sources**
- [useIssTracking.js:30-32](file://src/hooks/useIssTracking.js#L30-L32)
- [iss.js:10-13](file://src/api/iss.js#L10-L13)
- [useLocalStorage.js:8-19](file://src/hooks/useLocalStorage.js#L8-L19)

## Conclusion
The ISS tracking system combines a robust React Context provider with efficient hooks and utilities to deliver a responsive, memory-conscious tracking experience. The circular buffer design ensures bounded memory usage, while localStorage persistence maintains continuity across page reloads. The modular architecture simplifies maintenance and extension, enabling straightforward addition of new metrics or UI components.
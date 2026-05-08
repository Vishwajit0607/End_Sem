# State Management

<cite>
**Referenced Files in This Document**
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [App.jsx](file://src/App.jsx)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [iss.js](file://src/api/iss.js)
- [haversine.js](file://src/utils/haversine.js)
- [formatters.js](file://src/utils/formatters.js)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [ChatWindow.jsx](file://src/chatbot/ChatWindow.jsx)
- [useNews.js](file://src/hooks/useNews.js)
- [useAstros.js](file://src/hooks/useAstros.js)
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
This document explains the state management architecture for the ISS Intelligence Dashboard. It focuses on the React Context API implementation centered around AppContext.jsx, the theme management system with persistent dark/light mode via localStorage, ISS tracking data management, and chat message storage. It also documents the useAppContext.js hook, the context definition in context.js, and patterns for mutating state efficiently while handling real-time data.

## Project Structure
The state management is implemented with a single global provider that exposes theme, ISS telemetry, astronaut, news, and chat data to the rest of the app. Providers and consumers are wired at the application root, ensuring consistent access across components.

```mermaid
graph TB
subgraph "Application Root"
APP["App.jsx"]
PROVIDER["AppContext.jsx<br/>AppProvider"]
CONTEXT_DEF["context.js<br/>AppContext"]
USECTX["useAppContext.js"]
end
subgraph "Providers"
THEME["Theme Provider<br/>localStorage('iss_theme')"]
CHAT["Chat Provider<br/>localStorage('iss_chat_messages')"]
ISS["ISS Provider<br/>positions/speed/current/lastUpdated"]
DATA["Data Providers<br/>astrosData, newsData"]
end
subgraph "Consumers"
ISS_TRACKER["IssTracker.jsx"]
NEWS["useNews.js"]
ASTROS["useAstros.js"]
CHAT_WINDOW["ChatWindow.jsx"]
end
APP --> PROVIDER
PROVIDER --> CONTEXT_DEF
APP --> USECTX
PROVIDER --> THEME
PROVIDER --> CHAT
PROVIDER --> ISS
PROVIDER --> DATA
ISS_TRACKER --> USECTX
NEWS --> USECTX
ASTROS --> USECTX
CHAT_WINDOW --> USECTX
```

**Diagram sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)

**Section sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)

## Core Components
- AppContext (definition): Declares the React context object used by the provider and consumers.
- AppProvider: Creates and manages all shared state, including theme, ISS telemetry, astronaut data, news data, and chat messages. It persists theme and chat messages to localStorage.
- useAppContext: A hook that safely retrieves the context value and enforces provider usage.
- useLocalStorage: A reusable hook that reads from and writes to localStorage with safe error handling.

Key state fields exposed by the provider:
- Theme: persisted string with toggle function
- ISS telemetry: current position, recent positions history, speed history, last updated timestamp
- Astronauts: people in space data
- News: headlines array
- Chat messages: persisted array with add/clear operations

State update patterns:
- Theme toggling uses a memoized callback that flips between dark and light.
- ISS position updates set current position, timestamp, and maintain a bounded history.
- Speed updates compute instantaneous speed from the previous position and append a time-stamped entry with a bounded history.
- Chat messages append entries with timestamps and enforce a maximum length by dropping oldest entries when exceeding capacity.
- Data setters allow consumers to populate astronaut and news data.

**Section sources**
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)

## Architecture Overview
The global state is centralized under a single provider that wraps the entire app. Consumers subscribe to context values and trigger mutations through provided callbacks. Real-time updates are handled by periodic polling for ISS telemetry, while theme and chat data persist across sessions.

```mermaid
sequenceDiagram
participant App as "App.jsx"
participant Provider as "AppContext.jsx<br/>AppProvider"
participant CtxDef as "context.js<br/>AppContext"
participant Hook as "useAppContext.js"
participant Tracker as "useIssTracking.js"
participant API as "iss.js"
participant Utils as "haversine.js"
App->>Provider : Render with provider wrapper
Provider->>CtxDef : Create context object
Tracker->>Hook : useAppContext()
Hook-->>Tracker : Context value (theme, ISS, chat, setters)
Tracker->>API : fetchIssLocation()
API-->>Tracker : { lat, lon } or fallback
Tracker->>Utils : haversine() and calculateSpeed()
Utils-->>Tracker : distance and speed
Tracker->>Hook : addSpeed(speed)
Tracker->>Hook : addIssPosition({lat, lon, ts})
Hook-->>Provider : Update state (bounded histories)
Provider-->>Tracker : New context values
```

**Diagram sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)

## Detailed Component Analysis

### AppContext Provider and Context Definition
- Context definition: A null-initialized context object is exported for use by consumers.
- Provider implementation:
  - Initializes theme and chat messages via useLocalStorage with default values.
  - Manages ISS telemetry arrays and scalars with bounded growth to control memory and render cost.
  - Exposes memoized callbacks for theme toggling, adding ISS positions, adding speed samples, adding chat messages, and clearing chat.
  - Memoizes the context value to avoid unnecessary re-renders of consumers.

```mermaid
classDiagram
class AppContext {
+object "null-initialized"
}
class AppProvider {
+string theme
+array issPositions
+array issSpeedHistory
+object issCurrent
+date issLastUpdated
+object astrosData
+array newsData
+array chatMessages
+toggleTheme() void
+addIssPosition(position) void
+addSpeed(speed) void
+addChatMessage(message) void
+clearChat() void
+setAstrosData(data) void
+setNewsData(data) void
}
AppProvider --> AppContext : "provides value"
```

**Diagram sources**
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)

**Section sources**
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)

### Theme Management with Persistence
- Theme state is initialized from localStorage with a default of dark mode.
- The toggleTheme callback flips between dark and light modes.
- useLocalStorage ensures the theme value is written to and read from localStorage automatically.

```mermaid
flowchart TD
Start(["Toggle Theme"]) --> Read["Read stored theme from localStorage"]
Read --> Decide{"Is current theme 'dark'?"}
Decide --> |Yes| SetLight["Set theme to 'light'"]
Decide --> |No| SetDark["Set theme to 'dark'"]
SetLight --> Persist["Write to localStorage('iss_theme')"]
SetDark --> Persist
Persist --> End(["Provider re-renders with new theme"])
```

**Diagram sources**
- [AppContext.jsx:6](file://src/store/AppContext.jsx#L6)
- [AppContext.jsx:15-17](file://src/store/AppContext.jsx#L15-L17)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)

**Section sources**
- [AppContext.jsx:6](file://src/store/AppContext.jsx#L6)
- [AppContext.jsx:15-17](file://src/store/AppContext.jsx#L15-L17)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)

### ISS Tracking Data Management
- Real-time updates are polled periodically. Each cycle:
  - Fetches ISS coordinates via an API with fallback simulation.
  - Computes distance and speed using haversine geometry and time delta.
  - Updates current position, last updated timestamp, bounded positions history, and bounded speed history.
- Consumers can read current position, speed history, and derived metrics.

```mermaid
sequenceDiagram
participant Hook as "useIssTracking.js"
participant API as "iss.js"
participant Utils as "haversine.js"
participant Ctx as "useAppContext.js"
participant Prov as "AppContext.jsx"
Hook->>API : fetchIssLocation()
API-->>Hook : { lat, lon } or fallback
Hook->>Utils : haversine(prevLat, prevLon, lat, lon)
Utils-->>Hook : distance
Hook->>Utils : calculateSpeed(distance, dt)
Utils-->>Hook : speed
Hook->>Ctx : addSpeed(speed)
Hook->>Ctx : addIssPosition({lat, lon, ts})
Ctx-->>Prov : Update state
Prov-->>Hook : New context values
```

**Diagram sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:19-47](file://src/store/AppContext.jsx#L19-L47)

**Section sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:19-47](file://src/store/AppContext.jsx#L19-L47)

### Chat Message Storage and Interaction
- Chat messages are persisted to localStorage under a dedicated key.
- The provider enforces a maximum message count by dropping the oldest entries when capacity is exceeded.
- The ChatWindow component consumes context to display messages, append user and assistant messages, and clear chat history.

```mermaid
sequenceDiagram
participant UI as "ChatWindow.jsx"
participant Ctx as "useAppContext.js"
participant Prov as "AppContext.jsx"
participant HF as "HuggingFace API"
UI->>Ctx : addChatMessage({role : 'user', content})
Ctx-->>Prov : Update chatMessages (bounded)
UI->>HF : askHuggingFace(token, content, context)
HF-->>UI : reply
UI->>Ctx : addChatMessage({role : 'assistant', content : reply})
Ctx-->>Prov : Update chatMessages (bounded)
UI->>Ctx : clearChat()
Ctx-->>Prov : Reset chatMessages
```

**Diagram sources**
- [ChatWindow.jsx:47-68](file://src/chatbot/ChatWindow.jsx#L47-L68)
- [AppContext.jsx:37-47](file://src/store/AppContext.jsx#L37-L47)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)

**Section sources**
- [ChatWindow.jsx:33-80](file://src/chatbot/ChatWindow.jsx#L33-L80)
- [AppContext.jsx:13](file://src/store/AppContext.jsx#L13)
- [AppContext.jsx:37-47](file://src/store/AppContext.jsx#L37-L47)

### Consumer Hooks and Components
- useAppContext: Enforces that consumers are wrapped by the provider and returns the context value.
- useIssTracking: Orchestrates ISS polling, computes speed, and exposes current state and controls.
- IssTracker: A UI component that renders ISS stats and map using values from useIssTracking.
- useNews and useAstros: Consumers that populate news and astronaut data via setters exposed by the provider.

```mermaid
graph LR
USECTX["useAppContext.js"] --> CTXVAL["Context Value"]
USE_ISS["useIssTracking.js"] --> CTXVAL
ISS_UI["IssTracker.jsx"] --> USE_ISS
NEWS_HOOK["useNews.js"] --> CTXVAL
ASTROS_HOOK["useAstros.js"] --> CTXVAL
CHAT_WIN["ChatWindow.jsx"] --> CTXVAL
```

**Diagram sources**
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useIssTracking.js:7-15](file://src/hooks/useIssTracking.js#L7-L15)
- [IssTracker.jsx:8-9](file://src/components/IssTracker.jsx#L8-L9)
- [useNews.js:9](file://src/hooks/useNews.js#L9)
- [useAstros.js:7](file://src/hooks/useAstros.js#L7)
- [ChatWindow.jsx:34](file://src/chatbot/ChatWindow.jsx#L34)

**Section sources**
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useIssTracking.js:7-15](file://src/hooks/useIssTracking.js#L7-L15)
- [IssTracker.jsx:8-9](file://src/components/IssTracker.jsx#L8-L9)
- [useNews.js:9](file://src/hooks/useNews.js#L9)
- [useAstros.js:7](file://src/hooks/useAstros.js#L7)
- [ChatWindow.jsx:34](file://src/chatbot/ChatWindow.jsx#L34)

## Dependency Analysis
- Provider-to-context coupling: AppProvider depends on context.js for the context object and exports the provider.
- Hook-to-provider coupling: useAppContext depends on context.js and enforces provider presence.
- Consumer-to-provider coupling: useIssTracking, useNews, useAstros, and ChatWindow depend on useAppContext to access state and mutation functions.
- Utility dependencies: useIssTracking relies on haversine utilities for distance and speed calculations.
- Persistence dependencies: useLocalStorage is used by AppProvider for theme and chat message persistence.

```mermaid
graph TB
APP["App.jsx"] --> PROVIDER["AppContext.jsx"]
PROVIDER --> CTXDEF["context.js"]
PROVIDER --> LOCAL["useLocalStorage.js"]
PROVIDER --> HOOK["useAppContext.js"]
HOOK --> CONSUMERS["useIssTracking.js<br/>useNews.js<br/>useAstros.js<br/>ChatWindow.jsx"]
CONSUMERS --> UTILS["haversine.js<br/>formatters.js"]
```

**Diagram sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

**Section sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

## Performance Considerations
- Bounded histories:
  - Positions history is capped to a small fixed number to limit array growth and rendering costs.
  - Speed history is similarly capped to a small fixed number to keep computations lightweight.
  - Chat messages are capped to prevent unbounded growth in memory and localStorage.
- Memoization:
  - The provider memoizes the context value to minimize re-renders of consumers who do not depend on the changed fields.
  - Callbacks (toggleTheme, addIssPosition, addSpeed, addChatMessage, clearChat) are memoized to avoid recreating functions on each render.
- Polling cadence:
  - ISS updates occur at a fixed interval suitable for live-like telemetry without overwhelming the network or UI.
- Rendering helpers:
  - Formatting utilities are kept simple to avoid heavy computations during renders.
- LocalStorage overhead:
  - Persistence is handled via a dedicated hook to centralize IO and error handling, reducing duplication and risk.

Best practices for managing real-time data in the global state:
- Keep the global state shallow and granular; expose only what is needed to consumers.
- Use bounded histories for streaming data to cap memory and re-render costs.
- Prefer immutable updates and controlled mutation points (provider callbacks) to maintain predictable state transitions.
- Centralize persistence and error handling for shared resources (theme, chat) to ensure consistency across sessions.
- Avoid unnecessary re-renders by memoizing context values and callbacks.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and remedies:
- Context not provided:
  - Symptom: Error indicating the hook must be used within the provider.
  - Cause: Consumer is outside the provider boundary.
  - Fix: Ensure the app is wrapped with the provider at the root.
- localStorage errors:
  - Symptom: Warnings when reading/writing localStorage keys.
  - Cause: Browser restrictions or quota exceeded.
  - Fix: The hook handles exceptions gracefully; check browser storage limits and permissions.
- Chat history overflow:
  - Symptom: Old messages disappearing unexpectedly.
  - Cause: Automatic trimming when exceeding capacity.
  - Fix: Adjust capacity if needed; note that trimming maintains a reasonable limit.
- ISS fallback behavior:
  - Symptom: Simulated data shown instead of live telemetry.
  - Cause: Network failure or API timeout.
  - Fix: Verify network connectivity; the system falls back to simulated data and notifies the user.

**Section sources**
- [useAppContext.js:6-8](file://src/hooks/useAppContext.js#L6-L8)
- [useLocalStorage.js:8-11](file://src/hooks/useLocalStorage.js#L8-L11)
- [useLocalStorage.js:14-20](file://src/hooks/useLocalStorage.js#L14-L20)
- [AppContext.jsx:22-26](file://src/store/AppContext.jsx#L22-L26)
- [AppContext.jsx:30-34](file://src/store/AppContext.jsx#L30-L34)
- [AppContext.jsx:39-42](file://src/store/AppContext.jsx#L39-L42)
- [iss.js:10-13](file://src/api/iss.js#L10-L13)

## Conclusion
The ISS Intelligence Dashboard employs a focused, efficient global state model centered on a single provider that exposes theme, ISS telemetry, astronaut, news, and chat data. Persistence is achieved through a dedicated localStorage hook, and real-time updates are managed with bounded histories and memoized callbacks. Consumers use a simple hook to access context values and mutation functions, enabling scalable and maintainable state management across the application.

[No sources needed since this section summarizes without analyzing specific files]
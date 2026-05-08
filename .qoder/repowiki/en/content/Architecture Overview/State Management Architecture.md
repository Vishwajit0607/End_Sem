# State Management Architecture

<cite>
**Referenced Files in This Document**
- [App.jsx](file://src/App.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [useNews.js](file://src/hooks/useNews.js)
- [useAstros.js](file://src/hooks/useAstros.js)
- [Layout.jsx](file://src/components/Layout.jsx)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [Chatbot.jsx](file://src/chatbot/Chatbot.jsx)
- [ChatWindow.jsx](file://src/chatbot/ChatWindow.jsx)
- [iss.js](file://src/api/iss.js)
- [news.js](file://src/api/news.js)
- [astros.js](file://src/api/astros.js)
- [haversine.js](file://src/utils/haversine.js)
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
This document explains the React Context API-based state management architecture used in the project. It covers the AppProvider implementation, the centralized state structure (theme, ISS tracking, news, astronauts, and chat), the Provider pattern, context consumption via custom hooks, and state update mechanisms. It also documents the localStorage persistence strategy for theme preferences and chat messages, as well as data caching for news. Practical guidance is included for subscribing to state, optimizing context values, and avoiding unnecessary re-renders, along with the relationship between context providers and custom hooks for data fetching.

## Project Structure
The state management is centered around a single provider that supplies a consolidated context value to the app tree. Consumers use small, focused custom hooks to subscribe to specific slices of state and trigger updates through shared callbacks.

```mermaid
graph TB
subgraph "App Shell"
APP["App.jsx<br/>Wraps app with AppProvider"]
LAYOUT["Layout.jsx<br/>Consumes theme"]
DASH["Dashboard.jsx<br/>Consumes ISS, news, astros"]
CHATBOT["Chatbot.jsx<br/>Floating widget"]
CHATWIN["ChatWindow.jsx<br/>Consumes chat state"]
end
subgraph "State Layer"
CTX["context.js<br/>AppContext = createContext(null)"]
PROVIDER["AppContext.jsx<br/>AppProvider(value)"]
UAC["useAppContext.js<br/>useContext(AppContext)"]
end
subgraph "Hooks & Persistence"
UILS["useLocalStorage.js<br/>localStorage-backed state"]
UITRACK["useIssTracking.js<br/>ISS tracking hook"]
UINEWS["useNews.js<br/>News hook"]
UIASTRO["useAstros.js<br/>Astronauts hook"]
end
subgraph "API Layer"
API_ISS["api/iss.js<br/>fetchIssLocation()"]
API_NEWS["api/news.js<br/>fetchNews(), cache helpers"]
API_ASTROS["api/astros.js<br/>fetchAstros()"]
end
subgraph "Utilities"
UTIL_HV["utils/haversine.js<br/>haversine(), calculateSpeed()"]
DATA_FALL["data/fallback.js<br/>simulated ISS, demo news, astros"]
end
APP --> CTX
APP --> PROVIDER
LAYOUT --> UAC
DASH --> UITRACK
DASH --> UINEWS
DASH --> UIASTRO
CHATWIN --> UAC
UITRACK --> API_ISS
UITRACK --> UTIL_HV
UINEWS --> API_NEWS
UIASTRO --> API_ASTROS
API_ISS --> DATA_FALL
API_NEWS --> DATA_FALL
API_ASTROS --> DATA_FALL
PROVIDER --> UILS
```

**Diagram sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [useIssTracking.js:7-86](file://src/hooks/useIssTracking.js#L7-L86)
- [useNews.js:8-91](file://src/hooks/useNews.js#L8-L91)
- [useAstros.js:6-61](file://src/hooks/useAstros.js#L6-L61)
- [Layout.jsx:5-29](file://src/components/Layout.jsx#L5-L29)
- [Dashboard.jsx:10-34](file://src/pages/Dashboard.jsx#L10-L34)
- [ChatWindow.jsx:33-161](file://src/chatbot/ChatWindow.jsx#L33-L161)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [news.js:6-48](file://src/api/news.js#L6-L48)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [fallback.js:8-42](file://src/data/fallback.js#L8-L42)

**Section sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)

## Core Components
- AppProvider: Central state container that manages theme, ISS telemetry, news, astronauts, and chat state. It exposes memoized context value and persists theme and chat messages via localStorage-backed hooks.
- AppContext: React context initialized with null, later supplied by AppProvider.
- useAppContext: Hook that enforces usage within AppProvider and returns the current context value.
- useLocalStorage: Hook that reads/writes values to/from localStorage with safe error handling.

Key state slices and update mechanisms:
- Theme: Toggled via a callback; persisted automatically by the localStorage-backed state.
- ISS tracking: Positions and speed history are updated periodically; last updated timestamp tracks freshness.
- News: Loaded with optional caching; supports sorting and filtering.
- Astronauts: Loaded once if not present; supports refresh.
- Chat: Messages persisted to localStorage with a capped length; supports clearing.

**Section sources**
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)

## Architecture Overview
The architecture follows a Provider pattern:
- AppProvider composes state slices and action callbacks into a single context value.
- Consumers use useAppContext to access state and callbacks.
- Hooks encapsulate data fetching and side effects, interacting with the central store.

```mermaid
sequenceDiagram
participant Root as "App.jsx"
participant Provider as "AppProvider"
participant Ctx as "AppContext"
participant Consumer as "useAppContext consumer"
participant Hook as "Custom hook"
participant API as "API module"
Root->>Provider : Render with children
Provider->>Ctx : Provide value
Consumer->>Ctx : useContext(AppContext)
Ctx-->>Consumer : Context value
Consumer->>Hook : Call hook (e.g., useIssTracking)
Hook->>API : Fetch data
API-->>Hook : Data or fallback
Hook->>Consumer : Return derived state + actions
```

**Diagram sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)

## Detailed Component Analysis

### AppProvider and Context Composition
- State initialization: theme, ISS positions/history/current/lastUpdated, astros, news, selected news source, chat messages.
- Actions: toggleTheme, addIssPosition, addSpeed, addChatMessage, clearChat.
- Memoization: The context value is memoized to prevent unnecessary re-renders across consumers.
- Persistence: Theme and chat messages are backed by localStorage via useLocalStorage.

```mermaid
classDiagram
class AppProvider {
+state theme
+state issPositions
+state issSpeedHistory
+state issCurrent
+state issLastUpdated
+state astrosData
+state newsData
+state selectedNewsSource
+state chatMessages
+toggleTheme()
+addIssPosition(position)
+addSpeed(speed)
+addChatMessage(message)
+clearChat()
+memoized value
}
class AppContext {
<<React Context>>
}
AppProvider --> AppContext : "provides value"
```

**Diagram sources**
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [context.js:1-4](file://src/store/context.js#L1-L4)

**Section sources**
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [context.js:1-4](file://src/store/context.js#L1-L4)

### Theme Management and Persistence
- Theme state is initialized from localStorage under a specific key and toggled between dark and light modes.
- The Layout component applies a CSS class based on theme, enabling global styling changes.

```mermaid
flowchart TD
Start(["Toggle Theme"]) --> ReadLS["Read theme from localStorage"]
ReadLS --> Decide{"Is current theme 'dark'?"}
Decide --> |Yes| SetLight["Set theme to 'light'"]
Decide --> |No| SetDark["Set theme to 'dark'"]
SetLight --> Persist["Persist new theme to localStorage"]
SetDark --> Persist
Persist --> Notify["AppProvider re-renders with memoized value"]
Notify --> UI["Components consume theme via useAppContext"]
```

**Diagram sources**
- [AppContext.jsx:6](file://src/store/AppContext.jsx#L6)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [Layout.jsx:9](file://src/components/Layout.jsx#L9)

**Section sources**
- [AppContext.jsx:6](file://src/store/AppContext.jsx#L6)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [Layout.jsx:9](file://src/components/Layout.jsx#L9)

### ISS Tracking Data Flow
- Periodic polling fetches ISS position from an API with a fallback to simulated data.
- Speed is computed using the Haversine formula and time delta; both position and speed history are maintained with bounded lengths.
- Consumers receive current position, speed history, last updated timestamp, and a refresh function.

```mermaid
sequenceDiagram
participant Hook as "useIssTracking"
participant API as "api/iss.js"
participant HV as "utils/haversine.js"
participant Store as "AppProvider"
participant UI as "Dashboard.jsx"
Hook->>API : fetchIssLocation()
API-->>Hook : { data, fallback }
Hook->>HV : haversine(prevLat, prevLon, lat, lon)
HV-->>Hook : distance
Hook->>Hook : compute speed = distance/time
Hook->>Store : addSpeed(speed)
Hook->>Store : addIssPosition({lat, lon, timestamp})
Store-->>UI : issCurrent, issPositions, issSpeedHistory, issLastUpdated
```

**Diagram sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:20-44](file://src/store/AppContext.jsx#L20-L44)
- [Dashboard.jsx:10-13](file://src/pages/Dashboard.jsx#L10-L13)

**Section sources**
- [useIssTracking.js:7-86](file://src/hooks/useIssTracking.js#L7-L86)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:20-44](file://src/store/AppContext.jsx#L20-L44)
- [Dashboard.jsx:10-13](file://src/pages/Dashboard.jsx#L10-L13)

### News Data Fetching and Caching
- News hook loads data from an external API using a configured key, with a fallback to demo data when the key is missing.
- A local cache is used to serve recent data immediately, with a TTL mechanism to invalidate stale entries.
- Sorting and filtering are supported via hook-provided state and callbacks.

```mermaid
flowchart TD
Start(["useNews loadNews(force)"]) --> Force{"Force refresh?"}
Force --> |No| CheckCache["getCachedNews()"]
CheckCache --> HasCache{"Cache exists and fresh?"}
HasCache --> |Yes| UseCache["Set newsData from cache"]
HasCache --> |No| FetchAPI["fetchNews(apiKey)"]
Force --> |Yes| FetchAPI
FetchAPI --> SetState["setNewsData(articles)"]
SetState --> SetFallback["setUsingFallback(fallback)"]
SetFallback --> MaybeCache{"Fallback?"}
MaybeCache --> |No| SaveCache["setCachedNews(articles)"]
MaybeCache --> |Yes| SkipCache["Skip cache"]
SaveCache --> Done(["Return"])
SkipCache --> Done
UseCache --> Done
```

**Diagram sources**
- [useNews.js:16-45](file://src/hooks/useNews.js#L16-L45)
- [news.js:6-48](file://src/api/news.js#L6-L48)

**Section sources**
- [useNews.js:8-91](file://src/hooks/useNews.js#L8-L91)
- [news.js:6-48](file://src/api/news.js#L6-L48)

### Astronauts Data Loading
- Loads astronaut data once if not already present, with a fallback to demo data when the live API is unavailable.
- Provides a refresh function to reload data on demand.

```mermaid
sequenceDiagram
participant Hook as "useAstros"
participant API as "api/astros.js"
participant Store as "AppProvider"
Hook->>Store : Check astrosData
alt Not present
Hook->>API : fetchAstros()
API-->>Hook : { data, fallback }
Hook->>Store : setAstrosData(data)
else Present
Hook-->>Hook : No-op
end
```

**Diagram sources**
- [useAstros.js:12-42](file://src/hooks/useAstros.js#L12-L42)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)

**Section sources**
- [useAstros.js:6-61](file://src/hooks/useAstros.js#L6-L61)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)

### Chat Functionality and Persistence
- Chat messages are persisted to localStorage with a capped length to limit memory usage.
- The ChatWindow component consumes chat state and exposes actions to add messages and clear the chat.
- A context builder composes ISS, news, and astronaut data to enrich AI prompts.

```mermaid
sequenceDiagram
participant UI as "ChatWindow"
participant Store as "AppProvider"
participant HF as "api/huggingface (external)"
participant Demo as "fallback data"
UI->>Store : addChatMessage({role : 'user', content})
UI->>HF : askHuggingFace(token, content, context)
alt HF responds
HF-->>UI : reply
UI->>Store : addChatMessage({role : 'assistant', content : reply})
else HF fails
UI->>Store : addChatMessage(fallback message)
end
UI->>Store : clearChat()
```

**Diagram sources**
- [ChatWindow.jsx:33-80](file://src/chatbot/ChatWindow.jsx#L33-L80)
- [AppContext.jsx:38-48](file://src/store/AppContext.jsx#L38-L48)
- [fallback.js:8-42](file://src/data/fallback.js#L8-L42)

**Section sources**
- [ChatWindow.jsx:33-161](file://src/chatbot/ChatWindow.jsx#L33-L161)
- [AppContext.jsx:14](file://src/store/AppContext.jsx#L14)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)

### Context Consumption Through Custom Hooks
- useAppContext: Enforces provider usage and returns the current context value.
- useIssTracking, useNews, useAstros: Encapsulate data fetching, caching, and state updates; expose derived state and actions.

```mermaid
classDiagram
class useAppContext {
+returns context value
+throws if used outside provider
}
class useIssTracking {
+returns issCurrent, positions, speedHistory, loading, error, refresh
}
class useNews {
+returns articles, loading, error, refresh, filters
}
class useAstros {
+returns data, loading, error, refresh
}
useAppContext <.. useIssTracking : "consumes"
useAppContext <.. useNews : "consumes"
useAppContext <.. useAstros : "consumes"
```

**Diagram sources**
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useIssTracking.js:7-86](file://src/hooks/useIssTracking.js#L7-L86)
- [useNews.js:8-91](file://src/hooks/useNews.js#L8-L91)
- [useAstros.js:6-61](file://src/hooks/useAstros.js#L6-L61)

**Section sources**
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useIssTracking.js:7-86](file://src/hooks/useIssTracking.js#L7-L86)
- [useNews.js:8-91](file://src/hooks/useNews.js#L8-L91)
- [useAstros.js:6-61](file://src/hooks/useAstros.js#L6-L61)

## Dependency Analysis
- Provider-to-consumer coupling is loose: consumers depend on the context contract, not on internal state shapes.
- Hooks encapsulate side effects and data logic, reducing provider complexity.
- Persistence is isolated in useLocalStorage and API cache helpers, minimizing cross-cutting concerns.

```mermaid
graph LR
AppProvider --> useAppContext
AppProvider --> useLocalStorage
useIssTracking --> AppProvider
useNews --> AppProvider
useAstros --> AppProvider
ChatWindow --> AppProvider
useIssTracking --> api_iss
useNews --> api_news
useAstros --> api_astros
api_iss --> fallback
api_news --> fallback
api_astros --> fallback
```

**Diagram sources**
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [useNews.js:16-45](file://src/hooks/useNews.js#L16-L45)
- [useAstros.js:12-42](file://src/hooks/useAstros.js#L12-L42)
- [ChatWindow.jsx:33-80](file://src/chatbot/ChatWindow.jsx#L33-L80)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [news.js:6-48](file://src/api/news.js#L6-L48)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [fallback.js:8-42](file://src/data/fallback.js#L8-L42)

**Section sources**
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [useNews.js:16-45](file://src/hooks/useNews.js#L16-L45)
- [useAstros.js:12-42](file://src/hooks/useAstros.js#L12-L42)
- [ChatWindow.jsx:33-80](file://src/chatbot/ChatWindow.jsx#L33-L80)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [news.js:6-48](file://src/api/news.js#L6-L48)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [fallback.js:8-42](file://src/data/fallback.js#L8-L42)

## Performance Considerations
- Context value memoization: The provider memoizes the context value to avoid re-renders for consumers not subscribed to the changed slice.
- Local storage persistence: Theme and chat messages are persisted efficiently; chat history is capped to limit growth.
- Data caching: News data is cached with TTL to reduce network requests and improve perceived performance.
- Bounded histories: ISS positions and speed history are capped to control memory usage.
- Interval-based polling: ISS updates occur at fixed intervals; consider throttling or pausing when the tab is inactive.

Best practices:
- Keep context value minimal and granular; consumers should only subscribe to what they need.
- Use useCallback for action callbacks to stabilize references across renders.
- Prefer useMemo for derived values inside hooks to avoid recomputation.
- Avoid spreading large objects into context; pass only necessary fields.
- Debounce or throttle frequent updates (e.g., chat input) to reduce render pressure.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Context not found: Ensure components consuming useAppContext are rendered within AppProvider; otherwise, an error is thrown.
- API failures and fallbacks: When external APIs are unavailable, the system falls back to demo data; verify fallback indicators and logs.
- localStorage errors: The localStorage hook catches and warns on write/read errors; check browser storage limits and privacy settings.
- Chat history not persisting: Confirm the localStorage key for chat messages and verify that the cap logic is not trimming messages prematurely.
- News cache invalidation: If stale data appears, confirm TTL logic and manual cache clearing.

**Section sources**
- [useAppContext.js:6-9](file://src/hooks/useAppContext.js#L6-L9)
- [iss.js:10-13](file://src/api/iss.js#L10-L13)
- [news.js:16-19](file://src/api/news.js#L16-L19)
- [astros.js:10-13](file://src/api/astros.js#L10-L13)
- [useLocalStorage.js:8-19](file://src/hooks/useLocalStorage.js#L8-L19)
- [ChatWindow.jsx:77-80](file://src/chatbot/ChatWindow.jsx#L77-L80)

## Conclusion
The application employs a clean, scalable Context API architecture:
- A single provider supplies a consolidated context value with memoization.
- Custom hooks encapsulate data fetching, caching, and side effects, keeping the provider lean.
- Persistence and caching strategies ensure resilience and performance.
- Consumers subscribe to specific state slices and trigger updates through shared callbacks, enabling predictable and maintainable state management.

[No sources needed since this section summarizes without analyzing specific files]
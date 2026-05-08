# Internal API Abstraction

<cite>
**Referenced Files in This Document**
- [useNews.js](file://src/hooks/useNews.js)
- [news.js](file://src/api/news.js)
- [NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [iss.js](file://src/api/iss.js)
- [haversine.js](file://src/utils/haversine.js)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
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
This document explains the internal API abstraction patterns and custom hook implementations used to power the ISS Intelligence Dashboard. It focuses on three primary hooks:
- useNews: Handles news fetching, caching, sorting, filtering, and fallback logic.
- useIssTracking: Manages real-time ISS position updates, speed computation, and circular buffers for historical data.
- useLocalStorage: Provides a reusable persistence mechanism for client-side state.

It also documents integration with React Context (AppContext), error handling strategies, performance optimizations, and usage patterns across components.

## Project Structure
The system follows a layered structure:
- Hooks encapsulate cross-cutting concerns (fetching, caching, timers, persistence).
- API modules abstract network calls and provide deterministic fallbacks.
- Utilities implement shared algorithms (e.g., orbital distance/speed).
- Store (AppContext) centralizes state and exposes actions to hooks.
- Pages and components consume hooks and render UI.

```mermaid
graph TB
subgraph "UI Layer"
DP["Dashboard.jsx"]
NP["NewsPage.jsx"]
IT["IssTracker.jsx"]
NS["NewsSearch.jsx"]
end
subgraph "Hooks"
HN["useNews.js"]
HIT["useIssTracking.js"]
HLS["useLocalStorage.js"]
end
subgraph "Store"
AC["AppContext.jsx"]
CTX["context.js"]
end
subgraph "API"
AN["news.js"]
AI["iss.js"]
AF["fallback.js"]
end
subgraph "Utils"
HV["haversine.js"]
end
DP --> HN
DP --> HIT
NP --> HN
IT --> HIT
NS --> HN
HN --> AN
AN --> AF
HN --> AC
HN --> CTX
HIT --> AI
AI --> AF
HIT --> HV
HIT --> AC
HIT --> CTX
HLS --> AC
```

**Diagram sources**
- [Dashboard.jsx:10-34](file://src/pages/Dashboard.jsx#L10-L34)
- [NewsPage.jsx:8-85](file://src/pages/NewsPage.jsx#L8-L85)
- [IssTracker.jsx:7-69](file://src/components/IssTracker.jsx#L7-L69)
- [NewsSearch.jsx:3-52](file://src/components/NewsSearch.jsx#L3-L52)
- [useNews.js:8-91](file://src/hooks/useNews.js#L8-L91)
- [useIssTracking.js:7-86](file://src/hooks/useIssTracking.js#L7-L86)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [news.js:6-49](file://src/api/news.js#L6-L49)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [fallback.js:8-25](file://src/data/fallback.js#L8-L25)

**Section sources**
- [Dashboard.jsx:10-34](file://src/pages/Dashboard.jsx#L10-L34)
- [NewsPage.jsx:8-85](file://src/pages/NewsPage.jsx#L8-L85)
- [IssTracker.jsx:7-69](file://src/components/IssTracker.jsx#L7-L69)
- [NewsSearch.jsx:3-52](file://src/components/NewsSearch.jsx#L3-L52)
- [useNews.js:8-91](file://src/hooks/useNews.js#L8-L91)
- [useIssTracking.js:7-86](file://src/hooks/useIssTracking.js#L7-L86)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [news.js:6-49](file://src/api/news.js#L6-L49)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [fallback.js:8-25](file://src/data/fallback.js#L8-L25)

## Core Components
- useNews: Fetches science news, applies 15-minute TTL caching, supports search and sort, and integrates with AppContext for global state and toast feedback.
- useIssTracking: Polls ISS location every 15 seconds, computes instantaneous speed via Haversine distance, maintains circular buffers for positions and speeds, and integrates with AppContext for state synchronization.
- useLocalStorage: Provides a robust, resilient hook for persisting arbitrary values to localStorage with safe read/write error handling.

**Section sources**
- [useNews.js:8-91](file://src/hooks/useNews.js#L8-L91)
- [useIssTracking.js:7-86](file://src/hooks/useIssTracking.js#L7-L86)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)

## Architecture Overview
The architecture centers around a single source-of-truth store (AppContext) that exposes state and action callbacks. Hooks encapsulate side effects and transform data for UI consumption. API modules abstract network calls and provide deterministic fallbacks. Utilities implement domain-specific computations.

```mermaid
sequenceDiagram
participant UI as "UI Component"
participant Hook as "Custom Hook"
participant Store as "AppContext"
participant API as "API Module"
participant Utils as "Utilities"
UI->>Hook : "Consume hook"
Hook->>Store : "Read state / dispatch actions"
alt "Needs fresh data"
Hook->>API : "Call fetch function"
API-->>Hook : "{ data, fallback }"
Hook->>Store : "Update state (positions/speeds/news)"
else "Using cached data"
Hook->>Store : "Read cached data"
end
Hook->>Utils : "Compute metrics (e.g., speed)"
Hook-->>UI : "Return derived state"
```

**Diagram sources**
- [useNews.js:16-45](file://src/hooks/useNews.js#L16-L45)
- [news.js:6-20](file://src/api/news.js#L6-L20)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)

## Detailed Component Analysis

### useNews Hook Architecture
- Responsibilities:
  - Fetch news from a remote API or fallback to demo data.
  - Apply 15-minute TTL caching to localStorage with timestamp validation.
  - Provide reactive filters (search) and sorts (date/source).
  - Integrate with AppContext for global news state and toast notifications.
- Caching Mechanism:
  - Reads a cached payload keyed by a fixed localStorage key.
  - Validates TTL and discards stale entries.
  - Writes fresh articles with timestamp upon successful fetch (non-fallback).
- Search and Sort:
  - Filters articles by title/description against a case-insensitive query.
  - Supports multiple sort orders: newest/oldest, A-Z source.
- Error Handling:
  - Catches errors during fetch, sets error state, and displays toast.
  - Falls back to demo data when API key is missing or request fails.
- Usage Example:
  - Consume in NewsPage to render cards, handle loading/error states, and expose controls for refresh, search, and sort.
  - Pass props to NewsSearch for controlled inputs and actions.

```mermaid
flowchart TD
Start(["useNews init"]) --> CheckCache["Check localStorage cache"]
CheckCache --> HasCache{"Cache valid?"}
HasCache --> |Yes| LoadFromCache["Load articles from cache<br/>Set global news state"]
HasCache --> |No| FetchRemote["Fetch from remote API"]
FetchRemote --> ApiSuccess{"API success?"}
ApiSuccess --> |Yes| ParseData["Parse articles"]
ParseData --> SetGlobal["Set global news state"]
SetGlobal --> MaybeCache{"Fallback?"}
MaybeCache --> |No| SaveCache["Save to cache with timestamp"]
MaybeCache --> |Yes| SkipCache["Skip cache write"]
ApiSuccess --> |No| UseDemo["Use demo news"]
UseDemo --> SetGlobal
SaveCache --> Done(["Ready"])
SkipCache --> Done
LoadFromCache --> Done
```

**Diagram sources**
- [useNews.js:16-45](file://src/hooks/useNews.js#L16-L45)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [AppContext.jsx:11-12](file://src/store/AppContext.jsx#L11-L12)

**Section sources**
- [useNews.js:8-91](file://src/hooks/useNews.js#L8-L91)
- [news.js:6-49](file://src/api/news.js#L6-L49)
- [NewsPage.jsx:8-85](file://src/pages/NewsPage.jsx#L8-L85)
- [NewsSearch.jsx:3-52](file://src/components/NewsSearch.jsx#L3-L52)

### useIssTracking Hook Implementation
- Responsibilities:
  - Poll ISS location every 15 seconds.
  - Compute instantaneous speed using Haversine distance and elapsed time.
  - Maintain circular buffers for recent positions and speed history.
  - Integrate with AppContext for current position, history, and timestamps.
- Real-time Polling:
  - Uses an interval to refresh position periodically.
  - Clears interval on unmount to prevent leaks.
- Position Data Management:
  - Stores latest position and updates last-updated timestamp.
  - Maintains up to 15 most recent positions (FIFO eviction).
- Speed History:
  - Computes speed every update and stores up to 30 data points.
- Fallback Handling:
  - Uses simulated ISS data when the live API is unavailable.
- Usage Example:
  - Consumed by IssTracker to render stats, map, and auto-refresh controls.

```mermaid
sequenceDiagram
participant Timer as "Interval"
participant Hook as "useIssTracking"
participant API as "fetchIssLocation"
participant Util as "haversine/calculateSpeed"
participant Store as "AppContext"
Timer->>Hook : "Trigger refresh()"
Hook->>API : "fetchIssLocation()"
API-->>Hook : "{ data, fallback }"
Hook->>Hook : "Parse lat/lon, compute distance/time"
Hook->>Util : "haversine(prev, curr)"
Util-->>Hook : "distance km"
Hook->>Util : "calculateSpeed(distance, dt)"
Util-->>Hook : "speed km/h"
Hook->>Store : "addSpeed(speed)"
Hook->>Store : "addIssPosition({lat, lon, ts})"
Hook-->>Timer : "Await next tick"
```

**Diagram sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)

**Section sources**
- [useIssTracking.js:7-86](file://src/hooks/useIssTracking.js#L7-L86)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [IssTracker.jsx:7-69](file://src/components/IssTracker.jsx#L7-L69)
- [Dashboard.jsx:6-13](file://src/pages/Dashboard.jsx#L6-L13)

### useLocalStorage Hook for Persistence and Synchronization
- Responsibilities:
  - Initialize state from localStorage with a safe parse.
  - Persist updates to localStorage with error handling.
  - Provide a tuple for controlled state updates.
- Patterns:
  - Defensive parsing to avoid crashes on malformed data.
  - Try/catch around writes to isolate storage failures.
  - Memoized initialization avoids repeated IO on mount.
- Integration:
  - Used by AppContext to persist theme and chat messages.
  - Can be composed by other hooks for per-feature persistence.

```mermaid
flowchart TD
Init(["Initialize state"]) --> ReadLS["Read localStorage by key"]
ReadLS --> ParseOK{"Parsed OK?"}
ParseOK --> |Yes| SetState["Set state from localStorage"]
ParseOK --> |No| UseInitial["Use initial value"]
SetState --> Ready(["Ready"])
UseInitial --> Ready
Ready --> Update["On state change"]
Update --> WriteLS["Write to localStorage"]
WriteLS --> Done(["Persisted"])
```

**Diagram sources**
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [AppContext.jsx:6-13](file://src/store/AppContext.jsx#L6-L13)

**Section sources**
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [AppContext.jsx:6-13](file://src/store/AppContext.jsx#L6-L13)

### React Context Integration (AppContext)
- Purpose:
  - Centralizes shared state and action callbacks for ISS positions, speed history, current position, last updated, astronaut data, news data, and chat messages.
- Actions:
  - addIssPosition: Updates current position, last updated, and enforces FIFO for positions.
  - addSpeed: Appends speed measurements with FIFO for speed history.
  - setNewsData: Updates global news array.
  - setAstrosData: Updates astronaut data.
  - Chat persistence via useLocalStorage.
- Provider:
  - Exposes memoized value to avoid unnecessary re-renders.

```mermaid
classDiagram
class AppProvider {
+theme
+issPositions
+issSpeedHistory
+issCurrent
+issLastUpdated
+astrosData
+newsData
+chatMessages
+toggleTheme()
+addIssPosition(position)
+addSpeed(speed)
+setNewsData(data)
+setAstrosData(data)
+addChatMessage(message)
+clearChat()
}
class useNews {
+loadNews(force)
+refresh()
+articles
+loading
+error
+usingFallback
+searchQuery
+sortBy
}
class useIssTracking {
+refresh()
+current
+positions
+speedHistory
+currentSpeed
+lastUpdated
+totalTracked
+loading
+error
+usingFallback
}
AppProvider <.. useNews : "provides state/actions"
AppProvider <.. useIssTracking : "provides state/actions"
```

**Diagram sources**
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [useNews.js:8-91](file://src/hooks/useNews.js#L8-L91)
- [useIssTracking.js:7-86](file://src/hooks/useIssTracking.js#L7-L86)

**Section sources**
- [AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [context.js:1-4](file://src/store/context.js#L1-L4)

## Dependency Analysis
- Hook-to-API:
  - useNews depends on news.js for remote fetch and cache helpers.
  - useIssTracking depends on iss.js for live position and fallback generator.
- Hook-to-Store:
  - Both hooks depend on AppContext for state and actions.
- Utilities:
  - useIssTracking depends on haversine.js for distance/speed computation.
- Fallbacks:
  - news.js and iss.js both fall back to demo data when APIs are unavailable.
- UI Integration:
  - Dashboard.jsx composes useNews and useIssTracking.
  - NewsPage.jsx composes useNews and renders NewsSearch and NewsCard.
  - IssTracker.jsx composes useIssTracking and renders stats and map.

```mermaid
graph LR
HN["useNews.js"] --> AN["news.js"]
HN --> AC["AppContext.jsx"]
HN --> CTX["context.js"]
HIT["useIssTracking.js"] --> AI["iss.js"]
HIT --> HV["haversine.js"]
HIT --> AC
HIT --> CTX
DP["Dashboard.jsx"] --> HN
DP --> HIT
NP["NewsPage.jsx"] --> HN
IT["IssTracker.jsx"] --> HIT
```

**Diagram sources**
- [useNews.js:1-4](file://src/hooks/useNews.js#L1-L4)
- [news.js:1-2](file://src/api/news.js#L1-L2)
- [useIssTracking.js:1-5](file://src/hooks/useIssTracking.js#L1-L5)
- [iss.js:1-2](file://src/api/iss.js#L1-L2)
- [haversine.js:1-2](file://src/utils/haversine.js#L1-L2)
- [AppContext.jsx:1-3](file://src/store/AppContext.jsx#L1-L3)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [Dashboard.jsx:6-13](file://src/pages/Dashboard.jsx#L6-L13)
- [NewsPage.jsx:3](file://src/pages/NewsPage.jsx#L3)
- [IssTracker.jsx:3](file://src/components/IssTracker.jsx#L3)

**Section sources**
- [useNews.js:1-4](file://src/hooks/useNews.js#L1-L4)
- [news.js:1-2](file://src/api/news.js#L1-L2)
- [useIssTracking.js:1-5](file://src/hooks/useIssTracking.js#L1-L5)
- [iss.js:1-2](file://src/api/iss.js#L1-L2)
- [haversine.js:1-2](file://src/utils/haversine.js#L1-L2)
- [AppContext.jsx:1-3](file://src/store/AppContext.jsx#L1-L3)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [Dashboard.jsx:6-13](file://src/pages/Dashboard.jsx#L6-L13)
- [NewsPage.jsx:3](file://src/pages/NewsPage.jsx#L3)
- [IssTracker.jsx:3](file://src/components/IssTracker.jsx#L3)

## Performance Considerations
- useNews
  - Caching with 15-minute TTL reduces network requests and improves perceived performance.
  - Sorting and filtering operate on arrays; keep article counts reasonable to avoid heavy UI work.
- useIssTracking
  - Fixed 15-second polling interval balances responsiveness with resource usage.
  - Circular buffers cap memory growth for positions and speed history.
  - Haversine calculation is lightweight but avoid calling excessively outside the interval loop.
- useLocalStorage
  - Initialization reads occur once; writes are throttled by state updates.
  - Wrap writes in try/catch to prevent UI stalls from storage errors.
- General
  - Memoize derived values in AppContext to minimize re-renders.
  - Debounce or throttle UI inputs (e.g., search) if needed.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- News API Key Missing
  - Symptom: Demo news shown with fallback indicator.
  - Cause: Environment variable not configured.
  - Action: Set the required environment variable or rely on demo data.
  - Section sources
    - [news.js:7-10](file://src/api/news.js#L7-L10)
    - [useNews.js:28-36](file://src/hooks/useNews.js#L28-L36)
- Network Failures
  - Symptom: Toast indicates failure; UI shows error state.
  - Cause: Request timeout or server error.
  - Action: Retry via refresh; fallback data is used automatically.
  - Section sources
    - [news.js:16-19](file://src/api/news.js#L16-L19)
    - [useNews.js:37-42](file://src/hooks/useNews.js#L37-L42)
    - [iss.js:10-13](file://src/api/iss.js#L10-L13)
    - [useIssTracking.js:53-58](file://src/hooks/useIssTracking.js#L53-L58)
- LocalStorage Errors
  - Symptom: Warnings logged; persistence fails silently.
  - Cause: Corrupted data or quota exceeded.
  - Action: Clear browser storage or reduce persisted payload sizes.
  - Section sources
    - [useLocalStorage.js:8-19](file://src/hooks/useLocalStorage.js#L8-L19)
    - [AppContext.jsx:13-13](file://src/store/AppContext.jsx#L13-L13)
- Memory Growth
  - Symptom: Slowdown over time.
  - Cause: Unbounded arrays.
  - Action: Verify circular buffer limits for positions and speed history.
  - Section sources
    - [AppContext.jsx:24-26](file://src/store/AppContext.jsx#L24-L26)
    - [AppContext.jsx:32-34](file://src/store/AppContext.jsx#L32-L34)

## Conclusion
The dashboard leverages clean separation of concerns:
- Hooks encapsulate side effects and data transformations.
- API modules provide reliable fallbacks and timeouts.
- AppContext centralizes state and actions, enabling predictable updates.
- Utilities implement precise calculations for orbital dynamics.
This design yields robust error handling, efficient caching, and scalable performance across real-time and static data flows.
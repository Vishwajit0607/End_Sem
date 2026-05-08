# Data Flow Patterns

<cite>
**Referenced Files in This Document**
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [iss.js](file://src/api/iss.js)
- [astros.js](file://src/api/astros.js)
- [news.js](file://src/api/news.js)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [useAstros.js](file://src/hooks/useAstros.js)
- [useNews.js](file://src/hooks/useNews.js)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [IssMap.jsx](file://src/map/IssMap.jsx)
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
This document explains the data flow architecture patterns across the application. It focuses on the unidirectional data flow from API services through custom hooks to components via React Context. It also documents polling mechanisms for real-time updates, caching strategies with TTL expiration, error handling patterns, the circular buffer implementation for ISS position history, local storage integration for persistence, and the observer pattern for real-time updates. Examples of async data fetching, loading state management, and optimistic updates are included, along with how different data sources integrate into the unified state management system.

## Project Structure
The application follows a clear separation of concerns:
- API services encapsulate external data retrieval and fallback logic.
- Custom hooks orchestrate async data fetching, caching, and state updates.
- React Context provides a centralized store for shared state.
- Components consume hook-provided data and trigger actions.
- Utilities implement mathematical calculations for speed estimation.
- Local storage persists user preferences and chat messages.

```mermaid
graph TB
subgraph "Context Layer"
Ctx["AppContext Provider<br/>Centralized State"]
end
subgraph "Hooks Layer"
HookIss["useIssTracking"]
HookAstro["useAstros"]
HookNews["useNews"]
HookCtx["useAppContext"]
HookLS["useLocalStorage"]
end
subgraph "API Layer"
ApiIss["fetchIssLocation"]
ApiAstro["fetchAstros"]
ApiNews["fetchNews / getCachedNews / setCachedNews"]
end
subgraph "Components"
PageDash["Dashboard"]
PageNews["NewsPage"]
CompIss["IssTracker"]
Map["IssMap"]
end
subgraph "Utilities"
Utils["haversine / calculateSpeed"]
Fallback["Simulated ISS / Astro / News Demo"]
end
PageDash --> CompIss
PageDash --> HookIss
PageDash --> HookAstro
PageDash --> HookNews
PageNews --> HookNews
CompIss --> HookIss
CompIss --> Map
HookIss --> HookCtx
HookAstro --> HookCtx
HookNews --> HookCtx
HookCtx --> Ctx
HookIss --> ApiIss
HookAstro --> ApiAstro
HookNews --> ApiNews
ApiIss --> Fallback
ApiAstro --> Fallback
ApiNews --> Fallback
HookIss --> Utils
HookIss --> Fallback
HookNews --> Fallback
HookAstro --> Fallback
```

**Diagram sources**
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [Dashboard.jsx:1-35](file://src/pages/Dashboard.jsx#L1-L35)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

**Section sources**
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [Dashboard.jsx:1-35](file://src/pages/Dashboard.jsx#L1-L35)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

## Core Components
- Centralized Context Provider: Manages global state (ISS positions, speed history, current ISS data, astro data, news data, chat messages, theme) and exposes actions to update them. It also integrates local storage-backed state for theme and chat messages.
- Custom Hooks:
  - useIssTracking: Polls ISS location, computes speed deltas, manages loading/error states, and updates circular buffers for positions and speed history.
  - useAstros: Fetches astronaut data once or on demand, handles fallbacks, and manages loading/error states.
  - useNews: Loads news with cache-first strategy, applies sorting/search filters, and manages loading/error states.
- API Services:
  - fetchIssLocation: Calls the ISS API with timeout and falls back to simulated data on failure.
  - fetchAstros: Calls the Astros API with timeout and falls back to static data on failure.
  - fetchNews, getCachedNews, setCachedNews: Handles API key presence, network errors, and TTL-based cache.
- Utilities:
  - haversine and calculateSpeed: Compute distance and speed between consecutive ISS positions.
  - fallback data: Provides simulated ISS positions and demo news/astro data.

**Section sources**
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

## Architecture Overview
The system implements a unidirectional data flow:
- Components call custom hooks to request data.
- Hooks invoke API services, manage loading/error states, and update Context.
- Context stores state and exposes actions to components.
- Components re-render based on Context updates.
- Real-time updates are driven by polling intervals and local storage persistence.

```mermaid
sequenceDiagram
participant UI as "Component"
participant Hook as "Custom Hook"
participant API as "API Service"
participant Ctx as "AppContext"
participant Util as "Utilities"
UI->>Hook : Request data / trigger action
Hook->>API : Call service (with timeout)
API-->>Hook : { data, fallback? }
Hook->>Util : Compute metrics (optional)
Hook->>Ctx : Update state (add position / speed / data)
Ctx-->>UI : Provide derived state and actions
UI-->>UI : Render with loading/error/fallback indicators
```

**Diagram sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [useAstros.js:15-36](file://src/hooks/useAstros.js#L15-L36)
- [useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [news.js:6-20](file://src/api/news.js#L6-L20)
- [AppContext.jsx:20-44](file://src/store/AppContext.jsx#L20-L44)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)

## Detailed Component Analysis

### Unidirectional Data Flow and Context Integration
- AppContext Provider holds state slices and exposes setters/actions. It wraps the app tree and ensures hooks can safely access state.
- useAppContext enforces consumption within AppProvider and centralizes access to context values.
- Components depend on hooks, not directly on Context, preserving clean boundaries.

```mermaid
flowchart TD
Start(["Component Mount"]) --> HookCall["Hook requests data"]
HookCall --> APIReq["API call with timeout"]
APIReq --> APISuccess{"API success?"}
APISuccess --> |Yes| UpdateCtx["Update Context state"]
APISuccess --> |No| Fallback["Use fallback data"]
Fallback --> UpdateCtx
UpdateCtx --> Render["Re-render components via Context"]
Render --> End(["UI reflects latest state"])
```

**Diagram sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [useAstros.js:15-36](file://src/hooks/useAstros.js#L15-L36)
- [useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [AppContext.jsx:50-89](file://src/store/AppContext.jsx#L50-L89)

**Section sources**
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [Dashboard.jsx:10-34](file://src/pages/Dashboard.jsx#L10-L34)

### ISS Tracking: Polling, Circular Buffers, and Speed Calculation
- Polling: useIssTracking starts an interval to refresh ISS location periodically.
- Circular Buffer: Positions and speed history arrays are capped to fixed sizes; older entries are evicted using shift semantics.
- Speed Estimation: Uses haversine distance and time delta to compute instantaneous speed.
- Fallback and Observability: On API failures, simulated data is used; toast notifications inform users.

```mermaid
sequenceDiagram
participant Hook as "useIssTracking"
participant API as "fetchIssLocation"
participant Util as "haversine/calculateSpeed"
participant Ctx as "AppContext"
participant UI as "IssTracker"
loop Every 15s
Hook->>API : fetchIssLocation()
API-->>Hook : { data, fallback }
alt fallback = true
Hook->>Hook : toast("Using simulated data")
end
Hook->>Util : haversine(prev, current)
Util-->>Hook : distance
Hook->>Util : calculateSpeed(distance, dt)
Util-->>Hook : speed
Hook->>Ctx : addIssPosition(position)
Hook->>Ctx : addSpeed(speed)
Ctx-->>UI : Updated positions/speed
end
```

**Diagram sources**
- [useIssTracking.js:61-67](file://src/hooks/useIssTracking.js#L61-L67)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [IssTracker.jsx:8-69](file://src/components/IssTracker.jsx#L8-L69)

**Section sources**
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [IssMap.jsx:33-66](file://src/map/IssMap.jsx#L33-L66)

### Astros Data: One-Time Fetch with Refresh
- Initial Load: useAstros checks for existing data and fetches if empty.
- Refresh: Explicit refresh triggers a new fetch and updates state.
- Fallback: Uses static demo data when API fails.

```mermaid
sequenceDiagram
participant Hook as "useAstros"
participant API as "fetchAstros"
participant Ctx as "AppContext"
participant UI as "AstrosCard"
Hook->>Hook : useEffect init
Hook->>API : fetchAstros()
API-->>Hook : { data, fallback }
Hook->>Ctx : setAstrosData(data)
Ctx-->>UI : Provide astros data
UI-->>UI : Render astronaut list
```

**Diagram sources**
- [useAstros.js:12-42](file://src/hooks/useAstros.js#L12-L42)
- [useAstros.js:44-58](file://src/hooks/useAstros.js#L44-L58)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)

**Section sources**
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [Dashboard.jsx:24-31](file://src/pages/Dashboard.jsx#L24-L31)

### News: Cache-First with TTL and Sorting/Filtering
- Cache-First: useNews checks local cache before network fetch; TTL is enforced.
- Network Fallback: If API key is missing or request fails, demo data is returned.
- Sorting and Filtering: Search by title/description and sort by date/source.
- Persistence: Selected news source is persisted via Context.

```mermaid
flowchart TD
Start(["useNews init"]) --> CheckCache["getCachedNews()"]
CheckCache --> HasCache{"Cache valid?"}
HasCache --> |Yes| UseCache["Set cached articles"]
HasCache --> |No| FetchAPI["fetchNews(VITE_NEWS_API_KEY)"]
FetchAPI --> GotData{"Articles received?"}
GotData --> |Yes| SetState["setNewsData(articles)"]
GotData --> |No| Fallback["demoNews fallback"]
SetState --> MaybeCache{"Fetched live?"}
MaybeCache --> |Yes| SaveCache["setCachedNews(articles)"]
MaybeCache --> |No| SkipCache["Skip cache"]
UseCache --> Done(["Render filtered/sorted articles"])
SaveCache --> Done
SkipCache --> Done
Fallback --> Done
```

**Diagram sources**
- [useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [news.js:6-20](file://src/api/news.js#L6-L20)
- [AppContext.jsx:12-14](file://src/store/AppContext.jsx#L12-L14)
- [NewsPage.jsx:30-32](file://src/pages/NewsPage.jsx#L30-L32)

**Section sources**
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)

### Local Storage Integration and Persistence
- Theme and Chat Messages: Managed via a custom hook that reads/writes to localStorage, ensuring persistence across sessions.
- News Cache: Persisted with timestamp to enforce TTL eviction.

```mermaid
flowchart TD
LSInit["useLocalStorage(key, initial)"] --> Read["Read from localStorage"]
Read --> Parse{"Parse success?"}
Parse --> |Yes| SetState["useState = stored value"]
Parse --> |No| SetState
SetState --> Effect["useEffect write on change"]
Effect --> Write["localStorage.setItem(key, JSON)"]
```

**Diagram sources**
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [AppContext.jsx:6](file://src/store/AppContext.jsx#L6)
- [AppContext.jsx:14](file://src/store/AppContext.jsx#L14)
- [news.js:39-48](file://src/api/news.js#L39-L48)

**Section sources**
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [news.js:22-48](file://src/api/news.js#L22-L48)

### Observer Pattern for Real-Time Updates
- Interval-Based Observer: useIssTracking sets up a polling interval to continuously fetch ISS data, acting as an observer pushing updates into Context.
- Component Observers: Components subscribe to Context-derived props and re-render on updates.

```mermaid
sequenceDiagram
participant Hook as "useIssTracking"
participant Timer as "setInterval"
participant Ctx as "AppContext"
participant UI as "IssTracker"
Hook->>Timer : Start polling (15s)
loop Every 15s
Timer->>Hook : Invoke refresh()
Hook->>Ctx : addIssPosition/addSpeed
Ctx-->>UI : New positions/speed
UI-->>UI : Re-render with updated stats
end
```

**Diagram sources**
- [useIssTracking.js:61-67](file://src/hooks/useIssTracking.js#L61-L67)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [IssTracker.jsx:8-69](file://src/components/IssTracker.jsx#L8-L69)

**Section sources**
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)

### Async Data Fetching Patterns, Loading States, and Optimistic Updates
- Async Fetching: All hooks wrap API calls in async/await, guarding against cancellation and race conditions.
- Loading States: Dedicated loading flags prevent inconsistent UI during transitions.
- Error Handling: Errors are captured, surfaced via toast, and stored for UI rendering.
- Optimistic Updates: While not explicitly implemented, the design supports optimistic UI by updating Context immediately upon successful fetch and reverting on error if needed.

```mermaid
flowchart TD
Start(["Hook Action"]) --> SetLoading["Set loading = true"]
SetLoading --> TryFetch["Try API fetch"]
TryFetch --> Success{"Success?"}
Success --> |Yes| UpdateState["Update Context state"]
Success --> |No| CaptureErr["Capture error message"]
UpdateState --> ClearLoading["Set loading = false"]
CaptureErr --> Toast["Show toast error"]
Toast --> SetLoading
ClearLoading --> End(["UI reflects new state"])
```

**Diagram sources**
- [useAstros.js:15-36](file://src/hooks/useAstros.js#L15-L36)
- [useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)

**Section sources**
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)

## Dependency Analysis
The following diagram shows module-level dependencies and data flow:

```mermaid
graph LR
Dashboard["Dashboard.jsx"] --> IssHook["useIssTracking.js"]
Dashboard --> AstroHook["useAstros.js"]
Dashboard --> NewsHook["useNews.js"]
IssTracker["IssTracker.jsx"] --> IssHook
IssTracker --> Map["IssMap.jsx"]
NewsPage["NewsPage.jsx"] --> NewsHook
IssHook --> IssApi["iss.js"]
AstroHook --> AstroApi["astros.js"]
NewsHook --> NewsApi["news.js"]
IssHook --> Haversine["haversine.js"]
IssHook --> Fallback["fallback.js"]
AstroHook --> Fallback
NewsHook --> Fallback
IssHook --> Ctx["AppContext.jsx"]
AstroHook --> Ctx
NewsHook --> Ctx
Ctx --> CtxFile["context.js"]
Ctx --> UseCtx["useAppContext.js"]
Ctx --> UseLS["useLocalStorage.js"]
```

**Diagram sources**
- [Dashboard.jsx:1-35](file://src/pages/Dashboard.jsx#L1-L35)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)

**Section sources**
- [Dashboard.jsx:1-35](file://src/pages/Dashboard.jsx#L1-L35)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)

## Performance Considerations
- Polling Intervals: ISS polling runs every 15 seconds; adjust based on UX needs and API quotas.
- Circular Buffers: Fixed-size arrays prevent memory growth; ensure buffer sizes match visualization needs.
- TTL Cache: News cache TTL prevents stale data while reducing network usage.
- Local Storage Writes: Debounce or batch writes if extended usage increases frequency.
- Rendering: Components rely on Context-derived props; keep renders minimal by deriving only necessary data.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- API Failures:
  - ISS: Falls back to simulated data; toast informs users.
  - Astros: Falls back to static demo data; toast informs users.
  - News: If API key is missing or request fails, demo data is used.
- Cache Issues:
  - News cache is invalidated when TTL expires; verify timestamp parsing.
- Local Storage Errors:
  - Guarded by try/catch; warnings are logged; defaults are applied.
- UI Indicators:
  - Loading flags prevent flicker; error messages are shown; fallback badges indicate simulated/demo data.

**Section sources**
- [iss.js:10-14](file://src/api/iss.js#L10-L14)
- [astros.js:10-14](file://src/api/astros.js#L10-L14)
- [news.js:7-20](file://src/api/news.js#L7-L20)
- [news.js:27-36](file://src/api/news.js#L27-L36)
- [useLocalStorage.js:8-19](file://src/hooks/useLocalStorage.js#L8-L19)
- [NewsPage.jsx:69-80](file://src/pages/NewsPage.jsx#L69-L80)

## Conclusion
The application implements a robust, unidirectional data flow pattern:
- API services encapsulate external data and fallback logic.
- Custom hooks orchestrate async operations, caching, and state updates.
- React Context provides a single source of truth for shared state.
- Components remain declarative consumers of data and actions.
- Real-time updates are achieved via polling, with circular buffers and TTL caches optimizing performance and resilience.
- Error handling and fallback strategies ensure graceful degradation and user feedback.

[No sources needed since this section summarizes without analyzing specific files]
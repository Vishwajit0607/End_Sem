# Custom Hooks

<cite>
**Referenced Files in This Document**
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [useAstros.js](file://src/hooks/useAstros.js)
- [useNews.js](file://src/hooks/useNews.js)
- [useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [App.jsx](file://src/App.jsx)
- [iss.js](file://src/api/iss.js)
- [astros.js](file://src/api/astros.js)
- [news.js](file://src/api/news.js)
- [haversine.js](file://src/utils/haversine.js)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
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
This document explains the custom React hooks powering the ISS Intelligence Dashboard. It focuses on five hooks:
- useAppContext: Accesses shared global state via a context provider
- useIssTracking: Polls ISS position, computes speed, and maintains history
- useAstros: Loads and refreshes astronaut data with cancellation safety
- useNews: Aggregates news with local caching and filtering/sorting
- useLocalStorage: Persists arbitrary values to browser localStorage

It covers purpose, parameters, return values, usage patterns, error handling, integration with components, and benefits of the custom hook pattern.

## Project Structure
The hooks live under src/hooks and integrate with:
- src/store for global state (AppProvider and AppContext)
- src/api for external data fetching
- src/utils for shared logic (e.g., haversine calculations)
- src/components and src/pages for consumer components

```mermaid
graph TB
subgraph "Hooks"
UAC["useAppContext.js"]
UIT["useIssTracking.js"]
UA["useAstros.js"]
UN["useNews.js"]
ULS["useLocalStorage.js"]
end
subgraph "Store"
AC["AppContext.jsx"]
CTX["context.js"]
end
subgraph "API"
ISSAPI["iss.js"]
ASTROSAPI["astros.js"]
NEWSAPI["news.js"]
end
subgraph "Utils"
HAV["haversine.js"]
end
subgraph "Components"
DASH["Dashboard.jsx"]
ISSCOMP["IssTracker.jsx"]
ASTROSCOMP["AstrosCard.jsx"]
end
UAC --> CTX
AC --> CTX
UIT --> UAC
UA --> UAC
UN --> UAC
UIT --> ISSAPI
UIT --> HAV
UA --> ASTROSAPI
UN --> NEWSAPI
DASH --> ISSCOMP
DASH --> ASTROSCOMP
ISSCOMP --> UIT
ASTROSCOMP --> UA
```

**Diagram sources**
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)

**Section sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

## Core Components
This section summarizes each hook’s role, parameters, return values, and usage patterns.

- useAppContext
  - Purpose: Provides access to the shared application state and actions from AppContext.
  - Parameters: None (consumes context)
  - Returns: Object containing theme controls, ISS state/history, astronaut data, news data, and chat message helpers.
  - Usage: Wrap app with AppProvider and call useAppContext inside components to read/write shared state.
  - Error handling: Throws if used outside AppProvider.

- useIssTracking
  - Purpose: Polls ISS position periodically, calculates instantaneous speed, and updates history.
  - Parameters: None (uses AppContext and API utilities)
  - Returns: Current position, positions array, speed history, last update time, total tracked count, loading flag, error, and a refresh function.
  - Usage: Call in dashboard components to render live tracking and stats.

- useAstros
  - Purpose: Fetches and refreshes astronaut data; cancels stale requests.
  - Parameters: None (uses AppContext and API)
  - Returns: Astronaut data, loading flag, error, and a refresh function.
  - Usage: Call in astronaut cards to display people in space.

- useNews
  - Purpose: Loads news with local caching, supports manual refresh, and filters/sorts articles.
  - Parameters: None (uses AppContext and API)
  - Returns: Articles array, loading flag, error, refresh function, and search/sort state.
  - Usage: Call in news-related components to present aggregated headlines.

- useLocalStorage
  - Purpose: Persists a single value to localStorage with safe read/write and warnings on errors.
  - Parameters: key (string), initialValue (any)
  - Returns: Array with stored value and setter function.
  - Usage: Use in providers or components to persist UI preferences or small datasets.

**Section sources**
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)

## Architecture Overview
The hooks depend on a central AppProvider that manages shared state and exposes actions. Data fetching is delegated to API modules, while utility modules provide shared computations. Components consume hooks to render UI.

```mermaid
sequenceDiagram
participant Comp as "Component"
participant Hook as "Hook"
participant Ctx as "AppContext"
participant API as "API Module"
participant Util as "Utilities"
Comp->>Hook : "Call hook"
Hook->>Ctx : "Read state/actions"
alt Needs data
Hook->>API : "fetch*()"
API-->>Hook : "Data or fallback"
Hook->>Util : "Compute (e.g., speed)"
Util-->>Hook : "Computed values"
Hook->>Ctx : "Update state"
end
Hook-->>Comp : "Return values"
```

**Diagram sources**
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)

## Detailed Component Analysis

### useAppContext Hook
- Purpose: Centralized access to AppContext with a guard against misuse.
- Implementation highlights:
  - Uses React’s useContext to retrieve the context object.
  - Throws if used outside AppProvider to enforce proper wrapping.
- Integration:
  - Consumed by all other hooks to mutate and read shared state.
- Error handling:
  - Runtime error if context is null.

```mermaid
flowchart TD
Start(["Call useAppContext"]) --> GetCtx["Get context from AppContext"]
GetCtx --> HasCtx{"Context exists?"}
HasCtx --> |No| ThrowErr["Throw error"]
HasCtx --> |Yes| ReturnCtx["Return context object"]
```

**Diagram sources**
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [context.js:1-4](file://src/store/context.js#L1-L4)

**Section sources**
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [context.js:1-4](file://src/store/context.js#L1-L4)

### useIssTracking Hook
- Purpose: Real-time ISS tracking with periodic polling and speed computation.
- Inputs:
  - AppContext state: issPositions, issCurrent, issLastUpdated, issSpeedHistory, addIssPosition, addSpeed.
  - API: fetchIssLocation.
  - Utilities: haversine, calculateSpeed.
- Processing logic:
  - On mount and every 15 seconds, fetch position.
  - Compute distance and speed from previous position.
  - Update current position, last updated time, and speed history.
  - Manage loading/error states and show notifications.
- Outputs:
  - Current position, positions array, speed history, last updated, total tracked, loading, error, refresh function.

```mermaid
sequenceDiagram
participant Hook as "useIssTracking"
participant Ctx as "AppContext"
participant API as "fetchIssLocation"
participant Util as "haversine/calculateSpeed"
Hook->>API : "fetchIssLocation()"
API-->>Hook : "{latitude, longitude}"
Hook->>Util : "haversine(prev, curr)"
Util-->>Hook : "distance"
Hook->>Util : "calculateSpeed(distance, dt)"
Util-->>Hook : "speed"
Hook->>Ctx : "addSpeed(speed)"
Hook->>Ctx : "addIssPosition({lat, lon, ts})"
Hook-->>Caller : "Return state + refresh"
```

**Diagram sources**
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)

**Section sources**
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)

### useAstros Hook
- Purpose: Load and refresh astronaut data with cancellation to avoid race conditions.
- Inputs:
  - AppContext: astrosData, setAstrosData.
  - API: fetchAstros.
- Processing logic:
  - On mount, fetch only if data is not yet loaded.
  - Support manual refresh via refresh().
  - Cancel pending updates if component unmounts or data changes mid-flight.
- Outputs:
  - Astronaut data, loading flag, error, refresh function.

```mermaid
sequenceDiagram
participant Hook as "useAstros"
participant Ctx as "AppContext"
participant API as "fetchAstros"
Hook->>Ctx : "Read astrosData"
alt No data
Hook->>API : "fetchAstros()"
API-->>Hook : "People data"
Hook->>Ctx : "setAstrosData(data)"
else Force refresh
Hook->>API : "fetchAstros()"
API-->>Hook : "People data"
Hook->>Ctx : "setAstrosData(data)"
end
```

**Diagram sources**
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)

**Section sources**
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)

### useNews Hook
- Purpose: Aggregate news with local caching, filtering, and sorting.
- Inputs:
  - AppContext: newsData, setNewsData.
  - API: fetchNews, getCachedNews, setCachedNews.
  - Environment: VITE_NEWS_API_KEY.
- Processing logic:
  - On mount, try cache first; otherwise fetch from API.
  - Enforce TTL on cache; invalidate expired cache.
  - Expose refresh to force reload.
  - Filter by search query (title/description).
  - Sort by published date or source name (ascending/descending).
- Outputs:
  - articles (filtered and sorted), loading flag, error, refresh, searchQuery, setSearchQuery, sortBy, setSortBy.

```mermaid
flowchart TD
Start(["Mount/useNews"]) --> TryCache["getCachedNews()"]
TryCache --> HasCache{"Cache exists and fresh?"}
HasCache --> |Yes| UseCache["Set from cache"]
HasCache --> |No| CheckKey{"API key present?"}
CheckKey --> |No| SetError["Set error: API key missing"]
CheckKey --> |Yes| Fetch["fetchNews(apiKey)"]
Fetch --> SaveCache["setCachedNews(articles)"]
SaveCache --> SetState["setNewsData(articles)"]
SetState --> End(["Ready"])
UseCache --> End
SetError --> End
```

**Diagram sources**
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [news.js:22-48](file://src/api/news.js#L22-L48)

**Section sources**
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [news.js:6-48](file://src/api/news.js#L6-L48)

### useLocalStorage Hook
- Purpose: Persist a single value to localStorage with safe read/write and error warnings.
- Inputs:
  - key (string): storage key
  - initialValue (any): default value if key absent or invalid
- Processing logic:
  - Read initial value from localStorage on first render; parse JSON safely.
  - On state change, write to localStorage with try/catch and warn on failure.
- Outputs:
  - Array with stored value and setter.

```mermaid
flowchart TD
Start(["useLocalStorage(key, init)"]) --> Read["Read from localStorage"]
Read --> Parse{"Parse OK?"}
Parse --> |Yes| InitVal["Use parsed value"]
Parse --> |No| InitVal["Use initialValue"]
InitVal --> Watch["Watch for changes"]
Watch --> Write["Write to localStorage"]
Write --> Done(["Return [value, setter]"])
```

**Diagram sources**
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)

**Section sources**
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)

## Dependency Analysis
- Hook-to-context coupling:
  - All hooks depend on AppContext for state and actions.
- Hook-to-API coupling:
  - useIssTracking depends on iss.js
  - useAstros depends on astros.js
  - useNews depends on news.js
- Utility coupling:
  - useIssTracking depends on haversine.js for distance/speed.
- Component integration:
  - IssTracker consumes useIssTracking.
  - AstrosCard consumes useAstros.
  - Dashboard composes both.

```mermaid
graph LR
UIT["useIssTracking"] --> ISSAPI["iss.js"]
UIT --> HAV["haversine.js"]
UA["useAstros"] --> ASTROSAPI["astros.js"]
UN["useNews"] --> NEWSAPI["news.js"]
UIT --> UAC["useAppContext"]
UA --> UAC
UN --> UAC
UAC --> AC["AppContext.jsx"]
ISSCOMP["IssTracker.jsx"] --> UIT
ASTROSCOMP["AstrosCard.jsx"] --> UA
DASH["Dashboard.jsx"] --> ISSCOMP
DASH --> ASTROSCOMP
```

**Diagram sources**
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)

**Section sources**
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)

## Performance Considerations
- useIssTracking
  - Polling interval is fixed at 15 seconds; adjust based on backend rate limits and UX needs.
  - Speed history capped to 30 entries; positions capped to 15 entries to limit memory growth.
- useNews
  - Cache TTL is 15 minutes; balances freshness and performance.
  - Filtering and sorting are client-side; keep article counts reasonable for large lists.
- useLocalStorage
  - Writes occur on state changes; avoid storing very large structures to prevent blocking.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- useAppContext
  - Symptom: Error indicating hook must be used within AppProvider.
  - Cause: Consumer not wrapped by AppProvider.
  - Fix: Ensure AppProvider wraps the application root.

- useIssTracking
  - Symptom: Repeated errors about fetching ISS location.
  - Cause: Network failures; hook falls back to simulated data.
  - Fix: Verify network connectivity; check toast notifications.

- useAstros
  - Symptom: Stale or missing astronaut data.
  - Cause: Race condition or cancellation.
  - Fix: Use refresh() to force reload; ensure component remains mounted during fetch.

- useNews
  - Symptom: Error indicating API key is not configured.
  - Cause: Missing VITE_NEWS_API_KEY.
  - Fix: Set environment variable; otherwise, demo data is returned.

- useLocalStorage
  - Symptom: Values not persisting or warnings in console.
  - Cause: Storage errors or unsupported environment.
  - Fix: Check browser storage permissions; handle exceptions gracefully.

**Section sources**
- [useAppContext.js:6-8](file://src/hooks/useAppContext.js#L6-L8)
- [iss.js:10-13](file://src/api/iss.js#L10-L13)
- [astros.js:10-13](file://src/api/astros.js#L10-L13)
- [news.js:7-10](file://src/api/news.js#L7-L10)
- [useLocalStorage.js:8-19](file://src/hooks/useLocalStorage.js#L8-L19)

## Conclusion
These custom hooks encapsulate cross-cutting concerns—global state access, real-time data polling, caching, and persistence—into reusable, testable units. They simplify component logic, improve maintainability, and enable consistent behavior across the dashboard. Their integration with AppProvider and API utilities ensures predictable data flow and robust error handling.

[No sources needed since this section summarizes without analyzing specific files]
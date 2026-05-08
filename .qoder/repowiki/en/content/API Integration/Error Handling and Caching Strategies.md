# Error Handling and Caching Strategies

<cite>
**Referenced Files in This Document**
- [news.js](file://src/api/news.js)
- [iss.js](file://src/api/iss.js)
- [astros.js](file://src/api/astros.js)
- [huggingface.js](file://src/api/huggingface.js)
- [useNews.js](file://src/hooks/useNews.js)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [useAstros.js](file://src/hooks/useAstros.js)
- [useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [fallback.js](file://src/data/fallback.js)
- [haversine.js](file://src/utils/haversine.js)
- [NewsCard.jsx](file://src/components/NewsCard.jsx)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [formatters.js](file://src/utils/formatters.js)
- [package.json](file://package.json)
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
This document explains the error handling and caching strategies implemented across API integrations in the ISS Intelligence Dashboard. It covers:
- Timeout configurations and fallback mechanisms for live APIs
- Local storage-based caching with TTL for news articles
- Real-time polling for ISS tracking with simulated fallbacks
- User notification via toast messages and UI indicators
- Performance and memory considerations during failures
- Practical patterns for robust state synchronization and UI updates

## Project Structure
The application follows a modular structure with clear separation of concerns:
- API modules encapsulate network requests and error handling
- Hooks orchestrate fetching, caching, and state updates
- Store manages global state synchronized across components
- Utilities provide shared calculations and formatting
- Components render UI and expose user actions (refresh, retry)

```mermaid
graph TB
subgraph "API Layer"
A1["news.js"]
A2["iss.js"]
A3["astros.js"]
A4["huggingface.js"]
end
subgraph "Hooks"
H1["useNews.js"]
H2["useIssTracking.js"]
H3["useAstros.js"]
H4["useLocalStorage.js"]
end
subgraph "Store"
S1["AppContext.jsx"]
end
subgraph "Components"
C1["NewsCard.jsx"]
C2["IssTracker.jsx"]
C3["AstrosCard.jsx"]
C4["Dashboard.jsx"]
end
subgraph "Utilities"
U1["haversine.js"]
U2["formatters.js"]
U3["fallback.js"]
end
A1 --> H1
A2 --> H2
A3 --> H3
A4 --> H1
H1 --> S1
H2 --> S1
H3 --> S1
S1 --> C1
S1 --> C2
S1 --> C3
S1 --> C4
H2 --> U1
C2 --> U2
H1 --> U3
H2 --> U3
H3 --> U3
```

**Diagram sources**
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [Dashboard.jsx:1-35](file://src/pages/Dashboard.jsx#L1-L35)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

**Section sources**
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [Dashboard.jsx:1-35](file://src/pages/Dashboard.jsx#L1-L35)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [package.json:1-39](file://package.json#L1-L39)

## Core Components
- API modules centralize HTTP calls with timeouts and fallbacks:
  - News API with 15-second timeout and local storage cache
  - ISS and Astros APIs with 8-second timeouts and simulated fallbacks
  - Hugging Face API with 30-second timeout and strict input validation
- Hooks manage loading/error states, user notifications, and cache interactions:
  - News hook supports forced refresh, sorting, filtering, and cache TTL
  - ISS tracking hook polls every 15 seconds with simulated fallbacks
  - Astros hook handles initial load and refresh with fallback notifications
- Store maintains global state and enforces memory limits for historical data
- Utilities provide coordinate formatting, speed calculation, and date formatting

**Section sources**
- [news.js:6-20](file://src/api/news.js#L6-L20)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [huggingface.js:6-43](file://src/api/huggingface.js#L6-L43)
- [useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [useIssTracking.js:23-67](file://src/hooks/useIssTracking.js#L23-L67)
- [useAstros.js:12-42](file://src/hooks/useAstros.js#L12-L42)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [formatters.js:23-32](file://src/utils/formatters.js#L23-L32)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)

## Architecture Overview
The system implements a layered pattern:
- API layer performs HTTP requests with timeouts and returns structured results with fallback flags
- Hook layer coordinates fetching, caching, error propagation, and user feedback
- Store layer holds global state and enforces bounded history sizes
- Components render UI, display fallback indicators, and trigger refresh actions

```mermaid
sequenceDiagram
participant UI as "UI Component"
participant Hook as "Custom Hook"
participant API as "API Module"
participant Store as "AppContext Store"
participant Cache as "Local Storage"
UI->>Hook : "Trigger action (init/refresh)"
Hook->>Cache : "Attempt to read cached data"
alt "Cache hit and not expired"
Cache-->>Hook : "Return cached articles"
Hook->>Store : "Set news data"
Hook-->>UI : "Render with cached data"
else "Cache miss/expired or force refresh"
Hook->>API : "Fetch live data"
API-->>Hook : "Response or fallback"
Hook->>Store : "Update state"
Hook->>Cache : "Persist non-fallback data"
Hook-->>UI : "Render with live/fallback data"
end
```

**Diagram sources**
- [useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [news.js:12-20](file://src/api/news.js#L12-L20)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [AppContext.jsx:11-12](file://src/store/AppContext.jsx#L11-L12)

## Detailed Component Analysis

### News API and Cache Strategy
- Timeout: 15 seconds
- Fallback: Uses demo news when API key is missing or request fails
- Cache TTL: 15 minutes; expired entries are removed
- Cache write: Only non-fallback responses are cached
- UI integration: Toast notifications indicate fallback vs live data; sorting/filtering supported

```mermaid
flowchart TD
Start(["Load News"]) --> CheckForce["Force refresh?"]
CheckForce --> |No| TryCache["Read from localStorage"]
TryCache --> HasCache{"Cache valid?"}
HasCache --> |Yes| UseCache["Set state from cache"] --> End
HasCache --> |No| Fetch["Fetch from News API"]
CheckForce --> |Yes| Fetch
Fetch --> ApiOk{"API success?"}
ApiOk --> |Yes| SetState["Set state from API"] --> MaybeCache{"Fallback?"}
MaybeCache --> |No| SaveCache["Save to localStorage"] --> End
MaybeCache --> |Yes| End
ApiOk --> |No| UseDemo["Use demo news"] --> SetState --> End
```

**Diagram sources**
- [useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [news.js:12-20](file://src/api/news.js#L12-L20)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [fallback.js:44-145](file://src/data/fallback.js#L44-L145)

**Section sources**
- [news.js:6-20](file://src/api/news.js#L6-L20)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [fallback.js:44-145](file://src/data/fallback.js#L44-L145)

### ISS Tracking Polling and Fallback
- Timeout: 8 seconds
- Polling interval: 15 seconds
- Fallback: Simulated ISS position when API fails
- Speed calculation: Haversine distance between consecutive positions; capped at 30 recent points
- UI indicators: Simulated badge and informational toast when using fallback

```mermaid
sequenceDiagram
participant Timer as "Interval Timer"
participant Hook as "useIssTracking"
participant API as "ISS API"
participant Utils as "haversine.js"
participant Store as "AppContext"
participant UI as "IssTracker"
Timer->>Hook : "Tick (every 15s)"
Hook->>API : "GET /iss-now"
API-->>Hook : "Success or Error"
alt "Success"
Hook->>Utils : "Compute distance & speed"
Utils-->>Hook : "Speed value"
Hook->>Store : "Add position & speed"
else "Error"
Hook->>Hook : "Use simulated position"
Hook->>Store : "Add simulated position"
Hook->>UI : "Show fallback indicator"
end
```

**Diagram sources**
- [useIssTracking.js:23-67](file://src/hooks/useIssTracking.js#L23-L67)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [fallback.js:8-25](file://src/data/fallback.js#L8-L25)

**Section sources**
- [useIssTracking.js:23-67](file://src/hooks/useIssTracking.js#L23-L67)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [haversine.js:9-31](file://src/utils/haversine.js#L9-L31)
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [fallback.js:8-25](file://src/data/fallback.js#L8-L25)
- [IssTracker.jsx:22-27](file://src/components/IssTracker.jsx#L22-L27)

### Astros API Fallback and Retry
- Timeout: 8 seconds
- Fallback: Static demo data when API fails
- UI: Skeleton loader on first load; error state with retry button; informational toast on fallback

**Section sources**
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [useAstros.js:12-42](file://src/hooks/useAstros.js#L12-L42)
- [AstrosCard.jsx:9-11](file://src/components/AstrosCard.jsx#L9-L11)
- [AstrosCard.jsx:43-54](file://src/components/AstrosCard.jsx#L43-L54)

### Hugging Face AI Integration
- Timeout: 30 seconds
- Validation: Throws explicit errors for missing token or unexpected response format
- Response parsing: Extracts assistant reply from generated text

**Section sources**
- [huggingface.js:6-43](file://src/api/huggingface.js#L6-L43)

### State Synchronization and Memory Management
- Global state maintained in AppContext with bounded histories:
  - Positions: max 15 entries (oldest dropped)
  - Speed history: max 30 entries (oldest dropped)
- Local storage persistence for theme, chat messages, and news cache

**Section sources**
- [AppContext.jsx:20-36](file://src/store/AppContext.jsx#L20-L36)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)

### UI Patterns for Error Handling and User Feedback
- Toast notifications for success/failure and fallback usage
- Loading spinners during refresh
- Fallback badges in trackers
- Retry buttons on error states
- Image fallbacks for news cards

**Section sources**
- [useNews.js:36-39](file://src/hooks/useNews.js#L36-L39)
- [useIssTracking.js:30-32](file://src/hooks/useIssTracking.js#L30-L32)
- [useAstros.js:24-26](file://src/hooks/useAstros.js#L24-L26)
- [IssTracker.jsx:22-27](file://src/components/IssTracker.jsx#L22-L27)
- [AstrosCard.jsx:43-54](file://src/components/AstrosCard.jsx#L43-L54)
- [NewsCard.jsx:20-23](file://src/components/NewsCard.jsx#L20-L23)

## Dependency Analysis
- External libraries:
  - axios for HTTP requests
  - react-hot-toast for notifications
  - date-fns for formatting
  - framer-motion for animations
  - react-leaflet for map rendering
- Internal dependencies:
  - API modules are consumed by hooks
  - Hooks update AppContext state
  - Components subscribe to AppContext and hooks
  - Utilities are used by hooks and components

```mermaid
graph LR
P["package.json"] --> AX["axios"]
P --> RT["react-hot-toast"]
P --> DF["date-fns"]
P --> FM["framer-motion"]
P --> RL["react-leaflet"]
AX --> API["API modules"]
RT --> Hooks["Hooks"]
DF --> Utils["formatters.js"]
FM --> Components["Components"]
RL --> Components
API --> Hooks
Hooks --> Store["AppContext.jsx"]
Store --> Components
Utils --> Components
```

**Diagram sources**
- [package.json:12-26](file://package.json#L12-L26)
- [news.js:1-2](file://src/api/news.js#L1-L2)
- [iss.js:1-2](file://src/api/iss.js#L1-L2)
- [astros.js:1-2](file://src/api/astros.js#L1-L2)
- [huggingface.js:1-2](file://src/api/huggingface.js#L1-L2)
- [useNews.js:4-4](file://src/hooks/useNews.js#L4-L4)
- [useIssTracking.js:5-5](file://src/hooks/useIssTracking.js#L5-L5)
- [useAstros.js:4-4](file://src/hooks/useAstros.js#L4-L4)
- [formatters.js:1-2](file://src/utils/formatters.js#L1-L2)
- [AppContext.jsx:1-3](file://src/store/AppContext.jsx#L1-L3)

**Section sources**
- [package.json:12-26](file://package.json#L12-L26)

## Performance Considerations
- Timeouts:
  - News: 15 seconds
  - ISS/Astros: 8 seconds
  - Hugging Face: 30 seconds
- Polling cadence:
  - ISS tracking polls every 15 seconds to balance freshness and cost
- Memory limits:
  - Position history capped at 15
  - Speed history capped at 30
- Cache TTL:
  - News cache expires after 15 minutes to prevent stale data
- UI responsiveness:
  - Skeleton loaders and disabled controls during loading
  - Toast notifications avoid blocking the UI

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- News API key missing:
  - Symptom: Demo news shown with fallback flag
  - Action: Provide a valid API key or rely on demo data
  - Reference: [news.js:7-10](file://src/api/news.js#L7-L10)
- Network timeouts:
  - Symptom: Toast error and fallback usage
  - Action: Retry refresh; check network connectivity
  - References:
    - [useNews.js:37-39](file://src/hooks/useNews.js#L37-L39)
    - [useIssTracking.js:53-55](file://src/hooks/useIssTracking.js#L53-L55)
    - [useAstros.js:28-32](file://src/hooks/useAstros.js#L28-L32)
- Cache invalidation:
  - Symptom: Stale news despite refresh
  - Action: Wait for TTL expiration or force refresh
  - References:
    - [news.js:27-32](file://src/api/news.js#L27-L32)
    - [useNews.js:16-24](file://src/hooks/useNews.js#L16-L24)
- ISS tracking gaps:
  - Symptom: Simulated positions displayed
  - Action: Retry; verify API availability
  - References:
    - [iss.js:10-12](file://src/api/iss.js#L10-L12)
    - [useIssTracking.js:30-32](file://src/hooks/useIssTracking.js#L30-L32)
- Astros data errors:
  - Symptom: Error state with retry button
  - Action: Retry; fallback data is used automatically
  - References:
    - [astros.js:10-12](file://src/api/astros.js#L10-L12)
    - [useAstros.js:28-32](file://src/hooks/useAstros.js#L28-L32)
    - [AstrosCard.jsx:43-54](file://src/components/AstrosCard.jsx#L43-L54)

**Section sources**
- [news.js:7-10](file://src/api/news.js#L7-L10)
- [useNews.js:37-39](file://src/hooks/useNews.js#L37-L39)
- [iss.js:10-12](file://src/api/iss.js#L10-L12)
- [useIssTracking.js:30-32](file://src/hooks/useIssTracking.js#L30-L32)
- [astros.js:10-12](file://src/api/astros.js#L10-L12)
- [useAstros.js:28-32](file://src/hooks/useAstros.js#L28-L32)
- [AstrosCard.jsx:43-54](file://src/components/AstrosCard.jsx#L43-L54)

## Conclusion
The dashboard implements robust error handling and caching across all API integrations:
- Clear timeout policies and fallback mechanisms ensure resilience
- Local storage caching with TTL improves performance and offline readiness
- Real-time polling for ISS tracking uses exponential backoff implicitly via fixed intervals and simulated fallbacks
- User experience is prioritized through toast notifications, fallback badges, and retry actions
- State synchronization and bounded memory usage maintain performance and stability

[No sources needed since this section summarizes without analyzing specific files]
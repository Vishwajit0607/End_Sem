# Data Management Hooks

<cite>
**Referenced Files in This Document**
- [useAstros.js](file://src/hooks/useAstros.js)
- [useNews.js](file://src/hooks/useNews.js)
- [astros.js](file://src/api/astros.js)
- [news.js](file://src/api/news.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [fallback.js](file://src/data/fallback.js)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [NewsCard.jsx](file://src/components/NewsCard.jsx)
- [NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [formatters.js](file://src/utils/formatters.js)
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
This document provides comprehensive documentation for two data management custom React hooks: useAstros.js and useNews.js. These hooks encapsulate data fetching, caching, error handling, and real-time update strategies for astronaut information and science news. They integrate with external APIs, manage loading states, and coordinate with shared application state through a global context provider.

## Project Structure
The hooks reside under src/hooks and interact with:
- API modules under src/api for network requests
- Shared state under src/store via AppContext
- UI components under src/components for rendering
- Utility formatters under src/utils for date formatting

```mermaid
graph TB
subgraph "Hooks"
UA["useAstros.js"]
UN["useNews.js"]
end
subgraph "API Layer"
AA["astros.js"]
NA["news.js"]
end
subgraph "State"
AC["AppContext.jsx"]
end
subgraph "UI"
D["Dashboard.jsx"]
NP["NewsPage.jsx"]
ACARD["AstrosCard.jsx"]
NCARD["NewsCard.jsx"]
NS["NewsSearch.jsx"]
end
subgraph "Utilities"
F["formatters.js"]
end
UA --> AA
UN --> NA
UA --> AC
UN --> AC
D --> UA
D --> UN
NP --> UN
ACARD --> UA
NCARD --> UN
NS --> UN
NCARD --> F
```

**Diagram sources**
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [Dashboard.jsx:1-35](file://src/pages/Dashboard.jsx#L1-L35)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

**Section sources**
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)

## Core Components
- useAstros: Fetches astronaut data from the Open Notify API with automatic fallback to demo data on failure. Manages loading, error, and fallback state, and exposes a refresh function.
- useNews: Fetches science news from NewsAPI with API key validation, local caching with 15-minute TTL, search filtering, and sorting. Provides loading, error, and fallback state, plus refresh capability.

**Section sources**
- [useAstros.js:6-61](file://src/hooks/useAstros.js#L6-L61)
- [useNews.js:8-91](file://src/hooks/useNews.js#L8-L91)

## Architecture Overview
The hooks integrate with external services and the global app state:
- useAstros depends on fetchAstros from astros.js and AppContext for shared state.
- useNews depends on fetchNews, getCachedNews, and setCachedNews from news.js, and AppContext for shared state.
- Both hooks use toast notifications for user feedback and cancelation flags to prevent state updates after unmount.

```mermaid
sequenceDiagram
participant Hook as "useAstros.js"
participant API as "astros.js"
participant Fallback as "fallback.js"
participant Ctx as "AppContext.jsx"
Hook->>API : fetchAstros()
API->>API : HTTP GET http : //api.open-notify.org/astros.json
API-->>Hook : {data, fallback}
alt API success
Hook->>Ctx : setAstrosData(result.data)
else API failure
Hook->>API : import fallbackAstros
API-->>Hook : fallbackAstros
Hook->>Ctx : setAstrosData(fallbackAstros)
end
Hook->>Hook : toast fallback notice if applicable
```

**Diagram sources**
- [useAstros.js:12-42](file://src/hooks/useAstros.js#L12-L42)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [fallback.js:27-42](file://src/data/fallback.js#L27-L42)
- [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)

```mermaid
sequenceDiagram
participant Hook as "useNews.js"
participant API as "news.js"
participant Local as "localStorage"
participant Ctx as "AppContext.jsx"
Hook->>API : getCachedNews()
API->>Local : getItem("iss_news_cache")
alt cache present and fresh
API-->>Hook : cached articles
Hook->>Ctx : setNewsData(cached)
else cache missing/expired
Hook->>API : fetchNews(VITE_NEWS_API_KEY)
API->>API : HTTP GET https : //newsapi.org/v2/top-headlines?category=science&pageSize=10&apiKey=...
API-->>Hook : {articles, fallback}
alt not fallback
Hook->>API : setCachedNews(articles)
API->>Local : setItem("iss_news_cache", {data, timestamp})
end
Hook->>Ctx : setNewsData(articles)
end
Hook->>Hook : toast fallback notice if applicable
```

**Diagram sources**
- [useNews.js:16-45](file://src/hooks/useNews.js#L16-L45)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [AppContext.jsx:12](file://src/store/AppContext.jsx#L12)

## Detailed Component Analysis

### useAstros Hook
Purpose:
- Fetch astronaut data from the Open Notify API.
- Provide fallback to demo data when the API fails.
- Manage loading, error, and fallback flags.
- Expose a refresh function to reload data.

Key behaviors:
- Initialization: Sets loading and clears error before fetching.
- Fetching: Calls fetchAstros and updates astrosData in AppContext.
- Fallback: Uses fallbackAstros when the API fails and notifies via toast.
- Loading/Error: Updates loading state in finally blocks; sets error on catch.
- Refresh: Re-fetches and updates state, showing success/fallback toast.

Error handling:
- Catches errors during fetch and displays a toast error.
- Uses a cancellation flag to avoid state updates after unmount.

Real-time considerations:
- No polling; relies on manual refresh.
- Uses a timeout for the HTTP request.

Integration points:
- Depends on AppContext for astrosData and setAstrosData.
- Uses toast for user feedback.

Usage example:
- Components can call useAstros and render loading skeletons, error states, or astronaut lists. See [AstrosCard.jsx:6-88](file://src/components/AstrosCard.jsx#L6-L88).

**Section sources**
- [useAstros.js:6-61](file://src/hooks/useAstros.js#L6-L61)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [fallback.js:27-42](file://src/data/fallback.js#L27-L42)
- [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)

### useNews Hook
Purpose:
- Fetch science news from NewsAPI with API key validation.
- Implement local caching with 15-minute TTL.
- Provide search filtering and sorting capabilities.
- Manage loading, error, and fallback flags.
- Expose refresh and search controls.

Key behaviors:
- Initialization: Attempts to load cached news; otherwise fetches from API.
- API key validation: If VITE_NEWS_API_KEY is missing, uses demoNews and marks fallback.
- Caching: Stores articles with timestamp; invalidates after 15 minutes.
- Filtering: Filters articles by title or description using searchQuery.
- Sorting: Supports multiple sort orders: newest/oldest and source A-Z/Z-A.
- Refresh: Forces re-fetch and updates cache when not in fallback mode.

Error handling:
- Catches errors during fetch and displays a toast error.
- Uses a cancellation flag to avoid state updates after unmount.

Integration points:
- Depends on AppContext for newsData and setNewsData.
- Uses toast for user feedback.
- Uses getCachedNews and setCachedNews for persistence.

Usage example:
- Components can call useNews and render loading skeletons, error states, filtered/sorted articles, and search/sort controls. See [NewsPage.jsx:10-107](file://src/pages/NewsPage.jsx#L10-L107) and [NewsSearch.jsx:3-52](file://src/components/NewsSearch.jsx#L3-L52).

**Section sources**
- [useNews.js:8-91](file://src/hooks/useNews.js#L8-L91)
- [news.js:6-20](file://src/api/news.js#L6-L20)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [fallback.js:44-145](file://src/data/fallback.js#L44-L145)
- [AppContext.jsx:12](file://src/store/AppContext.jsx#L12)

### API Modules

#### fetchAstros (astros.js)
- Performs HTTP GET to the Open Notify Astro API with a timeout.
- On success: returns { data, fallback: false }.
- On failure: logs warning and returns fallbackAstros with { data, fallback: true }.

**Section sources**
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [fallback.js:27-42](file://src/data/fallback.js#L27-L42)

#### fetchNews, getCachedNews, setCachedNews (news.js)
- fetchNews validates the API key; if missing, returns demoNews with fallback.
- fetchNews fetches from NewsAPI with category=science and pageSize=10; returns { ...response.data, fallback: false }.
- getCachedNews retrieves cached articles from localStorage and checks TTL (15 minutes).
- setCachedNews stores articles with timestamp to localStorage.

**Section sources**
- [news.js:6-20](file://src/api/news.js#L6-L20)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [fallback.js:44-145](file://src/data/fallback.js#L44-L145)

### UI Integration Examples

#### Dashboard.jsx
- Integrates useAstros and useNews alongside ISS tracking.
- Passes astro and news data to SummaryCards and renders AstrosCard and charts.

**Section sources**
- [Dashboard.jsx:10-34](file://src/pages/Dashboard.jsx#L10-L34)

#### AstrosCard.jsx
- Renders astronaut count and list.
- Handles loading skeleton, error state, fallback badge, and refresh button.
- Uses motion animations for smooth transitions.

**Section sources**
- [AstrosCard.jsx:6-88](file://src/components/AstrosCard.jsx#L6-L88)

#### NewsPage.jsx
- Renders NewsSearch, filtered/sorted articles, and fallback/error states.
- Supports selecting a news source and clearing filters.

**Section sources**
- [NewsPage.jsx:10-107](file://src/pages/NewsPage.jsx#L10-L107)

#### NewsCard.jsx
- Displays article metadata with formatted dates and source badges.
- Uses placeholder images and error handling for image loading.

**Section sources**
- [NewsCard.jsx:5-65](file://src/components/NewsCard.jsx#L5-L65)

#### NewsSearch.jsx
- Provides search input, sort selector, and refresh button.
- Propagates state changes to useNews hook.

**Section sources**
- [NewsSearch.jsx:3-52](file://src/components/NewsSearch.jsx#L3-L52)

#### formatters.js
- Provides formatDate for displaying publication timestamps consistently.

**Section sources**
- [formatters.js:3-11](file://src/utils/formatters.js#L3-L11)

## Dependency Analysis
- useAstros depends on:
  - astros.js for network request
  - AppContext for shared state
  - fallback.js for demo data
  - toast for notifications
- useNews depends on:
  - news.js for network request and caching
  - AppContext for shared state
  - fallback.js for demo data
  - toast for notifications
  - localStorage for caching
- UI components depend on hooks for data and state.

```mermaid
graph LR
UA["useAstros.js"] --> AA["astros.js"]
UA --> AC["AppContext.jsx"]
UA --> FB["fallback.js"]
UN["useNews.js"] --> NA["news.js"]
UN --> AC
UN --> FB
NP["NewsPage.jsx"] --> UN
ACARD["AstrosCard.jsx"] --> UA
NCARD["NewsCard.jsx"] --> UN
NS["NewsSearch.jsx"] --> UN
```

**Diagram sources**
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)

**Section sources**
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)

## Performance Considerations
- useAstros:
  - Uses a short timeout for the HTTP request to avoid blocking UI.
  - Avoids redundant fetches by checking existing astrosData before fetching.
- useNews:
  - Implements 15-minute TTL caching to reduce network usage and improve perceived performance.
  - Uses memoized callbacks (useCallback) to minimize re-renders.
  - Sorts and filters client-side; consider pagination for large datasets.
- Toast notifications are lightweight and do not impact performance significantly.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing News API key:
  - Symptom: Demo news shown with fallback badge.
  - Cause: VITE_NEWS_API_KEY not configured.
  - Resolution: Set the environment variable or rely on demo data.
- Network failures:
  - Symptom: Error message and retry button; fallback data shown for astronauts.
  - Cause: API timeouts or server errors.
  - Resolution: Retry action; verify network connectivity.
- Cache expiration:
  - Symptom: Outdated news persists until refresh.
  - Cause: 15-minute TTL reached.
  - Resolution: Trigger refresh or wait for cache to expire naturally.
- UI not updating:
  - Symptom: stale data despite refresh.
  - Cause: Component unmounted before async operation completes.
  - Resolution: Hooks use cancellation flags; ensure components handle unmounting correctly.

**Section sources**
- [useNews.js:6-45](file://src/hooks/useNews.js#L6-L45)
- [useAstros.js:12-42](file://src/hooks/useAstros.js#L12-L42)
- [news.js:22-48](file://src/api/news.js#L22-L48)

## Conclusion
The useAstros and useNews hooks provide robust, user-friendly data management with graceful fallbacks, caching, and clear error handling. They integrate seamlessly with the global AppContext and UI components, enabling reliable display of astronaut information and science news while maintaining good performance and user experience.
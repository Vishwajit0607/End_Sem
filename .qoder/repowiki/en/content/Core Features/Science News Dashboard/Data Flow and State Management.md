# Data Flow and State Management

<cite>
**Referenced Files in This Document**
- [NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [useNews.js](file://src/hooks/useNews.js)
- [NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [NewsCard.jsx](file://src/components/NewsCard.jsx)
- [news.js](file://src/api/news.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [fallback.js](file://src/data/fallback.js)
- [formatters.js](file://src/utils/formatters.js)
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
This document explains the news data flow and state management patterns implemented in the application. It focuses on how NewsPage orchestrates the news display logic, including conditional rendering for loading, error, and empty states. It documents the integration between the useNews hook and the NewsPage component, covering prop drilling patterns and state synchronization. It also details the search and sort functionality, including debouncing strategies and state updates, and covers the refresh mechanism, loading indicators, and user feedback systems. Finally, it includes examples of component lifecycle management and performance optimization techniques.

## Project Structure
The news feature spans several layers:
- Page layer: NewsPage orchestrates rendering and user interactions.
- Hook layer: useNews encapsulates data fetching, caching, filtering, sorting, and refresh logic.
- API layer: news.js handles external API calls and fallback to demo data.
- Store layer: AppContext manages shared application state including news data and filters.
- UI components: NewsSearch, NewsCard, and SkeletonCard provide interactive and visual elements.
- Utilities: formatters.js provides date formatting for display.

```mermaid
graph TB
subgraph "UI Layer"
NP["NewsPage.jsx"]
NS["NewsSearch.jsx"]
NC["NewsCard.jsx"]
SK["SkeletonCard.jsx"]
end
subgraph "Hook Layer"
UN["useNews.js"]
end
subgraph "Store Layer"
AC["AppContext.jsx"]
CTX["context.js"]
end
subgraph "API Layer"
API["news.js"]
FALL["fallback.js"]
end
subgraph "Utilities"
FM["formatters.js"]
end
NP --> UN
NP --> NS
NP --> NC
NP --> SK
UN --> API
UN --> AC
API --> FALL
NC --> FM
AC --> CTX
```

**Diagram sources**
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

**Section sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)

## Core Components
- NewsPage: Renders the news dashboard, applies conditional UI states (loading, error, empty), integrates with NewsSearch, and displays NewsCard items. It also manages the selected news source filter and cleanup on unmount.
- useNews: Centralized hook managing loading, error, fallback flag, search query, sort preference, and refresh actions. It fetches data from the API, caches results, and performs client-side filtering and sorting.
- NewsSearch: Provides search input and sort selection controls, and triggers refresh actions.
- NewsCard: Displays individual news items with image fallback, source tag, author/date, and link to the original article.
- news.js: Implements API fetching with timeout, error handling, and fallback to demo data when the API key is missing or unavailable. Also manages local storage caching with TTL.
- AppContext: Global state container providing newsData, setNewsData, selectedNewsSource, and setSelectedNewsSource to the app.

**Section sources**
- [NewsPage.jsx:10-108](file://src/pages/NewsPage.jsx#L10-L108)
- [useNews.js:8-93](file://src/hooks/useNews.js#L8-L93)
- [NewsSearch.jsx:3-53](file://src/components/NewsSearch.jsx#L3-L53)
- [NewsCard.jsx:5-66](file://src/components/NewsCard.jsx#L5-L66)
- [news.js:6-49](file://src/api/news.js#L6-L49)
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)

## Architecture Overview
The news data flow follows a unidirectional pattern:
- NewsPage consumes useNews to obtain articles, loading, error, fallback flag, and control functions.
- useNews fetches data via news.js, caches it to localStorage, and updates AppContext’s newsData.
- NewsPage applies client-side filtering by search query and server-side-like sorting by date/source.
- Conditional rendering handles loading skeletons, error messages, and empty states.
- Refresh action triggers a forced reload and user feedback via toast notifications.

```mermaid
sequenceDiagram
participant User as "User"
participant NP as "NewsPage"
participant UN as "useNews"
participant API as "news.js"
participant AC as "AppContext"
participant NS as "NewsSearch"
User->>NP : Open "/news"
NP->>UN : consume hook
UN->>AC : read newsData
alt Cache present and fresh
UN->>AC : setNewsData(cached)
else No cache or force refresh
UN->>API : fetchNews(apiKey)
API-->>UN : {articles, fallback}
UN->>AC : setNewsData(articles)
UN->>API : setCachedNews(articles)
end
NP->>NS : pass props (searchQuery, setSearchQuery, sortBy, setSortBy, onRefresh, loading)
User->>NS : Type search / select sort / click Refresh
NS->>NP : update searchQuery / sortBy
NP->>UN : recompute filtered/sorted articles
NP-->>User : Render cards / loading / error / empty
```

**Diagram sources**
- [NewsPage.jsx:10-108](file://src/pages/NewsPage.jsx#L10-L108)
- [useNews.js:16-54](file://src/hooks/useNews.js#L16-L54)
- [news.js:6-20](file://src/api/news.js#L6-L20)
- [AppContext.jsx:12](file://src/store/AppContext.jsx#L12)

## Detailed Component Analysis

### NewsPage Orchestration and Conditional Rendering
- Props consumption: NewsPage receives articles, loading, error, usingFallback, refresh, searchQuery, setSearchQuery, sortBy, setSortBy from useNews, and selectedNewsSource from AppContext.
- Lifecycle cleanup: On unmount, NewsPage clears selectedNewsSource to reset filters.
- Conditional rendering:
  - Error state: When error exists and no articles are available, renders an error card with retry button bound to refresh.
  - Loading state: When loading and no articles, renders a grid of SkeletonCard placeholders.
  - Content state: Otherwise, shows article count and renders NewsCard items.
  - Empty state: When no articles remain after filtering, shows a neutral message.
- Fallback indicator: Displays a small badge indicating demo data mode when usingFallback is true.
- Source filter: Applies a client-side filter on articles based on selectedNewsSource.

```mermaid
flowchart TD
Start(["Render NewsPage"]) --> CheckError["Has error and no articles?"]
CheckError --> |Yes| ShowError["Show error card with retry"]
CheckError --> |No| CheckLoading["Is loading and no articles?"]
CheckLoading --> |Yes| ShowSkeletons["Show SkeletonCard grid"]
CheckLoading --> |No| CheckEmpty["Any articles after filtering?"]
CheckEmpty --> |No| ShowEmpty["Show empty message"]
CheckEmpty --> |Yes| ShowCards["Render NewsCard grid"]
ShowError --> End(["Done"])
ShowSkeletons --> End
ShowEmpty --> End
ShowCards --> End
```

**Diagram sources**
- [NewsPage.jsx:69-104](file://src/pages/NewsPage.jsx#L69-L104)

**Section sources**
- [NewsPage.jsx:10-108](file://src/pages/NewsPage.jsx#L10-L108)

### useNews Hook: Data Fetching, Caching, Filtering, Sorting, and Refresh
- State management:
  - Local states: loading, error, usingFallback, searchQuery, sortBy.
  - Shared state: newsData via AppContext’s setNewsData.
- Data fetching:
  - loadNews(force): Checks cache first; otherwise fetches from news.js. Updates usingFallback based on API response. Sets newsData and caches non-fallback results. Emits toast feedback on success/fallback.
  - Initial load: Uses a zero-delay timeout to trigger loadNews(false) on mount.
  - Refresh: Calls loadNews(true) to force reload and show success toast.
- Filtering and sorting:
  - Client-side filtering by searchQuery across title and description.
  - Sorting by date ascending/descending and source ascending/descending.
- Return values: articles (sorted), loading, error, usingFallback, refresh, searchQuery, setSearchQuery, sortBy, setSortBy.

```mermaid
flowchart TD
Init(["useNews init"]) --> LoadCache["getCachedNews()"]
LoadCache --> HasCache{"Cache exists and fresh?"}
HasCache --> |Yes| UseCache["setNewsData(cached)"]
HasCache --> |No| FetchAPI["fetchNews(apiKey)"]
FetchAPI --> SetData["setNewsData(articles)"]
SetData --> SetFallback["Set usingFallback flag"]
SetFallback --> CacheCheck{"Fallback?"}
CacheCheck --> |No| SaveCache["setCachedNews(articles)"]
CacheCheck --> |Yes| SkipCache["Skip caching"]
SaveCache --> Done(["Ready"])
SkipCache --> Done
```

**Diagram sources**
- [useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [news.js:22-48](file://src/api/news.js#L22-L48)

**Section sources**
- [useNews.js:8-93](file://src/hooks/useNews.js#L8-L93)
- [news.js:6-49](file://src/api/news.js#L6-L49)

### NewsSearch Component: Inputs, Controls, and Feedback
- Props: searchQuery, setSearchQuery, sortBy, setSortBy, onRefresh, loading.
- Behavior:
  - Search input updates searchQuery in parent via setSearchQuery.
  - Sort dropdown updates sortBy in parent via setSortBy.
  - Refresh button invokes onRefresh and disables during loading.
  - Refresh icon spins while loading.
- Prop drilling: NewsPage passes down all required props to NewsSearch, enabling centralized state management in useNews while keeping UI simple.

```mermaid
sequenceDiagram
participant User as "User"
participant NS as "NewsSearch"
participant NP as "NewsPage"
participant UN as "useNews"
User->>NS : Type in search box
NS->>NP : setSearchQuery(query)
NP->>UN : update searchQuery
UN-->>NP : articles (filtered)
NP-->>User : re-render cards
User->>NS : Select sort option
NS->>NP : setSortBy(option)
NP->>UN : update sortBy
UN-->>NP : articles (sorted)
NP-->>User : re-render cards
User->>NS : Click Refresh
NS->>NP : onRefresh()
NP->>UN : refresh()
UN-->>NP : loading/error/articles
NP-->>User : show loading/spinner
```

**Diagram sources**
- [NewsSearch.jsx:3-53](file://src/components/NewsSearch.jsx#L3-L53)
- [NewsPage.jsx:60-67](file://src/pages/NewsPage.jsx#L60-L67)
- [useNews.js:52-54](file://src/hooks/useNews.js#L52-L54)

**Section sources**
- [NewsSearch.jsx:3-53](file://src/components/NewsSearch.jsx#L3-L53)
- [NewsPage.jsx:60-67](file://src/pages/NewsPage.jsx#L60-L67)

### NewsCard Component: Presentation and Image Fallback
- Displays source, author, publish date, description, and external link.
- Uses formatters.js to format dates.
- Includes image fallback to a placeholder when the image fails to load.
- Animations: Fade-in and staggered entrance per item for smooth UX.

**Section sources**
- [NewsCard.jsx:5-66](file://src/components/NewsCard.jsx#L5-L66)
- [formatters.js:3-11](file://src/utils/formatters.js#L3-L11)

### API Layer: Fetching, Fallback, and Caching
- fetchNews:
  - If API key is missing, logs a warning and returns demoNews with fallback=true.
  - Otherwise, requests top-headlines for science category with a timeout.
  - On failure, logs a warning and returns demoNews with fallback=true.
- getCachedNews/setCachedNews:
  - Stores articles with timestamp in localStorage.
  - TTL is 15 minutes; expired entries are removed automatically.
- Fallback data:
  - demoNews provides realistic science articles for offline/demo scenarios.

**Section sources**
- [news.js:6-49](file://src/api/news.js#L6-L49)
- [fallback.js:44-145](file://src/data/fallback.js#L44-L145)

### AppContext: Shared State and Provider Setup
- Provides newsData and setNewsData to the app.
- Manages selectedNewsSource and setSelectedNewsSource for source-filtering.
- AppProvider wraps the application and exposes the context to all components.

**Section sources**
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [App.jsx:8-22](file://src/App.jsx#L8-L22)

## Dependency Analysis
- NewsPage depends on:
  - useNews for data and control functions.
  - AppContext for selectedNewsSource.
  - NewsSearch for user input and refresh.
  - NewsCard for rendering.
- useNews depends on:
  - news.js for API calls and caching.
  - AppContext for updating shared newsData.
- NewsSearch depends on:
  - Parent component (NewsPage) for prop drilling.
- news.js depends on:
  - fallback.js for demo data.
- AppContext depends on:
  - context.js for context definition.

```mermaid
graph LR
NP["NewsPage.jsx"] --> UN["useNews.js"]
NP --> NS["NewsSearch.jsx"]
NP --> NC["NewsCard.jsx"]
UN --> API["news.js"]
UN --> AC["AppContext.jsx"]
API --> FALL["fallback.js"]
AC --> CTX["context.js"]
NC --> FM["formatters.js"]
```

**Diagram sources**
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

**Section sources**
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [news.js:1-49](file://src/api/news.js#L1-L49)

## Performance Considerations
- Caching with TTL:
  - getCachedNews/getCachedNews implement a 15-minute TTL to reduce network requests and improve perceived performance.
- Zero-delay initial load:
  - A zero-delay timeout in useNews ensures immediate cache evaluation on mount without blocking render.
- Client-side filtering and sorting:
  - Filtering and sorting occur in memory; keep datasets reasonable to avoid UI jank. Consider virtualization for large lists.
- Debouncing:
  - There is no explicit debouncing for search input in NewsSearch. For large datasets or frequent keystrokes, consider adding a debounce to setSearchQuery to limit re-renders and API calls.
- Loading indicators:
  - SkeletonCard provides smooth transitions during loading. Combine with skeleton counts appropriate to the grid layout.
- Toast feedback:
  - useNews emits toast notifications on refresh success/fallback, improving user feedback without interrupting the flow.
- Image fallback:
  - NewsCard sets a placeholder image on error, preventing broken image UI and improving resilience.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- API key missing:
  - Symptoms: Using fallback demo data and a fallback flag is set.
  - Resolution: Provide a valid NEWS_API_KEY environment variable. The app will switch to real data when available.
- Network failures:
  - Symptoms: Error state appears with a retry button.
  - Resolution: Ensure network connectivity. The app falls back to demo data automatically.
- Cache invalidation:
  - Symptoms: Stale data persists beyond 15 minutes.
  - Resolution: The cache TTL automatically removes stale entries. Clear browser storage if manual refresh is needed.
- Source filter not applying:
  - Symptoms: SelectedNewsSource remains highlighted but articles do not filter.
  - Resolution: Verify that selectedNewsSource is set via AppContext and that NewsPage applies the filter on rawArticles before rendering.
- Refresh button disabled:
  - Symptoms: Refresh button is disabled during loading.
  - Resolution: The button is disabled while loading; wait until loading completes to trigger another refresh.
- Empty search results:
  - Symptoms: No articles displayed after typing in the search box.
  - Resolution: Confirm that searchQuery is passed correctly to useNews and that filtering logic matches expected fields.

**Section sources**
- [news.js:7-19](file://src/api/news.js#L7-L19)
- [useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [NewsPage.jsx:24-32](file://src/pages/NewsPage.jsx#L24-L32)
- [NewsSearch.jsx:40-47](file://src/components/NewsSearch.jsx#L40-L47)

## Conclusion
The news feature employs a clean separation of concerns:
- NewsPage orchestrates UI states and user interactions.
- useNews centralizes data fetching, caching, filtering, sorting, and refresh logic.
- AppContext provides shared state for cross-component coordination.
- NewsSearch and NewsCard deliver focused UI responsibilities.
- The fallback and caching mechanisms ensure resilience and performance.
Future enhancements could include search debouncing, virtualized lists for scalability, and improved error boundaries for robustness.
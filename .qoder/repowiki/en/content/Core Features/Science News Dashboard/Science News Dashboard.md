# Science News Dashboard

<cite>
**Referenced Files in This Document**
- [App.jsx](file://src/App.jsx)
- [main.jsx](file://src/main.jsx)
- [NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [NewsCard.jsx](file://src/components/NewsCard.jsx)
- [SkeletonCard.jsx](file://src/components/SkeletonCard.jsx)
- [useNews.js](file://src/hooks/useNews.js)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [news.js](file://src/api/news.js)
- [fallback.js](file://src/data/fallback.js)
- [formatters.js](file://src/utils/formatters.js)
- [package.json](file://package.json)
- [README.md](file://README.md)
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
10. [Appendices](#appendices)

## Introduction
The Science News Dashboard is a React-based web application that aggregates and displays science news using the NewsAPI service. It features a responsive layout, search and filtering capabilities, sorting options, local storage caching, skeleton loading states, and graceful fallback to demo data when the API is unavailable or when the API key is missing. The dashboard integrates with a global state provider to coordinate data across components and supports theme switching and other shared features.

## Project Structure
The application follows a feature-based structure with clear separation of concerns:
- Pages: Application routes and page-level containers
- Components: Reusable UI elements
- Hooks: Custom React hooks for business logic and state
- API: Data fetching utilities for external services
- Store: Global state management via React Context
- Utils: Formatting and helper functions
- Data: Fallback datasets for offline/demo scenarios

```mermaid
graph TB
subgraph "Entry Point"
MAIN["main.jsx"]
APP["App.jsx"]
end
subgraph "Routing"
LAYOUT["Layout.jsx"]
DASHBOARD["Dashboard.jsx"]
NEWS_PAGE["NewsPage.jsx"]
end
subgraph "State Management"
CTX_PROVIDER["AppContext.jsx"]
CTX["context.js"]
USE_APP_CTX["useAppContext.js"]
end
subgraph "News Feature"
USE_NEWS["useNews.js"]
NEWS_SEARCH["NewsSearch.jsx"]
NEWS_CARD["NewsCard.jsx"]
SKELETON["SkeletonCard.jsx"]
NEWS_API["news.js"]
FALLBACK["fallback.js"]
FORMATTERS["formatters.js"]
end
MAIN --> APP
APP --> LAYOUT
APP --> DASHBOARD
APP --> NEWS_PAGE
NEWS_PAGE --> USE_NEWS
NEWS_PAGE --> NEWS_SEARCH
NEWS_PAGE --> NEWS_CARD
NEWS_PAGE --> SKELETON
USE_NEWS --> NEWS_API
NEWS_API --> FALLBACK
NEWS_CARD --> FORMATTERS
CTX_PROVIDER --> CTX
CTX_PROVIDER --> USE_APP_CTX
NEWS_PAGE --> USE_APP_CTX
```

**Diagram sources**
- [main.jsx:1-11](file://src/main.jsx#L1-L11)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)

**Section sources**
- [README.md:75-88](file://README.md#L75-L88)
- [package.json:12-26](file://package.json#L12-L26)

## Core Components
This section documents the primary building blocks of the news feature and their responsibilities.

- NewsPage: Orchestrates the news display, handles loading states, error presentation, and filtering by source. It also renders the search bar and cards.
- NewsSearch: Provides search input, sorting controls, and a refresh action.
- NewsCard: Renders individual news items with image fallback, metadata, and links.
- SkeletonCard: Implements skeleton loading states for improved perceived performance.
- useNews: Centralizes news fetching, caching, filtering, sorting, and error handling.
- AppContext: Manages global state including news data, theme, and selected news source.
- news API: Handles NewsAPI integration, fallback logic, and local storage caching.
- Formatters: Provides date formatting utilities used in card rendering.

**Section sources**
- [NewsPage.jsx:10-108](file://src/pages/NewsPage.jsx#L10-L108)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

## Architecture Overview
The news feature follows a unidirectional data flow:
- App initializes routing and global state.
- NewsPage consumes useNews hook to access articles, loading, error, and actions.
- useNews coordinates with AppContext for shared state and with news API for data retrieval.
- news API fetches from NewsAPI or falls back to demo data, and caches results in local storage.
- Components render UI based on state and props, with skeleton loaders during loading.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Main as "main.jsx"
participant App as "App.jsx"
participant Layout as "Layout.jsx"
participant NewsPage as "NewsPage.jsx"
participant UseNews as "useNews.js"
participant Ctx as "AppContext.jsx"
participant Api as "news.js"
participant Fallback as "fallback.js"
Browser->>Main : Load application
Main->>App : Render App
App->>Layout : Wrap routes
Layout->>NewsPage : Navigate to /news
NewsPage->>UseNews : Subscribe to news state
UseNews->>Ctx : Read newsData
alt Cache exists and fresh
UseNews->>Api : getCachedNews()
Api-->>UseNews : Cached articles
UseNews->>Ctx : setNewsData(cached)
else Fetch from API
UseNews->>Api : fetchNews(VITE_NEWS_API_KEY)
alt API key present and success
Api-->>UseNews : { articles, fallback : false }
UseNews->>Ctx : setNewsData(articles)
UseNews->>Api : setCachedNews(articles)
else API key missing or failure
Api-->>UseNews : { articles : demoNews, fallback : true }
UseNews->>Ctx : setNewsData(demoNews)
end
end
NewsPage->>NewsPage : Apply filters and sorting
NewsPage-->>Browser : Render cards or skeletons
```

**Diagram sources**
- [main.jsx:1-11](file://src/main.jsx#L1-L11)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [NewsPage.jsx:10-108](file://src/pages/NewsPage.jsx#L10-L108)
- [useNews.js:16-45](file://src/hooks/useNews.js#L16-L45)
- [news.js:6-20](file://src/api/news.js#L6-L20)
- [fallback.js:44-145](file://src/data/fallback.js#L44-L145)

## Detailed Component Analysis

### NewsPage Component
Responsibilities:
- Consume useNews for articles, loading, error, and actions.
- Apply source-based filter from AppContext.
- Render error state, skeleton loaders, or news cards.
- Display demo badge when using fallback data.

Key behaviors:
- Uses motion animations for smooth entrance.
- Conditionally shows a filter badge when a specific source is selected.
- Clears selected source on unmount.

```mermaid
flowchart TD
Start(["Render NewsPage"]) --> ReadState["Read useNews state<br/>articles, loading, error, usingFallback"]
ReadState --> FilterBySource{"Selected source?"}
FilterBySource --> |Yes| ApplyFilter["Filter articles by source name"]
FilterBySource --> |No| UseRaw["Use raw articles"]
ApplyFilter --> RenderUI["Render UI"]
UseRaw --> RenderUI
RenderUI --> ErrorCheck{"Error and no articles?"}
ErrorCheck --> |Yes| ShowError["Show error with retry"]
ErrorCheck --> |No| LoadingCheck{"Loading and no articles?"}
LoadingCheck --> |Yes| ShowSkeletons["Show 6 skeleton cards"]
LoadingCheck --> |No| ShowCards["Render grid of cards"]
ShowError --> End(["Done"])
ShowSkeletons --> End
ShowCards --> End
```

**Diagram sources**
- [NewsPage.jsx:10-108](file://src/pages/NewsPage.jsx#L10-L108)

**Section sources**
- [NewsPage.jsx:10-108](file://src/pages/NewsPage.jsx#L10-L108)

### NewsSearch Component
Responsibilities:
- Provide a text input for search queries.
- Offer sorting options for date and source order.
- Trigger refresh action and reflect loading state.

Sorting options:
- Newest First
- Oldest First
- Source A-Z
- Source Z-A

```mermaid
sequenceDiagram
participant User as "User"
participant Search as "NewsSearch.jsx"
participant Parent as "NewsPage.jsx"
participant Hook as "useNews.js"
User->>Search : Type in search box
Search->>Parent : setSearchQuery(value)
Parent->>Hook : Update searchQuery state
Hook-->>Parent : articles filtered by query
User->>Search : Select sort option
Search->>Parent : setSortBy(option)
Parent->>Hook : Update sortBy state
Hook-->>Parent : articles sorted by option
User->>Search : Click Refresh
Search->>Parent : onRefresh()
Parent->>Hook : refresh()
Hook->>Hook : loadNews(force=true)
```

**Diagram sources**
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [NewsPage.jsx:60-67](file://src/pages/NewsPage.jsx#L60-L67)
- [useNews.js:51-53](file://src/hooks/useNews.js#L51-L53)

**Section sources**
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [NewsPage.jsx:60-67](file://src/pages/NewsPage.jsx#L60-L67)
- [useNews.js:55-78](file://src/hooks/useNews.js#L55-L78)

### NewsCard Component
Responsibilities:
- Display article metadata with graceful fallbacks.
- Format dates using formatters.
- Provide external link to the article.

Rendering logic:
- Image fallback to a placeholder when the provided URL fails.
- Source label overlay.
- Author and publishedAt rendered conditionally.
- Read More link opens in a new tab.

```mermaid
classDiagram
class NewsCard {
+article : Object
+index : Number
+render() JSX.Element
}
class Formatters {
+formatDate(dateInput) String
}
NewsCard --> Formatters : "uses formatDate()"
```

**Diagram sources**
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [formatters.js:3-11](file://src/utils/formatters.js#L3-L11)

**Section sources**
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

### SkeletonCard Component
Responsibilities:
- Provide skeleton placeholders during loading.
- Support variants for different layouts.

Implementation:
- Uses motion for subtle animation.
- Applies a pulse animation to mimic loading.

**Section sources**
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)

### useNews Hook
Responsibilities:
- Manage loading, error, and fallback states.
- Fetch news from NewsAPI or fallback to demo data.
- Cache results in local storage with TTL.
- Filter and sort articles based on user input.
- Expose refresh action to force re-fetch.

Data flow:
- Reads API key from environment.
- Attempts to load cached data first (unless forced).
- Calls fetchNews and updates AppContext newsData.
- Sets fallback flag when demo data is used.
- Stores fresh data in cache when not using fallback.
- Filters articles by search query (title or description).
- Sorts articles according to selected criteria.

```mermaid
flowchart TD
Init(["useNews init"]) --> TryCache["getCachedNews()"]
TryCache --> HasCache{"Cache exists and fresh?"}
HasCache --> |Yes| SetFromCache["setNewsData(cached)"]
HasCache --> |No| FetchApi["fetchNews(VITE_NEWS_API_KEY)"]
FetchApi --> ApiSuccess{"API success?"}
ApiSuccess --> |Yes| SetFresh["setNewsData(articles)<br/>setUsingFallback(false)"]
ApiSuccess --> |No| SetDemo["setNewsData(demoNews)<br/>setUsingFallback(true)"]
SetFresh --> MaybeCache["setCachedNews(articles)"]
MaybeCache --> Done(["Ready"])
SetDemo --> Done
SetFromCache --> Done
```

**Diagram sources**
- [useNews.js:16-45](file://src/hooks/useNews.js#L16-L45)
- [news.js:22-48](file://src/api/news.js#L22-L48)

**Section sources**
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [news.js:1-49](file://src/api/news.js#L1-L49)

### AppContext and State Management
Responsibilities:
- Provide global state for theme, ISS data, news, and selected news source.
- Persist chat messages and theme to local storage.
- Expose setters and getters via context.

Integration:
- NewsPage reads selectedNewsSource to filter articles.
- useNews writes newsData to AppContext.

**Section sources**
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [NewsPage.jsx:22](file://src/pages/NewsPage.jsx#L22)

### API Integration and Caching
- NewsAPI endpoint: top-headlines with category=science and pageSize=10.
- Timeout configured for requests.
- Fallback to demoNews when API key is missing or request fails.
- Local storage cache with 15-minute TTL keyed as "iss_news_cache".
- Cache stores both data and timestamp.

**Section sources**
- [news.js:4-20](file://src/api/news.js#L4-L20)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [fallback.js:44-145](file://src/data/fallback.js#L44-L145)

### Search and Filtering Implementation
- Search: Case-insensitive substring match against title and description.
- Filter: Optional per-source filtering applied on top of search results.
- Sort: Multiple modes including date ascending/descending and source name ordering.

**Section sources**
- [useNews.js:55-78](file://src/hooks/useNews.js#L55-L78)
- [NewsPage.jsx:30-32](file://src/pages/NewsPage.jsx#L30-L32)

### Sorting Options
- date-desc: Newest articles first.
- date-asc: Oldest articles first.
- source-asc: Articles sorted by source name ascending.
- source-desc: Articles sorted by source name descending.

**Section sources**
- [NewsSearch.jsx:32-37](file://src/components/NewsSearch.jsx#L32-L37)
- [useNews.js:64-78](file://src/hooks/useNews.js#L64-L78)

### Local Storage Caching Strategies
- Key: "iss_news_cache"
- Value: { data, timestamp }
- TTL: 15 minutes
- Behavior: On expiration, cache is removed and treated as missing.

**Section sources**
- [news.js:22-48](file://src/api/news.js#L22-L48)

### API Key Management
- Retrieved from environment variable VITE_NEWS_API_KEY.
- If absent, the app logs a warning and uses demo data.
- During build/deployment, ensure the environment variable is configured.

**Section sources**
- [useNews.js:6](file://src/hooks/useNews.js#L6)
- [README.md:42-44](file://README.md#L42-L44)

### Error Handling Patterns
- Network failures or invalid API keys trigger fallback to demo data.
- Errors are surfaced to the UI with an error panel and retry button.
- Loading states are managed with skeleton cards to improve UX.
- Toast notifications indicate success or failure of refresh actions.

**Section sources**
- [news.js:16-19](file://src/api/news.js#L16-L19)
- [useNews.js:37-42](file://src/hooks/useNews.js#L37-L42)
- [NewsPage.jsx:69-80](file://src/pages/NewsPage.jsx#L69-L80)

### Performance Optimization Techniques
- Local storage caching reduces network requests and improves load times.
- Memoized sorting and filtering computed from derived state.
- Skeleton loading prevents layout shifts and improves perceived performance.
- Lazy image loading with onError fallback avoids broken images.
- Responsive grid layout adapts to different screen sizes.

**Section sources**
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [NewsCard.jsx:20-23](file://src/components/NewsCard.jsx#L20-L23)
- [SkeletonCard.jsx:1-18](file://src/components/SkeletonCard.jsx#L1-L18)
- [NewsPage.jsx:93-97](file://src/pages/NewsPage.jsx#L93-L97)

## Dependency Analysis
External libraries and their roles:
- axios: HTTP client for NewsAPI requests.
- date-fns: Date parsing and formatting utilities.
- framer-motion: Animations for entrance and skeleton states.
- lucide-react: Icons for UI elements.
- react-hot-toast: Notifications for user feedback.
- recharts and react-leaflet: Additional dashboards (not covered here).
- tailwindcss: Utility-first styling framework.

```mermaid
graph LR
Pkg["package.json"] --> Axios["axios"]
Pkg --> DateFns["date-fns"]
Pkg --> Framer["framer-motion"]
Pkg --> Lucide["lucide-react"]
Pkg --> Toast["react-hot-toast"]
Pkg --> Tailwind["tailwindcss"]
Pkg --> React["react"]
Pkg --> ReactDOM["react-dom"]
Pkg --> Router["react-router-dom"]
NewsPage["NewsPage.jsx"] --> UseNews["useNews.js"]
UseNews --> NewsApi["news.js"]
NewsApi --> Axios
NewsApi --> Fallback["fallback.js"]
NewsCard["NewsCard.jsx"] --> Formatters["formatters.js"]
Formatters --> DateFns
Skeleton["SkeletonCard.jsx"] --> Framer
NewsSearch["NewsSearch.jsx"] --> Lucide
NewsPage --> Toast
```

**Diagram sources**
- [package.json:12-26](file://package.json#L12-L26)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)

**Section sources**
- [package.json:12-26](file://package.json#L12-L26)

## Performance Considerations
- Prefer cached data on initial load to minimize latency.
- Keep search and sort operations efficient by filtering/sorting in-memory.
- Use skeleton loaders to maintain layout stability during data fetch.
- Avoid unnecessary re-renders by memoizing derived computations.
- Minimize heavy computations in render paths; use formatters for display-only logic.

## Troubleshooting Guide
Common issues and resolutions:
- Missing API key:
  - Symptom: Demo data shown with a "Demo Data" indicator.
  - Action: Set VITE_NEWS_API_KEY in environment variables.
- Network errors:
  - Symptom: Error panel appears with a retry button.
  - Action: Verify network connectivity and API key validity; click retry.
- Expired cache:
  - Symptom: Old articles persist until cache TTL expires.
  - Action: Wait for automatic cache refresh or force refresh.
- Empty results:
  - Symptom: "No articles found" message.
  - Action: Adjust search query or clear source filter.

**Section sources**
- [NewsPage.jsx:43-48](file://src/pages/NewsPage.jsx#L43-L48)
- [NewsPage.jsx:69-80](file://src/pages/NewsPage.jsx#L69-L80)
- [news.js:27-32](file://src/api/news.js#L27-L32)
- [useNews.js:37-42](file://src/hooks/useNews.js#L37-L42)

## Conclusion
The Science News Dashboard provides a robust, user-friendly interface for consuming science news with resilient fallbacks, efficient caching, and responsive design. The modular architecture ensures maintainability and scalability, while thoughtful UX patterns deliver a smooth user experience across devices.

## Appendices

### Example Data Processing and Display Logic
- Fetching and caching:
  - Retrieve cached data first; otherwise call NewsAPI.
  - Store fetched data in local storage with timestamp.
- Filtering and sorting:
  - Filter by search query across title and description.
  - Sort by date or source name in ascending/descending order.
- Rendering:
  - Show skeletons during loading.
  - Render cards with image fallback and formatted dates.
  - Display error panel with retry on failures.

**Section sources**
- [useNews.js:16-78](file://src/hooks/useNews.js#L16-L78)
- [news.js:6-48](file://src/api/news.js#L6-L48)
- [NewsPage.jsx:82-104](file://src/pages/NewsPage.jsx#L82-L104)
- [NewsCard.jsx:6, 32-51](file://src/components/NewsCard.jsx#L6,L32-L51)
- [formatters.js:3-11](file://src/utils/formatters.js#L3-L11)
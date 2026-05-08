# News Aggregation System

<cite>
**Referenced Files in This Document**
- [news.js](file://src/api/news.js)
- [useNews.js](file://src/hooks/useNews.js)
- [NewsCard.jsx](file://src/components/NewsCard.jsx)
- [NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [formatters.js](file://src/utils/formatters.js)
- [fallback.js](file://src/data/fallback.js)
- [README.md](file://README.md)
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
The News Aggregation System integrates with NewsAPI to deliver a searchable, sortable dashboard of science news articles. It features robust error handling with fallback to demo data, 15-minute localStorage caching, and seamless state management integration. The system emphasizes reliability, performance, and user experience through optimistic loading, graceful degradation, and responsive design.

## Project Structure
The news system is organized around a clean separation of concerns:
- API layer: NewsAPI integration and caching utilities
- Hook layer: Business logic encapsulation with React hooks
- UI layer: Components for rendering cards, search, and page layout
- State management: Global context for shared application state
- Utilities: Formatting helpers for dates and display

```mermaid
graph TB
subgraph "API Layer"
A["news.js<br/>NewsAPI client + caching"]
end
subgraph "Hook Layer"
B["useNews.js<br/>News data fetching + filtering + sorting"]
end
subgraph "UI Layer"
C["NewsPage.jsx<br/>Page container"]
D["NewsSearch.jsx<br/>Search + sort controls"]
E["NewsCard.jsx<br/>Article card renderer"]
end
subgraph "State Management"
F["AppContext.jsx<br/>Global state provider"]
G["context.js<br/>Context definition"]
end
subgraph "Utilities"
H["formatters.js<br/>Date formatting"]
I["fallback.js<br/>Demo data"]
end
A --> B
B --> C
C --> D
C --> E
F --> B
F --> C
E --> H
A --> I
```

**Diagram sources**
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

**Section sources**
- [README.md:75-88](file://README.md#L75-L88)

## Core Components
- NewsAPI client: Handles authenticated requests, timeout configuration, and error-to-fallback conversion
- Caching utilities: Implements 15-minute TTL with localStorage persistence
- News hook: Orchestrates loading, caching, filtering, sorting, and state updates
- UI components: Render cards, search controls, and page layout with responsive design
- State management: Provides centralized access to news data and filters

**Section sources**
- [news.js:6-20](file://src/api/news.js#L6-L20)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [useNews.js:8-92](file://src/hooks/useNews.js#L8-L92)
- [NewsPage.jsx:10-108](file://src/pages/NewsPage.jsx#L10-L108)

## Architecture Overview
The system follows a unidirectional data flow:
1. App initialization triggers immediate cache check
2. If cache exists and fresh, render cached data immediately
3. Otherwise, fetch from NewsAPI with timeout protection
4. On success, update state and cache; on failure, fallback to demo data
5. UI components subscribe to state and render filtered/sorted results

```mermaid
sequenceDiagram
participant U as "User"
participant P as "NewsPage"
participant H as "useNews Hook"
participant C as "Cache"
participant N as "NewsAPI"
participant S as "State"
U->>P : "Open News Dashboard"
P->>H : "Initialize hook"
H->>C : "getCachedNews()"
alt "Cache exists and fresh"
C-->>H : "Cached articles"
H->>S : "setNewsData(cached)"
H-->>P : "Render cached articles"
else "No valid cache"
H->>N : "fetchNews(apiKey)"
alt "Success"
N-->>H : "Articles + fallback=false"
H->>S : "setNewsData(articles)"
H->>C : "setCachedNews(articles)"
H-->>P : "Render live articles"
else "Failure"
N-->>H : "Error"
H->>S : "setNewsData(demo)"
H-->>P : "Render demo articles"
end
end
```

**Diagram sources**
- [useNews.js:16-45](file://src/hooks/useNews.js#L16-L45)
- [news.js:22-48](file://src/api/news.js#L22-L48)
- [NewsPage.jsx:47-50](file://src/pages/NewsPage.jsx#L47-L50)

## Detailed Component Analysis

### NewsAPI Integration
The integration centers on a single client function that:
- Validates API key presence
- Constructs NewsAPI URL with category, page size, and apiKey
- Applies 15-second timeout to prevent hanging requests
- Converts errors to fallback mode with demo data
- Returns structured data with fallback flag for downstream handling

```mermaid
flowchart TD
Start(["fetchNews(apiKey)"]) --> CheckKey{"apiKey present?"}
CheckKey --> |No| UseDemo["Return demoNews + fallback=true"]
CheckKey --> |Yes| BuildURL["Build NewsAPI URL<br/>category=science<br/>pageSize=10"]
BuildURL --> Timeout["Set 15s timeout"]
Timeout --> Request["HTTP GET"]
Request --> Success{"Response OK?"}
Success --> |Yes| ReturnData["Return response.data + fallback=false"]
Success --> |No| UseDemo
UseDemo --> End(["Done"])
ReturnData --> End
```

**Diagram sources**
- [news.js:6-20](file://src/api/news.js#L6-L20)

**Section sources**
- [news.js:6-20](file://src/api/news.js#L6-L20)

### Caching Mechanism
The caching system implements a simple but effective TTL strategy:
- Stores articles plus timestamp in localStorage
- Enforces 15-minute TTL (900,000 ms)
- Automatically purges expired entries
- Gracefully handles parsing errors and missing data

```mermaid
flowchart TD
Start(["getCachedNews()"]) --> Load["localStorage.getItem('iss_news_cache')"]
Load --> Exists{"Entry exists?"}
Exists --> |No| ReturnNull["Return null"]
Exists --> |Yes| Parse["JSON.parse(raw)"]
Parse --> Now["Get current timestamp"]
Now --> Compare["now - timestamp > 900000?"]
Compare --> |Yes| Remove["Remove expired item"] --> ReturnNull
Compare --> |No| ReturnData["Return parsed.data"]
```

**Diagram sources**
- [news.js:22-37](file://src/api/news.js#L22-L37)

**Section sources**
- [news.js:22-37](file://src/api/news.js#L22-L37)

### Data Transformation Pipeline
The transformation pipeline converts raw API responses into structured article objects:
- Extract articles array from response
- Normalize empty arrays to ensure consistent shape
- Integrate with state management for UI consumption
- Apply filtering and sorting in the hook layer

```mermaid
flowchart TD
Raw["Raw API Response"] --> Articles["articles[]"]
Articles --> Normalize["Normalize empty arrays"]
Normalize --> Cache["Cache articles + timestamp"]
Cache --> State["setNewsData(articles)"]
State --> UI["Render NewsCards"]
```

**Diagram sources**
- [useNews.js:28-35](file://src/hooks/useNews.js#L28-L35)
- [news.js:12-20](file://src/api/news.js#L12-L20)

**Section sources**
- [useNews.js:28-35](file://src/hooks/useNews.js#L28-L35)

### State Management Integration
The system integrates with a global context provider:
- Centralizes newsData and selectedNewsSource
- Enables cross-component sharing of filters and data
- Supports dynamic source filtering in the page component
- Maintains consistent UI state across navigation

```mermaid
classDiagram
class AppContext {
+newsData : Article[]
+setNewsData(Article[])
+selectedNewsSource : string|null
+setSelectedNewsSource(string|null)
}
class useNews {
+articles : Article[]
+loading : boolean
+error : string|null
+usingFallback : boolean
+refresh() : void
+searchQuery : string
+setSearchQuery(string) : void
+sortBy : string
+setSortBy(string) : void
}
class NewsPage {
+articles : Article[]
+loading : boolean
+error : string|null
+usingFallback : boolean
+refresh() : void
}
useNews --> AppContext : "uses"
NewsPage --> AppContext : "uses"
useNews --> NewsPage : "provides props"
```

**Diagram sources**
- [AppContext.jsx:12-13](file://src/store/AppContext.jsx#L12-L13)
- [useNews.js:9](file://src/hooks/useNews.js#L9)
- [NewsPage.jsx:11-22](file://src/pages/NewsPage.jsx#L11-L22)

**Section sources**
- [AppContext.jsx:12-13](file://src/store/AppContext.jsx#L12-L13)
- [useNews.js:9](file://src/hooks/useNews.js#L9)
- [NewsPage.jsx:30-32](file://src/pages/NewsPage.jsx#L30-L32)

### UI Components and User Experience
The UI layer provides:
- Responsive grid of news cards with lazy-loading images and placeholders
- Comprehensive search with real-time filtering
- Sorting controls for date and source ordering
- Loading skeletons for improved perceived performance
- Error handling with retry actions
- Visual indicators for fallback mode

```mermaid
graph TB
A["NewsPage"] --> B["NewsSearch<br/>Search + Sort + Refresh"]
A --> C["Loading Skeletons"]
A --> D["NewsCard<br/>Image + Source + Date + Description"]
D --> E["formatters.js<br/>formatDate()"]
A --> F["Error State<br/>Retry Button"]
```

**Diagram sources**
- [NewsPage.jsx:60-104](file://src/pages/NewsPage.jsx#L60-L104)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [formatters.js:3-11](file://src/utils/formatters.js#L3-L11)

**Section sources**
- [NewsPage.jsx:60-104](file://src/pages/NewsPage.jsx#L60-L104)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)

## Dependency Analysis
The news system relies on several key dependencies:
- axios: HTTP client for NewsAPI requests
- date-fns: Robust date formatting utilities
- react-hot-toast: Non-blocking notifications
- lucide-react: Consistent iconography
- framer-motion: Smooth animations and transitions

```mermaid
graph LR
A["useNews.js"] --> B["axios"]
A --> C["react-hot-toast"]
D["NewsCard.jsx"] --> E["date-fns"]
D --> F["lucide-react"]
G["NewsPage.jsx"] --> H["framer-motion"]
G --> C
```

**Diagram sources**
- [package.json:12-26](file://package.json#L12-L26)
- [useNews.js:4](file://src/hooks/useNews.js#L4)
- [NewsCard.jsx:2](file://src/components/NewsCard.jsx#L2)

**Section sources**
- [package.json:12-26](file://package.json#L12-L26)

## Performance Considerations
- Optimistic rendering: Immediate cache display while background fetch occurs
- Local caching: 15-minute TTL reduces network requests and improves load times
- Lazy loading: Images load progressively with fallback placeholders
- Minimal re-renders: Memoized context values and filtered/sorted arrays
- Network timeouts: 15-second limit prevents UI blocking during outages
- Skeleton screens: Maintain perceived responsiveness during loading states

## Troubleshooting Guide
Common issues and resolutions:
- Missing API key: System automatically falls back to demo data; configure VITE_NEWS_API_KEY in environment
- Network failures: Automatic fallback to demo data with error notifications
- Cache corruption: Expired or malformed cache entries are automatically removed
- Slow responses: 15-second timeout ensures UI remains responsive
- Rate limiting: 15-minute cache window prevents excessive API calls

Environment configuration steps:
1. Copy example environment file: `cp .env.example .env`
2. Add NewsAPI key: `VITE_NEWS_API_KEY=your_api_key_here`
3. Start development server: `npm run dev`

**Section sources**
- [README.md:37-49](file://README.md#L37-L49)
- [news.js:7-10](file://src/api/news.js#L7-L10)
- [useNews.js:37-40](file://src/hooks/useNews.js#L37-L40)

## Conclusion
The News Aggregation System delivers a resilient, performant news dashboard through careful API integration, intelligent caching, and thoughtful UX design. Its fallback-first approach ensures continuous availability, while the 15-minute cache strikes a balance between freshness and performance. The modular architecture supports easy maintenance and extension, making it a solid foundation for future enhancements.
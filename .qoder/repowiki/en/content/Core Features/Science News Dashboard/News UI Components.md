# News UI Components

<cite>
**Referenced Files in This Document**
- [NewsCard.jsx](file://src/components/NewsCard.jsx)
- [NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [SkeletonCard.jsx](file://src/components/SkeletonCard.jsx)
- [NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [useNews.js](file://src/hooks/useNews.js)
- [news.js](file://src/api/news.js)
- [formatters.js](file://src/utils/formatters.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [App.jsx](file://src/App.jsx)
- [Layout.jsx](file://src/components/Layout.jsx)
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
This document provides comprehensive documentation for the news UI components in the application. It covers the NewsCard component for displaying individual articles, the NewsSearch component for filtering and sorting, and the SkeletonCard component for loading states. The documentation explains component props, event handlers, integration patterns, styling approaches, and accessibility considerations, along with practical examples of component composition.

## Project Structure
The news UI components are organized within the components directory and integrated into the main application through a dedicated NewsPage page. The useNews hook orchestrates data fetching, caching, filtering, and sorting logic, while the AppContext manages shared state across the application.

```mermaid
graph TB
App["App.jsx<br/>Application entry point"] --> Layout["Layout.jsx<br/>Global layout wrapper"]
Layout --> Routes["React Router Routes"]
Routes --> NewsPage["NewsPage.jsx<br/>News dashboard page"]
NewsPage --> NewsSearch["NewsSearch.jsx<br/>Search and sort controls"]
NewsPage --> SkeletonCard["SkeletonCard.jsx<br/>Loading skeletons"]
NewsPage --> NewsCard["NewsCard.jsx<br/>Article display card"]
NewsPage --> useNews["useNews.js<br/>Data management hook"]
useNews --> newsAPI["news.js<br/>News API client"]
useNews --> AppContext["AppContext.jsx<br/>Global state provider"]
NewsCard --> formatters["formatters.js<br/>Date formatting utility"]
NewsPage --> fallback["fallback.js<br/>Demo news data"]
```

**Diagram sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

**Section sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)

## Core Components
This section documents the primary news UI components and their responsibilities.

### NewsCard Component
The NewsCard component renders individual news articles with image handling, metadata display, and external link management.

**Props:**
- `article`: Article object containing title, description, source, author, publishedAt, url, and urlToImage
- `index`: Animation delay index for staggered entrance effects

**Key Features:**
- Image fallback handling with error boundary
- Dynamic source tag display
- Author and publication date formatting
- Responsive typography with line clamping
- External link with proper security attributes

**Accessibility Considerations:**
- Proper alt text from article title
- Semantic heading hierarchy
- Focus-friendly interactive elements
- Color contrast compliance through CSS variables

**Section sources**
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [formatters.js:3-11](file://src/utils/formatters.js#L3-L11)

### NewsSearch Component
The NewsSearch component provides search input, sorting options, and refresh functionality.

**Props:**
- `searchQuery`: Current search term (controlled component)
- `setSearchQuery`: Handler to update search term
- `sortBy`: Current sorting preference
- `setSortBy`: Handler to update sorting option
- `onRefresh`: Callback for manual refresh action
- `loading`: Loading state indicator

**Sorting Options:**
- Newest First (date-desc): Latest articles first
- Oldest First (date-asc): Earliest articles first
- Source A-Z (source-asc): Articles sorted alphabetically by source
- Source Z-A (source-desc): Articles sorted reverse alphabetically by source

**Accessibility Considerations:**
- Proper input labeling
- Select element with accessible options
- Disabled state handling for refresh button
- Focus management for keyboard navigation

**Section sources**
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)

### SkeletonCard Component
The SkeletonCard component provides animated loading placeholders with responsive design.

**Props:**
- `className`: Optional additional CSS classes

**Features:**
- Pulse animation for subtle loading indication
- Staggered animation support through parent containers
- Responsive height variants via className
- Consistent glass-morphism styling

**Section sources**
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)

## Architecture Overview
The news UI follows a unidirectional data flow pattern with centralized state management and modular component design.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "NewsPage"
participant Hook as "useNews"
participant API as "news.js"
participant Cache as "localStorage"
participant Card as "NewsCard"
User->>Page : Navigate to /news
Page->>Hook : Initialize useNews()
Hook->>Cache : getCachedNews()
alt Cache Available
Cache-->>Hook : Return cached articles
Hook->>Page : Set newsData
else No Cache
Hook->>API : fetchNews(apiKey)
API-->>Hook : Return articles or fallback
Hook->>Cache : setCachedNews()
Hook->>Page : Set newsData
end
User->>Page : Enter search query
Page->>Hook : setSearchQuery(query)
Hook->>Hook : Filter articles
Hook->>Hook : Sort articles
User->>Page : Change sort option
Page->>Hook : setSortBy(option)
Hook->>Hook : Re-sort articles
Page->>Card : Render articles
Card-->>User : Display formatted article
```

**Diagram sources**
- [NewsPage.jsx:10-108](file://src/pages/NewsPage.jsx#L10-L108)
- [useNews.js:8-92](file://src/hooks/useNews.js#L8-L92)
- [news.js:6-20](file://src/api/news.js#L6-L20)

**Section sources**
- [NewsPage.jsx:10-108](file://src/pages/NewsPage.jsx#L10-L108)
- [useNews.js:8-92](file://src/hooks/useNews.js#L8-L92)

## Detailed Component Analysis

### NewsCard Implementation Details
The NewsCard component implements a comprehensive article display system with robust error handling and responsive design.

```mermaid
classDiagram
class NewsCard {
+Object article
+Number index
+String imageUrl
+render() JSX.Element
-handleImageError() void
}
class Article {
+Object source
+String title
+String description
+String author
+String publishedAt
+String url
+String urlToImage
}
class Formatters {
+formatDate(dateInput) String
}
NewsCard --> Article : "displays"
NewsCard --> Formatters : "uses"
```

**Key Implementation Patterns:**
- Conditional rendering for optional fields (author, description)
- Graceful fallback for missing images
- Dynamic animation delays for staggered loading
- Responsive typography with line clamping
- External link security with rel="noopener noreferrer"

**Section sources**
- [NewsCard.jsx:5-66](file://src/components/NewsCard.jsx#L5-L66)
- [formatters.js:3-11](file://src/utils/formatters.js#L3-L11)

### NewsSearch Component Logic
The NewsSearch component manages user input and sorting preferences through controlled components and event handlers.

```mermaid
flowchart TD
Start([User Interaction]) --> InputChange["Search Input Changed"]
InputChange --> UpdateQuery["setSearchQuery(value)"]
UpdateQuery --> FilterArticles["Filter articles by title/description"]
FilterArticles --> UpdateDisplay["Update filtered list"]
Start --> SortChange["Sort Option Changed"]
SortChange --> UpdateSort["setSortBy(option)"]
UpdateSort --> SortArticles["Sort filtered articles"]
SortArticles --> UpdateDisplay
Start --> RefreshClick["Refresh Button Clicked"]
RefreshClick --> CallRefresh["onRefresh()"]
CallRefresh --> LoadNews["Load fresh data"]
LoadNews --> UpdateDisplay
UpdateDisplay --> RenderCards["Render NewsCards"]
RenderCards --> End([UI Updated])
```

**Diagram sources**
- [NewsSearch.jsx:11-52](file://src/components/NewsSearch.jsx#L11-L52)
- [useNews.js:56-79](file://src/hooks/useNews.js#L56-L79)

**Section sources**
- [NewsSearch.jsx:3-53](file://src/components/NewsSearch.jsx#L3-L53)
- [useNews.js:56-79](file://src/hooks/useNews.js#L56-L79)

### SkeletonCard Animation Patterns
The SkeletonCard component implements efficient loading states with minimal performance impact.

```mermaid
stateDiagram-v2
[*] --> InitialOpacity : Mount component
InitialOpacity --> AnimatedPulse : Apply animation
AnimatedPulse --> Visible : Animate pulse
Visible --> [*] : Unmount component
note right of AnimatedPulse
Uses CSS animation-pulse
Minimal DOM updates
Supports staggered animations
end note
```

**Animation Characteristics:**
- Smooth opacity transitions (default)
- Pulse animation for continuous loading indication
- Lightweight implementation using CSS classes
- Compatible with responsive grid layouts

**Section sources**
- [SkeletonCard.jsx:3-18](file://src/components/SkeletonCard.jsx#L3-L18)

### Data Management with useNews Hook
The useNews hook centralizes all news-related state management, filtering, and sorting logic.

```mermaid
flowchart TD
InitHook["useNews() Initialization"] --> LoadCache["Load from localStorage"]
LoadCache --> CacheAvailable{"Cache Available?"}
CacheAvailable --> |Yes| UseCache["Use cached articles"]
CacheAvailable --> |No| FetchAPI["Fetch from News API"]
FetchAPI --> APISuccess{"API Success?"}
APISuccess --> |Yes| ParseResponse["Parse articles"]
APISuccess --> |No| UseFallback["Use demo data"]
ParseResponse --> StoreData["Store in AppContext"]
UseFallback --> StoreData
UseCache --> StoreData
StoreData --> FilterData["Apply search filters"]
FilterData --> SortData["Apply sorting"]
SortData --> ReturnState["Return state to components"]
```

**Diagram sources**
- [useNews.js:16-45](file://src/hooks/useNews.js#L16-L45)
- [news.js:6-20](file://src/api/news.js#L6-L20)

**Section sources**
- [useNews.js:8-92](file://src/hooks/useNews.js#L8-L92)
- [news.js:22-48](file://src/api/news.js#L22-L48)

## Dependency Analysis
The news components have well-defined dependencies that promote modularity and maintainability.

```mermaid
graph LR
NewsPage["NewsPage.jsx"] --> NewsSearch["NewsSearch.jsx"]
NewsPage --> SkeletonCard["SkeletonCard.jsx"]
NewsPage --> NewsCard["NewsCard.jsx"]
NewsPage --> useNews["useNews.js"]
useNews --> newsAPI["news.js"]
useNews --> AppContext["AppContext.jsx"]
useNews --> toast["react-hot-toast"]
NewsCard --> formatters["formatters.js"]
NewsCard --> motion["framer-motion"]
NewsCard --> icons["lucide-react"]
NewsSearch --> motion
NewsSearch --> icons
SkeletonCard --> motion
App["App.jsx"] --> Layout["Layout.jsx"]
Layout --> NewsPage
```

**Diagram sources**
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)

**Section sources**
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)
- [useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)

## Performance Considerations
The news UI components are designed with performance optimization in mind:

- **Image Optimization**: Lazy loading through browser defaults, fallback images prevent layout shifts
- **Memory Management**: Efficient filtering and sorting using immutable arrays
- **Animation Performance**: CSS-based animations with hardware acceleration
- **Caching Strategy**: 15-minute TTL for news data to reduce API calls
- **Responsive Design**: Mobile-first approach with grid layouts adapting to screen size
- **Accessibility**: Proper ARIA attributes and keyboard navigation support

## Troubleshooting Guide

### Common Issues and Solutions

**News API Key Missing**
- Symptom: Demo data displayed instead of live news
- Solution: Set VITE_NEWS_API_KEY environment variable
- Impact: Application falls back to demo news data

**Image Loading Failures**
- Symptom: Broken image icons instead of article images
- Solution: Component automatically switches to fallback image
- Prevention: Ensure urlToImage URLs are accessible

**Search Not Working**
- Symptom: Search queries don't filter results
- Solution: Verify searchQuery and setSearchQuery props are properly bound
- Debug: Check console for filtering errors

**Sorting Issues**
- Symptom: Articles not sorting correctly
- Solution: Validate sortBy values match available options
- Debug: Check date parsing for malformed dates

**Loading States**
- Symptom: Skeleton cards not appearing
- Solution: Ensure loading state is properly managed in parent component
- Debug: Verify grid layout for skeleton cards

**Section sources**
- [news.js:7-10](file://src/api/news.js#L7-L10)
- [NewsCard.jsx:20-22](file://src/components/NewsCard.jsx#L20-L22)
- [NewsPage.jsx:82-87](file://src/pages/NewsPage.jsx#L82-L87)

## Conclusion
The news UI components provide a robust, accessible, and performant solution for displaying and managing news articles. The modular architecture with clear separation of concerns enables easy maintenance and extension. The components demonstrate best practices in React development including proper state management, error handling, and responsive design patterns.

The implementation showcases modern React patterns with hooks, context providers, and component composition. The use of CSS variables ensures consistent theming across components, while framer-motion provides smooth animations without performance degradation. The fallback mechanism ensures the application remains functional even when external APIs are unavailable.

Future enhancements could include infinite scrolling, advanced filtering options, and offline-first caching strategies to further improve the user experience.
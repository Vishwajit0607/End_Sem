# Data Display Components

<cite>
**Referenced Files in This Document**
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [NewsCard.jsx](file://src/components/NewsCard.jsx)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [useAstros.js](file://src/hooks/useAstros.js)
- [useNews.js](file://src/hooks/useNews.js)
- [formatters.js](file://src/utils/formatters.js)
- [haversine.js](file://src/utils/haversine.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [IssMap.jsx](file://src/map/IssMap.jsx)
- [iss.js](file://src/api/iss.js)
- [astros.js](file://src/api/astros.js)
- [news.js](file://src/api/news.js)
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
This document explains three data display components that present real-time and curated information to users:
- ISS Tracker: Real-time International Space Station (ISS) position, speed, and animated map visualization.
- Astros Card: People-in-space count and astronaut list with fallback support.
- News Card: Article presentation with headline, source, date, and click handling.

It covers component props, data binding patterns, formatting utilities, responsive design, accessibility, and integration with hooks and context.

## Project Structure
The components are organized under src/components, backed by React hooks in src/hooks, shared utilities in src/utils, and global state via src/store/AppContext.jsx. Maps are rendered with react-leaflet in src/map/IssMap.jsx. Data sources are accessed through API modules in src/api, with fallback data in src/data/fallback.js.

```mermaid
graph TB
subgraph "Components"
ISS["IssTracker.jsx"]
ASTRO["AstrosCard.jsx"]
NEWS["NewsCard.jsx"]
end
subgraph "Hooks"
H_ISS["useIssTracking.js"]
H_ASTRO["useAstros.js"]
H_NEWS["useNews.js"]
end
subgraph "Store"
CTX["AppContext.jsx"]
end
subgraph "Utilities"
FMT["formatters.js"]
HVS["haversine.js"]
end
subgraph "API"
API_ISS["iss.js"]
API_ASTRO["astros.js"]
API_NEWS["news.js"]
end
subgraph "Map"
MAP["IssMap.jsx"]
end
subgraph "Fallback"
FALL["fallback.js"]
end
ISS --> H_ISS
ISS --> MAP
ISS --> FMT
ISS --> HVS
ISS --> CTX
ASTRO --> H_ASTRO
ASTRO --> CTX
NEWS --> H_NEWS
NEWS --> FMT
H_ISS --> CTX
H_ISS --> API_ISS
H_ISS --> HVS
API_ISS --> FALL
H_ASTRO --> CTX
H_ASTRO --> API_ASTRO
API_ASTRO --> FALL
H_NEWS --> CTX
H_NEWS --> API_NEWS
API_NEWS --> FALL
```

**Diagram sources**
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)

**Section sources**
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)

## Core Components
- IssTracker.jsx
  - Purpose: Render live ISS coordinates, instantaneous speed, last update time, and animated map with orbital path.
  - Props: None (consumes hook-provided state).
  - Data binding: Uses useIssTracking for current position, speed history, last updated, total tracked positions, loading state, fallback flag, and refresh action.
  - Formatting: Coordinates via formatCoordinate, speed via formatSpeed, time via formatTime.
  - Animation: Framer Motion entrance and per-stat card staggered reveal; map auto-centers on current position.
  - Accessibility: Icons paired with text; button roles implied by semantic HTML; animations can be reduced via system settings.
  - Responsive: Grid layout adapts from 2 to 4 columns; map height increases on medium screens.
  - Integration: Calls IssMap with current and positions; displays fallback indicator when API is unavailable.

- AstrosCard.jsx
  - Purpose: Display total people in space and a scrollable list of astronauts with craft affiliation.
  - Props: None (consumes useAstros hook).
  - Data binding: Uses useAstros for data, loading, error, fallback flag, and refresh action.
  - Formatting: Uses skeleton placeholder while loading; renders total count and person entries.
  - Animation: Staggered list item entrance; refresh button spin during reload.
  - Accessibility: List items are focusable; icons provide visual cues; fallback indicator included.
  - Responsive: Scroll container with controlled height; padding and typography scale appropriately.
  - Integration: Displays fallback indicator when API fails; refresh triggers re-fetch.

- NewsCard.jsx
  - Purpose: Present a single news article with image, headline, author/source/date, description, and external link.
  - Props: article (object), index (number) for staggered animation.
  - Data binding: Receives article fields directly; uses formatDate for publication date.
  - Formatting: Image fallback; truncation for long author/title; line clamping for description.
  - Animation: Entrance with staggered delay; hover scaling for image; hover color transitions.
  - Accessibility: Proper alt text on image; external link opens in new tab with security attributes; readable contrast maintained.
  - Responsive: Flexible flex layout; image area maintains aspect ratio; typography scales with breakpoints.
  - Integration: Clicking the “Read More” link opens the article externally.

**Section sources**
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

## Architecture Overview
The components rely on dedicated hooks to encapsulate data fetching, caching, and state updates. Global state is centralized in AppContext.jsx, enabling cross-component sharing of ISS positions, speed history, astronaut data, and news articles. Utilities provide consistent formatting and physics calculations. Fallback mechanisms ensure graceful degradation when APIs are unavailable.

```mermaid
sequenceDiagram
participant UI_ISS as "IssTracker.jsx"
participant Hook_ISS as "useIssTracking.js"
participant Ctx as "AppContext.jsx"
participant API_ISS as "iss.js"
participant Fallback as "fallback.js"
UI_ISS->>Hook_ISS : "consume state and actions"
Hook_ISS->>Ctx : "subscribe to issCurrent, issPositions, issSpeedHistory"
Hook_ISS->>API_ISS : "fetchIssLocation()"
API_ISS-->>Hook_ISS : "{data, fallback}"
alt "fallback true"
API_ISS->>Fallback : "getSimulatedIssPosition()"
Fallback-->>API_ISS : "simulated data"
end
Hook_ISS->>Ctx : "addIssPosition(position)"
Hook_ISS->>Ctx : "addSpeed(speed)"
Ctx-->>UI_ISS : "updated state"
UI_ISS->>UI_ISS : "render coordinates, speed, time, map"
```

**Diagram sources**
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

**Section sources**
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

## Detailed Component Analysis

### IssTracker.jsx
- Responsibilities
  - Render ISS live tracking header with optional fallback badge.
  - Display four stats cards: latitude, longitude, speed, last updated.
  - Render animated map with ISS marker and orbital path.
  - Show total tracked positions and auto-refresh cadence.
- Props and Inputs
  - Consumes state from useIssTracking: current position, positions array, current speed, last updated, totalTracked, loading, usingFallback, refresh.
- Data Binding and Formatting
  - Coordinates formatted with formatCoordinate (latitude/longitude with directional suffix).
  - Speed formatted with formatSpeed (km/h with one decimal).
  - Time formatted with formatTime (HH:mm:ss).
- Animation Patterns
  - Page entrance with fade and slide.
  - Stat card rendering uses a local StatCard component with subtle text and value layout.
  - Map auto-centers smoothly on current position.
- Integration Points
  - Uses IssMap with current and positions.
  - Refresh button invokes refresh action; loading state disables button and spins icon.
- Accessibility and Responsiveness
  - Semantic headings and icons; buttons are keyboard accessible.
  - Grid layout adjusts columns based on screen size; map height increases on medium screens.

```mermaid
flowchart TD
Start(["Render IssTracker"]) --> LoadState["Read useIssTracking state"]
LoadState --> Header["Render header<br/>with fallback indicator"]
LoadState --> Stats["Render 4 stat cards<br/>coordinates, speed, time"]
LoadState --> Map["Render IssMap with current and positions"]
LoadState --> Footer["Show total tracked and refresh cadence"]
Stats --> FormatCoords["formatCoordinate(lat/lon)"]
Stats --> FormatSpeed["formatSpeed(currentSpeed)"]
Stats --> FormatTime["formatTime(lastUpdated)"]
Map --> AutoCenter["MapController centers on current"]
Footer --> End(["Done"])
```

**Diagram sources**
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)

**Section sources**
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)

### AstrosCard.jsx
- Responsibilities
  - Show people-in-space count and astronaut list.
  - Provide fallback indicator and retry mechanism.
  - Allow manual refresh of astronaut data.
- Props and Inputs
  - Consumes state from useAstros: data, loading, error, usingFallback, refresh.
- Data Binding and Formatting
  - Renders total count and each astronaut’s name and craft.
  - Uses SkeletonCard during initial loading phase.
- Animation Patterns
  - Page entrance with staggered list item animations.
  - Hover effects on list items and refresh button.
- Integration Points
  - Displays fallback badge when API is unavailable.
  - Refresh action triggers re-fetch and toast feedback.
- Accessibility and Responsiveness
  - Scrollable container with visible scrollbar on hover.
  - Clear visual hierarchy and readable typography.

```mermaid
sequenceDiagram
participant UI as "AstrosCard.jsx"
participant Hook as "useAstros.js"
participant Ctx as "AppContext.jsx"
participant API as "astros.js"
participant FB as "fallback.js"
UI->>Hook : "consume data, loading, error"
Hook->>Ctx : "subscribe to astrosData"
Hook->>API : "fetchAstros()"
API-->>Hook : "{data, fallback}"
alt "fallback true"
API->>FB : "fallbackAstros"
FB-->>API : "demo data"
end
Hook->>Ctx : "setAstrosData(data)"
Ctx-->>UI : "render total and astronaut list"
UI->>UI : "staggered list animations"
```

**Diagram sources**
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

**Section sources**
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

### NewsCard.jsx
- Responsibilities
  - Display a single news article with image, headline, author/source/date, description, and external link.
- Props and Inputs
  - article: object with fields like title, description, url, urlToImage, publishedAt, source, author.
  - index: number used for staggered animation delay.
- Data Binding and Formatting
  - Uses formatDate for human-readable dates.
  - Provides fallback image URL when article image is missing.
- Animation Patterns
  - Entrance with fade and slight upward movement; staggered by index.
  - Hover scaling on image and color transitions on links.
- Integration Points
  - Opens article URL in a new tab with rel="noopener noreferrer".
- Accessibility and Responsiveness
  - Alt text on image; external link semantics; line clamping prevents layout thrashing.

```mermaid
flowchart TD
Start(["Render NewsCard"]) --> Image["Set image or fallback"]
Image --> SourceBadge["Show source name badge"]
Start --> Headline["Display truncated headline"]
Start --> Meta["Show author and formatted date"]
Start --> Description["Show truncated description"]
Start --> Link["External link with icon"]
Link --> Open["Open in new tab securely"]
Start --> Animate["Staggered entrance animation"]
```

**Diagram sources**
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

**Section sources**
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

## Dependency Analysis
- Component-to-Hook Coupling
  - IssTracker.jsx depends on useIssTracking for live ISS telemetry and map rendering.
  - AstrosCard.jsx depends on useAstros for astronaut data and fallback handling.
  - NewsCard.jsx is a pure presentational component receiving article data; it does not directly depend on useNews but is commonly rendered within lists managed by useNews.
- Hook-to-API Coupling
  - useIssTracking uses fetchIssLocation, haversine utilities, and AppContext for state updates.
  - useAstros uses fetchAstros and AppContext for astronaut data.
  - useNews uses fetchNews, localStorage caching, and AppContext for news articles.
- Utility Dependencies
  - formatters.js provides date/time/speed/coordinate formatting.
  - haversine.js computes distances and speeds between successive ISS positions.
- Context Integration
  - AppContext.jsx centralizes ISS positions, speed history, astronaut data, and news data, enabling decoupled updates and sharing across components.

```mermaid
graph LR
ISS["IssTracker.jsx"] --> H_ISS["useIssTracking.js"]
H_ISS --> API_ISS["iss.js"]
H_ISS --> HVS["haversine.js"]
H_ISS --> Ctx["AppContext.jsx"]
ASTRO["AstrosCard.jsx"] --> H_ASTRO["useAstros.js"]
H_ASTRO --> API_ASTRO["astros.js"]
H_ASTRO --> Ctx
NEWS["NewsCard.jsx"] --> H_NEWS["useNews.js"]
H_NEWS --> API_NEWS["news.js"]
H_NEWS --> Ctx
FMT["formatters.js"] --> ISS
FMT --> NEWS
```

**Diagram sources**
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)

**Section sources**
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [iss.js:1-15](file://src/api/iss.js#L1-L15)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [news.js:1-49](file://src/api/news.js#L1-L49)

## Performance Considerations
- Rendering
  - Staggered animations in AstrosCard.jsx and NewsCard.jsx improve perceived performance; keep delays reasonable to avoid jank on low-end devices.
  - Limit list sizes (e.g., ISS speed history and positions) to bounded arrays to prevent memory growth.
- Network and Fallback
  - useIssTracking and useAstros automatically switch to fallback data when APIs fail, reducing error states and improving resilience.
  - useNews caches articles in localStorage with TTL to minimize repeated network requests.
- Formatting
  - Use memoized formatters and avoid unnecessary re-computations inside render paths.
- Map Rendering
  - IssMap centers smoothly and limits path length; ensure path truncation remains efficient for large datasets.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- ISS Tracker shows simulated data
  - Cause: ISS API failure triggers fallback simulation.
  - Action: Verify network connectivity; component displays a fallback badge and notifies via toast.
  - Related files: [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59), [iss.js:6-14](file://src/api/iss.js#L6-L14), [fallback.js:8-25](file://src/data/fallback.js#L8-L25).
- Astros Card shows error state
  - Cause: Astros API failure or cancellation.
  - Action: Use retry button to re-fetch; fallback badge indicates demo data.
  - Related files: [useAstros.js:12-58](file://src/hooks/useAstros.js#L12-L58), [astros.js:6-14](file://src/api/astros.js#L6-L14), [fallback.js:27-42](file://src/data/fallback.js#L27-L42).
- News Card image fails to load
  - Cause: Article image URL invalid or blocked.
  - Action: Component falls back to a placeholder image; ensure alt text remains meaningful.
  - Related files: [NewsCard.jsx:6-23](file://src/components/NewsCard.jsx#L6-L23), [news.js:6-20](file://src/api/news.js#L6-L20).
- Speed or coordinate formatting anomalies
  - Cause: Unexpected null or NaN values.
  - Action: Confirm data shape and handle gracefully; formatters return safe defaults.
  - Related files: [formatters.js:23-32](file://src/utils/formatters.js#L23-L32).

**Section sources**
- [useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [iss.js:6-14](file://src/api/iss.js#L6-L14)
- [fallback.js:8-25](file://src/data/fallback.js#L8-L25)
- [useAstros.js:12-58](file://src/hooks/useAstros.js#L12-L58)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [fallback.js:27-42](file://src/data/fallback.js#L27-L42)
- [NewsCard.jsx:6-23](file://src/components/NewsCard.jsx#L6-L23)
- [news.js:6-20](file://src/api/news.js#L6-L20)
- [formatters.js:23-32](file://src/utils/formatters.js#L23-L32)

## Conclusion
These data display components provide a cohesive, accessible, and resilient user experience:
- IssTracker.jsx delivers real-time ISS telemetry with smooth animations and fallback support.
- AstrosCard.jsx communicates people-in-space counts and astronaut identities with graceful error handling.
- NewsCard.jsx presents curated articles with responsive layouts and secure external linking.
They integrate cleanly with hooks and context, leverage shared formatting utilities, and maintain performance through thoughtful rendering and caching strategies.

[No sources needed since this section summarizes without analyzing specific files]
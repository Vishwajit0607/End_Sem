# UI Components

<cite>
**Referenced Files in This Document**
- [Layout.jsx](file://src/components/Layout.jsx)
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [NewsCard.jsx](file://src/components/NewsCard.jsx)
- [SkeletonCard.jsx](file://src/components/SkeletonCard.jsx)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [useAstros.js](file://src/hooks/useAstros.js)
- [formatters.js](file://src/utils/formatters.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [IssMap.jsx](file://src/map/IssMap.jsx)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [NewsPage.jsx](file://src/pages/NewsPage.jsx)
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
This document provides comprehensive UI component documentation for the ISS Intelligence Dashboard. It focuses on shared components that compose the main application layout and feature pages: Layout.jsx, Navbar.jsx, IssTracker.jsx, AstrosCard.jsx, NewsCard.jsx, and SkeletonCard.jsx. The documentation explains component props, events, styling via TailwindCSS and CSS variables, responsive design patterns, accessibility considerations, composition patterns, and integration with the application’s context and hooks.

## Project Structure
The UI components are organized under src/components and integrate with:
- Hooks in src/hooks for data fetching and state management
- Utilities in src/utils for formatting
- Store/provider in src/store for global state
- Pages in src/pages that orchestrate component composition
- Map visualization in src/map

```mermaid
graph TB
subgraph "Layout"
L["Layout.jsx"]
N["Navbar.jsx"]
end
subgraph "Dashboard Page"
D["Dashboard.jsx"]
IT["IssTracker.jsx"]
AC["AstrosCard.jsx"]
SL["SkeletonCard.jsx"]
end
subgraph "News Page"
NP["NewsPage.jsx"]
NC["NewsCard.jsx"]
end
subgraph "Store & Hooks"
AP["AppContext.jsx"]
CTX["context.js"]
UAC["useAppContext.js"]
UIT["useIssTracking.js"]
UA["useAstros.js"]
FM["formatters.js"]
end
subgraph "Map"
IM["IssMap.jsx"]
end
L --> N
L --> D
D --> IT
D --> AC
NP --> NC
NP --> SL
IT --> UIT
AC --> UA
IT --> IM
IT --> FM
AC --> SL
NP --> NC
L --> AP
D --> AP
NP --> AP
AP --> CTX
UAC --> CTX
```

**Diagram sources**
- [Layout.jsx](file://src/components/Layout.jsx)
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [NewsCard.jsx](file://src/components/NewsCard.jsx)
- [SkeletonCard.jsx](file://src/components/SkeletonCard.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [useAstros.js](file://src/hooks/useAstros.js)
- [formatters.js](file://src/utils/formatters.js)
- [IssMap.jsx](file://src/map/IssMap.jsx)

**Section sources**
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)

## Core Components
This section documents each component’s purpose, props/events, styling approach, responsiveness, accessibility, and integration points.

### Layout.jsx
- Purpose: Provides the main page wrapper with theme support, global navigation bar, and content container.
- Props:
  - children: ReactNode — Content rendered inside the main area.
- Events: None (pure render).
- Styling:
  - Uses CSS variable-based tokens for background, borders, and text colors.
  - Responsive padding and max-width constraints via Tailwind utilities.
- Accessibility:
  - Theme class applied to root div for dark mode awareness.
- Integration:
  - Consumes theme from AppContext via useAppContext.
  - Renders Navbar and passes children into a centered container.
- Composition:
  - Wraps page components (Dashboard, NewsPage) to ensure consistent header and spacing.

**Section sources**
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [context.js:1-4](file://src/store/context.js#L1-L4)

### Navbar.jsx
- Purpose: Navigation bar with branding, links, and theme toggle.
- Props: None.
- Events:
  - onClick on theme toggle button triggers theme switch via AppContext.
- Styling:
  - Glass-like background via a reusable glass class.
  - Active state highlighting for current route using react-router location.
  - Responsive desktop and mobile layouts.
- Accessibility:
  - aria-label on theme toggle.
  - Keyboard navigable via react-router Link.
- Integration:
  - Reads theme and toggle via useAppContext.
  - Uses lucide-react icons and Framer Motion for subtle animation.

**Section sources**
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)

### IssTracker.jsx
- Purpose: Displays live ISS tracking data, stats cards, and a world map visualization.
- Props: None.
- Events:
  - onClick on Refresh button invokes refresh callback from useIssTracking.
- Styling:
  - Grid layout for stats cards; responsive 2-col on small, 4-col on medium and up.
  - Animated entrance via Framer Motion.
- Accessibility:
  - Disabled state on refresh button when loading.
- Integration:
  - Uses useIssTracking hook to manage state and auto-refresh.
  - Uses formatters for coordinates, speed, and time.
  - Renders IssMap with current position and historical path.
- Composition:
  - Internal StatCard component renders individual metrics.

```mermaid
sequenceDiagram
participant User as "User"
participant IT as "IssTracker.jsx"
participant Hook as "useIssTracking.js"
participant API as "iss.js"
participant Map as "IssMap.jsx"
User->>IT : Click "Refresh"
IT->>Hook : refresh()
Hook->>API : fetchIssLocation()
API-->>Hook : {iss_position : {lat, lon}}
Hook->>Hook : compute speed<br/>update positions/speed history
Hook-->>IT : {current, positions, currentSpeed, lastUpdated, loading, refresh}
IT->>Map : pass current, positions
Map-->>User : Render marker and path
```

**Diagram sources**
- [IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

**Section sources**
- [IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

### AstrosCard.jsx
- Purpose: Shows number of people in space and a scrollable list of astronauts.
- Props: None.
- Events:
  - onClick on Refresh button invokes refresh callback from useAstros.
- Styling:
  - Glass card with hover effects and scrollable list area.
  - Animated staggered list entries.
- Accessibility:
  - Disabled state on refresh button when loading.
- Integration:
  - Uses useAstros hook to fetch and refresh data.
  - Uses SkeletonCard during initial loading.
- Composition:
  - Uses lucide-react icons for visual cues.

**Section sources**
- [AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)

### NewsCard.jsx
- Purpose: Renders a single news article card with image, metadata, and external link.
- Props:
  - article: Object — Article payload (supports title, description, url, urlToImage, author, publishedAt, source).
  - index: Number — Used for staggered animations.
- Events: None (render-only).
- Styling:
  - Responsive card with image placeholder fallback.
  - Line clamp for text truncation.
- Accessibility:
  - External link opens in new tab with rel="noopener noreferrer".
- Integration:
  - Uses formatDate from formatters.
  - Uses lucide-react icons for metadata.

**Section sources**
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

### SkeletonCard.jsx
- Purpose: Provides skeleton loaders for loading states across the app.
- Props:
  - className: String (optional) — Additional classes for sizing or layout.
- Types:
  - SkeletonCard (default export): Generic skeleton card.
  - SkeletonMap: Skeleton for map containers.
  - SkeletonCircle: Circular skeleton loader.
- Events: None.
- Styling:
  - Uses animated pulse effect and glass background.
- Accessibility:
  - Presentational only; no focusable elements.

**Section sources**
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)

## Architecture Overview
The components are orchestrated by pages and share state via a central provider. The store exposes theme, ISS telemetry, astronaut data, and news data. Hooks encapsulate side effects and caching, while utilities provide consistent formatting.

```mermaid
graph TB
DP["Dashboard.jsx"] --> IT["IssTracker.jsx"]
DP --> AC["AstrosCard.jsx"]
NP["NewsPage.jsx"] --> NC["NewsCard.jsx"]
NP --> SL["SkeletonCard.jsx"]
IT --> UIT["useIssTracking.js"]
AC --> UA["useAstros.js"]
IT --> IM["IssMap.jsx"]
IT --> FM["formatters.js"]
L["Layout.jsx"] --> N["Navbar.jsx"]
L --> DP
L --> NP
AP["AppContext.jsx"] --> CTX["context.js"]
UAC["useAppContext.js"] --> CTX
UIT --> AP
UA --> AP
```

**Diagram sources**
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)

## Detailed Component Analysis

### Layout.jsx
- Props: children
- Rendering: Applies theme class to root, wraps children in a max-width container with responsive padding.
- Styling: Uses CSS variables for consistent theming; min-height ensures footer stays at bottom.
- Accessibility: Inherits focus order from children; no special ARIA attributes required.

**Section sources**
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)

### Navbar.jsx
- Props: None
- Behavior: Highlights active route using react-router location; toggles theme via AppContext.
- Styling: Glass navbar with responsive desktop and mobile layouts; active/inactive states use color tokens.
- Accessibility: aria-label on theme toggle; keyboard navigation supported by Link.

**Section sources**
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)

### IssTracker.jsx
- Props: None
- State/data: Provided by useIssTracking; includes current position, positions history, speed, last updated, loading, and refresh.
- Rendering: Stats grid, map visualization, and auto-refresh indicator.
- Styling: Responsive grid; glass cards; smooth animations.
- Integration: Uses formatters for display; renders IssMap with current and historical positions.

```mermaid
flowchart TD
Start(["Render IssTracker"]) --> CheckLoading{"Loading?"}
CheckLoading --> |Yes| ShowStats["Show Stats Grid"]
CheckLoading --> |No| FetchData["Call refresh()"]
FetchData --> UpdateState["Update positions/speed"]
UpdateState --> RenderMap["Render IssMap with current + path"]
RenderMap --> AutoRefresh["Set interval to refresh every 15s"]
AutoRefresh --> End(["Idle"])
```

**Diagram sources**
- [IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)

**Section sources**
- [IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)

### AstrosCard.jsx
- Props: None
- State/data: Provided by useAstros; includes people array, number, loading, error, and refresh.
- Rendering: Total count, list of persons with avatar placeholder and craft info; animated staggered rows.
- Styling: Glass card, hover states, scrollable container.
- Integration: Uses SkeletonCard during initial load.

**Section sources**
- [AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)

### NewsCard.jsx
- Props:
  - article: Object with keys title, description, url, urlToImage, author, publishedAt, source.
  - index: Number for staggered animation.
- Rendering: Image with fallback, source badge, title, author/date metadata, description, and external link.
- Styling: Responsive card with image scaling and hover effects; line clamps for readability.
- Accessibility: External link opens in new tab with security attributes.

**Section sources**
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)

### SkeletonCard.jsx
- Props: className (optional)
- Rendering: Animated pulse placeholders for typical content areas; includes specialized variants.
- Styling: Glass background with animated shimmer.

**Section sources**
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)

## Dependency Analysis
- Component-to-hook dependencies:
  - IssTracker.jsx depends on useIssTracking.js for state and auto-refresh.
  - AstrosCard.jsx depends on useAstros.js for astronaut data.
- Component-to-store dependencies:
  - Both hooks depend on AppContext provider for shared state and actions.
- Component-to-utils dependencies:
  - IssTracker.jsx and NewsPage.jsx depend on formatters for consistent date/time/speed formatting.
- Component-to-map dependencies:
  - IssTracker.jsx renders IssMap.jsx with current and historical positions.

```mermaid
graph LR
IT["IssTracker.jsx"] --> UIT["useIssTracking.js"]
AC["AstrosCard.jsx"] --> UA["useAstros.js"]
UIT --> AP["AppContext.jsx"]
UA --> AP
IT --> FM["formatters.js"]
IT --> IM["IssMap.jsx"]
NP["NewsPage.jsx"] --> FM
```

**Diagram sources**
- [IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [formatters.js:1-33](file://src/utils/formatters.js#L1-L33)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)

**Section sources**
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

## Performance Considerations
- Auto-refresh intervals:
  - useIssTracking sets an interval to refresh every 15 seconds; ensure cleanup on unmount to prevent memory leaks.
- Rendering optimizations:
  - Use of Framer Motion animations should be considered for heavy lists; stagger delays are already used in AstrosCard.
  - Skeleton loaders reduce perceived latency during initial loads.
- Network efficiency:
  - useAstros caches data via AppContext to avoid redundant fetches on mount.
- Styling:
  - CSS variables minimize repaints across theme switches; prefer theming tokens over inline styles.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Theme toggle not working:
  - Ensure AppProvider wraps the application so useAppContext can access theme and toggleTheme.
- ISS tracking not updating:
  - Verify useIssTracking interval is active and refresh() is being called; check for errors and loading states.
- Astronaut data not loading:
  - Confirm useAstros hook is not cancelled prematurely and that setAstrosData is invoked on success.
- News images failing to load:
  - NewsCard.jsx includes an onError handler to replace broken images with a placeholder; verify network connectivity.
- Map not rendering:
  - IssMap.jsx requires react-leaflet and Leaflet CSS; ensure dependencies are installed and tiles are accessible.

**Section sources**
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)

## Conclusion
The ISS Intelligence Dashboard’s UI components are designed around a clean, theme-aware layout with responsive, accessible patterns. Shared state via AppContext and dedicated hooks enable efficient data fetching and updates. Components like IssTracker.jsx and AstrosCard.jsx provide real-time insights, while SkeletonCard.jsx and NewsCard.jsx ensure a smooth user experience across loading and content states. The architecture supports scalability and maintainability through clear separation of concerns and consistent styling with TailwindCSS and CSS variables.
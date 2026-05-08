# Astronaut Information System

<cite>
**Referenced Files in This Document**
- [astros.js](file://src/api/astros.js)
- [AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [useAstros.js](file://src/hooks/useAstros.js)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [Layout.jsx](file://src/components/Layout.jsx)
- [fallback.js](file://src/data/fallback.js)
- [SkeletonCard.jsx](file://src/components/SkeletonCard.jsx)
- [SummaryCards.jsx](file://src/components/SummaryCards.jsx)
- [formatters.js](file://src/utils/formatters.js)
- [useAppContext.js](file://src/hooks/useAppContext.js)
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
The Astronaut Information System displays real-time data about people currently in space, powered by the Open Notify API. It provides a live count of astronauts and a scrollable list of their names and spacecraft assignments. The system gracefully handles API failures by falling back to simulated data, maintains responsive design, and integrates seamlessly with the main dashboard layout. This document explains the component architecture, data fetching patterns, display formatting, and error handling mechanisms.

## Project Structure
The astronaut feature is organized around a small set of cohesive modules:
- API layer: encapsulates network requests to the Open Notify Astro API and fallback data
- Hook layer: manages state, loading, errors, and refresh logic
- UI layer: renders the astronaut card with skeleton loading, error states, and animated lists
- Store layer: provides global state for astronaut data and integrates with the dashboard
- Supporting utilities: formatters and fallback datasets

```mermaid
graph TB
subgraph "API Layer"
A["astros.js<br/>fetchAstros()"]
B["fallback.js<br/>fallbackAstros"]
end
subgraph "Hook Layer"
C["useAstros.js<br/>useAstros()"]
end
subgraph "UI Layer"
D["AstrosCard.jsx<br/>AstrosCard"]
E["SkeletonCard.jsx<br/>SkeletonCard"]
end
subgraph "Store Layer"
F["AppContext.jsx<br/>AppProvider"]
G["context.js<br/>AppContext"]
end
subgraph "Integration"
H["Dashboard.jsx<br/>Dashboard"]
I["SummaryCards.jsx<br/>SummaryCards"]
J["Layout.jsx<br/>Layout"]
K["App.jsx<br/>App"]
end
A --> C
B --> C
C --> D
E --> D
F --> C
G --> F
H --> D
H --> I
J --> H
K --> J
```

**Diagram sources**
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [fallback.js:27-42](file://src/data/fallback.js#L27-L42)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [Dashboard.jsx:1-35](file://src/pages/Dashboard.jsx#L1-L35)
- [SummaryCards.jsx:1-94](file://src/components/SummaryCards.jsx#L1-L94)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)

**Section sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [Layout.jsx:5-29](file://src/components/Layout.jsx#L5-L29)
- [Dashboard.jsx:10-34](file://src/pages/Dashboard.jsx#L10-L34)

## Core Components
- API client: fetches astronaut data from the Open Notify Astro endpoint with a timeout and falls back to local demo data on failure
- Custom hook: centralizes loading, error, and refresh logic; stores data in global context; triggers user notifications
- UI component: renders the astronaut count, list, skeleton loader, error state, and refresh button
- Global store: holds astronaut data and exposes it to the dashboard summary cards
- Fallback dataset: provides realistic demo data when the live API is unavailable
- Skeleton UI: smooth loading experience while data is being fetched

Key responsibilities:
- Data fetching and error handling: [astros.js:6-14](file://src/api/astros.js#L6-L14)
- State management and refresh: [useAstros.js:6-61](file://src/hooks/useAstros.js#L6-L61)
- Display and UX: [AstrosCard.jsx:6-88](file://src/components/AstrosCard.jsx#L6-L88)
- Global state integration: [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)
- Summary card integration: [SummaryCards.jsx:43-49](file://src/components/SummaryCards.jsx#L43-L49)

**Section sources**
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [SummaryCards.jsx:1-94](file://src/components/SummaryCards.jsx#L1-L94)

## Architecture Overview
The astronaut feature follows a unidirectional data flow:
- The dashboard composes the astronaut card and summary cards
- The astronaut hook fetches data via the API client and updates global state
- The UI renders the data, skeleton loaders, and error states
- The summary cards consume the global astronaut data for quick overview

```mermaid
sequenceDiagram
participant Dash as "Dashboard.jsx"
participant Card as "AstrosCard.jsx"
participant Hook as "useAstros.js"
participant API as "astros.js"
participant Store as "AppContext.jsx"
participant UI as "SummaryCards.jsx"
Dash->>Card : Render astronaut card
Card->>Hook : useAstros()
Hook->>Store : Read astrosData
alt No cached data
Hook->>API : fetchAstros()
API-->>Hook : {data, fallback}
Hook->>Store : setAstrosData(data)
Hook-->>Card : {data, loading=false, usingFallback}
else Cached data exists
Hook-->>Card : {data, loading=false, usingFallback}
end
Card->>UI : SummaryCards consumes astrosData
```

**Diagram sources**
- [Dashboard.jsx:10-34](file://src/pages/Dashboard.jsx#L10-L34)
- [AstrosCard.jsx:6-88](file://src/components/AstrosCard.jsx#L6-L88)
- [useAstros.js:6-61](file://src/hooks/useAstros.js#L6-L61)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)
- [SummaryCards.jsx:43-49](file://src/components/SummaryCards.jsx#L43-L49)

## Detailed Component Analysis

### API Layer: Open Notify Integration
The API module encapsulates the Open Notify Astro endpoint and provides a robust fallback mechanism:
- Fetches astronaut data with a timeout to prevent hanging requests
- Returns a structured result indicating whether fallback data was used
- Logs warnings and returns fallback data on network errors

```mermaid
flowchart TD
Start(["Call fetchAstros"]) --> Request["HTTP GET http://api.open-notify.org/astros.json<br/>timeout=8000ms"]
Request --> Success{"Response OK?"}
Success --> |Yes| ReturnLive["Return {data: response.data, fallback: false}"]
Success --> |No| LogWarn["console.warn('Astros API failed, using fallback data')"]
LogWarn --> ReturnFallback["Return {data: fallbackAstros, fallback: true}"]
ReturnLive --> End(["Done"])
ReturnFallback --> End
```

**Diagram sources**
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [fallback.js:27-42](file://src/data/fallback.js#L27-L42)

**Section sources**
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)

### Hook Layer: State Management and Refresh
The astronaut hook centralizes:
- Initial data load on mount when no cached data exists
- Loading and error state management
- Manual refresh capability with user feedback
- Global state updates and fallback detection
- Cleanup to prevent state updates after component unmount

```mermaid
flowchart TD
Init(["useAstros mount"]) --> CheckCache["Check astrosData in context"]
CheckCache --> HasData{"Has cached data?"}
HasData --> |Yes| ReturnCached["Return cached data"]
HasData --> |No| SetLoading["Set loading=true, error=null"]
SetLoading --> CallAPI["await fetchAstros()"]
CallAPI --> Result{"Result fallback?"}
Result --> |Yes| UpdateCtx["setAstrosData(fallback)"]
Result --> |No| UpdateCtxLive["setAstrosData(live)"]
UpdateCtx --> Toast["toast fallback notice"]
UpdateCtxLive --> ToastLive["toast success"]
Toast --> Done(["Set loading=false"])
ToastLive --> Done
ReturnCached --> Done
```

**Diagram sources**
- [useAstros.js:6-61](file://src/hooks/useAstros.js#L6-L61)
- [astros.js:6-14](file://src/api/astros.js#L6-L14)
- [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)

**Section sources**
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)

### UI Layer: Display and UX Patterns
The astronaut card implements:
- Skeleton loading state during initial fetch
- Error display with retry action
- Animated list rendering for astronaut entries
- Refresh button with loading indicator
- Fallback badge when using demo data
- Responsive layout within the dashboard grid

```mermaid
classDiagram
class AstrosCard {
+props : none
+state : data, loading, error, usingFallback, refresh()
+render() : JSX.Element
}
class SkeletonCard {
+props : className?
+render() : JSX.Element
}
class useAstros {
+data : astrosData
+loading : boolean
+error : string|null
+usingFallback : boolean
+refresh() : Promise<void>
}
class AppContext {
+astrosData : object|null
+setAstrosData(object) : void
}
AstrosCard --> useAstros : "consumes"
AstrosCard --> SkeletonCard : "renders while loading"
useAstros --> AppContext : "reads/writes"
```

**Diagram sources**
- [AstrosCard.jsx:6-88](file://src/components/AstrosCard.jsx#L6-L88)
- [SkeletonCard.jsx:3-18](file://src/components/SkeletonCard.jsx#L3-L18)
- [useAstros.js:6-61](file://src/hooks/useAstros.js#L6-L61)
- [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)

**Section sources**
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [SkeletonCard.jsx:1-39](file://src/components/SkeletonCard.jsx#L1-L39)

### Dashboard Integration and Summary Cards
The dashboard composes the astronaut card alongside ISS tracking and news components. The summary cards pull the astronaut count from global state, displaying live or fallback indicators. This ensures consistent data across the interface.

```mermaid
graph LR
Dash["Dashboard.jsx"] --> Sum["SummaryCards.jsx"]
Dash --> Card["AstrosCard.jsx"]
Sum --> |reads| Ctx["AppContext.jsx"]
Card --> |writes| Ctx
```

**Diagram sources**
- [Dashboard.jsx:10-34](file://src/pages/Dashboard.jsx#L10-L34)
- [SummaryCards.jsx:43-49](file://src/components/SummaryCards.jsx#L43-L49)
- [AppContext.jsx:11](file://src/store/AppContext.jsx#L11)

**Section sources**
- [Dashboard.jsx:1-35](file://src/pages/Dashboard.jsx#L1-L35)
- [SummaryCards.jsx:1-94](file://src/components/SummaryCards.jsx#L1-L94)

### Data Transformation and Presentation Logic
- Data shape: The API returns an object with a number field and a people array of { name, craft } entries
- Presentation: The card displays the total count and iterates over people to render name and craft
- Formatting: The summary card uses the astronaut count directly from global state
- Fallback behavior: When fallback is active, a visual indicator is shown in both the card and summary

Examples of data transformation and presentation:
- Count display: [AstrosCard.jsx:58-61](file://src/components/AstrosCard.jsx#L58-L61)
- List rendering: [AstrosCard.jsx:63-83](file://src/components/AstrosCard.jsx#L63-L83)
- Summary integration: [SummaryCards.jsx:43-49](file://src/components/SummaryCards.jsx#L43-L49)

**Section sources**
- [AstrosCard.jsx:56-85](file://src/components/AstrosCard.jsx#L56-L85)
- [SummaryCards.jsx:43-49](file://src/components/SummaryCards.jsx#L43-L49)

## Dependency Analysis
The astronaut feature exhibits low coupling and clear separation of concerns:
- UI depends on the hook for state and data
- Hook depends on the API client and global store
- API client depends on axios and fallback data
- Summary cards depend on global state for display

```mermaid
graph TB
UI["AstrosCard.jsx"] --> Hook["useAstros.js"]
Hook --> API["astros.js"]
Hook --> Store["AppContext.jsx"]
API --> Fallback["fallback.js"]
UI --> Summary["SummaryCards.jsx"]
Summary --> Store
```

**Diagram sources**
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [SummaryCards.jsx:1-94](file://src/components/SummaryCards.jsx#L1-L94)

**Section sources**
- [useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [astros.js:1-15](file://src/api/astros.js#L1-L15)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

## Performance Considerations
- Network timeout: The API client sets a 8-second timeout to avoid long blocking requests
- Minimal re-renders: The hook caches data in global state to prevent redundant fetches
- Efficient list rendering: The card uses staggered animations for list items to improve perceived performance
- Skeleton UI: Provides instant feedback during initial load without heavy computations
- Cleanup: The hook cancels state updates on unmount to prevent memory leaks

Recommendations:
- Consider adding a background refresh interval for periodic updates
- Debounce manual refresh actions to avoid rapid repeated calls
- Implement pagination for very large astronaut lists if the API evolves

**Section sources**
- [astros.js:8](file://src/api/astros.js#L8)
- [useAstros.js:13-42](file://src/hooks/useAstros.js#L13-L42)
- [AstrosCard.jsx:17-21](file://src/components/AstrosCard.jsx#L17-L21)

## Troubleshooting Guide
Common issues and resolutions:
- API timeouts or network errors:
  - The system logs a warning and switches to fallback data automatically
  - Users see a fallback indicator and can retry manually
  - Reference: [astros.js:10-13](file://src/api/astros.js#L10-L13), [useAstros.js:28-32](file://src/hooks/useAstros.js#L28-L32)
- Empty or missing data:
  - The card renders skeleton UI until data arrives
  - After fallback, users receive a notification and can retry
  - Reference: [AstrosCard.jsx:9-11](file://src/components/AstrosCard.jsx#L9-L11), [useAstros.js:24-26](file://src/hooks/useAstros.js#L24-L26)
- Stale data:
  - Users can click the refresh button to fetch fresh data
  - Reference: [AstrosCard.jsx:34-54](file://src/components/AstrosCard.jsx#L34-L54), [useAstros.js:44-58](file://src/hooks/useAstros.js#L44-L58)
- Theme and layout:
  - The layout applies dark/light mode classes and ensures consistent spacing
  - Reference: [Layout.jsx:9-14](file://src/components/Layout.jsx#L9-L14)

**Section sources**
- [astros.js:10-13](file://src/api/astros.js#L10-L13)
- [useAstros.js:24-32](file://src/hooks/useAstros.js#L24-L32)
- [AstrosCard.jsx:9-11](file://src/components/AstrosCard.jsx#L9-L11)
- [AstrosCard.jsx:34-54](file://src/components/AstrosCard.jsx#L34-L54)
- [Layout.jsx:9-14](file://src/components/Layout.jsx#L9-L14)

## Conclusion
The Astronaut Information System delivers a resilient, user-friendly display of people currently in space. Its architecture cleanly separates concerns, provides graceful fallback behavior, and integrates smoothly with the broader dashboard. The combination of skeleton UI, error handling, and manual refresh ensures a robust user experience even under adverse network conditions.
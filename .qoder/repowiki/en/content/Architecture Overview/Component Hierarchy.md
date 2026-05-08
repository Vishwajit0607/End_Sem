# Component Hierarchy

<cite>
**Referenced Files in This Document**
- [App.jsx](file://src/App.jsx)
- [Layout.jsx](file://src/components/Layout.jsx)
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [useNews.js](file://src/hooks/useNews.js)
- [useIssTracking.js](file://src/hooks/useIssTracking.js)
- [IssTracker.jsx](file://src/components/IssTracker.jsx)
- [AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [Chatbot.jsx](file://src/chatbot/Chatbot.jsx)
- [main.jsx](file://src/main.jsx)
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
This document explains the React component hierarchy and architecture of the application. It focuses on the component tree starting from the root App.jsx, through the Layout.jsx container and Navbar integration, to the page components Dashboard and NewsPage. It also documents how context prevents prop drilling, how components communicate via shared state, and how routing is structured. Finally, it outlines lifecycle management patterns and how the hierarchy enforces separation of concerns between layout, navigation, and page-specific functionality.

## Project Structure
The application follows a clear feature-based structure:
- Root rendering is handled by main.jsx, which renders App.jsx inside a strict mode wrapper.
- App.jsx sets up routing with react-router-dom and wraps the app with AppProvider to expose global state.
- Layout.jsx acts as a structural shell around pages, hosting the Navbar and rendering child routes.
- Pages (Dashboard and NewsPage) encapsulate page-specific UI and logic.
- Hooks manage cross-cutting concerns like news fetching and ISS tracking.
- Context (AppContext) centralizes state and actions to avoid prop drilling.

```mermaid
graph TB
Main["main.jsx<br/>renders App"] --> App["App.jsx<br/>BrowserRouter + AppProvider"]
App --> Provider["AppContext.jsx<br/>AppProvider"]
App --> Layout["Layout.jsx<br/>Shell with Navbar + Toaster"]
Layout --> Routes["react-router Routes<br/>/ -> Dashboard<br/>/news -> NewsPage"]
Routes --> Dashboard["Dashboard.jsx<br/>ISS tracker + Astros + Charts"]
Routes --> NewsPage["NewsPage.jsx<br/>News search + cards + skeleton"]
Layout --> Navbar["Navbar.jsx<br/>Theme toggle + nav links"]
App --> Chatbot["Chatbot.jsx<br/>Floating widget"]
```

**Diagram sources**
- [main.jsx:1-11](file://src/main.jsx#L1-L11)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)

**Section sources**
- [main.jsx:1-11](file://src/main.jsx#L1-L11)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)

## Core Components
- App.jsx: Declares routing and composes the provider, router, layout, and global chatbot.
- Layout.jsx: Provides the main page shell, applies theme classes, renders Navbar, and mounts children (routes).
- Navbar.jsx: Renders navigation links and a theme toggle using AppContext.
- Dashboard.jsx: Page component combining ISS tracking, astronaut info, and charts.
- NewsPage.jsx: Page component implementing search, filtering, sorting, and loading states via useNews hook.
- AppContext.jsx: Centralized state provider exposing theme, ISS telemetry, news, and chat messages.
- useAppContext.js: Hook to consume AppContext with runtime validation.
- useNews.js: News domain hook managing cache, API calls, filters, and sorting.
- useIssTracking.js: ISS tracking hook managing live updates, fallback simulation, and speed computation.
- IssTracker.jsx: UI for ISS live tracking and map visualization.
- AstrosCard.jsx: UI for astronaut count and list.
- SpeedLineChart.jsx: Chart consuming ISS speed history from context.
- Chatbot.jsx: Floating chat interface outside the layout.

**Section sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)

## Architecture Overview
The architecture centers on a single source of truth via AppContext, which is consumed by components throughout the hierarchy. Routing is declarative and mounted inside Layout, ensuring consistent navigation and theming across pages.

```mermaid
graph TB
subgraph "Routing Layer"
R["BrowserRouter"]
Routes["Routes<br/>/ -> Dashboard<br/>/news -> NewsPage"]
end
subgraph "Layout & Navigation"
L["Layout.jsx"]
N["Navbar.jsx"]
end
subgraph "Global State"
P["AppProvider<br/>AppContext.jsx"]
Ctx["AppContext<br/>context.js"]
end
subgraph "Pages"
D["Dashboard.jsx"]
NP["NewsPage.jsx"]
end
subgraph "Shared Hooks"
UN["useNews.js"]
UIT["useIssTracking.js"]
UAC["useAppContext.js"]
end
subgraph "UI Building Blocks"
IT["IssTracker.jsx"]
AC["AstrosCard.jsx"]
SC["SpeedLineChart.jsx"]
end
M["main.jsx"] --> A["App.jsx"]
A --> R
R --> L
L --> N
L --> Routes
Routes --> D
Routes --> NP
A --> P
P --> Ctx
D --> IT
D --> AC
D --> SC
NP --> UN
IT --> UIT
UN --> UAC
UIT --> UAC
N --> UAC
```

**Diagram sources**
- [main.jsx:1-11](file://src/main.jsx#L1-L11)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)

## Detailed Component Analysis

### Component Tree and Composition Patterns
- Root: main.jsx renders App under StrictMode.
- App.jsx composes BrowserRouter, AppProvider, Layout, Routes, and Chatbot.
- Layout.jsx receives children from Routes and renders Navbar and Toaster, applying theme classes based on AppContext.
- Dashboard.jsx composes IssTracker, AstrosCard, SpeedLineChart, and NewsPieChart.
- NewsPage.jsx composes NewsSearch, NewsCard, and SkeletonCard, and manages loading/error states.

```mermaid
graph TB
A["App.jsx"] --> L["Layout.jsx"]
L --> R["Routes"]
R --> D["Dashboard.jsx"]
R --> NP["NewsPage.jsx"]
D --> IT["IssTracker.jsx"]
D --> AC["AstrosCard.jsx"]
D --> SC["SpeedLineChart.jsx"]
NP --> NS["NewsSearch.jsx"]
NP --> NC["NewsCard.jsx"]
NP --> SK["SkeletonCard.jsx"]
L --> N["Navbar.jsx"]
A --> CB["Chatbot.jsx"]
```

**Diagram sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)

**Section sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)

### Prop Drilling Prevention Through Context
- AppContext.jsx defines a provider that exposes theme, ISS telemetry, news, and chat state plus action creators.
- useAppContext.js validates that consumers are within AppProvider and returns the shared context.
- Components like IssTracker.jsx, AstrosCard.jsx, SpeedLineChart.jsx, useNews.js, and useIssTracking.js consume state and actions without receiving props from intermediate components.

```mermaid
classDiagram
class AppContext {
+theme
+toggleTheme()
+issCurrent
+issPositions
+issSpeedHistory
+issLastUpdated
+astrosData
+newsData
+chatMessages
+addIssPosition()
+addSpeed()
+setAstrosData()
+setNewsData()
+addChatMessage()
+clearChat()
}
class useAppContext {
+useContext(AppContext)
+returns context
}
class useNews {
+articles
+loading
+error
+refresh()
+filters/sorters
}
class useIssTracking {
+current
+positions
+currentSpeed
+refresh()
}
AppContext <.. useAppContext : "consumes"
useAppContext <.. useNews : "consumes"
useAppContext <.. useIssTracking : "consumes"
```

**Diagram sources**
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)

**Section sources**
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)

### Component Communication Through the Hierarchy
- Navigation: Navbar.jsx reads the current route via useLocation and toggles theme via AppContext.
- Page-to-Shared State: NewsPage.jsx uses useNews to fetch, filter, sort, and display news; useNews relies on AppContext for caching and notifications.
- Telemetry Updates: useIssTracking periodically fetches ISS data, computes speed, and updates AppContext state; IssTracker displays the latest telemetry and triggers refresh.

```mermaid
sequenceDiagram
participant User as "User"
participant Nav as "Navbar.jsx"
participant Router as "react-router"
participant Layout as "Layout.jsx"
participant Page as "NewsPage.jsx"
participant Hook as "useNews.js"
participant Ctx as "AppContext.jsx"
User->>Nav : Click navigation link
Nav->>Router : Navigate to path
Router->>Layout : Render Layout with children
Layout->>Page : Render selected page
Page->>Hook : Call useNews()
Hook->>Ctx : Read cached news / setNewsData
Hook-->>Page : articles, loading, error
Page-->>User : Render cards/skeleton/error
```

**Diagram sources**
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

**Section sources**
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

### Lifecycle Management Examples
- Auto-refresh cycle: useIssTracking sets up an interval to refresh ISS data every 15 seconds and cleans up on unmount.
- Initial load: useNews loads cached data on mount; if none, it fetches fresh data and caches it.
- Theme persistence: AppContext stores theme in local storage to persist across sessions.
- Chatbot visibility: Chatbot.jsx toggles a local state for open/closed without affecting global state.

```mermaid
flowchart TD
Start(["Mount useIssTracking"]) --> Fetch["Call refresh()"]
Fetch --> Update["Update positions + speed history"]
Update --> Schedule["Set interval for every 15s"]
Schedule --> Cleanup["On unmount: clear interval"]
Start2(["Mount useNews"]) --> CheckCache{"Has cached data?"}
CheckCache --> |Yes| LoadCache["Load cached articles"]
CheckCache --> |No| FetchNews["Fetch from API"]
FetchNews --> Cache["Store in cache"]
LoadCache --> Ready["Provide articles"]
Cache --> Ready
```

**Diagram sources**
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

**Section sources**
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

### Separation of Concerns
- Layout and Navigation: Layout.jsx and Navbar.jsx handle presentation and navigation, leaving page components focused on domain logic.
- Page-Specific Functionality: Dashboard.jsx orchestrates ISS telemetry and charts; NewsPage.jsx handles search, filters, and rendering.
- Shared State and Actions: AppContext.jsx centralizes state and actions, enabling components to remain decoupled and testable.
- Theming: Theme state and toggle are managed globally, applied at the root, and reflected in UI components.

**Section sources**
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

## Dependency Analysis
The following diagram highlights key dependencies among components and hooks:

```mermaid
graph LR
App["App.jsx"] --> Layout["Layout.jsx"]
Layout --> Navbar["Navbar.jsx"]
Layout --> Routes["Routes"]
Routes --> Dashboard["Dashboard.jsx"]
Routes --> NewsPage["NewsPage.jsx"]
Dashboard --> IssTracker["IssTracker.jsx"]
Dashboard --> AstrosCard["AstrosCard.jsx"]
Dashboard --> SpeedLineChart["SpeedLineChart.jsx"]
NewsPage --> useNews["useNews.js"]
IssTracker --> useIssTracking["useIssTracking.js"]
useNews --> AppContext["AppContext.jsx"]
useIssTracking --> AppContext
Navbar --> AppContext
AppContext --> context["context.js"]
```

**Diagram sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [IssTracker.jsx:1-85](file://src/components/IssTracker.jsx#L1-L85)
- [AstrosCard.jsx:1-89](file://src/components/AstrosCard.jsx#L1-L89)
- [SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [context.js:1-4](file://src/store/context.js#L1-L4)

**Section sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)

## Performance Considerations
- Memoization: AppContext uses useMemo to prevent unnecessary re-renders of the context value when underlying state arrays/objects change by reference.
- Local state vs. global state: Chatbot’s open/close state remains local to avoid unnecessary provider updates.
- Efficient intervals: useIssTracking clears intervals on unmount to prevent memory leaks and redundant work.
- Conditional rendering: NewsPage.jsx avoids rendering heavy lists until data is available, and uses skeletons during loading.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Context consumption errors: If a component calls useAppContext outside AppProvider, it throws an error indicating misuse. Ensure App.jsx wraps the app with AppProvider.
- Theme not persisting: Verify local storage keys and that toggleTheme updates the stored value.
- News not loading: Confirm API key availability and network connectivity; useNews falls back to cached data when available.
- ISS tracking not updating: Check interval cleanup and ensure refresh is invoked; verify toast feedback for fallback mode.

**Section sources**
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)

## Conclusion
The component hierarchy cleanly separates layout, navigation, and page-specific concerns. AppContext centralizes state and actions, eliminating prop drilling and enabling predictable data flow. Routing is declarative and scoped within Layout, while hooks encapsulate domain logic for news and ISS tracking. Together, these patterns support maintainability, scalability, and a consistent user experience.
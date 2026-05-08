# Architecture Overview

<cite>
**Referenced Files in This Document**
- [src/App.jsx](file://src/App.jsx)
- [src/main.jsx](file://src/main.jsx)
- [src/store/AppContext.jsx](file://src/store/AppContext.jsx)
- [src/store/context.js](file://src/store/context.js)
- [src/hooks/useAppContext.js](file://src/hooks/useAppContext.js)
- [src/components/Layout.jsx](file://src/components/Layout.jsx)
- [src/components/IssTracker.jsx](file://src/components/IssTracker.jsx)
- [src/components/AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [src/hooks/useIssTracking.js](file://src/hooks/useIssTracking.js)
- [src/hooks/useAstros.js](file://src/hooks/useAstros.js)
- [src/hooks/useNews.js](file://src/hooks/useNews.js)
- [src/api/iss.js](file://src/api/iss.js)
- [src/api/astros.js](file://src/api/astros.js)
- [src/api/news.js](file://src/api/news.js)
- [src/pages/Dashboard.jsx](file://src/pages/Dashboard.jsx)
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
This document describes the ISS Intelligence Dashboard system architecture. It is a React application built with Vite for development and build tooling, styled with TailwindCSS. The system follows a clear separation of concerns:
- Presentation layer: React components and reusable UI elements
- Business logic layer: Custom hooks encapsulating domain-specific logic
- Data layer: API modules for external service integration
- State management: React Context API with a Provider pattern for centralized state

The root component orchestrates routing, layout, and global state, while page components compose smaller UI elements and rely on hooks for data fetching and updates.

## Project Structure
The project is organized by feature and responsibility:
- src/main.jsx: Application entry point mounting the root component
- src/App.jsx: Routing and top-level composition with the AppProvider
- src/components/: Reusable UI components (Layout, IssTracker, AstrosCard, etc.)
- src/hooks/: Custom hooks for stateful logic and data fetching
- src/api/: API clients for external services
- src/pages/: Page-level components rendered by routes
- src/store/: Context definition and provider for global state
- src/charts/, src/map/, src/chatbot/: Feature-specific modules

```mermaid
graph TB
subgraph "Entry Point"
MAIN["main.jsx"]
end
subgraph "Routing & Composition"
APP["App.jsx"]
LAYOUT["Layout.jsx"]
DASHBOARD["Dashboard.jsx"]
end
subgraph "State Management"
CTX_DEF["context.js"]
CTX_PROVIDER["AppContext.jsx"]
USE_CTX["useAppContext.js"]
end
subgraph "Presentation Layer"
ISS_TRACKER["IssTracker.jsx"]
ASTROS_CARD["AstrosCard.jsx"]
end
subgraph "Hooks (Business Logic)"
H_ISS["useIssTracking.js"]
H_ASTROS["useAstros.js"]
H_NEWS["useNews.js"]
end
subgraph "Data Layer"
API_ISS["api/iss.js"]
API_ASTROS["api/astros.js"]
API_NEWS["api/news.js"]
end
MAIN --> APP
APP --> CTX_PROVIDER
CTX_PROVIDER --> CTX_DEF
APP --> LAYOUT
LAYOUT --> DASHBOARD
DASHBOARD --> ISS_TRACKER
DASHBOARD --> ASTROS_CARD
ISS_TRACKER --> H_ISS
ASTROS_CARD --> H_ASTROS
H_ISS --> API_ISS
H_ASTROS --> API_ASTROS
H_NEWS --> API_NEWS
CTX_PROVIDER --> H_ISS
CTX_PROVIDER --> H_ASTROS
CTX_PROVIDER --> H_NEWS
```

**Diagram sources**
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/store/context.js:1-4](file://src/store/context.js#L1-L4)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)

**Section sources**
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/store/context.js:1-4](file://src/store/context.js#L1-L4)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)

## Core Components
- Root entry and rendering: The application mounts via main.jsx and renders App.jsx as the top-level component.
- Routing and layout: App.jsx configures React Router DOM, wraps the app with AppProvider, and renders Layout around routed pages.
- Global state provider: AppContext.jsx defines the context and AppProvider manages shared state (theme, ISS telemetry, astronaut data, news, chat messages) with memoized values and helper actions.
- Layout and theming: Layout.jsx applies theme classes and renders the main content area and notifications.
- Page composition: Dashboard.jsx composes ISS tracking, astronaut info, and chart components into a responsive grid.

**Section sources**
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/store/context.js:1-4](file://src/store/context.js#L1-L4)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)

## Architecture Overview
The system follows a layered architecture:
- Presentation layer: Components render UI and delegate data operations to hooks.
- Business logic layer: Hooks encapsulate data fetching, caching, and derived computations.
- Data layer: API modules abstract network requests and local storage caching.
- State management: AppProvider centralizes state and exposes actions to update it.

```mermaid
graph TB
subgraph "Presentation"
P_LAYOUT["Layout.jsx"]
P_DASH["Dashboard.jsx"]
P_ISS["IssTracker.jsx"]
P_ASTROS["AstrosCard.jsx"]
end
subgraph "Business Logic"
H_CTX["useAppContext.js"]
H_ISS["useIssTracking.js"]
H_ASTROS["useAstros.js"]
H_NEWS["useNews.js"]
end
subgraph "State"
C_DEF["context.js"]
C_PROVIDER["AppContext.jsx"]
end
subgraph "Data"
A_ISS["api/iss.js"]
A_ASTROS["api/astros.js"]
A_NEWS["api/news.js"]
end
P_LAYOUT --> P_DASH
P_DASH --> P_ISS
P_DASH --> P_ASTROS
P_ISS --> H_ISS
P_ASTROS --> H_ASTROS
H_ISS --> H_CTX
H_ASTROS --> H_CTX
H_NEWS --> H_CTX
C_PROVIDER --> C_DEF
H_CTX --> C_PROVIDER
H_ISS --> A_ISS
H_ASTROS --> A_ASTROS
H_NEWS --> A_NEWS
```

**Diagram sources**
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/store/context.js:1-4](file://src/store/context.js#L1-L4)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)

## Detailed Component Analysis

### React Context API and Provider Pattern
The AppProvider centralizes state and exposes actions:
- State fields: theme, ISS telemetry (positions, speed history, current position, last updated), astronaut data, news data, chat messages
- Actions: toggleTheme, addIssPosition, addSpeed, setAstrosData, setNewsData, addChatMessage, clearChat
- Memoization: Uses useMemo to prevent unnecessary re-renders by stabilizing the context value object
- Persistence: Integrates useLocalStorage for theme and chat messages

```mermaid
classDiagram
class AppContext {
+object theme
+function toggleTheme()
+object issCurrent
+array issPositions
+array issSpeedHistory
+date issLastUpdated
+object astrosData
+array newsData
+array chatMessages
+function addIssPosition()
+function addSpeed()
+function setAstrosData()
+function setNewsData()
+function addChatMessage()
+function clearChat()
}
class AppProvider {
+props children
+render() AppContext.Provider
}
class useAppContext {
+returns AppContext
}
AppProvider --> AppContext : "provides"
useAppContext --> AppContext : "consumes"
```

**Diagram sources**
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/store/context.js:1-4](file://src/store/context.js#L1-L4)
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)

**Section sources**
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/store/context.js:1-4](file://src/store/context.js#L1-L4)
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)

### Data Flow: ISS Tracking Hook to Components
The ISS tracking flow demonstrates the separation of concerns:
- Hook fetches live ISS coordinates from the API
- Computes speed using previous position and time delta
- Updates context state (current position, speed history, last updated)
- Components consume context-derived values and trigger manual refresh

```mermaid
sequenceDiagram
participant UI as "IssTracker.jsx"
participant Hook as "useIssTracking.js"
participant API as "api/iss.js"
participant Ctx as "AppContext.jsx"
UI->>Hook : "useIssTracking()"
Hook->>API : "fetchIssLocation()"
API-->>Hook : "ISS position data"
Hook->>Ctx : "addIssPosition(position)"
Hook->>Ctx : "addSpeed(speed)"
Ctx-->>UI : "issCurrent, issPositions,<br/>issSpeedHistory, issLastUpdated"
UI->>Hook : "refresh()"
Hook->>API : "fetchIssLocation()"
API-->>Hook : "updated position"
Hook->>Ctx : "update state"
```

**Diagram sources**
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

**Section sources**
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

### Data Flow: Astronauts Hook to Components
Astronauts data is fetched once and stored in context. The hook handles loading, errors, and refresh.

```mermaid
sequenceDiagram
participant UI as "AstrosCard.jsx"
participant Hook as "useAstros.js"
participant API as "api/astros.js"
participant Ctx as "AppContext.jsx"
UI->>Hook : "useAstros()"
Hook->>API : "fetchAstros()"
API-->>Hook : "Astro data"
Hook->>Ctx : "setAstrosData(data)"
Ctx-->>UI : "astrosData, loading, error"
UI->>Hook : "refresh()"
Hook->>API : "fetchAstros()"
API-->>Hook : "updated data"
Hook->>Ctx : "setAstrosData(data)"
```

**Diagram sources**
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

**Section sources**
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

### Data Flow: News Hook with Caching and Sorting
News data is loaded from cache when available, otherwise fetched from the API and cached locally. Sorting and filtering are handled in the hook.

```mermaid
flowchart TD
Start(["useNews()"]) --> CheckCache["Check cached news"]
CheckCache --> HasCache{"Cache valid?"}
HasCache --> |Yes| UseCache["Set newsData from cache"]
HasCache --> |No| CheckKey{"API key present?"}
CheckKey --> |No| SetError["Set error: API key missing"]
CheckKey --> |Yes| FetchAPI["Fetch from News API"]
FetchAPI --> SaveCache["Store in cache"]
SaveCache --> SetData["Set newsData"]
UseCache --> ReturnData["Return articles, loading, error"]
SetData --> ReturnData
SetError --> ReturnData
ReturnData --> Filter["Filter by searchQuery"]
Filter --> Sort["Sort by sortBy"]
Sort --> End(["Expose filtered/sorted articles"])
```

**Diagram sources**
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

**Section sources**
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

### Routing and Separation of Concerns
- Routing: App.jsx defines routes for the dashboard and news page under a single BrowserRouter.
- Layout: Layout.jsx provides the main shell, applying theme and rendering the page content area.
- Presentation vs. Business Logic: Components focus on rendering; hooks encapsulate data fetching and state updates.
- Data Layer: API modules isolate network concerns and caching logic.

```mermaid
graph LR
Browser["Browser"] --> Router["React Router DOM"]
Router --> Layout["Layout.jsx"]
Layout --> Dashboard["Dashboard.jsx"]
Layout --> NewsPage["NewsPage.jsx"]
Dashboard --> IssTracker["IssTracker.jsx"]
Dashboard --> AstrosCard["AstrosCard.jsx"]
IssTracker --> useIssTracking["useIssTracking.js"]
AstrosCard --> useAstros["useAstros.js"]
useIssTracking --> api_iss["api/iss.js"]
useAstros --> api_astros["api/astros.js"]
```

**Diagram sources**
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)

**Section sources**
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)

## Dependency Analysis
The system exhibits low coupling and high cohesion:
- Components depend on hooks, not on API modules directly
- Hooks depend on API modules and the context provider
- Context provider depends on local storage and state primitives
- Routing and layout are decoupled from business logic

```mermaid
graph TB
UI_ISS["IssTracker.jsx"] --> H_ISS["useIssTracking.js"]
UI_ASTROS["AstrosCard.jsx"] --> H_ASTROS["useAstros.js"]
H_ISS --> API_ISS["api/iss.js"]
H_ASTROS --> API_ASTROS["api/astros.js"]
H_NEWS["useNews.js"] --> API_NEWS["api/news.js"]
H_ISS --> C_PROVIDER["AppContext.jsx"]
H_ASTROS --> C_PROVIDER
H_NEWS --> C_PROVIDER
C_PROVIDER --> C_DEF["context.js"]
```

**Diagram sources**
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/store/context.js:1-4](file://src/store/context.js#L1-L4)

**Section sources**
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/store/context.js:1-4](file://src/store/context.js#L1-L4)

## Performance Considerations
- Memoization: AppProvider uses useMemo to stabilize the context value, reducing re-renders across the tree.
- Efficient updates: Hooks update only necessary parts of state (e.g., appending to arrays with bounded length).
- Debounced initialization: Hooks initialize timers after mount to avoid blocking render.
- Local caching: News module caches results with TTL to minimize network calls.
- Lazy loading: Components use skeleton loaders during initial data fetch.

## Troubleshooting Guide
Common issues and resolutions:
- Context consumed outside provider: useAppContext throws an error if used without AppProvider. Ensure the provider wraps the application root.
- Network timeouts: API modules set timeouts; handle errors in hooks and surface user-friendly notifications.
- Missing API keys: News hook validates the presence of the API key and sets an appropriate error state.
- Excessive re-renders: Verify that context value is memoized and that components subscribe to minimal state slices.

**Section sources**
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)

## Conclusion
The ISS Intelligence Dashboard employs a clean, modular architecture:
- React Router DOM manages navigation and layout composition
- A Provider pattern with React Context centralizes state and actions
- Custom hooks encapsulate business logic and data operations
- API modules isolate network concerns and caching
- Components remain presentation-focused and reusable

This design enables scalability, maintainability, and clear separation of concerns across the presentation, business logic, and data layers.
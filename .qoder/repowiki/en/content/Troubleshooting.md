# Troubleshooting

<cite>
**Referenced Files in This Document**
- [src/App.jsx](file://src/App.jsx)
- [src/main.jsx](file://src/main.jsx)
- [package.json](file://package.json)
- [vite.config.js](file://vite.config.js)
- [vercel.json](file://vercel.json)
- [src/api/iss.js](file://src/api/iss.js)
- [src/api/news.js](file://src/api/news.js)
- [src/api/astros.js](file://src/api/astros.js)
- [src/api/huggingface.js](file://src/api/huggingface.js)
- [src/store/AppContext.jsx](file://src/store/AppContext.jsx)
- [src/hooks/useAppContext.js](file://src/hooks/useAppContext.js)
- [src/hooks/useIssTracking.js](file://src/hooks/useIssTracking.js)
- [src/hooks/useNews.js](file://src/hooks/useNews.js)
- [src/hooks/useAstros.js](file://src/hooks/useAstros.js)
- [src/components/Layout.jsx](file://src/components/Layout.jsx)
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
This document provides a comprehensive troubleshooting guide for the ISS Intelligence Dashboard. It focuses on diagnosing and resolving common issues such as API key configuration problems, network connectivity failures, real-time data polling issues, component rendering problems, environment variable setup errors, CORS challenges with external APIs, and performance bottlenecks with large datasets. It also covers debugging strategies for React components, state management issues, styling conflicts, error handling patterns, fallback mechanisms, and graceful degradation approaches.

## Project Structure
The application is a React client built with Vite and styled with Tailwind CSS. It organizes concerns by feature: API clients, reusable hooks, shared state via a context provider, and page-level components. Routing is handled by React Router, and notifications are provided by react-hot-toast.

```mermaid
graph TB
A["src/main.jsx"] --> B["src/App.jsx"]
B --> C["src/components/Layout.jsx"]
C --> D["src/pages/Dashboard.jsx"]
C --> E["src/pages/NewsPage.jsx"]
D --> F["src/hooks/useIssTracking.js"]
D --> G["src/hooks/useAstros.js"]
E --> H["src/hooks/useNews.js"]
F --> I["src/api/iss.js"]
G --> J["src/api/astros.js"]
H --> K["src/api/news.js"]
D --> L["src/store/AppContext.jsx"]
M["src/hooks/useAppContext.js"] --> L
N["src/api/huggingface.js"] --> O["Chatbot (external)"]
```

**Diagram sources**
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/hooks/useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [src/hooks/useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)

**Section sources**
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [package.json:1-39](file://package.json#L1-L39)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)
- [vercel.json:1-6](file://vercel.json#L1-L6)

## Core Components
- Application bootstrap and routing are defined in the root files, with the app wrapped in a global provider for state and theme.
- Hooks encapsulate data fetching and state updates for ISS tracking, astronaut data, and news.
- API modules centralize HTTP requests and define fallback behavior when upstream services fail.
- The layout integrates toast notifications and applies theme classes to the DOM.

Key areas for troubleshooting:
- Environment variables for API keys and service URLs.
- Network timeouts and error propagation from API modules.
- Real-time polling intervals and stale data handling.
- Local storage caching and TTL invalidation.
- Theme and toast styling conflicts.

**Section sources**
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)

## Architecture Overview
The system follows a layered pattern:
- UI Layer: Pages and components consume hooks and context.
- Hook Layer: Encapsulates data fetching, caching, and state updates.
- API Layer: Performs HTTP requests with timeouts and fallbacks.
- State Layer: Global context manages theme, ISS telemetry, news, and chat history.

```mermaid
sequenceDiagram
participant U as "User"
participant P as "Page Component"
participant H as "Custom Hook"
participant A as "API Module"
participant S as "External API"
participant C as "Context Provider"
U->>P : Interact (refresh/search)
P->>H : Call hook action
H->>A : Fetch data (with timeout)
A->>S : HTTP request
S-->>A : Response or error
A-->>H : Data or fallback
H->>C : Update state (positions/speed/news/etc.)
C-->>P : Notify subscribers
P-->>U : Render updated UI
```

**Diagram sources**
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/hooks/useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [src/hooks/useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

## Detailed Component Analysis

### ISS Tracking Hook and API
Issues commonly involve:
- Network timeouts or transient failures leading to fallback usage.
- Position calculation and speed history updates.
- Toast notifications and loading/error states.

```mermaid
flowchart TD
Start(["Hook init"]) --> Poll["Set interval to refresh"]
Poll --> CallAPI["Call fetchIssLocation()"]
CallAPI --> Resp{"Response OK?"}
Resp --> |Yes| Parse["Parse position<br/>Compute speed if previous exists"]
Resp --> |No| Fallback["Use simulated position<br/>Show info toast"]
Parse --> UpdateCtx["Update context state"]
Fallback --> UpdateCtx
UpdateCtx --> Done(["Render with latest data"])
```

**Diagram sources**
- [src/hooks/useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [src/api/iss.js:6-14](file://src/api/iss.js#L6-L14)

**Section sources**
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)

### News Hook and API
Common issues:
- Missing VITE_NEWS_API_KEY causing fallback to demo data.
- Cache TTL expiration and local storage errors.
- Sorting and filtering logic for articles.

```mermaid
flowchart TD
StartN(["Hook init"]) --> TryCache["Try getCachedNews()"]
TryCache --> HasCache{"Cache present and fresh?"}
HasCache --> |Yes| LoadCache["Load cached articles"]
HasCache --> |No| FetchAPI["fetchNews(VITE_NEWS_API_KEY)"]
FetchAPI --> RespN{"Articles returned?"}
RespN --> |Yes| SetState["Set newsData<br/>Optionally cache"]
RespN --> |No| Demo["Use demoNews fallback"]
SetState --> DoneN(["Render"])
Demo --> DoneN
```

**Diagram sources**
- [src/hooks/useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [src/api/news.js:6-20](file://src/api/news.js#L6-L20)

**Section sources**
- [src/hooks/useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)

### Astro Data Hook and API
Typical problems:
- Upstream API unavailability triggers fallback data.
- Cleanup and cancellation to avoid state updates after unmount.

```mermaid
sequenceDiagram
participant H as "useAstros"
participant A as "fetchAstros"
participant S as "External API"
H->>A : fetchAstros()
A->>S : GET /astros.json
S-->>A : Response or error
A-->>H : {data, fallback}
H->>H : Update state and show toast
```

**Diagram sources**
- [src/hooks/useAstros.js:12-42](file://src/hooks/useAstros.js#L12-L42)
- [src/api/astros.js:6-14](file://src/api/astros.js#L6-L14)

**Section sources**
- [src/hooks/useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)

### AI Assistant API
Issues:
- Missing AI token leads to explicit error.
- Unexpected response format requires robust parsing.

```mermaid
flowchart TD
StartHF(["askHuggingFace(token, question, context)"]) --> CheckToken{"Token provided?"}
CheckToken --> |No| ThrowErr["Throw error: token missing"]
CheckToken --> |Yes| BuildPrompt["Build system prompt + context"]
BuildPrompt --> PostReq["POST to HuggingFace API"]
PostReq --> RespHF{"Response OK?"}
RespHF --> |Yes| Parse["Extract generated_text<br/>Trim to Assistant: block"]
RespHF --> |No| ThrowFmt["Throw error: unexpected format"]
Parse --> DoneHF(["Return answer"])
ThrowErr --> DoneHF
ThrowFmt --> DoneHF
```

**Diagram sources**
- [src/api/huggingface.js:6-43](file://src/api/huggingface.js#L6-L43)

**Section sources**
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)

### Context Provider and Theme
Issues:
- Theme switching and persistence via local storage.
- Toast styling and theming integration.

```mermaid
classDiagram
class AppProvider {
+theme : string
+toggleTheme() : void
+issCurrent : object
+issPositions : array
+issSpeedHistory : array
+astrosData : object
+newsData : array
+chatMessages : array
+addIssPosition(pos) : void
+addSpeed(speed) : void
+setNewsData(data) : void
+setAstrosData(data) : void
+addChatMessage(msg) : void
+clearChat() : void
}
class Layout {
+theme : string
+Toaster : component
}
AppProvider --> Layout : "provides state"
```

**Diagram sources**
- [src/store/AppContext.jsx:5-87](file://src/store/AppContext.jsx#L5-L87)
- [src/components/Layout.jsx:5-29](file://src/components/Layout.jsx#L5-L29)

**Section sources**
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)

## Dependency Analysis
- External libraries include React, React Router, Axios, Recharts, Framer Motion, and Tailwind CSS.
- Vite plugin stack includes React and Tailwind CSS.
- Deployment configuration rewrites all routes to index.html for SPA routing.

```mermaid
graph LR
V["Vite Config"] --> R["React Plugin"]
V --> T["Tailwind Plugin"]
Pkg["package.json"] --> AX["axios"]
Pkg --> RR["react-router-dom"]
Pkg --> RC["recharts"]
Pkg --> FM["framer-motion"]
Pkg --> RL["react-leaflet"]
Pkg --> TT["tailwindcss"]
```

**Diagram sources**
- [vite.config.js:1-9](file://vite.config.js#L1-L9)
- [package.json:12-26](file://package.json#L12-L26)

**Section sources**
- [package.json:1-39](file://package.json#L1-L39)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)
- [vercel.json:1-6](file://vercel.json#L1-L6)

## Performance Considerations
- Real-time polling intervals: ISS tracking polls every 15 seconds; adjust interval or throttle based on device/network conditions.
- Data volume limits: Context stores capped arrays for positions and speed history; ensure UI does not render excessive chart points.
- Caching: News module caches articles with a 15-minute TTL; verify cache validity and clear stale entries if needed.
- Network timeouts: API modules set timeouts per request; consider retry logic or exponential backoff for transient failures.
- Rendering optimization: Prefer memoization and virtualized lists for large article sets; defer heavy computations to Web Workers if necessary.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide

### Environment Variable Setup Errors
Symptoms:
- News section shows demo data despite a valid key.
- AI assistant throws a token-related error.

Diagnostic steps:
- Verify the key is present in the runtime environment used by the bundler.
- Confirm the key is prefixed with the correct Vite environment variable prefix expected by the code.
- Check deployment platform environment configuration if applicable.

Resolutions:
- Add the key to the appropriate environment configuration for the development server or deployment platform.
- Ensure the key is not accidentally committed to version control.

**Section sources**
- [src/hooks/useNews.js:6](file://src/hooks/useNews.js#L6)
- [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)

### API Key Configuration Problems
Symptoms:
- News API returns fallback data.
- AI assistant fails immediately.

Diagnostic steps:
- Inspect the network tab for failed requests to the external API endpoints.
- Confirm the presence of the environment variable at runtime.
- Validate the key’s permissions and rate limits.

Resolutions:
- Provide a valid key and redeploy.
- For AI, ensure the token is configured in the environment and accessible to the client.

**Section sources**
- [src/api/news.js:7-10](file://src/api/news.js#L7-L10)
- [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)

### Network Connectivity Issues
Symptoms:
- Toast notifications indicate API failures.
- Components show loading states indefinitely.
- Real-time data stops updating.

Diagnostic steps:
- Check browser network panel for failed requests and error messages.
- Verify timeouts and retry behavior in API modules.
- Test external endpoints independently.

Resolutions:
- Adjust polling intervals or implement retry with backoff.
- Ensure fallback logic is triggered and visible to users.

**Section sources**
- [src/hooks/useIssTracking.js:30-32](file://src/hooks/useIssTracking.js#L30-L32)
- [src/hooks/useNews.js:36-40](file://src/hooks/useNews.js#L36-L40)
- [src/api/iss.js:10-14](file://src/api/iss.js#L10-L14)
- [src/api/news.js:16-19](file://src/api/news.js#L16-L19)

### Real-Time Data Polling Failures
Symptoms:
- ISS tracker stops updating positions.
- Speed history stagnates.

Diagnostic steps:
- Confirm the interval timer is active and not cleared prematurely.
- Inspect the refresh function invocation and error handling.
- Validate that previous position references are maintained.

Resolutions:
- Restart polling if the interval was cleared.
- Improve error handling to surface actionable messages.

**Section sources**
- [src/hooks/useIssTracking.js:61-67](file://src/hooks/useIssTracking.js#L61-L67)
- [src/hooks/useIssTracking.js:53-58](file://src/hooks/useIssTracking.js#L53-L58)

### Component Rendering Problems
Symptoms:
- Charts or maps not displaying data.
- Layout shifts or missing styles.

Diagnostic steps:
- Verify that context values are provided and consumed correctly.
- Check theme class application and toast styling.
- Ensure Leaflet and Recharts are initialized properly.

Resolutions:
- Wrap the app in the provider and consume context via the dedicated hook.
- Confirm Tailwind classes and CSS are applied consistently.

**Section sources**
- [src/components/Layout.jsx:5-29](file://src/components/Layout.jsx#L5-L29)
- [src/hooks/useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)

### CORS Issues with External APIs
Symptoms:
- Browser console shows CORS errors for external endpoints.
- Requests fail even with a valid key.

Diagnostic steps:
- Inspect network tab for preflight failures.
- Review deployment configuration for SPA routing.

Resolutions:
- Proxy requests through a backend origin to avoid CORS.
- Ensure the deployment serves index.html for all routes to prevent 404s that can mask CORS issues.

**Section sources**
- [vercel.json:2-4](file://vercel.json#L2-L4)

### Performance Optimization for Large Datasets
Symptoms:
- Slow rendering of news or charts.
- UI freezes during updates.

Diagnostic steps:
- Measure render times and identify heavy components.
- Check cache sizes and TTL for news data.
- Limit chart data points and use virtualization if needed.

Resolutions:
- Reduce the number of rendered items.
- Increase polling intervals or debounce updates.
- Optimize chart configurations and data transformations.

**Section sources**
- [src/store/AppContext.jsx:22-26](file://src/store/AppContext.jsx#L22-L26)
- [src/store/AppContext.jsx:29-34](file://src/store/AppContext.jsx#L29-L34)
- [src/api/news.js:22-37](file://src/api/news.js#L22-L37)

### Debugging Strategies for React Components
Strategies:
- Use React DevTools to inspect component props and state.
- Log context values and hook return values.
- Temporarily disable animations and effects to isolate issues.
- Add granular error boundaries around data-heavy components.

**Section sources**
- [src/store/AppContext.jsx:49-84](file://src/store/AppContext.jsx#L49-L84)
- [src/hooks/useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)

### State Management Issues
Symptoms:
- Inconsistent UI state across components.
- Memory leaks from retained references.

Diagnostic steps:
- Verify provider wrapping and hook usage.
- Check for unnecessary re-renders and deep object mutations.
- Ensure cleanup of timers and subscriptions.

Resolutions:
- Use callbacks and memoization to stabilize context values.
- Clear intervals and cancel async operations on unmount.

**Section sources**
- [src/hooks/useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [src/hooks/useAstros.js:39-42](file://src/hooks/useAstros.js#L39-L42)
- [src/hooks/useIssTracking.js:64-67](file://src/hooks/useIssTracking.js#L64-L67)

### Styling Conflicts
Symptoms:
- Toast or cards appear misaligned or unreadable.
- Theme toggles do not apply.

Diagnostic steps:
- Inspect computed styles and CSS variables.
- Verify dark mode class propagation and Tailwind directives.

Resolutions:
- Normalize CSS variables and ensure theme class is applied at the root.
- Use Tailwind utilities consistently and avoid inline overrides.

**Section sources**
- [src/components/Layout.jsx:9-25](file://src/components/Layout.jsx#L9-L25)

### Error Handling Patterns and Graceful Degradation
Patterns:
- API modules return fallback data and mark fallback usage.
- Hooks surface errors and loading states, and notify users via toasts.
- Context maintains safe defaults to prevent undefined reads.

Resolutions:
- Always check fallback flags and inform users.
- Provide manual refresh actions for failed operations.
- Implement skeleton loaders and empty states for better UX.

**Section sources**
- [src/api/iss.js:10-14](file://src/api/iss.js#L10-L14)
- [src/api/news.js:16-19](file://src/api/news.js#L16-L19)
- [src/hooks/useNews.js:36-40](file://src/hooks/useNews.js#L36-L40)
- [src/store/AppContext.jsx:6-13](file://src/store/AppContext.jsx#L6-L13)

### Diagnostic Steps for Common User-Reported Issues
- API key missing or invalid:
  - Confirm environment variable presence and correctness.
  - Check network tab for 401/403 responses.
- Network timeouts:
  - Observe request durations and timeouts in the network panel.
  - Reduce polling frequency or increase timeouts cautiously.
- Real-time data not updating:
  - Verify interval timers and error handling paths.
  - Check previous position references and speed calculations.
- News not loading:
  - Inspect cache TTL and local storage availability.
  - Confirm sorting/filtering logic is not hiding articles unintentionally.
- Styling and theme issues:
  - Toggle theme and inspect CSS variables.
  - Ensure Tailwind is generating styles for used utilities.

**Section sources**
- [src/hooks/useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [src/hooks/useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [src/components/Layout.jsx:5-29](file://src/components/Layout.jsx#L5-L29)

## Conclusion
This guide consolidates practical diagnostics and remedies for the ISS Intelligence Dashboard. By validating environment variables, understanding API fallbacks, optimizing real-time polling, and applying robust error handling and graceful degradation, most user-reported issues can be quickly identified and resolved. Use the provided diagrams and section references to trace issues back to their source modules and apply targeted fixes.
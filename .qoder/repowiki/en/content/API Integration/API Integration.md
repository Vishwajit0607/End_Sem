# API Integration

<cite>
**Referenced Files in This Document**
- [src/api/iss.js](file://src/api/iss.js)
- [src/api/news.js](file://src/api/news.js)
- [src/api/huggingface.js](file://src/api/huggingface.js)
- [src/api/astros.js](file://src/api/astros.js)
- [src/hooks/useIssTracking.js](file://src/hooks/useIssTracking.js)
- [src/hooks/useNews.js](file://src/hooks/useNews.js)
- [src/hooks/useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [src/hooks/useAppContext.js](file://src/hooks/useAppContext.js)
- [src/store/AppContext.jsx](file://src/store/AppContext.jsx)
- [src/data/fallback.js](file://src/data/fallback.js)
- [src/utils/haversine.js](file://src/utils/haversine.js)
- [src/utils/formatters.js](file://src/utils/formatters.js)
- [src/map/IssMap.jsx](file://src/map/IssMap.jsx)
- [src/components/IssTracker.jsx](file://src/components/IssTracker.jsx)
- [src/pages/Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [src/App.jsx](file://src/App.jsx)
- [package.json](file://package.json)
- [vite.config.js](file://vite.config.js)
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
This document explains the API integration for the ISS Intelligence Dashboard, covering external services, internal service abstractions, request/response patterns, error handling, caching, and custom React hooks. It focuses on three primary external integrations:
- Open Notify API for ISS position and astronaut data
- NewsAPI for science news aggregation
- Hugging Face Inference API for AI chatbot assistance

It also documents internal patterns for data persistence, context management, and real-time updates.

## Project Structure
The API integration spans several layers:
- API modules under src/api encapsulate external service calls and fallback logic
- Custom React hooks under src/hooks orchestrate fetching, caching, and state updates
- Application state is centralized via a React Context provider
- UI components consume hooks and render live data

```mermaid
graph TB
subgraph "UI Layer"
Dashboard["Dashboard.jsx"]
IssTracker["IssTracker.jsx"]
Map["IssMap.jsx"]
end
subgraph "Hooks Layer"
HookIss["useIssTracking.js"]
HookNews["useNews.js"]
HookLocal["useLocalStorage.js"]
HookCtx["useAppContext.js"]
end
subgraph "State Layer"
Ctx["AppContext.jsx"]
end
subgraph "API Layer"
ApiIss["api/iss.js"]
ApiAstros["api/astros.js"]
ApiNews["api/news.js"]
ApiHF["api/huggingface.js"]
end
subgraph "External Services"
OpenNotify["Open Notify API"]
NewsAPI["NewsAPI"]
HF["Hugging Face Inference API"]
end
Dashboard --> IssTracker
IssTracker --> HookIss
HookIss --> ApiIss
HookIss --> ApiAstros
HookNews --> ApiNews
HookIss --> Ctx
HookNews --> Ctx
HookLocal --> Ctx
HookCtx --> Ctx
ApiIss --> OpenNotify
ApiAstros --> OpenNotify
ApiNews --> NewsAPI
ApiHF --> HF
```

**Diagram sources**
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/map/IssMap.jsx](file://src/map/IssMap.jsx)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/hooks/useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)

**Section sources**
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

## Core Components
- External API modules:
  - ISS position: [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
  - Astronauts: [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
  - News: [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
  - AI chatbot: [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- Internal service abstractions:
  - Real-time ISS tracking: [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
  - News management with caching: [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
  - Local storage wrapper: [src/hooks/useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
  - Context provider and shared state: [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- Fallback data for resilience: [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146)

**Section sources**
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/hooks/useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146)

## Architecture Overview
The system follows a layered pattern:
- UI components depend on custom hooks
- Hooks encapsulate API calls, caching, and state updates
- Context stores global state (ISS positions, news, chat messages)
- Fallback data ensures graceful degradation when external services are unavailable

```mermaid
sequenceDiagram
participant UI as "IssTracker.jsx"
participant Hook as "useIssTracking.js"
participant API as "api/iss.js"
participant OpenNotify as "Open Notify API"
participant Ctx as "AppContext.jsx"
UI->>Hook : "invoke hook"
Hook->>API : "fetchIssLocation()"
API->>OpenNotify : "GET /iss-now.json"
OpenNotify-->>API : "Position data"
API-->>Hook : "{ iss_position, timestamp }"
Hook->>Ctx : "addIssPosition(position)"
Hook->>Ctx : "addSpeed(speed)"
Hook-->>UI : "current, positions, speedHistory"
```

**Diagram sources**
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

## Detailed Component Analysis

### Open Notify API Integration
- Purpose: Fetch current ISS orbital position and astronaut counts
- Implementation:
  - Position: [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15) performs a GET request with a timeout and falls back to simulated data on failure
  - Astronauts: [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15) fetches crew data with a timeout and falls back to curated demo data
- Fallback data: [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146) provides realistic demo entries for ISS and astronauts
- Request/response pattern:
  - Requests include a timeout to prevent hanging
  - Responses are normalized and tagged with a fallback flag when applicable
- Error handling:
  - Failures log warnings and return fallback data
  - UI components display fallback indicators when data is not live

```mermaid
flowchart TD
Start(["Call fetchIssLocation"]) --> TryReq["Try HTTP GET"]
TryReq --> Success{"HTTP OK?"}
Success --> |Yes| ReturnLive["Return live data<br/>fallback=false"]
Success --> |No| LogWarn["Log warning"]
LogWarn --> UseSim["Use simulated ISS position"]
UseSim --> ReturnSim["Return fallback data<br/>fallback=true"]
```

**Diagram sources**
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146)

**Section sources**
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146)

### NewsAPI Integration
- Purpose: Retrieve top science news headlines
- Implementation:
  - Fetch: [src/api/news.js:1-49](file://src/api/news.js#L1-L49) constructs category and pagination parameters, applies a timeout, and returns fallback demo data on failure
  - Caching: [src/api/news.js:22-48](file://src/api/news.js#L22-L48) implements TTL-based caching in localStorage with 15-minute expiration
- Environment configuration:
  - API key is read from Vite environment: [src/hooks/useNews.js](file://src/hooks/useNews.js#L6)
  - Keys are prefixed with VITE_ for client-side exposure
- Request/response pattern:
  - GET /v2/top-headlines with category=science and pageSize=10
  - Response includes an articles array; hook normalizes to an empty array if missing
- Error handling:
  - Missing key logs a warning and prevents network requests
  - Network failures log warnings and return demo data
- UI integration:
  - [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79) displays stats and map; news is managed separately in [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)

```mermaid
sequenceDiagram
participant Hook as "useNews.js"
participant API as "api/news.js"
participant NewsAPI as "NewsAPI"
participant Cache as "localStorage"
Hook->>API : "getCachedNews()"
API->>Cache : "getItem('iss_news_cache')"
alt Cache hit and fresh
Cache-->>API : "data with timestamp"
API-->>Hook : "cached articles"
else Cache miss/expired
Hook->>API : "fetchNews(VITE_NEWS_API_KEY)"
API->>NewsAPI : "GET top-headlines?category=science&pageSize=10"
NewsAPI-->>API : "articles"
API->>Cache : "setCachedNews(articles)"
API-->>Hook : "articles"
end
```

**Diagram sources**
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)

**Section sources**
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)

### Hugging Face Inference API Integration
- Purpose: Provide AI-powered chat assistance using a hosted model
- Implementation:
  - [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44) posts a structured prompt with system context and parameters, reads Authorization header from a token, and parses the model’s response
- Authentication:
  - Token is required; missing token throws an error
  - Token is passed via Authorization header
- Request/response pattern:
  - POST to the model endpoint with inputs and generation parameters
  - Response is parsed to extract the assistant’s reply; fallbacks handle unexpected formats
- UI integration:
  - The chatbot UI is integrated via [src/App.jsx:1-23](file://src/App.jsx#L1-L23) and [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26); the hook orchestrating AI queries is not shown in the provided files

```mermaid
sequenceDiagram
participant UI as "Chat Window"
participant Hook as "useNews.js"
participant HF as "api/huggingface.js"
participant HFServer as "Hugging Face API"
UI->>Hook : "ask question with context"
Hook->>HF : "askHuggingFace(token, question, context)"
HF->>HFServer : "POST model inputs + params"
HFServer-->>HF : "generated_text"
HF-->>Hook : "Assistant reply"
Hook-->>UI : "display response"
```

**Diagram sources**
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)

**Section sources**
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)

### Internal API Service Abstractions and Patterns
- Centralized state management:
  - [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90) manages ISS positions, speeds, news, and chat messages; exposes setters and helpers
  - [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11) provides a typed hook to access context safely
- Real-time polling:
  - [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80) polls the ISS endpoint every 15 seconds, computes speed using [src/utils/haversine.js](file://src/utils/haversine.js), and updates context
- Local storage persistence:
  - [src/hooks/useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24) wraps localStorage with safe read/write and error logging
- UI consumption:
  - [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79) renders live stats and map; [src/map/IssMap.jsx](file://src/map/IssMap.jsx) visualizes positions

```mermaid
classDiagram
class AppContext {
+issPositions
+issCurrent
+issSpeedHistory
+issLastUpdated
+newsData
+chatMessages
+addIssPosition()
+addSpeed()
+setNewsData()
+addChatMessage()
+clearChat()
}
class useIssTracking {
+refresh()
+positions
+current
+speedHistory
+currentSpeed
+lastUpdated
+totalTracked
+loading
+error
}
class useNews {
+articles
+loading
+error
+refresh()
+searchQuery
+sortBy
}
class useLocalStorage {
+storedValue
+setStoredValue()
}
useIssTracking --> AppContext : "updates"
useNews --> AppContext : "updates"
useLocalStorage --> AppContext : "persists chat"
```

**Diagram sources**
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/hooks/useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)

**Section sources**
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/hooks/useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)

## Dependency Analysis
- External libraries:
  - axios for HTTP requests in API modules
  - react-hot-toast for user notifications
  - date-fns, recharts, leaflet, react-leaflet for UI and charting
- Build and runtime:
  - Vite config supports React and Tailwind
  - Environment variables are accessed via import.meta.env.VITE_

```mermaid
graph LR
Axios["axios"] --> API["API Modules"]
Toast["react-hot-toast"] --> Hooks["Custom Hooks"]
RLeaflet["react-leaflet"] --> Map["IssMap.jsx"]
Leaflet["leaflet"] --> Map
Charts["recharts"] --> ChartsComp["Charts"]
DateFns["date-fns"] --> Formatters["formatters.js"]
API --> Hooks
Hooks --> Ctx["AppContext.jsx"]
Ctx --> UI["Components"]
```

**Diagram sources**
- [package.json:12-26](file://package.json#L12-L26)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)

**Section sources**
- [package.json:12-26](file://package.json#L12-L26)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)

## Performance Considerations
- Timeout configuration:
  - ISS/Astronauts: 8-second timeout in [src/api/iss.js](file://src/api/iss.js#L8) and [src/api/astros.js](file://src/api/astros.js#L8)
  - News: 15-second timeout in [src/api/news.js](file://src/api/news.js#L14)
  - AI: 30-second timeout in [src/api/huggingface.js](file://src/api/huggingface.js#L23)
- Polling cadence:
  - ISS polling interval is 15 seconds in [src/hooks/useIssTracking.js](file://src/hooks/useIssTracking.js#L56)
- Caching:
  - News TTL is 15 minutes in [src/api/news.js](file://src/api/news.js#L28)
- Data limits:
  - News pageSize is 10 in [src/api/news.js](file://src/api/news.js#L13)
- Memory management:
  - Context maintains bounded histories (positions capped at 15, speeds at 30) in [src/store/AppContext.jsx:22-34](file://src/store/AppContext.jsx#L22-L34)

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Missing News API key:
  - Symptom: Hook sets an error state and does not call the network
  - Resolution: Set VITE_NEWS_API_KEY in environment
  - Reference: [src/hooks/useNews.js:25-28](file://src/hooks/useNews.js#L25-L28)
- Network failures:
  - Symptom: Warnings logged; fallback data returned
  - References:
    - ISS/Astronauts fallback: [src/api/iss.js:10-13](file://src/api/iss.js#L10-L13), [src/api/astros.js:10-13](file://src/api/astros.js#L10-L13)
    - News fallback: [src/api/news.js:16-18](file://src/api/news.js#L16-L18)
- AI token not configured:
  - Symptom: Error thrown indicating token is not configured
  - Resolution: Provide a valid Hugging Face token
  - Reference: [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)
- Unexpected AI response format:
  - Symptom: Error thrown for unexpected response shape
  - Resolution: Ensure model response matches expected structure
  - Reference: [src/api/huggingface.js:29-42](file://src/api/huggingface.js#L29-L42)
- Local storage errors:
  - Symptom: Warnings logged during read/write
  - Resolution: Clear browser storage or fix quota issues
  - Reference: [src/hooks/useLocalStorage.js:8-19](file://src/hooks/useLocalStorage.js#L8-L19)

**Section sources**
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/hooks/useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)

## Conclusion
The ISS Intelligence Dashboard integrates external APIs with robust fallbacks, efficient caching, and resilient state management. Real-time ISS tracking runs on a tight polling schedule, news feeds leverage short-lived caching, and AI chat relies on explicit authentication. The custom hooks encapsulate these concerns, while the context provider centralizes state for consistent UI updates.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### API Key Management and Environment Variables
- News API key:
  - Accessed via import.meta.env.VITE_NEWS_API_KEY in [src/hooks/useNews.js](file://src/hooks/useNews.js#L6)
- Hugging Face token:
  - Passed to [src/api/huggingface.js](file://src/api/huggingface.js#L6) and used in Authorization header
- Security note:
  - Vite exposes only VITE_* prefixed variables to the client; avoid storing secrets in non-prefixed variables

**Section sources**
- [src/hooks/useNews.js](file://src/hooks/useNews.js#L6)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)

### Rate Limiting Considerations
- Open Notify API:
  - No documented per-client rate limit observed in provided code; timeouts mitigate excessive load
- NewsAPI:
  - pageSize=10 and 15-minute cache reduce frequency; consider adding retry/backoff if throttled
- Hugging Face Inference:
  - Single request per user interaction; consider client-side rate limiting if needed

[No sources needed since this section provides general guidance]
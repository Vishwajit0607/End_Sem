# Integration Architecture

<cite>
**Referenced Files in This Document**
- [README.md](file://README.md)
- [package.json](file://package.json)
- [vite.config.js](file://vite.config.js)
- [src/api/iss.js](file://src/api/iss.js)
- [src/api/astros.js](file://src/api/astros.js)
- [src/api/news.js](file://src/api/news.js)
- [src/api/huggingface.js](file://src/api/huggingface.js)
- [src/hooks/useIssTracking.js](file://src/hooks/useIssTracking.js)
- [src/hooks/useNews.js](file://src/hooks/useNews.js)
- [src/hooks/useAstros.js](file://src/hooks/useAstros.js)
- [src/store/AppContext.jsx](file://src/store/AppContext.jsx)
- [src/data/fallback.js](file://src/data/fallback.js)
- [src/chatbot/Chatbot.jsx](file://src/chatbot/Chatbot.jsx)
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
This document explains the external integration architecture for the ISS Intelligence Dashboard. It covers the API service layer for Open Notify (ISS and astronauts), NewsAPI (science news), and Hugging Face (AI chatbot). It documents service abstraction patterns, error handling strategies, environment variable configuration, build-time integration with Vite, runtime configuration for API keys and endpoints, real-time data streams, caching mechanisms, and fallback strategies. It also outlines service wrapper patterns, request/response transformations, and integration testing approaches.

## Project Structure
The integration layer is organized under src/api with supporting hooks, context, fallback data, and chatbot components. Vite manages the build and development environment, while package.json defines dependencies and scripts.

```mermaid
graph TB
subgraph "Build and Runtime"
Vite["Vite Config<br/>vite.config.js"]
Pkg["Dependencies<br/>package.json"]
Env["Environment Variables<br/>.env (VITE_*)"]
end
subgraph "API Layer"
ISS["ISS Service<br/>src/api/iss.js"]
Astros["Astronauts Service<br/>src/api/astros.js"]
News["News Service<br/>src/api/news.js"]
HF["Hugging Face Service<br/>src/api/huggingface.js"]
end
subgraph "Hooks and State"
HookIss["useIssTracking Hook<br/>src/hooks/useIssTracking.js"]
HookAstros["useAstros Hook<br/>src/hooks/useAstros.js"]
HookNews["useNews Hook<br/>src/hooks/useNews.js"]
Ctx["App Context<br/>src/store/AppContext.jsx"]
end
subgraph "UI and Chatbot"
Chat["Chatbot Widget<br/>src/chatbot/Chatbot.jsx"]
Fallback["Fallback Data<br/>src/data/fallback.js"]
end
Vite --> Pkg
Env --> HookNews
Env --> HF
HookIss --> ISS
HookAstros --> Astros
HookNews --> News
ISS --> Fallback
Astros --> Fallback
News --> Fallback
HookIss --> Ctx
HookAstros --> Ctx
HookNews --> Ctx
Chat --> Ctx
```

**Diagram sources**
- [vite.config.js:1-9](file://vite.config.js#L1-L9)
- [package.json:1-39](file://package.json#L1-L39)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/hooks/useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [src/hooks/useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/store/AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)

**Section sources**
- [README.md:1-96](file://README.md#L1-L96)
- [package.json:1-39](file://package.json#L1-L39)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)

## Core Components
- Open Notify ISS service: Fetches ISS position with a timeout and falls back to simulated data on failure.
- Open Notify Astros service: Fetches live astronaut counts and names with a timeout and falls back to demo data.
- NewsAPI service: Fetches top science headlines using a category filter and page size, with a 15-minute localStorage cache and demo fallback.
- Hugging Face service: Posts prompts to a hosted model with a system prompt and extracts assistant responses, enforcing strict token requirements.

These services are consumed by React hooks that manage loading, errors, and caching, and integrate with a shared application context for state.

**Section sources**
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/hooks/useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [src/hooks/useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/store/AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146)

## Architecture Overview
The integration architecture follows a layered pattern:
- API Services encapsulate external HTTP calls, timeouts, and response normalization.
- Hooks orchestrate fetching, caching, and error propagation to UI components.
- Context stores shared state across components.
- Chatbot integrates with the AI service and context for persistent messages.
- Vite builds the app and exposes environment variables prefixed with VITE_.

```mermaid
graph TB
Client["React Components"] --> Hooks["Custom Hooks"]
Hooks --> Services["API Services"]
Services --> Ext1["Open Notify (ISS/Astros)"]
Services --> Ext2["NewsAPI"]
Services --> Ext3["Hugging Face"]
Hooks --> Ctx["App Context"]
Chat["Chatbot"] --> Ctx
Ctx --> Hooks
Vite["Vite Build"] --> Client
Env["VITE_* Variables"] --> Hooks
Env --> Services
```

**Diagram sources**
- [src/hooks/useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [src/hooks/useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/store/AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)

## Detailed Component Analysis

### Open Notify ISS Integration
- Purpose: Provide real-time ISS position with simulated fallback on failure.
- Implementation pattern: Service wrapper with axios GET and timeout; returns a flag indicating fallback usage.
- Real-time stream: Hook triggers periodic refresh and computes speed using Haversine distance.
- Error handling: Catches network errors, logs warnings, and switches to simulated position.

```mermaid
sequenceDiagram
participant Hook as "useIssTracking"
participant Service as "fetchIssLocation"
participant API as "Open Notify ISS"
participant Fallback as "Simulated Data"
Hook->>Service : "fetchIssLocation()"
alt "HTTP OK"
Service->>API : "GET /iss-now.json (timeout)"
API-->>Service : "Position JSON"
Service-->>Hook : "{ data, fallback : false }"
else "HTTP Error"
Service->>Fallback : "getSimulatedIssPosition()"
Fallback-->>Service : "Simulated Position"
Service-->>Hook : "{ data, fallback : true }"
end
Hook->>Hook : "Compute speed via Haversine"
Hook->>Context : "Store position and speed"
```

**Diagram sources**
- [src/hooks/useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [src/api/iss.js:6-14](file://src/api/iss.js#L6-L14)
- [src/data/fallback.js:8-25](file://src/data/fallback.js#L8-L25)

**Section sources**
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/hooks/useIssTracking.js:1-88](file://src/hooks/useIssTracking.js#L1-L88)
- [src/data/fallback.js:1-25](file://src/data/fallback.js#L1-L25)

### Open Notify Astros Integration
- Purpose: Fetch live astronaut counts and names with fallback to demo data.
- Implementation pattern: Service wrapper with axios GET and timeout; returns a flag indicating fallback usage.
- Error handling: Catches network errors, logs warnings, and switches to demo data.

```mermaid
sequenceDiagram
participant Hook as "useAstros"
participant Service as "fetchAstros"
participant API as "Open Notify Astros"
participant Fallback as "Demo Astros"
Hook->>Service : "fetchAstros()"
alt "HTTP OK"
Service->>API : "GET /astros.json (timeout)"
API-->>Service : "People JSON"
Service-->>Hook : "{ data, fallback : false }"
else "HTTP Error"
Service->>Fallback : "fallbackAstros"
Fallback-->>Service : "Demo People"
Service-->>Hook : "{ data, fallback : true }"
end
Hook->>Context : "Set astros data"
```

**Diagram sources**
- [src/hooks/useAstros.js:12-42](file://src/hooks/useAstros.js#L12-L42)
- [src/api/astros.js:6-14](file://src/api/astros.js#L6-L14)
- [src/data/fallback.js:27-42](file://src/data/fallback.js#L27-L42)

**Section sources**
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/hooks/useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [src/data/fallback.js:27-42](file://src/data/fallback.js#L27-L42)

### NewsAPI Integration
- Purpose: Fetch top science news with category filtering and page size limit.
- Implementation pattern: Service wrapper with axios GET and timeout; returns a flag indicating fallback usage.
- Caching: 15-minute TTL localStorage cache keyed by a cache identifier; on miss or expiry, fetches fresh data.
- Error handling: On missing API key or network error, returns demo news with fallback flag.

```mermaid
flowchart TD
Start(["useNews.loadNews(force)"]) --> CheckForce["Force refresh?"]
CheckForce --> |No| LoadCache["getCachedNews()"]
LoadCache --> HasCache{"Cache present and fresh?"}
HasCache --> |Yes| UseCache["Set news from cache"]
HasCache --> |No| FetchAPI["fetchNews(VITE_NEWS_API_KEY)"]
CheckForce --> |Yes| FetchAPI
FetchAPI --> GotData{"Articles returned?"}
GotData --> |Yes| SetState["Set news data and fallback=false"]
GotData --> |No| UseDemo["Use demoNews with fallback=true"]
SetState --> MaybeCache{"Not fallback?"}
MaybeCache --> |Yes| SaveCache["setCachedNews(articles)"]
MaybeCache --> |No| SkipCache["Skip cache"]
UseDemo --> End(["Done"])
SaveCache --> End
SkipCache --> End
UseCache --> End
```

**Diagram sources**
- [src/hooks/useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [src/api/news.js:6-20](file://src/api/news.js#L6-L20)
- [src/api/news.js:22-48](file://src/api/news.js#L22-L48)
- [src/data/fallback.js:44-145](file://src/data/fallback.js#L44-L145)

**Section sources**
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/data/fallback.js:44-145](file://src/data/fallback.js#L44-L145)

### Hugging Face AI Chatbot Integration
- Purpose: Provide an AI assistant that answers only from dashboard data.
- Implementation pattern: Service wrapper posts a composed prompt with system instructions and parameters; extracts assistant response from model output.
- Token enforcement: Requires a valid token; throws if missing.
- Request/response transformation: Builds a structured prompt, sends JSON payload, parses assistant reply, and sanitizes output.

```mermaid
sequenceDiagram
participant Chat as "Chatbot UI"
participant Ctx as "App Context"
participant HF as "askHuggingFace"
participant HFServer as "Hugging Face API"
Chat->>Ctx : "Get dashboard context"
Chat->>HF : "askHuggingFace(token, question, context)"
HF->>HF : "Compose system prompt + context + question"
HF->>HFServer : "POST model inputs + params (timeout)"
HFServer-->>HF : "Generated text array/string"
HF->>HF : "Extract assistant response"
HF-->>Chat : "Assistant reply"
alt "Missing token"
HF-->>Chat : "Throw error"
end
```

**Diagram sources**
- [src/api/huggingface.js:6-43](file://src/api/huggingface.js#L6-L43)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)
- [src/store/AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)

**Section sources**
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)
- [src/store/AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)

## Dependency Analysis
- External libraries: axios for HTTP requests; react-hot-toast for notifications; localStorage for caching and persistence.
- Build-time dependencies: Vite with React plugin; Tailwind CSS integration via Vite plugin.
- Runtime configuration: VITE_NEWS_API_KEY and VITE_AI_TOKEN are consumed via import.meta.env in hooks/services.

```mermaid
graph LR
Pkg["package.json"] --> Axios["axios"]
Pkg --> React["react"]
Pkg --> Vite["vite"]
Pkg --> Tailwind["@tailwindcss/vite"]
Pkg --> Toast["react-hot-toast"]
ViteCfg["vite.config.js"] --> ReactPlugin["@vitejs/plugin-react"]
ViteCfg --> TailwindPlugin["@tailwindcss/vite"]
Hooks["Hooks"] --> Axios
Services["Services"] --> Axios
Hooks --> Toast
Services --> React
```

**Diagram sources**
- [package.json:12-37](file://package.json#L12-L37)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)

**Section sources**
- [package.json:1-39](file://package.json#L1-L39)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)

## Performance Considerations
- Timeouts: Services enforce conservative timeouts to prevent long hangs (ISS/Astros: ~8s; News: ~15s; HF: ~30s).
- Caching: News service caches for 15 minutes to reduce network load and improve perceived performance.
- Real-time updates: ISS polling interval is 15 seconds; speed history and position buffers are capped to control memory growth.
- Network resilience: Fallback data ensures UI remains responsive during outages.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Missing News API key: Service returns demo data with fallback flag; verify VITE_NEWS_API_KEY is set in environment.
- Missing AI token: Service throws an error; ensure VITE_AI_TOKEN is configured.
- Network failures: Services log warnings and return fallback data; UI displays notifications via toast.
- Cache issues: News cache parsing errors are caught and cleared; subsequent fetches repopulate cache.
- Environment variables: Confirm Vercel or local .env contains VITE_NEWS_API_KEY and VITE_AI_TOKEN.

**Section sources**
- [src/api/news.js:7-19](file://src/api/news.js#L7-L19)
- [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)
- [src/hooks/useNews.js:37-42](file://src/hooks/useNews.js#L37-L42)
- [src/api/news.js:34-48](file://src/api/news.js#L34-L48)
- [README.md:68-74](file://README.md#L68-L74)

## Conclusion
The integration architecture cleanly separates concerns across API services, hooks, and context, with robust fallbacks and caching. Vite and environment variables enable flexible deployment and runtime configuration. The design supports real-time updates, offline resilience, and scalable enhancements for additional integrations.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Environment Variables and Configuration
- VITE_NEWS_API_KEY: Required for NewsAPI; otherwise demo data is used.
- VITE_AI_TOKEN: Required for Hugging Face; otherwise an error is thrown.
- Vercel deployment: Add the same variables in project settings; Vite will inject them at build time.

**Section sources**
- [README.md:42-66](file://README.md#L42-L66)
- [README.md:68-74](file://README.md#L68-L74)
- [src/hooks/useNews.js:6](file://src/hooks/useNews.js#L6)
- [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)

### Service Wrapper Patterns and Request/Response Transformation
- Open Notify wrappers: Normalize response shape and add fallback flag.
- News wrapper: Apply category and pagination filters; transform to articles array; cache results.
- Hugging Face wrapper: Compose system prompt, send structured inputs, parse assistant reply, and sanitize output.

**Section sources**
- [src/api/iss.js:6-14](file://src/api/iss.js#L6-L14)
- [src/api/astros.js:6-14](file://src/api/astros.js#L6-L14)
- [src/api/news.js:12-20](file://src/api/news.js#L12-L20)
- [src/api/news.js:39-48](file://src/api/news.js#L39-L48)
- [src/api/huggingface.js:11-43](file://src/api/huggingface.js#L11-L43)

### Integration Testing Approaches
- Mock external endpoints: Use a test harness to intercept axios calls and return controlled responses.
- Verify fallback behavior: Call services without API keys/tokens to assert fallback data and error conditions.
- Validate caching: Assert cache reads/writes and TTL expiration for news service.
- End-to-end flows: Simulate user actions (refresh, search, sort) and assert UI updates and notifications.

[No sources needed since this section provides general guidance]
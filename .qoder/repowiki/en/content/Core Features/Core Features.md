# Core Features

<cite>
**Referenced Files in This Document**
- [README.md](file://README.md)
- [src/App.jsx](file://src/App.jsx)
- [src/pages/Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [src/pages/NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [src/store/AppContext.jsx](file://src/store/AppContext.jsx)
- [src/components/IssTracker.jsx](file://src/components/IssTracker.jsx)
- [src/map/IssMap.jsx](file://src/map/IssMap.jsx)
- [src/hooks/useIssTracking.js](file://src/hooks/useIssTracking.js)
- [src/utils/haversine.js](file://src/utils/haversine.js)
- [src/api/iss.js](file://src/api/iss.js)
- [src/components/AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [src/hooks/useAstros.js](file://src/hooks/useAstros.js)
- [src/api/astros.js](file://src/api/astros.js)
- [src/hooks/useNews.js](file://src/hooks/useNews.js)
- [src/api/news.js](file://src/api/news.js)
- [src/components/NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [src/components/NewsCard.jsx](file://src/components/NewsCard.jsx)
- [src/components/SkeletonCard.jsx](file://src/components/SkeletonCard.jsx)
- [src/charts/SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [src/charts/NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [src/chatbot/Chatbot.jsx](file://src/chatbot/Chatbot.jsx)
- [src/chatbot/ChatWindow.jsx](file://src/chatbot/ChatWindow.jsx)
- [src/chatbot/ChatMessage.jsx](file://src/chatbot/ChatMessage.jsx)
- [src/api/huggingface.js](file://src/api/huggingface.js)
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
This document explains the ISS Intelligence Dashboard core features and how they integrate into the overall system. The dashboard provides four main capabilities:
- Real-time ISS tracking with an interactive map and speed visualization
- Astronaut information display
- Science news dashboard with search and sorting
- AI-powered chatbot that answers exclusively from dashboard data

Each feature is built with modular components, shared state via a React Context provider, and reusable hooks for data fetching and caching. The system emphasizes responsive design, offline-friendly caching, and a cohesive user experience across pages.

## Project Structure
The project follows a feature-based layout with clear separation of concerns:
- Pages: Dashboard and NewsPage orchestrate feature layouts
- Components: Reusable UI elements (e.g., IssTracker, AstrosCard, NewsSearch)
- Hooks: Data fetching and caching logic (useIssTracking, useAstros, useNews)
- API: External service integrations (ISS, Astros, News, Hugging Face)
- Charts: Recharts visualizations for speed and news sources
- Map: Leaflet-based interactive ISS map
- Store: Global state provider for theme, ISS telemetry, astronaut data, news, and chat
- Chatbot: Floating widget with a persistent chat window

```mermaid
graph TB
subgraph "Routing"
APP["App.jsx"]
DASH["Dashboard.jsx"]
NEWS["NewsPage.jsx"]
end
subgraph "State"
CTX["AppContext.jsx"]
end
subgraph "ISS Feature"
IT["IssTracker.jsx"]
MAP["IssMap.jsx"]
H_ISS["useIssTracking.js"]
API_ISS["api/iss.js"]
H_HV["utils/haversine.js"]
CH_SPEED["charts/SpeedLineChart.jsx"]
end
subgraph "Astronauts"
AC["AstrosCard.jsx"]
H_ASTRO["useAstros.js"]
API_ASTRO["api/astros.js"]
end
subgraph "News"
H_NEWS["useNews.js"]
API_NEWS["api/news.js"]
NS["NewsSearch.jsx"]
NC["NewsCard.jsx"]
SK["SkeletonCard.jsx"]
CH_NEWS["charts/NewsPieChart.jsx"]
end
subgraph "AI Chatbot"
BOT["Chatbot.jsx"]
CW["ChatWindow.jsx"]
HF["api/huggingface.js"]
end
APP --> DASH
APP --> NEWS
DASH --> IT
DASH --> AC
DASH --> CH_SPEED
DASH --> CH_NEWS
IT --> MAP
IT --> H_ISS
H_ISS --> API_ISS
H_ISS --> H_HV
AC --> H_ASTRO
H_ASTRO --> API_ASTRO
NEWS --> H_NEWS
H_NEWS --> API_NEWS
H_NEWS --> NS
H_NEWS --> NC
H_NEWS --> SK
CH_SPEED --> CTX
CH_NEWS --> CTX
CW --> CTX
CW --> HF
BOT --> CW
CTX --> IT
CTX --> AC
CTX --> H_NEWS
CTX --> CW
```

**Diagram sources**
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/pages/NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/utils/haversine.js](file://src/utils/haversine.js)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/components/NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [src/components/NewsCard.jsx](file://src/components/NewsCard.jsx)
- [src/components/SkeletonCard.jsx](file://src/components/SkeletonCard.jsx)
- [src/charts/NewsPieChart.jsx:1-77](file://src/charts/NewsPieChart.jsx#L1-L77)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)
- [src/chatbot/ChatWindow.jsx:1-162](file://src/chatbot/ChatWindow.jsx#L1-L162)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)

**Section sources**
- [README.md:75-88](file://README.md#L75-L88)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)

## Core Components
This section outlines the four main features and their primary building blocks.

- Real-time ISS tracking
  - Interactive map visualization powered by Leaflet
  - Speed calculation using the Haversine formula
  - Auto-refresh every 15 seconds with manual refresh option
  - Speed history chart and telemetry statistics

- Astronaut information display
  - Live count and list of humans in space
  - Manual refresh capability with loading states
  - Skeleton loading placeholders

- Science news dashboard
  - Top science headlines with 15-minute localStorage caching
  - Search by title or description
  - Sort by published date (asc/desc) or source (asc/desc)
  - Skeleton cards during initial load

- AI-powered chatbot
  - Floating widget that opens a persistent chat window
  - Asks Hugging Face model only with dashboard data
  - Builds a contextual prompt from ISS position/speed, astronaut count/name, and recent news titles
  - Local message history persisted in localStorage

**Section sources**
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/utils/haversine.js](file://src/utils/haversine.js)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/pages/NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)
- [src/chatbot/ChatWindow.jsx:1-162](file://src/chatbot/ChatWindow.jsx#L1-L162)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)

## Architecture Overview
The system is structured around a central React Context provider that manages global state and exposes actions to update ISS telemetry, astronaut data, news, and chat messages. Pages compose feature components that consume hooks to fetch and transform data. External APIs are encapsulated in dedicated modules. Charts and the map depend on shared state for rendering.

```mermaid
sequenceDiagram
participant User as "User"
participant Router as "React Router"
participant Dashboard as "Dashboard.jsx"
participant IssComp as "IssTracker.jsx"
participant Map as "IssMap.jsx"
participant HookIss as "useIssTracking.js"
participant Util as "haversine.js"
participant ApiIss as "api/iss.js"
participant Ctx as "AppContext.jsx"
User->>Router : Navigate "/"
Router-->>Dashboard : Render Dashboard
Dashboard->>IssComp : Render ISS tracker
IssComp->>HookIss : useIssTracking()
HookIss->>ApiIss : fetchIssLocation()
ApiIss-->>HookIss : {iss_position}
HookIss->>Util : haversine() + calculateSpeed()
HookIss->>Ctx : addIssPosition() + addSpeed()
HookIss->>Ctx : issCurrent/issSpeedHistory
IssComp->>Map : props current + positions
Map-->>User : Render Leaflet map + polyline
```

**Diagram sources**
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/utils/haversine.js](file://src/utils/haversine.js)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

## Detailed Component Analysis

### Real-time ISS Tracking
- Data source: Open Notify ISS API
- Processing: Parses coordinates, computes instantaneous speed using the Haversine distance and elapsed time
- Visualization: Leaflet map centered on current ISS position with a red ISS marker and a dashed path of recent positions
- Telemetry: Stores up to a bounded number of positions and speed samples; displays last update time and total tracked positions
- Auto-refresh: Starts immediately and repeats every 15 seconds; manual refresh supported

```mermaid
flowchart TD
Start(["useIssTracking hook"]) --> Fetch["Fetch ISS position"]
Fetch --> Parse["Parse lat/lon + timestamp"]
Parse --> PrevSet{"Prev position exists?"}
PrevSet --> |Yes| Dist["Compute Haversine distance"]
Dist --> Speed["Calculate speed (km/h)"]
Speed --> AddSpeed["Store speed sample"]
PrevSet --> |No| InitPrev["Initialize previous position"]
AddSpeed --> AddPos["Store position + update last updated"]
InitPrev --> AddPos
AddPos --> UpdateCtx["Update context state"]
UpdateCtx --> Render["Render stats + map"]
```

**Diagram sources**
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/utils/haversine.js](file://src/utils/haversine.js)
- [src/store/AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)

**Section sources**
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/utils/haversine.js](file://src/utils/haversine.js)
- [src/store/AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)

### Astronaut Information Display
- Data source: Open Notify Astros API
- Behavior: Loads once if empty; supports manual refresh with loading/error states
- UI: Shows total count and a scrollable list of astronauts with animated entries

```mermaid
sequenceDiagram
participant Dash as "Dashboard.jsx"
participant AstroCard as "AstrosCard.jsx"
participant HookAstro as "useAstros.js"
participant ApiAstro as "api/astros.js"
participant Ctx as "AppContext.jsx"
Dash->>AstroCard : Render astronauts panel
AstroCard->>HookAstro : useAstros()
HookAstro->>ApiAstro : fetchAstros()
ApiAstro-->>HookAstro : {number, people}
HookAstro->>Ctx : setAstrosData()
HookAstro-->>AstroCard : data + loading
AstroCard-->>Dash : Render count + list
```

**Diagram sources**
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/store/AppContext.jsx:60-61](file://src/store/AppContext.jsx#L60-L61)

**Section sources**
- [src/components/AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/store/AppContext.jsx:60-61](file://src/store/AppContext.jsx#L60-L61)

### Science News Dashboard
- Data source: NewsAPI top-headlines for science category
- Caching: 15-minute TTL stored in localStorage
- UI: Search box, sort controls, skeleton cards, and article grid
- Filtering: Case-insensitive substring match on title or description
- Sorting: Published date ascending/descending and source name ascending/descending

```mermaid
flowchart TD
Start(["useNews hook"]) --> CheckCache["Check localStorage cache"]
CheckCache --> Cached{"Cache valid?"}
Cached --> |Yes| LoadCache["Load cached articles"]
Cached --> |No| Fetch["Call NewsAPI"]
Fetch --> SaveCache["Persist to localStorage"]
LoadCache --> Filter["Filter by search query"]
SaveCache --> Filter
Filter --> Sort["Sort by selected criteria"]
Sort --> Return["Return articles + controls"]
```

**Diagram sources**
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/news.js:15-42](file://src/api/news.js#L15-L42)
- [src/pages/NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)

**Section sources**
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/pages/NewsPage.jsx:1-79](file://src/pages/NewsPage.jsx#L1-L79)

### AI-Powered Chatbot
- Data source: Hugging Face model endpoint
- Prompt construction: Builds a system prompt plus a context block containing ISS position/speed, astronaut count/name, and recent news titles
- Behavior: Enforces that replies are constrained to dashboard data; falls back to a predefined message if the model does not return expected format
- UI: Floating button toggles a chat window with send/clear actions and typing indicators

```mermaid
sequenceDiagram
participant User as "User"
participant Bot as "Chatbot.jsx"
participant Win as "ChatWindow.jsx"
participant Ctx as "AppContext.jsx"
participant HF as "api/huggingface.js"
User->>Bot : Click floating button
Bot-->>Win : Open chat window
User->>Win : Type question
Win->>Ctx : Read issCurrent/issSpeedHistory/astrosData/newsData
Win->>Win : buildContext()
Win->>HF : askHuggingFace(token, question, context)
HF-->>Win : Assistant reply
Win->>Ctx : addChatMessage()
Win-->>User : Display response
```

**Diagram sources**
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)
- [src/chatbot/ChatWindow.jsx:1-162](file://src/chatbot/ChatWindow.jsx#L1-L162)
- [src/store/AppContext.jsx:37-47](file://src/store/AppContext.jsx#L37-L47)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)

**Section sources**
- [src/chatbot/ChatWindow.jsx:1-162](file://src/chatbot/ChatWindow.jsx#L1-L162)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/store/AppContext.jsx:37-47](file://src/store/AppContext.jsx#L37-L47)

## Dependency Analysis
- Coupling and cohesion
  - Components are cohesive around single responsibilities and depend on shared hooks and context
  - Hooks encapsulate API calls and side effects, minimizing component complexity
- External dependencies
  - Axios for HTTP requests
  - React Leaflet for map rendering
  - Recharts for data visualization
  - Framer Motion for animations
  - React Hot Toast for notifications
- State management
  - AppContext aggregates ISS telemetry, astronaut data, news, and chat messages; exposes setters and helpers
  - Hooks subscribe to context updates and coordinate auto-refresh intervals

```mermaid
graph LR
Ctx["AppContext.jsx"] --> Iss["useIssTracking.js"]
Ctx --> Astro["useAstros.js"]
Ctx --> News["useNews.js"]
Ctx --> Chat["ChatWindow.jsx"]
Iss --> Map["IssMap.jsx"]
Iss --> Util["haversine.js"]
Iss --> ApiIss["api/iss.js"]
Astro --> ApiAstro["api/astros.js"]
News --> ApiNews["api/news.js"]
Chat --> ApiHF["api/huggingface.js"]
```

**Diagram sources**
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [src/utils/haversine.js](file://src/utils/haversine.js)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/chatbot/ChatWindow.jsx:1-162](file://src/chatbot/ChatWindow.jsx#L1-L162)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)

**Section sources**
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/hooks/useAstros.js:1-56](file://src/hooks/useAstros.js#L1-L56)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/chatbot/ChatWindow.jsx:1-162](file://src/chatbot/ChatWindow.jsx#L1-L162)

## Performance Considerations
- Auto-refresh cadence
  - ISS tracking refreshes every 15 seconds; adjust interval thoughtfully to balance freshness and network usage
- Data caching
  - News API responses are cached for 15 minutes to reduce latency and quota consumption
- Rendering optimizations
  - Charts render only when data is present; skeleton placeholders avoid layout shifts
  - Map panning and polyline rendering are optimized by passing minimal props
- Memory limits
  - Position and speed histories are capped to bounded sizes to prevent unbounded growth

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Missing environment variables
  - News API key and AI token must be configured; absence triggers errors surfaced to the UI
- Network timeouts
  - External API calls specify timeouts; failures show toast notifications and preserve stale data where applicable
- Chatbot replies
  - If the model returns an unexpected format, the UI falls back to a constraint message indicating it can only answer from dashboard data

**Section sources**
- [src/api/news.js:6-13](file://src/api/news.js#L6-L13)
- [src/api/huggingface.js:7-25](file://src/api/huggingface.js#L7-L25)
- [src/chatbot/ChatWindow.jsx:59-67](file://src/chatbot/ChatWindow.jsx#L59-L67)

## Conclusion
The ISS Intelligence Dashboard weaves together real-time telemetry, astronaut insights, curated news, and an AI assistant into a unified, responsive experience. Its modular architecture, centralized state management, and thoughtful caching enable a smooth user journey across features while maintaining performance and reliability.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Feature Interdependencies
- ISS tracking feeds the map and speed chart; astronaut data and news inform the chatbot’s context
- The chatbot consumes data from all domains but answers exclusively from dashboard facts
- News caching reduces repeated network calls and improves page responsiveness

**Section sources**
- [src/store/AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)
- [src/chatbot/ChatWindow.jsx:11-31](file://src/chatbot/ChatWindow.jsx#L11-L31)
- [src/api/news.js:15-42](file://src/api/news.js#L15-L42)

### User Workflows and Value Proposition
- Real-time ISS tracking
  - Users observe live orbital mechanics and speed trends on a world map
  - Value: Immediate situational awareness and educational visualization
- Astronaut information
  - Users stay informed about human presence in space
  - Value: Human interest and mission continuity
- Science news dashboard
  - Users discover and filter recent scientific developments
  - Value: Curated, timely, and localized content with offline-friendly caching
- AI chatbot
  - Users ask contextual questions and receive precise answers grounded in current data
  - Value: Intelligent, conversational access to ISS and news insights

[No sources needed since this section provides general guidance]
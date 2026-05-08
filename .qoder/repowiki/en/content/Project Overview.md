# Project Overview

<cite>
**Referenced Files in This Document**
- [README.md](file://README.md)
- [package.json](file://package.json)
- [src/App.jsx](file://src/App.jsx)
- [src/main.jsx](file://src/main.jsx)
- [src/pages/Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [src/api/iss.js](file://src/api/iss.js)
- [src/api/astros.js](file://src/api/astros.js)
- [src/api/news.js](file://src/api/news.js)
- [src/api/huggingface.js](file://src/api/huggingface.js)
- [src/components/IssTracker.jsx](file://src/components/IssTracker.jsx)
- [src/map/IssMap.jsx](file://src/map/IssMap.jsx)
- [src/hooks/useIssTracking.js](file://src/hooks/useIssTracking.js)
- [src/utils/haversine.js](file://src/utils/haversine.js)
- [src/utils/formatters.js](file://src/utils/formatters.js)
- [src/store/AppContext.jsx](file://src/store/AppContext.jsx)
- [src/chatbot/Chatbot.jsx](file://src/chatbot/Chatbot.jsx)
- [src/charts/SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [src/charts/NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [src/components/AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [src/components/NewsCard.jsx](file://src/components/NewsCard.jsx)
- [src/components/NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [src/components/SkeletonCard.jsx](file://src/components/SkeletonCard.jsx)
- [src/components/Layout.jsx](file://src/components/Layout.jsx)
- [src/components/Navbar.jsx](file://src/components/Navbar.jsx)
- [src/hooks/useAppContext.js](file://src/hooks/useAppContext.js)
- [src/hooks/useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [src/hooks/useAstros.js](file://src/hooks/useAstros.js)
- [src/hooks/useNews.js](file://src/hooks/useNews.js)
- [src/pages/NewsPage.jsx](file://src/pages/NewsPage.jsx)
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
The ISS Intelligence Dashboard is a modern, real-time web application designed to track the International Space Station (ISS), monitor astronauts currently in space, aggregate science news, and provide an AI-powered chatbot experience. It combines live data feeds, interactive visualizations, and a responsive UI to enhance public awareness and engagement with space exploration.

Key capabilities include:
- Live ISS tracking with speed calculation using the Haversine formula
- Astronaut information display with live counts and profiles
- A searchable and sortable science news dashboard with 15-minute caching
- An AI chatbot powered by Hugging Face that answers only from dashboard data
- Data visualization via Recharts for speed history and news source distribution
- Dark/light theme with persistent storage and responsive design

Target audience:
- Space enthusiasts, students, educators, and the general public interested in real-time space activities
- Educators seeking engaging, up-to-date resources for STEM education
- Developers and contributors interested in open-source space data visualization and AI integration

Main benefits:
- Real-time transparency into orbital mechanics and astronaut presence
- Reduced cognitive load through curated science news aggregation
- Intelligent Q&A grounded in current dashboard data for accurate, contextual insights
- Visual storytelling of ISS motion and recent scientific developments

How it enhances space exploration awareness:
- Makes orbital dynamics tangible through live tracking and speed visualization
- Humanizes space exploration by highlighting astronaut missions and profiles
- Keeps users informed on cutting-edge science with minimal friction via caching and search
- Encourages curiosity through an accessible, interactive chatbot interface

**Section sources**
- [README.md:1-96](file://README.md#L1-L96)

## Project Structure
The project follows a feature-based structure with clear separation of concerns:
- src/api: Data providers for ISS, astronauts, news, and Hugging Face AI
- src/components: Reusable UI components (tracker, cards, map, navigation)
- src/hooks: Custom React hooks for data fetching and state management
- src/utils: Mathematical utilities (Haversine) and formatting helpers
- src/map: Leaflet-based ISS map rendering
- src/charts: Recharts visualizations (speed history, news distribution)
- src/chatbot: Floating chat window and message handling
- src/store: Global state via React Context
- src/pages: Top-level page routes (Dashboard, News)
- src/assets: Static assets (images, icons)
- public: Public assets and index HTML

```mermaid
graph TB
subgraph "Entry"
MAIN["src/main.jsx"]
APP["src/App.jsx"]
end
subgraph "Pages"
DASH["src/pages/Dashboard.jsx"]
NEWS_PAGE["src/pages/NewsPage.jsx"]
end
subgraph "Store"
CTX["src/store/AppContext.jsx"]
end
subgraph "Components"
LAYOUT["src/components/Layout.jsx"]
NAV["src/components/Navbar.jsx"]
TRACKER["src/components/IssTracker.jsx"]
MAP["src/map/IssMap.jsx"]
ASTROS["src/components/AstrosCard.jsx"]
NEWS_CARD["src/components/NewsCard.jsx"]
NEWS_SEARCH["src/components/NewsSearch.jsx"]
SKELETON["src/components/SkeletonCard.jsx"]
end
subgraph "Hooks"
USE_ISS["src/hooks/useIssTracking.js"]
USE_APP["src/hooks/useAppContext.js"]
USE_ASTROS["src/hooks/useAstros.js"]
USE_NEWS["src/hooks/useNews.js"]
USE_LS["src/hooks/useLocalStorage.js"]
end
subgraph "API"
API_ISS["src/api/iss.js"]
API_ASTROS["src/api/astros.js"]
API_NEWS["src/api/news.js"]
API_HF["src/api/huggingface.js"]
end
subgraph "Charts"
SPEED_CHART["src/charts/SpeedLineChart.jsx"]
NEWS_PIE["src/charts/NewsPieChart.jsx"]
end
subgraph "Chatbot"
CHATBOT["src/chatbot/Chatbot.jsx"]
end
subgraph "Utils"
HAV["src/utils/haversine.js"]
FORMATTERS["src/utils/formatters.js"]
end
MAIN --> APP
APP --> LAYOUT
LAYOUT --> NAV
LAYOUT --> DASH
LAYOUT --> NEWS_PAGE
DASH --> TRACKER
DASH --> ASTROS
DASH --> SPEED_CHART
DASH --> NEWS_PIE
TRACKER --> MAP
TRACKER --> USE_ISS
USE_ISS --> API_ISS
USE_ISS --> HAV
USE_ISS --> CTX
API_ISS --> CTX
API_ASTROS --> USE_ASTROS
USE_ASTROS --> CTX
API_NEWS --> USE_NEWS
USE_NEWS --> CTX
NEWS_PAGE --> NEWS_CARD
NEWS_PAGE --> NEWS_SEARCH
NEWS_PAGE --> SKELETON
CHATBOT --> CTX
API_HF --> CTX
CTX --> USE_APP
```

**Diagram sources**
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/map/IssMap.jsx](file://src/map/IssMap.jsx)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [src/charts/NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)
- [src/utils/haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [src/utils/formatters.js](file://src/utils/formatters.js)
- [src/components/AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [src/components/NewsCard.jsx](file://src/components/NewsCard.jsx)
- [src/components/NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [src/components/SkeletonCard.jsx](file://src/components/SkeletonCard.jsx)
- [src/components/Layout.jsx](file://src/components/Layout.jsx)
- [src/components/Navbar.jsx](file://src/components/Navbar.jsx)
- [src/hooks/useAppContext.js](file://src/hooks/useAppContext.js)
- [src/hooks/useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [src/hooks/useAstros.js](file://src/hooks/useAstros.js)
- [src/hooks/useNews.js](file://src/hooks/useNews.js)
- [src/pages/NewsPage.jsx](file://src/pages/NewsPage.jsx)

**Section sources**
- [README.md:75-88](file://README.md#L75-L88)
- [package.json:12-39](file://package.json#L12-L39)

## Core Components
- ISS Live Tracker: Displays real-time ISS coordinates, calculated instantaneous speed, and auto-refreshes every 15 seconds. Includes an interactive map and speed history visualization.
- Astronauts Card: Shows the current number of people in space and a list of astronauts, updated via the Open Notify API.
- News Dashboard: Presents top science headlines with search and sort capabilities, backed by a 15-minute localStorage cache to reduce API calls.
- AI Chatbot: A floating assistant powered by Hugging Face that answers only from the current ISS and news dashboard data, ensuring accuracy and relevance.
- Charts: Recharts-based visualizations for ISS speed history and news source distribution.
- Responsive Design: Tailwind CSS-based layout optimized for mobile, tablet, and desktop.

Practical examples:
- Live tracking: Users observe the ISS moving across the globe on the map and see its speed increase/decrease over time.
- Speed calculation: The system computes instantaneous speed using the Haversine distance between consecutive positions.
- News search: Users filter science news by keywords and view cached results to minimize latency.
- AI Q&A: Users ask contextual questions like “How many astronauts are currently on the ISS?” and receive precise answers derived from the dashboard data.

**Section sources**
- [README.md:5-13](file://README.md#L5-L13)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [src/charts/NewsPieChart.jsx](file://src/charts/NewsPieChart.jsx)

## Architecture Overview
The application uses a client-side React architecture with:
- Routing via React Router DOM
- Global state via React Context (AppContext)
- Feature-specific hooks for data fetching and side effects
- External APIs for ISS, astronauts, news, and AI
- Visualization via Recharts and mapping via React Leaflet
- Theming and animations via Tailwind CSS, Framer Motion, and Lucide React

```mermaid
graph TB
CLIENT["Browser"]
ROUTER["React Router DOM"]
CONTEXT["AppContext (Global State)"]
DASHBOARD["Dashboard Page"]
TRACKER["IssTracker Component"]
MAP["IssMap Component"]
SPEED_CHART["SpeedLineChart"]
NEWS_PAGE["NewsPage"]
NEWS_API["News API (NewsAPI)"]
ISS_API["ISS API (Open Notify)"]
ASTROS_API["Astronauts API (Open Notify)"]
HF_API["Hugging Face API"]
LOCAL_STORAGE["localStorage"]
CLIENT --> ROUTER
ROUTER --> DASHBOARD
ROUTER --> NEWS_PAGE
DASHBOARD --> TRACKER
TRACKER --> MAP
TRACKER --> SPEED_CHART
TRACKER --> CONTEXT
SPEED_CHART --> CONTEXT
DASHBOARD --> CONTEXT
NEWS_PAGE --> CONTEXT
CONTEXT --> LOCAL_STORAGE
CONTEXT --> ISS_API
CONTEXT --> ASTROS_API
CONTEXT --> NEWS_API
CONTEXT --> HF_API
```

**Diagram sources**
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/api/astros.js:1-9](file://src/api/astros.js#L1-L9)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)

## Detailed Component Analysis

### ISS Live Tracking
The tracker integrates live ISS position retrieval, speed computation, and visualization:
- Data source: Open Notify ISS API
- Speed calculation: Uses Haversine distance between consecutive positions and converts to km/h
- Auto-refresh: Every 15 seconds with manual refresh capability
- Visualization: Interactive map and speed history chart

```mermaid
sequenceDiagram
participant Hook as "useIssTracking"
participant API as "fetchIssLocation"
participant Utils as "haversine/calculateSpeed"
participant Ctx as "AppContext"
participant View as "IssTracker"
Hook->>API : "fetchIssLocation()"
API-->>Hook : "Position data"
Hook->>Utils : "haversine(prevLat, prevLon, lat, lon)"
Utils-->>Hook : "Distance (km)"
Hook->>Utils : "calculateSpeed(distance, dt)"
Utils-->>Hook : "Speed (km/h)"
Hook->>Ctx : "addSpeed(speed)"
Hook->>Ctx : "addIssPosition(position)"
Ctx-->>View : "issCurrent, issSpeedHistory, issPositions"
View-->>View : "Render map and stats"
```

**Diagram sources**
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/api/iss.js:1-9](file://src/api/iss.js#L1-L9)
- [src/utils/haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [src/store/AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)

**Section sources**
- [src/components/IssTracker.jsx:1-79](file://src/components/IssTracker.jsx#L1-L79)
- [src/hooks/useIssTracking.js:1-80](file://src/hooks/useIssTracking.js#L1-L80)
- [src/utils/haversine.js:1-32](file://src/utils/haversine.js#L1-L32)
- [src/store/AppContext.jsx:19-35](file://src/store/AppContext.jsx#L19-L35)

### Speed History Chart
Visualizes ISS speed readings over time using Recharts:
- Data source: AppContext speed history
- Rendering: Responsive line chart with tooltips
- Behavior: Smooth animations and adaptive sizing

```mermaid
flowchart TD
Start(["Render SpeedLineChart"]) --> GetData["Read issSpeedHistory from AppContext"]
GetData --> HasData{"Has data?"}
HasData --> |No| Empty["Show placeholder message"]
HasData --> |Yes| Transform["Transform to chart data {index, speed}"]
Transform --> Render["Render LineChart with ResponsiveContainer"]
Render --> End(["UI Updates"])
Empty --> End
```

**Diagram sources**
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [src/store/AppContext.jsx:29-35](file://src/store/AppContext.jsx#L29-L35)

**Section sources**
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [src/store/AppContext.jsx:29-35](file://src/store/AppContext.jsx#L29-L35)

### News Dashboard with Caching
Aggregates science news with intelligent caching:
- Data source: NewsAPI top-headlines for science category
- Caching: 15-minute localStorage TTL with timestamp validation
- UI: Searchable and sortable cards with skeleton loaders

```mermaid
flowchart TD
Init(["NewsPage Mount"]) --> LoadCache["getCachedNews()"]
LoadCache --> CacheHit{"Cache valid?"}
CacheHit --> |Yes| UseCache["Render cached news"]
CacheHit --> |No| FetchAPI["fetchNews(VITE_NEWS_API_KEY)"]
FetchAPI --> CacheResp["setCachedNews(data)"]
CacheResp --> UseCache
UseCache --> Search["Apply filters/sorts"]
Search --> Render["Render cards"]
```

**Diagram sources**
- [src/api/news.js:15-42](file://src/api/news.js#L15-L42)
- [src/api/news.js:5-13](file://src/api/news.js#L5-L13)
- [src/pages/NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [src/components/NewsCard.jsx](file://src/components/NewsCard.jsx)
- [src/components/NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [src/components/SkeletonCard.jsx](file://src/components/SkeletonCard.jsx)

**Section sources**
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/pages/NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [src/components/NewsCard.jsx](file://src/components/NewsCard.jsx)
- [src/components/NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [src/components/SkeletonCard.jsx](file://src/components/SkeletonCard.jsx)

### AI Chatbot
Provides contextual Q&A using Hugging Face:
- Data grounding: System prompt restricts answers to dashboard data
- Context injection: Current ISS and news data are embedded into prompts
- Token limits: Controlled generation parameters for concise responses
- UI: Floating chat window with open/close animation

```mermaid
sequenceDiagram
participant User as "User"
participant Chat as "Chatbot"
participant Ctx as "AppContext"
participant HF as "askHuggingFace"
User->>Chat : "Ask a question"
Chat->>Ctx : "Collect dashboard context"
Ctx-->>Chat : "ISS + news data"
Chat->>HF : "askHuggingFace(token, question, context)"
HF-->>Chat : "Answer (string)"
Chat-->>User : "Display response"
```

**Diagram sources**
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

**Section sources**
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

### Responsive Design and Theming
- Tailwind CSS 4 provides utility-first styling with dark/light variants
- Theme toggle persists in localStorage and updates CSS variables
- Animations via Framer Motion enhance UX transitions
- Icons from Lucide React ensure consistent visual language

**Section sources**
- [src/store/AppContext.jsx:6,15-17](file://src/store/AppContext.jsx#L6,L15-L17)
- [src/components/Layout.jsx](file://src/components/Layout.jsx)
- [src/components/Navbar.jsx](file://src/components/Navbar.jsx)

## Dependency Analysis
External libraries and their roles:
- React 19 + Vite 6: Application framework and build toolchain
- Tailwind CSS 4: Utility-first styling and responsive design
- React Router DOM: Client-side routing
- Axios: HTTP client for API requests
- React Leaflet + Leaflet: Interactive world map rendering
- Recharts: Data visualization library
- Lucide React: Iconography
- React Hot Toast: Non-blocking notifications
- Framer Motion: Animation library
- date-fns: Date formatting utilities

```mermaid
graph TB
REACT["React 19"]
ROUTER["React Router DOM"]
TAILWIND["Tailwind CSS 4"]
AXIOS["Axios"]
LEAFLET["React Leaflet + Leaflet"]
RECHARTS["Recharts"]
LUCIDE["Lucide React"]
TOAST["React Hot Toast"]
MOTION["Framer Motion"]
DATEFNS["date-fns"]
REACT --> ROUTER
REACT --> LEAFLET
REACT --> RECHARTS
REACT --> TOAST
REACT --> MOTION
REACT --> LUCIDE
AXIOS --> LEAFLET
AXIOS --> RECHARTS
AXIOS --> TOAST
AXIOS --> MOTION
AXIOS --> DATEFNS
```

**Diagram sources**
- [package.json:12-39](file://package.json#L12-L39)

**Section sources**
- [package.json:12-39](file://package.json#L12-L39)

## Performance Considerations
- Auto-refresh cadence: ISS updates every 15 seconds balances freshness and network usage.
- Local caching: News data cached for 15 minutes reduces API calls and improves perceived performance.
- State limits: Speed history and position buffers capped to reasonable sizes prevent memory bloat.
- Lazy rendering: Charts and map render only when visible; skeleton loaders improve perceived responsiveness.
- Network timeouts: Configured timeouts protect against slow or unresponsive upstream services.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing environment variables:
  - Ensure VITE_NEWS_API_KEY and VITE_AI_TOKEN are set in the environment.
  - Without these, news and AI features will fail with explicit errors.
- Network failures:
  - API calls use timeouts; failures surface as toast notifications.
  - Verify network connectivity and API key validity.
- Cache invalidation:
  - If cached news appears stale, wait for the 15-minute TTL or clear browser storage.
- Chatbot restrictions:
  - The AI assistant answers only from dashboard data; outside queries will return a predefined message indicating data limitations.

**Section sources**
- [README.md:68-74](file://README.md#L68-L74)
- [src/api/news.js:6-8](file://src/api/news.js#L6-L8)
- [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)
- [src/hooks/useIssTracking.js:46-48](file://src/hooks/useIssTracking.js#L46-L48)

## Conclusion
The ISS Intelligence Dashboard delivers a comprehensive, real-time view of orbital activity, astronaut presence, and science news, enriched by an AI chatbot that answers only from verified dashboard data. Its modular architecture, thoughtful caching, and responsive design make it both technically robust and user-friendly, fostering greater public understanding and engagement with space exploration.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Technology stack overview and scripts are documented in the repository’s README and package manifest.

**Section sources**
- [README.md:15-27](file://README.md#L15-L27)
- [README.md:90-96](file://README.md#L90-L96)
- [package.json:6-11](file://package.json#L6-L11)
# External API Services

<cite>
**Referenced Files in This Document**
- [README.md](file://README.md)
- [package.json](file://package.json)
- [src/api/iss.js](file://src/api/iss.js)
- [src/api/astros.js](file://src/api/astros.js)
- [src/api/news.js](file://src/api/news.js)
- [src/api/huggingface.js](file://src/api/huggingface.js)
- [src/hooks/useIssTracking.js](file://src/hooks/useIssTracking.js)
- [src/hooks/useAstros.js](file://src/hooks/useAstros.js)
- [src/hooks/useNews.js](file://src/hooks/useNews.js)
- [src/store/AppContext.jsx](file://src/store/AppContext.jsx)
- [src/chatbot/ChatWindow.jsx](file://src/chatbot/ChatWindow.jsx)
- [src/chatbot/Chatbot.jsx](file://src/chatbot/Chatbot.jsx)
- [src/chatbot/ChatMessage.jsx](file://src/chatbot/ChatMessage.jsx)
- [src/components/NewsSearch.jsx](file://src/components/NewsSearch.jsx)
- [src/data/fallback.js](file://src/data/fallback.js)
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
This document explains the external API integrations powering the ISS Intelligence Dashboard. It covers:
- Open Notify API for ISS position and astronaut data
- NewsAPI for science news aggregation
- Hugging Face Inference API for an AI chatbot assistant

It details endpoint usage, response handling, rate limiting considerations, configuration via environment variables, error handling patterns, and performance optimization tips.

## Project Structure
The integration is organized around dedicated API modules, React hooks for data fetching and caching, a central store for shared state, and UI components that render and interact with the data.

```mermaid
graph TB
subgraph "UI Layer"
CW["ChatWindow.jsx"]
CB["Chatbot.jsx"]
NS["NewsSearch.jsx"]
end
subgraph "Hooks"
H_ISS["useIssTracking.js"]
H_ASTRO["useAstros.js"]
H_NEWS["useNews.js"]
end
subgraph "Store"
AC["AppContext.jsx"]
end
subgraph "API Layer"
API_ISS["iss.js"]
API_ASTRO["astros.js"]
API_NEWS["news.js"]
API_HF["huggingface.js"]
end
subgraph "Data & Fallback"
FALL["fallback.js"]
end
subgraph "External APIs"
ON_ISS["Open Notify ISS"]
ON_ASTRO["Open Notify Astros"]
NEWS["NewsAPI"]
HF["Hugging Face Inference"]
end
CW --> API_HF
CW --> AC
H_ISS --> API_ISS
H_ISS --> AC
H_ASTRO --> API_ASTRO
H_ASTRO --> AC
H_NEWS --> API_NEWS
H_NEWS --> AC
API_ISS --> ON_ISS
API_ASTRO --> ON_ASTRO
API_NEWS --> NEWS
API_HF --> HF
API_ISS -.-> FALL
API_ASTRO -.-> FALL
API_NEWS -.-> FALL
```

**Diagram sources**
- [src/chatbot/ChatWindow.jsx:1-162](file://src/chatbot/ChatWindow.jsx#L1-L162)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)
- [src/components/NewsSearch.jsx:1-53](file://src/components/NewsSearch.jsx#L1-L53)
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/hooks/useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [src/hooks/useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146)

**Section sources**
- [README.md:15-96](file://README.md#L15-L96)
- [package.json:12-39](file://package.json#L12-L39)

## Core Components
- Open Notify ISS API integration: Fetches ISS position and calculates speed using previous positions. Includes a simulated fallback when the live API fails.
- Open Notify Astros API integration: Fetches current astronauts in space with a fallback.
- NewsAPI integration: Fetches top science news headlines with a 15-minute localStorage cache and demo fallback when the key is missing.
- Hugging Face Inference API integration: Powers a chatbot assistant that answers only from dashboard data, with strict prompt engineering and response parsing.

**Section sources**
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)

## Architecture Overview
The system follows a layered architecture:
- UI components trigger actions via hooks.
- Hooks call API modules to fetch or post data.
- API modules encapsulate HTTP requests and error handling, including fallbacks.
- The store manages shared state (ISS positions, speed history, astronaut data, news, chat messages).
- The chatbot composes a context from live dashboard data and queries the Hugging Face model.

```mermaid
sequenceDiagram
participant UI as "UI Component"
participant Hook as "React Hook"
participant API as "API Module"
participant Store as "AppContext Store"
participant Ext as "External API"
UI->>Hook : "Trigger action (fetch/refresh)"
Hook->>API : "Call API function"
API->>Ext : "HTTP request"
Ext-->>API : "Response or error"
API-->>Hook : "Data or fallback"
Hook->>Store : "Update state"
Store-->>UI : "Re-render with new data"
```

**Diagram sources**
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/hooks/useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [src/hooks/useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)

## Detailed Component Analysis

### Open Notify API: ISS Position Data
- Endpoint: http://api.open-notify.org/iss-now.json
- Purpose: Retrieve ISS current latitude and longitude.
- Request characteristics:
  - GET
  - Timeout: 8000 ms
- Response handling:
  - Parses the returned position and timestamp.
  - Calculates instantaneous speed using the previous position and Haversine distance.
- Fallback behavior:
  - On failure, returns simulated ISS position data.
- Rate limiting considerations:
  - No explicit rate limit observed in code; requests are throttled by a 15-second interval in the hook.

```mermaid
sequenceDiagram
participant Hook as "useIssTracking"
participant API as "fetchIssLocation"
participant Ext as "Open Notify ISS"
participant Util as "Haversine Utils"
participant Store as "AppContext"
Hook->>API : "fetchIssLocation()"
API->>Ext : "GET /iss-now.json"
Ext-->>API : "Position JSON"
API-->>Hook : "{ data, fallback : false }"
Hook->>Util : "Compute distance and speed"
Util-->>Hook : "Speed value"
Hook->>Store : "Update positions and speed history"
Note over API,Ext : "On error : return fallback simulation"
```

**Diagram sources**
- [src/hooks/useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [src/api/iss.js:6-14](file://src/api/iss.js#L6-L14)
- [src/utils/haversine.js](file://src/utils/haversine.js)

**Section sources**
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/data/fallback.js:8-25](file://src/data/fallback.js#L8-L25)

### Open Notify API: Astronauts in Space
- Endpoint: http://api.open-notify.org/astros.json
- Purpose: Retrieve the number of people in space and their names/crafts.
- Request characteristics:
  - GET
  - Timeout: 8000 ms
- Response handling:
  - Returns the astronaut list and counts.
- Fallback behavior:
  - On failure, returns curated demo astronaut data.

```mermaid
sequenceDiagram
participant Hook as "useAstros"
participant API as "fetchAstros"
participant Ext as "Open Notify Astros"
participant Store as "AppContext"
Hook->>API : "fetchAstros()"
API->>Ext : "GET /astros.json"
Ext-->>API : "Astronauts JSON"
API-->>Hook : "{ data, fallback : false }"
Hook->>Store : "Set astrosData"
Note over API,Ext : "On error : return fallback demo data"
```

**Diagram sources**
- [src/hooks/useAstros.js:12-42](file://src/hooks/useAstros.js#L12-L42)
- [src/api/astros.js:6-14](file://src/api/astros.js#L6-L14)
- [src/data/fallback.js:27-42](file://src/data/fallback.js#L27-L42)

**Section sources**
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/hooks/useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [src/data/fallback.js:27-42](file://src/data/fallback.js#L27-L42)

### NewsAPI: Science News Aggregation
- Base URL: https://newsapi.org/v2
- Endpoint: top-headlines
- Query parameters:
  - category=science
  - pageSize=10
  - apiKey=<VITE_NEWS_API_KEY>
- Request characteristics:
  - GET
  - Timeout: 15000 ms
- Caching:
  - 15-minute TTL localStorage cache keyed by "iss_news_cache".
  - On expiration or parse failure, cache is cleared and ignored.
- Fallback behavior:
  - If API key is missing, returns curated demo news.
  - On error, returns demo news and logs a warning.
- Pagination:
  - Single page requested per call (pageSize=10). No client-side pagination is implemented.

```mermaid
flowchart TD
Start(["Fetch News"]) --> CheckKey["Check VITE_NEWS_API_KEY"]
CheckKey --> |Missing| UseDemo["Return demo news<br/>fallback=true"]
CheckKey --> |Present| CallAPI["GET /top-headlines?category=science&pageSize=10"]
CallAPI --> APIResp{"API Success?"}
APIResp --> |Yes| Parse["Parse articles"]
APIResp --> |No| UseDemo
Parse --> Cache["Cache to localStorage<br/>TTL 15m"]
UseDemo --> Done(["Return"])
Cache --> Done
```

**Diagram sources**
- [src/api/news.js:6-20](file://src/api/news.js#L6-L20)
- [src/api/news.js:22-48](file://src/api/news.js#L22-L48)

**Section sources**
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/hooks/useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [src/data/fallback.js:44-145](file://src/data/fallback.js#L44-L145)

### Hugging Face Inference API: AI Chatbot
- Endpoint: POST https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2
- Authentication:
  - Uses Authorization: Bearer <VITE_AI_TOKEN>.
- Prompt engineering:
  - System prompt constrains assistant to only answer using provided dashboard data.
  - Context is built from ISS position/speed, astronaut data, and recent news titles.
- Request characteristics:
  - POST with JSON body containing inputs and parameters.
  - Parameters include max_new_tokens and temperature.
  - Timeout: 30000 ms.
- Response processing:
  - Extracts generated_text from the first result.
  - Strips a leading "Assistant:" prefix if present.
  - Throws on unexpected response format.

```mermaid
sequenceDiagram
participant UI as "ChatWindow"
participant HF as "askHuggingFace"
participant HF_API as "Hugging Face API"
participant Store as "AppContext"
UI->>HF : "askHuggingFace(token, question, context)"
HF->>HF_API : "POST model endpoint with params"
HF_API-->>HF : "Generated text"
HF-->>UI : "Parsed assistant reply"
UI->>Store : "Add assistant message"
Note over HF_API : "Throws if token missing or response invalid"
```

**Diagram sources**
- [src/chatbot/ChatWindow.jsx:47-68](file://src/chatbot/ChatWindow.jsx#L47-L68)
- [src/api/huggingface.js:6-43](file://src/api/huggingface.js#L6-L43)

**Section sources**
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/chatbot/ChatWindow.jsx:1-162](file://src/chatbot/ChatWindow.jsx#L1-L162)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

## Dependency Analysis
- External libraries:
  - axios for HTTP requests across all API modules.
  - react-hot-toast for user notifications.
- Internal dependencies:
  - Hooks depend on API modules and the central store.
  - ChatWindow depends on the store to build context and persist messages.
  - Fallback data is used by API modules when live data is unavailable.

```mermaid
graph LR
AX["axios"] --> API_ISS["iss.js"]
AX --> API_ASTRO["astros.js"]
AX --> API_NEWS["news.js"]
AX --> API_HF["huggingface.js"]
H_ISS["useIssTracking.js"] --> API_ISS
H_ASTRO["useAstros.js"] --> API_ASTRO
H_NEWS["useNews.js"] --> API_NEWS
CW["ChatWindow.jsx"] --> API_HF
CW --> AC["AppContext.jsx"]
API_ISS -.-> FALL["fallback.js"]
API_ASTRO -.-> FALL
API_NEWS -.-> FALL
```

**Diagram sources**
- [package.json:14](file://package.json#L14)
- [src/api/iss.js:1](file://src/api/iss.js#L1)
- [src/api/astros.js:1](file://src/api/astros.js#L1)
- [src/api/news.js:1](file://src/api/news.js#L1)
- [src/api/huggingface.js:1](file://src/api/huggingface.js#L1)
- [src/hooks/useIssTracking.js:2](file://src/hooks/useIssTracking.js#L2)
- [src/hooks/useAstros.js:2](file://src/hooks/useAstros.js#L2)
- [src/hooks/useNews.js:2](file://src/hooks/useNews.js#L2)
- [src/chatbot/ChatWindow.jsx:5](file://src/chatbot/ChatWindow.jsx#L5)
- [src/store/AppContext.jsx](file://src/store/AppContext.jsx)
- [src/data/fallback.js:1](file://src/data/fallback.js#L1)

**Section sources**
- [package.json:12-39](file://package.json#L12-L39)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/api/astros.js:1-15](file://src/api/astros.js#L1-L15)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/hooks/useAstros.js:1-62](file://src/hooks/useAstros.js#L1-L62)
- [src/hooks/useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/chatbot/ChatWindow.jsx:1-162](file://src/chatbot/ChatWindow.jsx#L1-L162)
- [src/data/fallback.js:1-146](file://src/data/fallback.js#L1-L146)

## Performance Considerations
- Request timeouts:
  - ISS/Astros: 8 seconds
  - News: 15 seconds
  - Hugging Face: 30 seconds
- Polling intervals:
  - ISS polling: 15 seconds
- Caching:
  - News: 15-minute TTL localStorage cache to reduce network usage.
- Local fallbacks:
  - Simulated ISS positions and demo astronaut/news data prevent UI stalls.
- Token usage:
  - Hugging Face requests are rate-limited by provider quotas; avoid excessive rapid-fire queries.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Missing News API key:
  - Symptom: Demo news shown, warnings logged.
  - Action: Set VITE_NEWS_API_KEY in environment.
  - Reference: [src/api/news.js:7-10](file://src/api/news.js#L7-L10)
- Hugging Face token not configured:
  - Symptom: Error thrown indicating missing token.
  - Action: Set VITE_AI_TOKEN in environment.
  - Reference: [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)
- External API failures:
  - Symptom: Warnings logged; fallback data used.
  - Actions:
    - Verify network connectivity.
    - Retry later; consider increasing timeouts if needed.
  - References:
    - [src/api/iss.js:10-13](file://src/api/iss.js#L10-L13)
    - [src/api/astros.js:10-13](file://src/api/astros.js#L10-L13)
    - [src/api/news.js:16-19](file://src/api/news.js#L16-L19)
- Chatbot replies not appearing:
  - Symptom: Assistant typing indicator remains; no message added.
  - Actions:
    - Confirm VITE_AI_TOKEN is set.
    - Ensure context building succeeds (store data available).
    - Check console for errors.
  - References:
    - [src/chatbot/ChatWindow.jsx:55-68](file://src/chatbot/ChatWindow.jsx#L55-L68)
    - [src/api/huggingface.js:27-43](file://src/api/huggingface.js#L27-L43)
- News not refreshing:
  - Symptom: Cache prevents updates.
  - Actions:
    - Force refresh via UI controls.
    - Clear localStorage cache key "iss_news_cache" manually if stale.
  - References:
    - [src/hooks/useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
    - [src/api/news.js:22-48](file://src/api/news.js#L22-L48)

**Section sources**
- [src/api/news.js:7-19](file://src/api/news.js#L7-L19)
- [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)
- [src/api/iss.js:10-13](file://src/api/iss.js#L10-L13)
- [src/api/astros.js:10-13](file://src/api/astros.js#L10-L13)
- [src/chatbot/ChatWindow.jsx:55-68](file://src/chatbot/ChatWindow.jsx#L55-L68)
- [src/api/huggingface.js:27-43](file://src/api/huggingface.js#L27-L43)
- [src/hooks/useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [src/api/news.js:22-48](file://src/api/news.js#L22-L48)

## Conclusion
The dashboard integrates three external services with robust fallbacks and caching:
- Open Notify APIs provide real-time ISS and astronaut data with simulated fallbacks.
- NewsAPI delivers curated science news with a 15-minute cache and demo fallback.
- Hugging Face Inference powers a constrained, data-aware chatbot with strict prompt engineering and response parsing.

Environment variables manage secrets, and hooks coordinate data fetching, caching, and UI updates.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Configuration Examples and Environment Variables
- Required environment variables:
  - VITE_NEWS_API_KEY: Obtain from NewsAPI.
  - VITE_AI_TOKEN: Provided by Hugging Face.
- Setup steps:
  - Create .env from .env.example.
  - Add the variables above.
  - Start the app; Vite exposes these variables at runtime.

**Section sources**
- [README.md:37-66](file://README.md#L37-L66)

### API Endpoint Specifications and Parameters
- Open Notify ISS
  - GET http://api.open-notify.org/iss-now.json
  - No query parameters; includes position and timestamp.
- Open Notify Astros
  - GET http://api.open-notify.org/astros.json
  - No query parameters; includes number and people array.
- NewsAPI Top Headlines
  - GET https://newsapi.org/v2/top-headlines
  - Parameters: category=science, pageSize=10, apiKey=<VITE_NEWS_API_KEY>
- Hugging Face Inference
  - POST https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2
  - Body: inputs (prompt), parameters (max_new_tokens, temperature)
  - Headers: Authorization: Bearer <VITE_AI_TOKEN>, Content-Type: application/json

**Section sources**
- [src/api/iss.js:4](file://src/api/iss.js#L4)
- [src/api/astros.js:4](file://src/api/astros.js#L4)
- [src/api/news.js:13](file://src/api/news.js#L13)
- [src/api/huggingface.js:3-5](file://src/api/huggingface.js#L3-L5)

### Rate Limiting and Timeouts
- Open Notify:
  - No explicit rate limits observed in code; polling interval is 15 seconds.
- NewsAPI:
  - Single-page fetch per call; cache reduces frequency.
- Hugging Face:
  - No explicit rate limit enforced in code; timeout is 30 seconds.

**Section sources**
- [src/hooks/useIssTracking.js:63](file://src/hooks/useIssTracking.js#L63)
- [src/api/iss.js:8](file://src/api/iss.js#L8)
- [src/api/astros.js:8](file://src/api/astros.js#L8)
- [src/api/news.js:14](file://src/api/news.js#L14)
- [src/api/huggingface.js:23](file://src/api/huggingface.js#L23)

### Error Handling Patterns
- Try/catch blocks wrap external requests.
- On error, a fallback response is returned and a warning is logged.
- UI notifications inform users when fallbacks are used.

**Section sources**
- [src/api/iss.js:10-13](file://src/api/iss.js#L10-L13)
- [src/api/astros.js:10-13](file://src/api/astros.js#L10-L13)
- [src/api/news.js:16-19](file://src/api/news.js#L16-L19)
- [src/hooks/useIssTracking.js:53-56](file://src/hooks/useIssTracking.js#L53-L56)
- [src/hooks/useAstros.js:28-33](file://src/hooks/useAstros.js#L28-L33)
- [src/hooks/useNews.js:37-40](file://src/hooks/useNews.js#L37-L40)
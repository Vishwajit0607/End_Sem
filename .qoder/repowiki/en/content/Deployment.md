# Deployment

<cite>
**Referenced Files in This Document**
- [README.md](file://README.md)
- [package.json](file://package.json)
- [vercel.json](file://vercel.json)
- [vite.config.js](file://vite.config.js)
- [src/main.jsx](file://src/main.jsx)
- [src/App.jsx](file://src/App.jsx)
- [src/hooks/useNews.js](file://src/hooks/useNews.js)
- [src/api/news.js](file://src/api/news.js)
- [src/api/huggingface.js](file://src/api/huggingface.js)
- [src/hooks/useIssTracking.js](file://src/hooks/useIssTracking.js)
- [src/api/iss.js](file://src/api/iss.js)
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
This document provides comprehensive deployment guidance for the ISS Intelligence Dashboard focused on Vercel. It covers repository setup, environment variable configuration, automated build processes, build optimization, static asset handling, performance considerations, CI/CD integration, rollback procedures, and monitoring. The guide is designed for both technical and non-technical audiences to enable reliable, repeatable deployments.

## Project Structure
The project is a React application built with Vite. It uses client-side routing via React Router DOM and integrates third-party APIs for ISS tracking, astronaut data, news, and an AI assistant. Static assets are served from the build output, and a single-page application (SPA) rewrite ensures deep links resolve to the entry HTML.

```mermaid
graph TB
A["Vercel Platform"] --> B["Build Step<br/>runs 'npm run build'"]
B --> C["Vite Build Output<br/>static assets"]
C --> D["SPA Rewrites<br/>vercel.json"}
D --> E["Client-Side Routing<br/>React Router DOM"}
```

**Diagram sources**
- [vercel.json:1-6](file://vercel.json#L1-L6)
- [package.json:6-11](file://package.json#L6-L11)

**Section sources**
- [README.md:56-67](file://README.md#L56-L67)
- [vercel.json:1-6](file://vercel.json#L1-L6)
- [package.json:6-11](file://package.json#L6-L11)

## Core Components
- Build and bundling: Vite config enables React and Tailwind plugins; production builds generate optimized static assets.
- SPA routing: A single-page application with client-side routes; Vercel rewrites ensure all routes serve the entry HTML.
- Environment variables: Client-side variables prefixed with VITE are injected at build time and exposed via import.meta.env.
- API integrations: External services for ISS tracking, astronaut data, news, and AI assistant; each module handles fallbacks and timeouts.

**Section sources**
- [vite.config.js:1-9](file://vite.config.js#L1-L9)
- [vercel.json:1-6](file://vercel.json#L1-L6)
- [src/hooks/useNews.js:6](file://src/hooks/useNews.js#L6)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)

## Architecture Overview
The deployment architecture centers on Vercel’s automated build pipeline and SPA routing. The build script compiles the React application, and Vercel serves the static output with SPA rewrites to support client-side navigation.

```mermaid
graph TB
subgraph "Source"
S1["Git Repository"]
S2[".env (locally)"]
end
subgraph "Vercel"
V1["Environment Variables<br/>VITE_NEWS_API_KEY, VITE_AI_TOKEN"]
V2["Build Hook<br/>npm run build"]
V3["Static Assets"]
V4["Rewrite Rules<br/>vercel.json"}
end
subgraph "Runtime"
R1["React App<br/>SPA"]
R2["Client-Side Routes"]
end
S1 --> V2
S2 -. "Local only" .-> V1
V2 --> V3
V3 --> V4
V4 --> R1
R1 --> R2
```

**Diagram sources**
- [README.md:56-67](file://README.md#L56-L67)
- [README.md:68-74](file://README.md#L68-L74)
- [vercel.json:1-6](file://vercel.json#L1-L6)
- [package.json:6-11](file://package.json#L6-L11)

## Detailed Component Analysis

### Vercel Build and Rewrite Configuration
- Build command: The project relies on the standard Vite build script. Vercel executes the build automatically after repository import.
- SPA rewrites: A single rewrite rule forwards all routes to the entry HTML so client-side routing works correctly.
- Static output: Vercel serves the static build artifacts produced by the build command.

```mermaid
flowchart TD
Start(["Vercel receives push"]) --> Detect["Detect package.json scripts"]
Detect --> Build["Run 'npm run build'"]
Build --> Output["Produce static assets"]
Output --> Rewrites["Apply vercel.json rewrites"}
Rewrites --> Serve["Serve SPA with client-side routing"}
Serve --> End(["Live site"])
```

**Diagram sources**
- [package.json:6-11](file://package.json#L6-L11)
- [vercel.json:1-6](file://vercel.json#L1-L6)

**Section sources**
- [README.md:56-67](file://README.md#L56-L67)
- [vercel.json:1-6](file://vercel.json#L1-L6)
- [package.json:6-11](file://package.json#L6-L11)

### Environment Variables and Secrets Management
- Client-side variables: Vercel injects VITE_* variables into the client bundle at build time. These are visible in the browser and should not contain secrets intended to remain private.
- Required variables:
  - VITE_NEWS_API_KEY: Used by the news module to call the NewsAPI endpoint.
  - VITE_AI_TOKEN: Used by the Hugging Face integration to authorize requests.
- Local vs. remote: The repository does not commit .env files; secrets are managed in Vercel project settings. Locally, developers copy .env.example to .env and manage variables during development.

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant Vercel as "Vercel Build"
participant App as "Built App"
participant News as "News API"
participant HF as "Hugging Face API"
Dev->>Vercel : Configure VITE_NEWS_API_KEY and VITE_AI_TOKEN
Vercel->>Vercel : Inject variables at build time
Vercel-->>App : Serve static app with injected variables
App->>News : Fetch news using VITE_NEWS_API_KEY
App->>HF : Query model using VITE_AI_TOKEN
News-->>App : Articles or demo fallback
HF-->>App : Generated response or error
```

**Diagram sources**
- [README.md:62-67](file://README.md#L62-L67)
- [README.md:68-74](file://README.md#L68-L74)
- [src/hooks/useNews.js:6](file://src/hooks/useNews.js#L6)
- [src/api/news.js:12-20](file://src/api/news.js#L12-L20)
- [src/api/huggingface.js:6-25](file://src/api/huggingface.js#L6-L25)

**Section sources**
- [README.md:37-54](file://README.md#L37-L54)
- [README.md:62-74](file://README.md#L62-L74)
- [src/hooks/useNews.js:6](file://src/hooks/useNews.js#L6)
- [src/api/news.js:7-10](file://src/api/news.js#L7-L10)
- [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)

### API Integrations and Fallback Behavior
- ISS tracking: The ISS module fetches live data with a timeout and falls back to simulated data when the API fails.
- News: The news module requires an API key; if missing, it uses demo data and warns in logs.
- AI assistant: The Hugging Face module validates the presence of a token and throws if absent; otherwise, it queries the model with a constructed prompt.

```mermaid
flowchart TD
A["useIssTracking.refresh()"] --> B["fetchIssLocation()"]
B --> C{"API success?"}
C --> |Yes| D["Parse position and compute speed"]
C --> |No| E["Use simulated position"]
D --> F["Update context and notify"]
E --> F
G["useNews.loadNews()"] --> H["fetchNews(VITE_NEWS_API_KEY)"]
H --> I{"API key present?"}
I --> |Yes| J["Call NewsAPI with timeout"]
I --> |No| K["Use demo news and warn"]
J --> L["Cache and update state"]
K --> L
```

**Diagram sources**
- [src/hooks/useIssTracking.js:23-59](file://src/hooks/useIssTracking.js#L23-L59)
- [src/api/iss.js:6-14](file://src/api/iss.js#L6-L14)
- [src/hooks/useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [src/api/news.js:6-20](file://src/api/news.js#L6-L20)

**Section sources**
- [src/hooks/useIssTracking.js:1-87](file://src/hooks/useIssTracking.js#L1-L87)
- [src/api/iss.js:1-15](file://src/api/iss.js#L1-L15)
- [src/hooks/useNews.js:1-92](file://src/hooks/useNews.js#L1-L92)
- [src/api/news.js:1-49](file://src/api/news.js#L1-L49)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)

### Domain Configuration and SSL
- Domains: Add custom domains in Vercel project settings under “Domains.” Vercel manages DNS records and SSL certificates automatically for custom domains.
- SSL: Vercel provisions and renews SSL certificates for custom domains; no manual certificate upload is required.
- HTTPS enforcement: Vercel enforces HTTPS by default for custom domains; ensure redirects are configured if needed.

[No sources needed since this section provides general guidance]

### CI/CD Pipeline Integration
- Trigger: Push to the connected Git repository triggers a new build and deploy on Vercel.
- Branch rules: Configure branch-specific environments and preview deployments in Vercel project settings.
- Rollout: Use Vercel’s traffic splitting and preview deployments to stage changes before promoting to production.

[No sources needed since this section provides general guidance]

## Dependency Analysis
The application depends on Vite for building, React for UI, and several libraries for routing, charts, maps, and HTTP requests. Third-party integrations include external APIs for ISS, astronaut, news, and AI services.

```mermaid
graph LR
Pkg["package.json"] --> Vite["Vite"]
Pkg --> React["React + React DOM"]
Pkg --> Router["React Router DOM"]
Pkg --> Axios["Axios"]
Pkg --> Charts["Recharts"]
Pkg --> Map["React Leaflet + Leaflet"]
Pkg --> UI["Tailwind CSS + Lucide React"]
Pkg --> Anim["Framer Motion + Hot Toast"]
Pkg --> Utils["date-fns"]
Vite --> Build["Build Output"]
Build --> SPA["SPA on Vercel"]
```

**Diagram sources**
- [package.json:12-37](file://package.json#L12-L37)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)

**Section sources**
- [package.json:12-37](file://package.json#L12-L37)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)

## Performance Considerations
- Build optimization: Vite’s default configuration is suitable for production. Keep dependencies minimal and avoid unnecessary polyfills.
- Asset handling: Vercel serves static assets efficiently; ensure images and fonts are appropriately sized and compressed.
- Network resilience: The application includes timeouts and fallbacks for external APIs. Keep these values reasonable to balance responsiveness and reliability.
- Caching: The news module caches results locally for a fixed TTL to reduce network usage and improve perceived performance.
- Routing: SPA rewrites ensure fast navigation without full page reloads.

**Section sources**
- [src/api/news.js:22-48](file://src/api/news.js#L22-L48)
- [src/hooks/useNews.js:16-44](file://src/hooks/useNews.js#L16-L44)
- [src/api/iss.js:8](file://src/api/iss.js#L8)
- [src/api/news.js:14](file://src/api/news.js#L14)
- [src/api/huggingface.js:23](file://src/api/huggingface.js#L23)

## Troubleshooting Guide
- Missing environment variables:
  - Symptom: News or AI features fail or show warnings.
  - Action: Verify VITE_NEWS_API_KEY and VITE_AI_TOKEN are set in Vercel project settings.
- Build failures:
  - Symptom: Vercel build log shows errors related to scripts or dependencies.
  - Action: Confirm the build command matches the project’s scripts and that all dependencies are installed.
- SPA routing issues:
  - Symptom: Refreshing a deep link returns a 404.
  - Action: Ensure vercel.json rewrite rule exists and applies to all routes.
- API timeouts or failures:
  - Symptom: ISS/Astronaut/News/AI requests fail.
  - Action: Check external service availability and adjust timeouts; confirm fallback logic is triggered.
- Preview differences:
  - Symptom: Local preview differs from deployed app.
  - Action: Validate environment variables and build output; ensure rewrites are applied.

**Section sources**
- [README.md:56-67](file://README.md#L56-L67)
- [vercel.json:1-6](file://vercel.json#L1-L6)
- [src/api/news.js:7-10](file://src/api/news.js#L7-L10)
- [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)
- [src/api/iss.js:10-14](file://src/api/iss.js#L10-L14)

## Conclusion
Deploying the ISS Intelligence Dashboard on Vercel is straightforward: connect your repository, configure environment variables, rely on the default build command, and apply SPA rewrites. The application’s fallback mechanisms and caching strategies improve resilience and performance. Use Vercel’s preview deployments and branch rules for safe, continuous delivery.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Environment Variables Reference
- VITE_NEWS_API_KEY: NewsAPI key for fetching science news.
- VITE_AI_TOKEN: Hugging Face token for AI assistant queries.

**Section sources**
- [README.md:68-74](file://README.md#L68-L74)
- [src/hooks/useNews.js:6](file://src/hooks/useNews.js#L6)
- [src/api/huggingface.js:6-9](file://src/api/huggingface.js#L6-L9)

### Build and Preview Commands
- Development: Start the local dev server.
- Production build: Generate optimized static assets.
- Preview build: Serve the production build locally for testing.

**Section sources**
- [package.json:6-11](file://package.json#L6-L11)
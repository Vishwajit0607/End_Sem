# Getting Started

<cite>
**Referenced Files in This Document**
- [package.json](file://package.json)
- [README.md](file://README.md)
- [vite.config.js](file://vite.config.js)
- [index.html](file://index.html)
- [src/main.jsx](file://src/main.jsx)
- [src/App.jsx](file://src/App.jsx)
- [src/store/AppContext.jsx](file://src/store/AppContext.jsx)
- [src/hooks/useNews.js](file://src/hooks/useNews.js)
- [src/api/news.js](file://src/api/news.js)
- [src/api/huggingface.js](file://src/api/huggingface.js)
- [src/components/Layout.jsx](file://src/components/Layout.jsx)
- [src/pages/Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [src/chatbot/Chatbot.jsx](file://src/chatbot/Chatbot.jsx)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Prerequisites](#prerequisites)
3. [Installation](#installation)
4. [Environment Configuration](#environment-configuration)
5. [Development Server](#development-server)
6. [Verification Steps](#verification-steps)
7. [Project Structure Overview](#project-structure-overview)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This guide helps you quickly set up and run the ISS Intelligence Dashboard locally. It covers prerequisites, installation, environment configuration, starting the development server, verifying your setup, understanding the project structure, and troubleshooting common issues.

## Prerequisites
- Operating system: macOS, Linux, or Windows
- Node.js: Version 18 or later recommended
- Package manager: npm (comes with Node.js)
- Text editor or IDE: Recommended for editing environment variables and code
- Web browser: Latest Chrome, Firefox, Safari, or Edge

No additional build tools are required beyond what is included in the project configuration.

**Section sources**
- [README.md:28-30](file://README.md#L28-L30)
- [package.json:12-26](file://package.json#L12-L26)

## Installation
Follow these steps to clone the repository, install dependencies, and prepare your environment.

1. Clone the repository and navigate to the project folder.
2. Install dependencies:
   - Run: `npm install`
3. Create a `.env` file from the example:
   - Run: `cp .env.example .env`
4. Add your API keys to `.env`:
   - `VITE_NEWS_API_KEY`: Get a free key from NewsAPI
   - `VITE_AI_TOKEN`: Your Hugging Face API token
5. Start the development server:
   - Run: `npm run dev`
6. Build for production:
   - Run: `npm run build`

Notes:
- The scripts section defines commands for development, building, previewing, and linting.
- Vite is configured as the bundler and dev server.

**Section sources**
- [README.md:30-54](file://README.md#L30-L54)
- [package.json:6-11](file://package.json#L6-L11)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)

## Environment Configuration
The application reads environment variables prefixed with `VITE_`. These are injected at build time by Vite and are available in client-side code via `import.meta.env`.

Required variables:
- `VITE_NEWS_API_KEY`: NewsAPI key for fetching science news
- `VITE_AI_TOKEN`: Hugging Face API token for the AI chatbot

How to configure:
- Copy the example environment file to `.env`
- Add your keys to `.env` with the exact variable names shown above
- Restart the development server after editing `.env`

Why this matters:
- The news hook reads the NewsAPI key from the environment and uses it to fetch articles.
- The Hugging Face API module checks for a token before making requests.

**Section sources**
- [README.md:42-44](file://README.md#L42-L44)
- [README.md:68-73](file://README.md#L68-L73)
- [src/hooks/useNews.js:6](file://src/hooks/useNews.js#L6)
- [src/api/news.js:10](file://src/api/news.js#L10)
- [src/api/huggingface.js:6](file://src/api/huggingface.js#L6)

## Development Server
Start the local development server using Vite.

- Command: `npm run dev`
- The server starts at http://localhost:5173 by default
- The HTML entry point renders the React app into the root element

What happens at runtime:
- The HTML file defines the root container and loads the compiled JavaScript entry.
- The React entry bootstraps the application and mounts the root component.
- The router sets up routes for the dashboard and news page.
- The layout applies theme classes and integrates notifications.

**Section sources**
- [README.md:46-49](file://README.md#L46-L49)
- [index.html:1-14](file://index.html#L1-L14)
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)

## Verification Steps
After completing installation and starting the development server, verify your setup:

1. Open your browser and go to http://localhost:5173
2. Confirm the dashboard loads without errors
3. Verify the news section attempts to load articles:
   - If the NewsAPI key is missing, the news hook will surface an error message
   - If the key is present, articles should appear and be cached in localStorage
4. Test the AI chatbot:
   - Open the chat window and ask a question related to ISS or news data
   - If the Hugging Face token is missing, the chatbot will show an appropriate error
5. Toggle the theme and confirm the layout updates accordingly

Common indicators:
- Network tab shows requests to NewsAPI and Hugging Face endpoints
- Console shows warnings or errors if environment variables are missing
- LocalStorage entries for cached news and chat messages persist across sessions

**Section sources**
- [src/hooks/useNews.js:25-44](file://src/hooks/useNews.js#L25-L44)
- [src/api/news.js:6-13](file://src/api/news.js#L6-L13)
- [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)
- [src/store/AppContext.jsx:13](file://src/store/AppContext.jsx#L13)

## Project Structure Overview
The project follows a feature-based organization under `src/`. Key areas include:

- api/: API functions for ISS, Astros, News, and Hugging Face
- components/: Shared UI components (Navbar, Layout, Cards, etc.)
- hooks/: Custom React hooks for data fetching and state
- utils/: Utility functions (formatters, Haversine calculations)
- map/: Leaflet map components for ISS tracking
- charts/: Recharts components for visualizations
- chatbot/: AI chatbot UI and behavior
- store/: Global state provider and context
- pages/: Page-level components (Dashboard, NewsPage)
- main.jsx and App.jsx: Application bootstrap and routing

High-level flow:
- The HTML root element hosts the React application.
- The App component configures routing and wraps the layout/provider.
- The Layout component manages theme and notifications.
- Pages render feature-specific components.
- Hooks coordinate data fetching and caching.
- API modules encapsulate external service integrations.

```mermaid
graph TB
HTML["index.html<br/>Root element"] --> MAIN["src/main.jsx<br/>React root"]
MAIN --> APP["src/App.jsx<br/>Router and Provider"]
APP --> LAYOUT["src/components/Layout.jsx<br/>Theme and notifications"]
APP --> DASHBOARD["src/pages/Dashboard.jsx<br/>Main dashboard"]
DASHBOARD --> TRACKER["components/IssTracker.jsx"]
DASHBOARD --> ASTROS["components/AstrosCard.jsx"]
DASHBOARD --> SPEED["charts/SpeedLineChart.jsx"]
DASHBOARD --> PIE["charts/NewsPieChart.jsx"]
LAYOUT --> NEWS_PAGE["src/pages/NewsPage.jsx"]
APP --> CHATBOT["src/chatbot/Chatbot.jsx"]
APP --> STORE["src/store/AppContext.jsx<br/>Global state"]
STORE --> HOOKS["src/hooks/useNews.js<br/>News data"]
HOOKS --> API_NEWS["src/api/news.js<br/>NewsAPI"]
CHATBOT --> API_HF["src/api/huggingface.js<br/>Hugging Face"]
```

**Diagram sources**
- [index.html:1-14](file://index.html#L1-L14)
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)

**Section sources**
- [README.md:75-88](file://README.md#L75-L88)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useNews.js:1-93](file://src/hooks/useNews.js#L1-L93)
- [src/api/news.js:1-42](file://src/api/news.js#L1-L42)
- [src/api/huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)

## Troubleshooting Guide
Common setup issues and resolutions:

- Missing environment variables:
  - Symptom: News or AI chatbot fails to load with an error indicating a missing key/token
  - Fix: Add `VITE_NEWS_API_KEY` and `VITE_AI_TOKEN` to `.env` and restart the dev server
  - Reference: News hook checks for the key; Hugging Face module checks for the token

- Network errors or timeouts:
  - Symptom: Requests to NewsAPI or Hugging Face fail
  - Fix: Verify network connectivity, API key validity, and rate limits; retry after a short delay

- Port conflicts:
  - Symptom: Dev server fails to start on the default port
  - Fix: Stop other processes using the port or configure a different port in Vite

- Browser compatibility:
  - Symptom: Unexpected behavior in older browsers
  - Fix: Use a modern browser (Chrome, Firefox, Safari, or Edge) as supported by the project

- Caching issues:
  - Symptom: Outdated news persists despite refresh
  - Fix: Clear browser localStorage or wait for the 15-minute TTL to expire

- Build errors:
  - Symptom: Errors during `npm run build`
  - Fix: Ensure all environment variables are present and correct; run `npm run lint` to identify potential issues

**Section sources**
- [src/hooks/useNews.js:25-44](file://src/hooks/useNews.js#L25-L44)
- [src/api/news.js:6-13](file://src/api/news.js#L6-L13)
- [src/api/huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)
- [README.md:56-66](file://README.md#L56-L66)

## Conclusion
You are now ready to develop and run the ISS Intelligence Dashboard locally. Use the environment variables for API keys, rely on the provided scripts for development and builds, and leverage the modular structure to explore features like ISS tracking, astronaut data, news feeds, charts, and the AI chatbot. If you encounter issues, consult the troubleshooting section and verify your environment configuration.
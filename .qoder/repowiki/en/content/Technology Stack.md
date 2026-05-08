# Technology Stack

<cite>
**Referenced Files in This Document**
- [package.json](file://package.json)
- [vite.config.js](file://vite.config.js)
- [eslint.config.js](file://eslint.config.js)
- [src/main.jsx](file://src/main.jsx)
- [src/App.jsx](file://src/App.jsx)
- [src/index.css](file://src/index.css)
- [src/store/AppContext.jsx](file://src/store/AppContext.jsx)
- [src/hooks/useAppContext.js](file://src/hooks/useAppContext.js)
- [src/hooks/useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [src/components/Layout.jsx](file://src/components/Layout.jsx)
- [src/map/IssMap.jsx](file://src/map/IssMap.jsx)
- [src/charts/SpeedLineChart.jsx](file://src/charts/SpeedLineChart.jsx)
- [src/pages/Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [src/chatbot/Chatbot.jsx](file://src/chatbot/Chatbot.jsx)
- [vercel.json](file://vercel.json)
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
This document provides comprehensive technology stack documentation for the ISS Intelligence Dashboard. It covers frontend technologies, third-party integrations, development tools, and the rationale behind each choice. The dashboard emphasizes real-time data visualization, interactive mapping, and a modern React 19 application architecture with Vite 6 for fast builds and development, TailwindCSS 4 for utility-first styling, and React Router DOM for client-side routing.

## Project Structure
The project follows a feature-based structure with clear separation of concerns:
- Application bootstrap and routing are defined in the root components
- State management is centralized via a React Context provider
- UI components are organized by feature (map, charts, chatbot)
- Styling leverages TailwindCSS 4 with custom theme tokens
- Build and linting configurations are handled by Vite and ESLint

```mermaid
graph TB
subgraph "Entry Point"
MAIN["src/main.jsx"]
APP["src/App.jsx"]
end
subgraph "Routing"
ROUTER["react-router-dom"]
LAYOUT["src/components/Layout.jsx"]
DASHBOARD["src/pages/Dashboard.jsx"]
NEWS["src/pages/NewsPage.jsx"]
end
subgraph "State Management"
CTX_PROVIDER["src/store/AppContext.jsx"]
CTX_HOOK["src/hooks/useAppContext.js"]
LOCAL_STORAGE["src/hooks/useLocalStorage.js"]
end
subgraph "UI & Styling"
STYLES["src/index.css"]
MAP["src/map/IssMap.jsx"]
CHART_SPEED["src/charts/SpeedLineChart.jsx"]
CHATBOT["src/chatbot/Chatbot.jsx"]
end
MAIN --> APP
APP --> ROUTER
APP --> CTX_PROVIDER
CTX_PROVIDER --> CTX_HOOK
CTX_HOOK --> MAP
CTX_HOOK --> CHART_SPEED
CTX_HOOK --> CHATBOT
APP --> LAYOUT
LAYOUT --> DASHBOARD
LAYOUT --> NEWS
DASHBOARD --> MAP
DASHBOARD --> CHART_SPEED
CHATBOT --> STYLES
MAP --> STYLES
CHART_SPEED --> STYLES
```

**Diagram sources**
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [src/hooks/useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)
- [src/index.css:1-113](file://src/index.css#L1-L113)

**Section sources**
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/index.css:1-113](file://src/index.css#L1-L113)

## Core Components
This section documents the foundational technologies and their roles in delivering the dashboard’s functionality.

- React 19: Provides modern hooks and concurrent features for building the UI. The app bootstraps with strict mode and renders the root component.
- Vite 6: Serves as the build tool and development server, enabling fast HMR and optimized production builds. Plugins include @vitejs/plugin-react and @tailwindcss/vite.
- TailwindCSS 4: Utility-first CSS framework with custom theme tokens and layered styles for light/dark modes and glassmorphism effects.
- React Router DOM: Manages client-side routing with BrowserRouter, Routes, and Route components for navigation between dashboard and news pages.
- Context API: Centralized state management via AppProvider supplies theme, ISS telemetry, astro data, news data, and chat messages to components.

Rationale:
- React 19 ensures modern React features and performance.
- Vite delivers rapid iteration and efficient bundling.
- TailwindCSS 4 enables consistent, themeable UI with minimal CSS overhead.
- React Router DOM simplifies SPA navigation.
- Context API reduces prop drilling and centralizes shared state.

**Section sources**
- [package.json:12-26](file://package.json#L12-L26)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

## Architecture Overview
The application architecture centers around a single-page React application with a centralized context provider and modular components. Routing is handled client-side, and state is shared across components via the Context API. Styling is applied using TailwindCSS 4 with custom theme tokens and layered utilities.

```mermaid
graph TB
CLIENT["Browser"]
VITE_DEV["Vite Dev Server<br/>Hot Module Replacement"]
REACT["React 19 Runtime"]
ROUTER["React Router DOM"]
CONTEXT["AppContext Provider"]
COMPONENTS["Feature Components<br/>Map | Charts | Chatbot"]
STYLING["TailwindCSS 4<br/>Custom Theme Tokens"]
BUILD["Vite Build Pipeline"]
CLIENT --> VITE_DEV
VITE_DEV --> REACT
REACT --> ROUTER
REACT --> CONTEXT
CONTEXT --> COMPONENTS
COMPONENTS --> STYLING
VITE_DEV -. build .-> BUILD
BUILD --> CLIENT
```

**Diagram sources**
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/index.css:1-113](file://src/index.css#L1-L113)
- [vite.config.js:1-9](file://vite.config.js#L1-L9)

## Detailed Component Analysis

### Frontend Technologies

#### React 19 with Modern Hooks and Context API
- Root rendering initializes the React application with strict mode and mounts the App component.
- App wraps the application with BrowserRouter and AppProvider to enable routing and centralized state.
- The Context API manages theme switching, ISS telemetry history, astro data, news data, and chat messages.
- A custom hook enforces context usage within provider boundaries.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Main as "src/main.jsx"
participant App as "src/App.jsx"
participant Ctx as "src/store/AppContext.jsx"
participant Hook as "src/hooks/useAppContext.js"
Browser->>Main : Load application
Main->>App : Render <App/>
App->>Ctx : Wrap children with AppProvider
Ctx-->>Hook : Expose context value
Hook-->>App : Provide theme, ISS data, news, chat
```

**Diagram sources**
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)

**Section sources**
- [src/main.jsx:1-11](file://src/main.jsx#L1-L11)
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [src/hooks/useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)

#### Vite 6 for Build Tooling and Development Server
- Vite is configured with React and TailwindCSS plugins for optimal DX and build performance.
- Scripts include dev, build, lint, and preview commands for local development and deployment preparation.

```mermaid
flowchart TD
Start(["Vite Config"]) --> Plugins["Load Plugins<br/>@vitejs/plugin-react<br/>@tailwindcss/vite"]
Plugins --> DevServer["Start Dev Server<br/>with HMR"]
Plugins --> Build["Build Production Bundle"]
DevServer --> Preview["Preview Production Build"]
```

**Diagram sources**
- [vite.config.js:1-9](file://vite.config.js#L1-L9)
- [package.json:6-11](file://package.json#L6-L11)

**Section sources**
- [vite.config.js:1-9](file://vite.config.js#L1-L9)
- [package.json:6-11](file://package.json#L6-L11)

#### TailwindCSS 4 for Utility-First Styling
- Custom theme tokens define primary, accent, and semantic colors, along with light/dark mode variants.
- Layered utilities provide glassmorphism effects, gradients, and responsive layouts.
- Dark mode is toggled via a CSS class applied to the root container.

```mermaid
flowchart TD
ThemeInit["Initialize Theme Tokens<br/>Light/Dark Variants"] --> ApplyClass["Apply 'dark' class to root"]
ApplyClass --> Utilities["Use glass, bg-page, text-gradient utilities"]
Utilities --> Components["Components inherit styles from tokens"]
```

**Diagram sources**
- [src/index.css:3-50](file://src/index.css#L3-L50)
- [src/components/Layout.jsx:9-10](file://src/components/Layout.jsx#L9-L10)

**Section sources**
- [src/index.css:1-113](file://src/index.css#L1-L113)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)

#### React Router DOM for Client-Side Routing
- BrowserRouter wraps the application to enable SPA navigation.
- Routes define paths for the dashboard and news page, with Layout wrapping routes for consistent header and theme.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Router as "React Router DOM"
participant Layout as "src/components/Layout.jsx"
participant Dashboard as "src/pages/Dashboard.jsx"
participant News as "src/pages/NewsPage.jsx"
Browser->>Router : Navigate to "/"
Router->>Layout : Render Layout
Layout->>Dashboard : Render Dashboard
Browser->>Router : Navigate to "/news"
Router->>Layout : Render Layout
Layout->>News : Render NewsPage
```

**Diagram sources**
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [src/pages/Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)

**Section sources**
- [src/App.jsx:1-23](file://src/App.jsx#L1-L23)
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)

### Third-Party Integrations

#### React Leaflet and Leaflet for Interactive Maps
- The map component integrates react-leaflet and Leaflet to render an interactive ISS tracker map.
- Custom styling and animation are applied to the ISS marker and flight path visualization.
- The map adapts to dark/light themes and updates the viewport to follow the ISS position.

```mermaid
sequenceDiagram
participant Ctx as "AppContext"
participant MapComp as "src/map/IssMap.jsx"
participant Leaflet as "Leaflet"
participant RLeaflet as "react-leaflet"
Ctx-->>MapComp : Provide current position and history
MapComp->>Leaflet : Configure tile layer and markers
MapComp->>RLeaflet : Render MapContainer, TileLayer, Marker, Polyline
MapComp->>Leaflet : Pan to current position with animation
```

**Diagram sources**
- [src/store/AppContext.jsx:19-27](file://src/store/AppContext.jsx#L19-L27)
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)

**Section sources**
- [src/map/IssMap.jsx:1-67](file://src/map/IssMap.jsx#L1-L67)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

#### Recharts for Data Visualization
- Line charts visualize ISS speed history with tooltips and responsive containers.
- Motion animations enhance chart appearance on load.
- Custom tooltip styling integrates with the theme tokens.

```mermaid
flowchart TD
CtxData["AppContext Speed History"] --> ChartData["Transform to chart data"]
ChartData --> Recharts["Recharts LineChart"]
Recharts --> Tooltip["Custom Tooltip"]
Recharts --> Motion["Framer Motion Animation"]
```

**Diagram sources**
- [src/store/AppContext.jsx:29-35](file://src/store/AppContext.jsx#L29-L35)
- [src/charts/SpeedLineChart.jsx:14-26](file://src/charts/SpeedLineChart.jsx#L14-L26)
- [src/charts/SpeedLineChart.jsx:28-82](file://src/charts/SpeedLineChart.jsx#L28-L82)

**Section sources**
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [src/store/AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)

#### Framer Motion for Animations
- Smooth entrance animations are applied to charts and the chatbot toggle button.
- AnimatePresence handles conditional rendering transitions for the chat window.

```mermaid
flowchart TD
Mount["Component Mount"] --> Motion["Framer Motion<br/>initial/animate/transitions"]
Toggle["Toggle Chat Window"] --> AnimatePresence["AnimatePresence<br/>exit animations"]
```

**Diagram sources**
- [src/charts/SpeedLineChart.jsx:37-41](file://src/charts/SpeedLineChart.jsx#L37-L41)
- [src/chatbot/Chatbot.jsx:11-13](file://src/chatbot/Chatbot.jsx#L11-L13)

**Section sources**
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)

#### React Hot Toast for Notifications
- Toast notifications are integrated into the layout with theme-aware styling.
- Positioned at the top-right corner with backdrop blur and card-like styling.

```mermaid
sequenceDiagram
participant Layout as "src/components/Layout.jsx"
participant Toast as "react-hot-toast"
Layout->>Toast : Initialize Toaster with theme options
Toast-->>Layout : Render notifications
```

**Diagram sources**
- [src/components/Layout.jsx:15-25](file://src/components/Layout.jsx#L15-L25)

**Section sources**
- [src/components/Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)

#### Lucide React for Icons
- Icons are used consistently across the UI for buttons, tooltips, and decorative elements.
- Integrated with Framer Motion for interactive states (hover/tap).

```mermaid
flowchart TD
Icon["Lucide React Icons"] --> Buttons["Action Buttons"]
Icon --> Tooltips["UI Decorative Icons"]
Icon --> Motion["Motion Interactions"]
```

**Diagram sources**
- [src/charts/SpeedLineChart.jsx:11](file://src/charts/SpeedLineChart.jsx#L11)
- [src/chatbot/Chatbot.jsx:20-22](file://src/chatbot/Chatbot.jsx#L20-L22)

**Section sources**
- [src/charts/SpeedLineChart.jsx:1-82](file://src/charts/SpeedLineChart.jsx#L1-L82)
- [src/chatbot/Chatbot.jsx:1-26](file://src/chatbot/Chatbot.jsx#L1-L26)

### Development Tools

#### ESLint Configuration
- Recommended rulesets for JavaScript, React Hooks, and React Refresh are extended.
- Global browser environment is configured for JSX support.

```mermaid
flowchart TD
ESLint["ESLint Config"] --> Recommended["JavaScript Recommended Rules"]
ESLint --> Hooks["React Hooks Recommended Rules"]
ESLint --> Refresh["React Refresh Recommended Rules"]
ESLint --> Globals["Browser Globals Enabled"]
```

**Diagram sources**
- [eslint.config.js:7-21](file://eslint.config.js#L7-L21)

**Section sources**
- [eslint.config.js:1-22](file://eslint.config.js#L1-L22)

#### CSS Processing
- TailwindCSS 4 processes CSS with custom theme tokens and layered utilities.
- Dark mode and glassmorphism utilities are defined for consistent theming.

```mermaid
flowchart TD
Tailwind["TailwindCSS 4"] --> ThemeTokens["Custom Theme Tokens"]
Tailwind --> BaseLayer["Base Layer Styles"]
Tailwind --> Utilities["Glass & Gradient Utilities"]
Utilities --> Components["Applied Across Components"]
```

**Diagram sources**
- [src/index.css:1-113](file://src/index.css#L1-L113)

**Section sources**
- [src/index.css:1-113](file://src/index.css#L1-L113)

#### Build Optimization
- Vite optimizes bundle size and enables fast HMR during development.
- The production build targets static hosting with SPA fallback rewrites.

```mermaid
flowchart TD
Vite["Vite Build"] --> Optimize["Optimize Assets & Dependencies"]
Optimize --> Output["Static Build Output"]
Output --> Deploy["Deploy to Hosting"]
```

**Diagram sources**
- [package.json:6-11](file://package.json#L6-L11)
- [vercel.json:1-6](file://vercel.json#L1-L6)

**Section sources**
- [package.json:6-11](file://package.json#L6-L11)
- [vercel.json:1-6](file://vercel.json#L1-L6)

## Dependency Analysis
The application’s dependencies are scoped to deliver a lean, focused feature set. Core runtime dependencies include React 19, React Router DOM, TailwindCSS 4, and third-party libraries for maps, charts, animations, and notifications. Development dependencies support React refresh, ESLint, and Vite tooling.

```mermaid
graph TB
subgraph "Runtime Dependencies"
REACT["react@^19"]
REACTDOM["react-dom@^19"]
ROUTER["react-router-dom@^7"]
TAILWIND["tailwindcss@^4"]
LEAFLET["@types/leaflet"]
RLEAFLET["react-leaflet"]
RECHARTS["recharts"]
MOTION["framer-motion"]
TOAST["react-hot-toast"]
ICONS["lucide-react"]
AXIOS["axios"]
DATEFNS["date-fns"]
end
subgraph "Dev Dependencies"
VITE["vite@^8"]
ESLINT["eslint@^10"]
ESLINT_PLUGINS["eslint-plugin-react-hooks<br/>eslint-plugin-react-refresh"]
TYPES["@types/react @types/react-dom"]
REACT_PLUGIN["@vitejs/plugin-react"]
TWCSS_PLUGIN["@tailwindcss/vite"]
end
```

**Diagram sources**
- [package.json:12-37](file://package.json#L12-L37)

**Section sources**
- [package.json:12-37](file://package.json#L12-L37)

## Performance Considerations
- Use React 19’s concurrent features and memoization to optimize rendering.
- Keep chart and map data arrays bounded (e.g., history limits) to prevent memory bloat.
- Prefer lazy loading for heavy components and images.
- Leverage Tailwind’s utilities to minimize custom CSS and reduce bundle size.
- Use Vite’s built-in code splitting and tree-shaking for production builds.

## Troubleshooting Guide
- Context Provider Errors: Ensure all components using the context are wrapped within AppProvider; a missing provider triggers a context error.
- Local Storage Issues: The custom hook handles errors gracefully; check browser storage permissions and quotas.
- Map Rendering: Verify Leaflet CSS is imported and tile layer URLs are accessible.
- Chart Visibility: Confirm data arrays are populated before rendering charts; handle empty states with skeleton loaders.
- Routing: SPA rewrites must be configured for hosting platforms to avoid 404s on refresh.

**Section sources**
- [src/hooks/useAppContext.js:6-8](file://src/hooks/useAppContext.js#L6-L8)
- [src/hooks/useLocalStorage.js:5-12](file://src/hooks/useLocalStorage.js#L5-L12)
- [src/map/IssMap.jsx:4](file://src/map/IssMap.jsx#L4)
- [src/charts/SpeedLineChart.jsx:48-52](file://src/charts/SpeedLineChart.jsx#L48-L52)
- [vercel.json:1-6](file://vercel.json#L1-L6)

## Conclusion
The ISS Intelligence Dashboard leverages a modern React 19 ecosystem powered by Vite 6, styled with TailwindCSS 4, and enriched with third-party libraries for maps, charts, animations, and notifications. The Context API centralizes state management, while React Router DOM enables seamless navigation. Together, these technologies deliver a responsive, themeable, and performant dashboard tailored for real-time space data visualization and interaction.
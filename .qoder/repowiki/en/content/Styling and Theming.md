# Styling and Theming

<cite>
**Referenced Files in This Document**
- [index.css](file://src/index.css)
- [main.jsx](file://src/main.jsx)
- [App.jsx](file://src/App.jsx)
- [Layout.jsx](file://src/components/Layout.jsx)
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [AstrosCard.jsx](file://src/components/AstrosCard.jsx)
- [NewsCard.jsx](file://src/components/NewsCard.jsx)
- [Dashboard.jsx](file://src/pages/Dashboard.jsx)
- [vite.config.js](file://vite.config.js)
- [package.json](file://package.json)
- [index.html](file://index.html)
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
This document explains the styling and theming architecture of the ISS Intelligence Dashboard, focusing on TailwindCSS 4 usage, CSS custom properties for themes, responsive design patterns, and component styling approaches. It covers how the light/dark theme is defined via CSS custom properties, persisted with localStorage, and toggled through React context. It also documents the CSS architecture, color schemes, typography, spacing conventions, and accessibility considerations for visual design.

## Project Structure
The styling system centers around a single global stylesheet that defines TailwindCSS 4 utilities and theme tokens, and a small set of React components that apply those styles and manage theme state.

```mermaid
graph TB
A["index.html<br/>Root container"] --> B["main.jsx<br/>Entry point"]
B --> C["App.jsx<br/>Routing and providers"]
C --> D["Layout.jsx<br/>Root layout wrapper"]
D --> E["Navbar.jsx<br/>Theme toggle UI"]
D --> F["Dashboard.jsx<br/>Page content"]
F --> G["AstrosCard.jsx<br/>Styled card"]
F --> H["NewsCard.jsx<br/>Styled card"]
I["index.css<br/>Tailwind + CSS variables"] -.-> D
I -.-> E
I -.-> G
I -.-> H
```

**Diagram sources**
- [index.html:1-14](file://index.html#L1-L14)
- [main.jsx:1-11](file://src/main.jsx#L1-L11)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)
- [index.css:1-113](file://src/index.css#L1-L113)

**Section sources**
- [index.html:1-14](file://index.html#L1-L14)
- [main.jsx:1-11](file://src/main.jsx#L1-L11)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [index.css:1-113](file://src/index.css#L1-L113)

## Core Components
- Global stylesheet defines TailwindCSS 4 directives, theme tokens, base styles, and reusable utilities.
- Theme state is managed in a React context provider and persisted in localStorage.
- Layout applies the theme class to the root element and wraps content with a themed background.
- Navigation bar renders theme toggle controls and uses CSS variables for dynamic theming.
- Components apply glassmorphism utilities and CSS variables for consistent theming.

Key implementation references:
- TailwindCSS 4 and theme tokens: [index.css:1-113](file://src/index.css#L1-L113)
- Theme provider and toggle: [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90), [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- Layout and theme application: [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- Navigation bar theme toggle: [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- Component usage of CSS variables: [AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66), [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)

**Section sources**
- [index.css:1-113](file://src/index.css#L1-L113)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)

## Architecture Overview
The theming architecture uses CSS custom properties to drive light and dark modes. The React context stores the current theme and exposes a toggle function. The Layout component applies the theme class to the root element so that the .dark selector activates dark-mode variables. Components consume the theme via CSS variables for colors, backgrounds, borders, and shadows.

```mermaid
graph TB
subgraph "React Layer"
P["AppContext.jsx<br/>Provider + toggleTheme"]
L["Layout.jsx<br/>Apply 'dark' class"]
N["Navbar.jsx<br/>Toggle button"]
end
subgraph "CSS Layer"
T["index.css<br/>CSS variables + @theme"]
U["Utilities (.glass, .glass-strong, .text-gradient, .bg-page)"]
end
P --> L
L --> N
N --> P
T --> U
L --> U
N --> U
P --> T
```

**Diagram sources**
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [index.css:1-113](file://src/index.css#L1-L113)

## Detailed Component Analysis

### TailwindCSS 4 and Utility-First Approach
- TailwindCSS 4 is integrated via the official Vite plugin and configured in the Vite config.
- The global stylesheet imports Tailwind and defines a custom @theme block with primary/accent/success/warning/danger palette tokens.
- Base layer sets HTML scroll behavior and body typography, smoothing, and font stack.
- Utilities layer defines glassmorphism effects, gradient text, and page background transitions.

Implementation references:
- Tailwind plugin registration: [vite.config.js:1-9](file://vite.config.js#L1-L9)
- Tailwind import and @theme: [index.css:1-10](file://src/index.css#L1-L10)
- Base layer styles: [index.css:12-50](file://src/index.css#L12-L50)
- Utilities layer: [index.css:52-83](file://src/index.css#L52-L83)

**Section sources**
- [vite.config.js:1-9](file://vite.config.js#L1-L9)
- [index.css:1-113](file://src/index.css#L1-L113)

### Theme Tokens and CSS Variables
- Primary and semantic color tokens are defined in @theme.
- Light mode defaults are set under :root; dark mode overrides are applied under .dark.
- CSS variables are used throughout utilities and components for dynamic theming.

Implementation references:
- Color tokens: [index.css:3-10](file://src/index.css#L3-L10)
- Light mode variables: [index.css:26-36](file://src/index.css#L26-L36)
- Dark mode variables: [index.css:39-49](file://src/index.css#L39-L49)

**Section sources**
- [index.css:3-10](file://src/index.css#L3-L10)
- [index.css:26-36](file://src/index.css#L26-L36)
- [index.css:39-49](file://src/index.css#L39-L49)

### Theme Provider and Persistence
- The provider reads the theme from localStorage with a fallback to 'dark'.
- The toggle switches between 'light' and 'dark' and persists the change.
- The Layout component applies the 'dark' class to the root element when theme is 'dark'.

Implementation references:
- Provider and toggle: [AppContext.jsx:5-17](file://src/store/AppContext.jsx#L5-L17)
- LocalStorage hook: [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- Applying theme class: [Layout.jsx:9](file://src/components/Layout.jsx#L9)

**Section sources**
- [AppContext.jsx:5-17](file://src/store/AppContext.jsx#L5-L17)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [Layout.jsx:9](file://src/components/Layout.jsx#L9)

### Navigation Bar Theming
- The navbar conditionally renders sun or moon icons based on the current theme.
- Active navigation links use the primary color with white text; inactive links use secondary text with hover effects.
- Theme toggle button uses card background and text colors from CSS variables.

Implementation references:
- Theme toggle and icons: [Navbar.jsx:53-63](file://src/components/Navbar.jsx#L53-L63)
- Active/inactive link styles: [Navbar.jsx:40-44](file://src/components/Navbar.jsx#L40-L44)
- Hover and background effects: [Navbar.jsx:55](file://src/components/Navbar.jsx#L55)

**Section sources**
- [Navbar.jsx:53-63](file://src/components/Navbar.jsx#L53-L63)
- [Navbar.jsx:40-44](file://src/components/Navbar.jsx#L40-L44)
- [Navbar.jsx:55](file://src/components/Navbar.jsx#L55)

### Component Styling with CSS Variables
- Cards use the glass utility for frosted effects and inherit text/background from variables.
- Gradient text and primary/accent colors are applied via variables and utility classes.
- Interactive states (hover, focus) consistently reference card and text variables.

Implementation references:
- Glass card usage: [AstrosCard.jsx:21](file://src/components/AstrosCard.jsx#L21)
- Gradient text: [AstrosCard.jsx:38](file://src/components/AstrosCard.jsx#L38)
- Card hover and borders: [AstrosCard.jsx:49](file://src/components/AstrosCard.jsx#L49)
- Card image and badges: [NewsCard.jsx:13-66](file://src/components/NewsCard.jsx#L13-L66)

**Section sources**
- [AstrosCard.jsx:21](file://src/components/AstrosCard.jsx#L21)
- [AstrosCard.jsx:38](file://src/components/AstrosCard.jsx#L38)
- [AstrosCard.jsx:49](file://src/components/AstrosCard.jsx#L49)
- [NewsCard.jsx:13-66](file://src/components/NewsCard.jsx#L13-L66)

### Responsive Design Patterns
- The dashboard uses Tailwind’s responsive modifiers (sm, lg) to adjust padding, grid columns, and mobile layouts.
- The main content area centers content with max widths and responsive padding.
- Navigation adapts with a mobile-friendly stacked layout and smaller touch targets.

Implementation references:
- Content container and padding: [Layout.jsx:12](file://src/components/Layout.jsx#L12)
- Grid responsiveness: [Dashboard.jsx:13-21](file://src/pages/Dashboard.jsx#L13-L21)
- Mobile navigation: [Navbar.jsx:67-87](file://src/components/Navbar.jsx#L67-L87)

**Section sources**
- [Layout.jsx:12](file://src/components/Layout.jsx#L12)
- [Dashboard.jsx:13-21](file://src/pages/Dashboard.jsx#L13-L21)
- [Navbar.jsx:67-87](file://src/components/Navbar.jsx#L67-L87)

### Accessibility Considerations
- Color contrast: CSS variables ensure sufficient contrast for text and backgrounds in both modes.
- Focus and hover states: Consistent hover effects and transitions improve usability.
- Semantic icons: Icons are accompanied by appropriate aria labels where applicable.
- Motion preferences: Components use Framer Motion with configurable easing and durations.

Implementation references:
- Accessible hover and transitions: [Navbar.jsx:40-63](file://src/components/Navbar.jsx#L40-L63)
- Motion usage: [AstrosCard.jsx:17-21](file://src/components/AstrosCard.jsx#L17-L21)

**Section sources**
- [Navbar.jsx:40-63](file://src/components/Navbar.jsx#L40-L63)
- [AstrosCard.jsx:17-21](file://src/components/AstrosCard.jsx#L17-L21)

## Dependency Analysis
The styling system depends on TailwindCSS 4 and the Vite plugin for processing. The theme system depends on React context and localStorage for persistence.

```mermaid
graph LR
V["vite.config.js<br/>Tailwind plugin"] --> R["React app"]
R --> C["AppContext.jsx<br/>Theme state"]
R --> S["index.css<br/>CSS variables + utilities"]
C --> L["Layout.jsx<br/>Applies 'dark' class"]
L --> S
N["Navbar.jsx<br/>Toggle UI"] --> C
N --> S
D["Dashboard.jsx<br/>Grid layout"] --> S
A["AstrosCard.jsx<br/>Glass cards"] --> S
W["NewsCard.jsx<br/>Cards + images"] --> S
```

**Diagram sources**
- [vite.config.js:1-9](file://vite.config.js#L1-L9)
- [AppContext.jsx:1-90](file://src/store/AppContext.jsx#L1-L90)
- [index.css:1-113](file://src/index.css#L1-L113)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-91](file://src/components/Navbar.jsx#L1-L91)
- [Dashboard.jsx:1-25](file://src/pages/Dashboard.jsx#L1-L25)
- [AstrosCard.jsx:1-66](file://src/components/AstrosCard.jsx#L1-L66)
- [NewsCard.jsx:1-66](file://src/components/NewsCard.jsx#L1-L66)

**Section sources**
- [vite.config.js:1-9](file://vite.config.js#L1-L9)
- [package.json:12-26](file://package.json#L12-L26)

## Performance Considerations
- CSS variables reduce repaint costs by centralizing theme updates.
- Glass utilities rely on backdrop-filter; ensure hardware acceleration is available on target devices.
- Keep the number of DOM nodes in charts and lists reasonable to maintain smooth animations.
- Prefer CSS transitions over JavaScript animations for simple state changes.

## Troubleshooting Guide
- Theme not applying: Verify the 'dark' class is present on the root element when theme is 'dark'. See [Layout.jsx:9](file://src/components/Layout.jsx#L9).
- Theme toggle not persisting: Confirm localStorage keys and values are readable/writable. See [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23).
- Styles not loading: Ensure Tailwind plugin is registered and Tailwind directives are imported. See [vite.config.js:7](file://vite.config.js#L7) and [index.css:1](file://src/index.css#L1).
- Scrollbar visibility: Adjust custom scrollbar colors to match theme. See [index.css:85-101](file://src/index.css#L85-L101).
- Map rendering in dark mode: Apply leaflet container radius and z-index. See [index.css:104-107](file://src/index.css#L104-L107).

**Section sources**
- [Layout.jsx:9](file://src/components/Layout.jsx#L9)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [vite.config.js:7](file://vite.config.js#L7)
- [index.css:1](file://src/index.css#L1)
- [index.css:85-101](file://src/index.css#L85-L101)
- [index.css:104-107](file://src/index.css#L104-L107)

## Conclusion
The ISS Intelligence Dashboard employs a clean, utility-first styling approach powered by TailwindCSS 4 and CSS custom properties. The theme system is centralized, persistent, and easy to extend. Components consistently use CSS variables and shared utilities to maintain visual coherence across light and dark modes, while responsive patterns ensure usability on all screen sizes.

## Appendices

### CSS Architecture Summary
- Tailwind directives and @theme tokens: [index.css:1-10](file://src/index.css#L1-L10)
- Base styles and theme variables: [index.css:12-50](file://src/index.css#L12-L50)
- Utilities (glass, gradients, page background): [index.css:52-83](file://src/index.css#L52-L83)
- Scrollbar and map fixes: [index.css:85-113](file://src/index.css#L85-L113)

**Section sources**
- [index.css:1-113](file://src/index.css#L1-L113)

### Theme Switching Sequence
```mermaid
sequenceDiagram
participant U as "User"
participant NB as "Navbar.jsx"
participant CTX as "AppContext.jsx"
participant LS as "localStorage"
participant LYT as "Layout.jsx"
participant CSS as "index.css"
U->>NB : Click theme toggle
NB->>CTX : toggleTheme()
CTX->>LS : Persist new theme
CTX-->>LYT : Provide theme value
LYT->>LYT : Apply 'dark' class if needed
LYT->>CSS : Activate .dark variables
CSS-->>NB : Update icons and colors
```

**Diagram sources**
- [Navbar.jsx:53-63](file://src/components/Navbar.jsx#L53-L63)
- [AppContext.jsx:15-17](file://src/store/AppContext.jsx#L15-L17)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [Layout.jsx:9](file://src/components/Layout.jsx#L9)
- [index.css:39-49](file://src/index.css#L39-L49)
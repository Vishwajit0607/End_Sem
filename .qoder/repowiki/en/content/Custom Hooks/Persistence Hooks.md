# Persistence Hooks

<cite>
**Referenced Files in This Document**
- [useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [App.jsx](file://src/App.jsx)
- [Layout.jsx](file://src/components/Layout.jsx)
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [NewsPage.jsx](file://src/pages/NewsPage.jsx)
- [README.md](file://README.md)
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
This document explains the useLocalStorage.js hook and how it is used across the application to persist data in the browser’s localStorage. It covers the hook’s interface, internal behavior (serialization/deserialization, initialization, updates), error handling, and practical usage patterns for user preferences, cached data, and application state. It also outlines how the hook integrates with the app’s global state provider and UI components to maintain a seamless user experience across browser sessions.

## Project Structure
The persistence-related logic centers around a small, focused hook and its integration with the global application state provider. The hook is used to persist:
- Theme preference (dark/light mode)
- Chat message history

```mermaid
graph TB
subgraph "Hooks"
H1["useLocalStorage.js"]
end
subgraph "Store"
S1["AppContext.jsx"]
S2["context.js"]
S3["useAppContext.js"]
end
subgraph "UI"
U1["App.jsx"]
U2["Layout.jsx"]
U3["Navbar.jsx"]
U4["NewsPage.jsx"]
end
H1 --> S1
S1 --> S2
S2 --> S3
U1 --> S1
U2 --> U3
U3 --> S3
U4 --> S3
```

**Diagram sources**
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-65](file://src/components/Navbar.jsx#L1-L65)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)

**Section sources**
- [README.md:1-96](file://README.md#L1-L96)
- [App.jsx:1-23](file://src/App.jsx#L1-L23)

## Core Components
- useLocalStorage(key, initialValue): A custom React hook that reads from and writes to localStorage, serializing and deserializing values via JSON. It initializes state from localStorage on mount and persists subsequent updates to storage.
- AppContext (provider): Wraps the app and exposes a shared context. It uses useLocalStorage to persist theme and chat messages.
- UI integration: Components like Layout and Navbar consume the context to reflect persisted preferences (e.g., theme) immediately after page reload.

Key behaviors:
- Initialization: On first render, the hook attempts to parse the stored value for the given key; otherwise, it falls back to the provided initial value.
- Persistence: After each state update, the hook writes the serialized value to localStorage.
- Error handling: Read/write errors are caught and logged; the hook continues with the initial/default value.

**Section sources**
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-65](file://src/components/Navbar.jsx#L1-L65)

## Architecture Overview
The persistence architecture follows a unidirectional flow:
- Components request state from the global context.
- The context uses useLocalStorage to initialize and persist values.
- Updates propagate through React state and are written to localStorage automatically.

```mermaid
sequenceDiagram
participant UI as "UI Component"
participant Ctx as "AppContext Provider"
participant Hook as "useLocalStorage"
participant LS as "localStorage"
UI->>Ctx : Request theme/chat state
Ctx->>Hook : Initialize with key and initial value
Hook->>LS : getItem(key)
LS-->>Hook : Stored JSON or null
Hook-->>Ctx : Parsed value or initial value
Ctx-->>UI : Expose state and setters
UI->>Ctx : Update state (setter)
Ctx->>Hook : setState(newValue)
Hook->>LS : setItem(key, JSON.stringify(value))
LS-->>Hook : Success or failure
Hook-->>Ctx : Updated state
Ctx-->>UI : New state reflected
```

**Diagram sources**
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)

## Detailed Component Analysis

### useLocalStorage Hook
- Purpose: Provide a React-friendly way to persist state in localStorage with automatic JSON serialization/deserialization.
- Inputs:
  - key: String identifier for the stored item.
  - initialValue: Default value used if no item exists or parsing fails.
- Outputs:
  - Array of two elements: [storedValue, setStoredValue].
- Behavior:
  - Initialization: Reads from localStorage during mount; parses JSON if present, otherwise uses initialValue.
  - Persistence: Subscribes to state changes and writes the serialized value to localStorage.
  - Error handling: Catches exceptions during read/write and logs warnings; continues with initialValue or current state.

```mermaid
flowchart TD
Start(["Mount Hook"]) --> Read["Read from localStorage by key"]
Read --> Parse{"JSON parse success?"}
Parse --> |Yes| SetState["Set parsed value to state"]
Parse --> |No| UseInit["Use initial value"]
UseInit --> SetState
SetState --> Effect["Subscribe to state changes"]
Effect --> Write["Write JSON string to localStorage"]
Write --> Done(["Ready"])
```

**Diagram sources**
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)

**Section sources**
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)

### Global State Provider (AppContext)
- Role: Centralizes application state and exposes it via a React context.
- Persistence via useLocalStorage:
  - Theme: Persisted under a specific key with a default value.
  - Chat messages: Persisted as an array with a default empty array.
- Consumers:
  - useAppContext hook enforces that consumers are wrapped by AppProvider and throws if not used correctly.

```mermaid
classDiagram
class AppProvider {
+state theme
+state chatMessages
+toggleTheme()
+addChatMessage(message)
+clearChat()
}
class useLocalStorage {
+key : string
+initialValue : any
+storedValue : any
+setStoredValue(any)
}
class AppContext {
+theme : string
+toggleTheme() : void
+chatMessages : array
+addChatMessage(message) : void
+clearChat() : void
}
AppProvider --> useLocalStorage : "uses for theme and chatMessages"
AppProvider --> AppContext : "provides via context"
```

**Diagram sources**
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [context.js:1-4](file://src/store/context.js#L1-L4)

**Section sources**
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [context.js:1-4](file://src/store/context.js#L1-L4)

### UI Integration and Usage Patterns
- Theme persistence:
  - The provider initializes theme from localStorage; the Navbar toggles the theme and reflects immediate changes in the layout.
  - The Layout applies a class based on the current theme, ensuring the UI respects persisted preference.
- Chat message persistence:
  - Chat messages are initialized from localStorage and appended to on new messages; cleared when requested.
- Other state (ISS positions, news data) remains in memory and is not persisted across sessions.

```mermaid
sequenceDiagram
participant App as "App.jsx"
participant Provider as "AppContext.jsx"
participant Hook as "useLocalStorage.js"
participant UI as "Layout/Navbar"
participant LS as "localStorage"
App->>Provider : Render with provider
Provider->>Hook : Initialize theme and chat messages
Hook->>LS : getItem(key)
LS-->>Hook : Value or null
Hook-->>Provider : Initial state
Provider-->>UI : Provide context
UI->>Provider : Toggle theme / add/clear chat
Provider->>Hook : setState(newValue)
Hook->>LS : setItem(key, JSON.stringify(value))
Hook-->>Provider : Updated state
Provider-->>UI : Re-render with new state
```

**Diagram sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-65](file://src/components/Navbar.jsx#L1-L65)

**Section sources**
- [App.jsx:1-23](file://src/App.jsx#L1-L23)
- [Layout.jsx:1-30](file://src/components/Layout.jsx#L1-L30)
- [Navbar.jsx:1-65](file://src/components/Navbar.jsx#L1-L65)
- [NewsPage.jsx:1-108](file://src/pages/NewsPage.jsx#L1-L108)

## Dependency Analysis
- Internal dependencies:
  - AppContext.jsx depends on useLocalStorage.js for persistence.
  - useAppContext.js depends on context.js for the React context object.
  - UI components depend on useAppContext.js to consume context.
- External dependency:
  - localStorage availability and quotas are managed by the browser; the hook handles errors gracefully.

```mermaid
graph LR
Hook["useLocalStorage.js"] --> Ctx["AppContext.jsx"]
Ctx --> CtxObj["context.js"]
CtxObj --> CtxHook["useAppContext.js"]
UI["UI Components"] --> CtxHook
Hook --> Browser["localStorage"]
```

**Diagram sources**
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)

**Section sources**
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)
- [useAppContext.js:1-11](file://src/hooks/useAppContext.js#L1-L11)
- [context.js:1-4](file://src/store/context.js#L1-L4)

## Performance Considerations
- Serialization cost: JSON stringify/parse occurs on mount and on every state change; keep persisted values reasonably sized to avoid blocking the UI thread.
- Storage limits: localStorage is limited per origin; excessive data can cause write failures. Monitor for errors and consider splitting large datasets into smaller keys or migrating to IndexedDB for larger payloads.
- Frequency of writes: The hook writes on every state change; batching or debouncing is unnecessary here because it aligns with React’s intended pattern of declarative state updates.

## Troubleshooting Guide
Common issues and resolutions:
- Read failures:
  - Cause: Corrupted or invalid JSON in storage for the given key.
  - Behavior: Hook logs a warning and falls back to the initial value.
  - Resolution: Clear the problematic key in browser DevTools Application tab or programmatically reset the state.
- Write failures:
  - Cause: Storage quota exceeded or private/incognito mode restrictions.
  - Behavior: Hook logs a warning but does not block rendering.
  - Resolution: Reduce persisted payload size or remove unused keys; inform users about storage limitations.
- Immediate UI mismatch:
  - Cause: UI reads context before localStorage is fully initialized.
  - Behavior: UI renders with default values until the hook finishes reading.
  - Resolution: Ensure UI gracefully handles default/fallback states; the provider initializes promptly.

Operational checks:
- Verify the key exists in localStorage under the expected key.
- Confirm the value is valid JSON if you need to inspect or edit it manually.
- Test theme switching and chat persistence across page reloads.

**Section sources**
- [useLocalStorage.js:1-24](file://src/hooks/useLocalStorage.js#L1-L24)
- [AppContext.jsx:1-95](file://src/store/AppContext.jsx#L1-L95)

## Conclusion
The useLocalStorage hook provides a simple, robust mechanism to persist small amounts of structured data in localStorage. Combined with the AppContext provider, it enables persistent user preferences (like theme) and application state (like chat history) across browser sessions. Its error-handling strategy ensures resilience against storage failures, while its straightforward interface makes it easy to integrate into components and pages. For larger or more complex datasets, consider alternative storage mechanisms or data partitioning strategies.
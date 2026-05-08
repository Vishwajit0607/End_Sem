# AI Chatbot System

<cite>
**Referenced Files in This Document**
- [App.jsx](file://src/App.jsx)
- [Layout.jsx](file://src/components/Layout.jsx)
- [Chatbot.jsx](file://src/chatbot/Chatbot.jsx)
- [ChatWindow.jsx](file://src/chatbot/ChatWindow.jsx)
- [ChatMessage.jsx](file://src/chatbot/ChatMessage.jsx)
- [huggingface.js](file://src/api/huggingface.js)
- [AppContext.jsx](file://src/store/AppContext.jsx)
- [context.js](file://src/store/context.js)
- [useAppContext.js](file://src/hooks/useAppContext.js)
- [useLocalStorage.js](file://src/hooks/useLocalStorage.js)
- [formatters.js](file://src/utils/formatters.js)
- [package.json](file://package.json)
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
This document describes the AI Chatbot System integrated with Hugging Face for conversational intelligence. The system provides contextual assistance about the International Space Station (ISS) using real-time dashboard data (ISS position, speed, astronaut counts, and news). It features a floating chat interface with animated transitions, responsive message rendering, and robust fallback mechanisms when the AI API is unavailable. The system emphasizes user experience with smooth animations, typing indicators, and persistent chat history.

## Project Structure
The chatbot system is organized around three primary layers:
- Presentation Layer: Floating chat trigger and chat window UI
- Business Logic Layer: Message handling, context building, and rule-based fallback
- Data Access Layer: Hugging Face API integration and local storage persistence

```mermaid
graph TB
subgraph "Presentation Layer"
CB["Chatbot.jsx"]
CW["ChatWindow.jsx"]
CM["ChatMessage.jsx"]
end
subgraph "Business Logic Layer"
AC["AppContext.jsx"]
UC["useAppContext.js"]
CTX["context.js"]
end
subgraph "Data Access Layer"
HF["huggingface.js"]
LS["useLocalStorage.js"]
end
subgraph "Utilities"
FMT["formatters.js"]
end
APP["App.jsx"] --> CB
CB --> CW
CW --> CM
CW --> AC
AC --> CTX
AC --> LS
CW --> HF
CW --> UC
CM --> FMT
```

**Diagram sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [Chatbot.jsx:6-25](file://src/chatbot/Chatbot.jsx#L6-L25)
- [ChatWindow.jsx:97-251](file://src/chatbot/ChatWindow.jsx#L97-L251)
- [ChatMessage.jsx:4-36](file://src/chatbot/ChatMessage.jsx#L4-L36)
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [huggingface.js:6-43](file://src/api/huggingface.js#L6-L43)
- [formatters.js:13-21](file://src/utils/formatters.js#L13-L21)

**Section sources**
- [App.jsx:8-22](file://src/App.jsx#L8-L22)
- [Chatbot.jsx:6-25](file://src/chatbot/Chatbot.jsx#L6-L25)
- [ChatWindow.jsx:97-251](file://src/chatbot/ChatWindow.jsx#L97-L251)
- [ChatMessage.jsx:4-36](file://src/chatbot/ChatMessage.jsx#L4-L36)
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [huggingface.js:6-43](file://src/api/huggingface.js#L6-L43)
- [formatters.js:13-21](file://src/utils/formatters.js#L13-L21)

## Core Components
- Chatbot: Floating trigger button that toggles the chat window visibility with animations.
- ChatWindow: Central chat container with message list, input area, clear action, and typing indicator.
- ChatMessage: Individual message renderer with role-based styling and timestamps.
- AppContext: Global state provider managing ISS telemetry, news, and chat history with persistence.
- Hugging Face API: Securely queries the Mistral model with a constructed system prompt and dashboard context.

Key capabilities:
- Context-aware responses using real-time ISS and news data
- Rule-based fallback when the AI API is unavailable
- Persistent chat history across sessions
- Smooth UI animations and responsive interactions

**Section sources**
- [Chatbot.jsx:6-25](file://src/chatbot/Chatbot.jsx#L6-L25)
- [ChatWindow.jsx:97-251](file://src/chatbot/ChatWindow.jsx#L97-L251)
- [ChatMessage.jsx:4-36](file://src/chatbot/ChatMessage.jsx#L4-L36)
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [huggingface.js:6-43](file://src/api/huggingface.js#L6-L43)

## Architecture Overview
The system follows a layered architecture:
- UI Layer: React components render the chat UI and manage user interactions.
- State Management: AppContext provides global state and persistence via localStorage.
- AI Integration: Hugging Face API receives a carefully crafted prompt combining system instructions and dashboard context.
- Utility Layer: Formatters and hooks support UI and data formatting.

```mermaid
sequenceDiagram
participant U as "User"
participant CB as "Chatbot"
participant CW as "ChatWindow"
participant AC as "AppContext"
participant HF as "Hugging Face API"
participant CM as "ChatMessage"
U->>CB : Click floating button
CB->>CW : Open chat window
U->>CW : Type message and press Enter
CW->>AC : addChatMessage(user)
CW->>CW : Show typing indicator
alt HF Token present
CW->>HF : askHuggingFace(token, question, context)
HF-->>CW : AI response
else No HF Token
CW->>CW : getRuleBasedAnswer()
end
CW->>AC : addChatMessage(assistant)
AC-->>CM : Render messages
CM-->>U : Display response
```

**Diagram sources**
- [Chatbot.jsx:15-22](file://src/chatbot/Chatbot.jsx#L15-L22)
- [ChatWindow.jsx:112-152](file://src/chatbot/ChatWindow.jsx#L112-L152)
- [AppContext.jsx:38-44](file://src/store/AppContext.jsx#L38-L44)
- [huggingface.js:6-43](file://src/api/huggingface.js#L6-L43)
- [ChatMessage.jsx:4-36](file://src/chatbot/ChatMessage.jsx#L4-L36)

## Detailed Component Analysis

### Chatbot Component
Responsibilities:
- Toggles visibility of the chat window
- Provides animated open/close transitions using Framer Motion
- Uses Lucide icons for visual cues

User interaction patterns:
- Hover and tap animations for the floating button
- Toggle behavior with icon change based on open state

Accessibility and UX:
- Fixed positioning ensures consistent placement
- Z-index prevents overlap with page content

**Section sources**
- [Chatbot.jsx:6-25](file://src/chatbot/Chatbot.jsx#L6-L25)

### ChatWindow Component
Responsibilities:
- Manages message lifecycle: send, render, and clear
- Builds context from dashboard data for AI prompts
- Implements rule-based fallback for common queries
- Handles keyboard shortcuts and typing indicators
- Integrates toast notifications for user feedback

Context building:
- Constructs a structured context string from ISS position, speed, astronaut count, and news headlines
- Ensures graceful handling when data is unavailable

Rule-based answers:
- Covers ISS position, speed, tracked positions, astronaut presence, and news summaries
- Provides help and greeting responses for common user intents

AI integration:
- Validates token presence and throws descriptive errors
- Sends a composed prompt to the Hugging Face model with constrained parameters
- Parses model output to extract assistant responses

Error handling:
- Catches AI API failures and switches to local mode
- Displays fallback responses and informs the user
- General try/catch blocks ensure UI stability

Persistence:
- Uses AppContext to persist chat history via localStorage
- Limits message history to prevent excessive memory usage

**Section sources**
- [ChatWindow.jsx:97-251](file://src/chatbot/ChatWindow.jsx#L97-L251)
- [huggingface.js:6-43](file://src/api/huggingface.js#L6-L43)
- [AppContext.jsx:38-48](file://src/store/AppContext.jsx#L38-L48)

### ChatMessage Component
Responsibilities:
- Renders individual messages with role-based styling
- Displays timestamps using a formatter utility
- Supports user and assistant roles with distinct visuals

Formatting:
- Uses a formatter to convert ISO timestamps to readable time strings
- Applies responsive width and rounded corners for readability

**Section sources**
- [ChatMessage.jsx:4-36](file://src/chatbot/ChatMessage.jsx#L4-L36)
- [formatters.js:13-21](file://src/utils/formatters.js#L13-L21)

### AppContext Provider
Responsibilities:
- Centralizes global state for ISS telemetry, news, and chat messages
- Persists chat history to localStorage with a custom hook
- Exposes actions to update state and manage chat history

State management:
- Tracks ISS current position, speed history, and tracked positions
- Stores astronaut and news datasets
- Maintains chat messages with timestamps and bounds the list length

Persistence:
- Uses a custom localStorage hook to synchronize state across browser sessions
- Handles serialization/deserialization safely

**Section sources**
- [AppContext.jsx:5-92](file://src/store/AppContext.jsx#L5-L92)
- [useLocalStorage.js:3-23](file://src/hooks/useLocalStorage.js#L3-L23)
- [context.js:1-4](file://src/store/context.js#L1-L4)
- [useAppContext.js:4-10](file://src/hooks/useAppContext.js#L4-L10)

### Hugging Face API Integration
Responsibilities:
- Validates token presence before making requests
- Composes a system prompt and dashboard context into a single prompt
- Calls the Mistral model endpoint with constrained generation parameters
- Parses the model response to extract assistant replies

Prompt engineering:
- System prompt restricts model to only use provided dashboard data
- Clear instruction to respond with a specific marker for assistant replies
- Dashboard context includes ISS position, speed, astronaut count, and news headlines

Response processing:
- Extracts assistant text after a specific delimiter
- Handles both array and string response formats
- Throws descriptive errors for unexpected formats

Timeout and safety:
- Sets a 30-second timeout to prevent hanging requests
- Validates token presence early to fail fast

**Section sources**
- [huggingface.js:6-43](file://src/api/huggingface.js#L6-L43)

### Utility Functions
- Timestamp formatting: Converts ISO timestamps to readable time strings
- Coordinate formatting: Converts numeric coordinates to degrees with direction
- Speed formatting: Rounds speeds to one decimal place

**Section sources**
- [formatters.js:13-21](file://src/utils/formatters.js#L13-L21)
- [formatters.js:23-32](file://src/utils/formatters.js#L23-L32)

## Dependency Analysis
External libraries and their roles:
- axios: HTTP client for Hugging Face API requests
- framer-motion: Animation library for smooth UI transitions
- lucide-react: Icons for UI affordances
- react-hot-toast: Toast notifications for user feedback
- date-fns: Date/time formatting utilities
- react-router-dom: Routing for the application shell

Internal dependencies:
- AppContext provides state to ChatWindow and ChatMessage
- useAppContext enforces context usage within AppProvider
- useLocalStorage persists chat history across sessions

```mermaid
graph LR
AX["axios"] --> HF["huggingface.js"]
FM["framer-motion"] --> CB["Chatbot.jsx"]
FM --> CW["ChatWindow.jsx"]
LR["lucide-react"] --> CB
LR --> CW
LR --> CM["ChatMessage.jsx"]
RHT["react-hot-toast"] --> CW
DF["date-fns"] --> FMT["formatters.js"]
RRD["react-router-dom"] --> APP["App.jsx"]
AC["AppContext.jsx"] --> CW
AC --> CM
UC["useAppContext.js"] --> CW
LS["useLocalStorage.js"] --> AC
```

**Diagram sources**
- [package.json:12-26](file://package.json#L12-L26)
- [huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [Chatbot.jsx:3-4](file://src/chatbot/Chatbot.jsx#L3-L4)
- [ChatWindow.jsx:3-7](file://src/chatbot/ChatWindow.jsx#L3-L7)
- [ChatMessage.jsx:1-2](file://src/chatbot/ChatMessage.jsx#L1-L2)
- [AppContext.jsx:1-3](file://src/store/AppContext.jsx#L1-L3)
- [useAppContext.js:1-2](file://src/hooks/useAppContext.js#L1-L2)
- [useLocalStorage.js:1-2](file://src/hooks/useLocalStorage.js#L1-L2)
- [formatters.js:1-2](file://src/utils/formatters.js#L1-L2)
- [App.jsx:1-6](file://src/App.jsx#L1-L6)

**Section sources**
- [package.json:12-26](file://package.json#L12-L26)
- [huggingface.js:1-44](file://src/api/huggingface.js#L1-L44)
- [ChatWindow.jsx:3-7](file://src/chatbot/ChatWindow.jsx#L3-L7)
- [AppContext.jsx:1-3](file://src/store/AppContext.jsx#L1-L3)
- [useAppContext.js:1-2](file://src/hooks/useAppContext.js#L1-L2)
- [useLocalStorage.js:1-2](file://src/hooks/useLocalStorage.js#L1-L2)
- [formatters.js:1-2](file://src/utils/formatters.js#L1-L2)
- [App.jsx:1-6](file://src/App.jsx#L1-L6)

## Performance Considerations
- Message history limits: Chat history is capped to prevent memory bloat and ensure responsive UI updates.
- Typing indicator delay: A small delay before showing the typing indicator improves perceived responsiveness.
- Prompt construction: Context is built efficiently from available dashboard data to minimize overhead.
- API timeouts: Requests to the AI service include a timeout to prevent long hangs.
- Animations: Framer Motion animations are lightweight and only applied to interactive elements.

## Troubleshooting Guide
Common issues and resolutions:
- AI API token missing: The system validates the token and throws a descriptive error. Configure the token to enable AI responses.
- AI API failure: On error, the system falls back to rule-based answers and switches to local mode with a user notification.
- Chat clearing: Use the clear button to reset the conversation; confirm with a toast notification.
- Persistence: Chat history is stored in localStorage; if cleared, it will be restored on next load.

Error handling patterns:
- Token validation occurs before making API calls.
- Try/catch blocks wrap AI interactions to ensure UI stability.
- Rule-based fallback provides meaningful responses when data is insufficient.

**Section sources**
- [huggingface.js:7-9](file://src/api/huggingface.js#L7-L9)
- [ChatWindow.jsx:136-141](file://src/chatbot/ChatWindow.jsx#L136-L141)
- [ChatWindow.jsx:143-149](file://src/chatbot/ChatWindow.jsx#L143-L149)
- [AppContext.jsx:46-48](file://src/store/AppContext.jsx#L46-L48)

## Conclusion
The AI Chatbot System delivers a seamless conversational experience by combining real-time ISS and news data with a robust AI backend. Its layered architecture ensures maintainability, while rule-based fallbacks and persistence enhance reliability and user satisfaction. The system’s thoughtful UI animations and responsive interactions contribute to a polished user experience.

## Appendices

### Message Formatting and Prompt Engineering
- System prompt constrains the model to use only provided dashboard data and clearly indicates when it cannot answer.
- Dashboard context includes ISS position, speed, astronaut count, and recent news headlines.
- Assistant responses are extracted by locating a specific delimiter in the model output.

**Section sources**
- [huggingface.js:11-13](file://src/api/huggingface.js#L11-L13)
- [ChatWindow.jsx:11-31](file://src/chatbot/ChatWindow.jsx#L11-L31)
- [huggingface.js:29-36](file://src/api/huggingface.js#L29-L36)

### User Experience Optimization
- Floating chat trigger with hover/tap animations
- Smooth scrolling to latest messages
- Typing indicators during AI processing
- Toast notifications for user actions
- Responsive message bubbles with role-based styling

**Section sources**
- [Chatbot.jsx:15-22](file://src/chatbot/Chatbot.jsx#L15-L22)
- [ChatWindow.jsx:104-110](file://src/chatbot/ChatWindow.jsx#L104-L110)
- [ChatWindow.jsx:212-225](file://src/chatbot/ChatWindow.jsx#L212-L225)
- [Layout.jsx:15-25](file://src/components/Layout.jsx#L15-L25)
- [ChatMessage.jsx:8-35](file://src/chatbot/ChatMessage.jsx#L8-L35)
import { useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { AppContext } from './context';

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('iss_theme', 'dark');
  const [issPositions, setIssPositions] = useState([]);
  const [issSpeedHistory, setIssSpeedHistory] = useState([]);
  const [issCurrent, setIssCurrent] = useState(null);
  const [issLastUpdated, setIssLastUpdated] = useState(null);
  const [astrosData, setAstrosData] = useState(null);
  const [newsData, setNewsData] = useState([]);
  const [selectedNewsSource, setSelectedNewsSource] = useState(null);
  const [chatMessages, setChatMessages] = useLocalStorage('iss_chat_messages', []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, [setTheme]);

  const addIssPosition = useCallback((position) => {
    setIssCurrent(position);
    setIssLastUpdated(new Date());
    setIssPositions((prev) => {
      const updated = [...prev, position];
      if (updated.length > 15) updated.shift();
      return updated;
    });
  }, []);

  const addSpeed = useCallback((speed) => {
    setIssSpeedHistory((prev) => {
      const updated = [...prev, { time: new Date().toISOString(), speed }];
      if (updated.length > 30) updated.shift();
      return updated;
    });
  }, []);

  const addChatMessage = useCallback((message) => {
    setChatMessages((prev) => {
      const updated = [...prev, { ...message, timestamp: new Date().toISOString() }];
      if (updated.length > 30) updated.shift();
      return updated;
    });
  }, [setChatMessages]);

  const clearChat = useCallback(() => {
    setChatMessages([]);
  }, [setChatMessages]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      issCurrent,
      issPositions,
      issSpeedHistory,
      issLastUpdated,
      addIssPosition,
      addSpeed,
      astrosData,
      setAstrosData,
      newsData,
      setNewsData,
      selectedNewsSource,
      setSelectedNewsSource,
      chatMessages,
      addChatMessage,
      clearChat,
    }),
    [
      theme,
      toggleTheme,
      issCurrent,
      issPositions,
      issSpeedHistory,
      issLastUpdated,
      addIssPosition,
      addSpeed,
      astrosData,
      setAstrosData,
      newsData,
      setNewsData,
      selectedNewsSource,
      setSelectedNewsSource,
      chatMessages,
      addChatMessage,
      clearChat,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}



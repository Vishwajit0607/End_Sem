import { useState, useRef, useEffect } from 'react';
import { Send, X, Trash2, Bot, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '../hooks/useAppContext';
import { askHuggingFace } from '../api/huggingface';
import ChatMessage from './ChatMessage';
import toast from 'react-hot-toast';

const HF_TOKEN = import.meta.env.VITE_AI_TOKEN;

function buildContext(ctx) {
  const { issCurrent, issSpeedHistory, astrosData, newsData } = ctx;
  const parts = [];

  if (issCurrent) {
    const speed = issSpeedHistory.length > 0 ? issSpeedHistory[issSpeedHistory.length - 1].speed : 0;
    parts.push(`ISS Current Position: Latitude ${issCurrent.lat.toFixed(4)}, Longitude ${issCurrent.lon.toFixed(4)}`);
    parts.push(`ISS Current Speed: ${speed.toFixed(1)} km/h`);
  }

  if (astrosData?.people?.length) {
    parts.push(`People in Space: ${astrosData.number}`);
    parts.push(`Astronauts: ${astrosData.people.map((p) => p.name).join(', ')}`);
  }

  if (newsData?.length) {
    parts.push(`Latest News Headlines: ${newsData.slice(0, 5).map((n) => n.title).join('; ')}`);
  }

  return parts.join('.\n') || 'No dashboard data available yet.';
}

function getRuleBasedAnswer(question, ctx) {
  const q = question.toLowerCase();
  const { issCurrent, issSpeedHistory, issPositions, astrosData, newsData } = ctx;

  // ISS position questions
  if (q.includes('latitude') || q.includes('lat')) {
    if (issCurrent) return `The ISS is currently at latitude ${issCurrent.lat.toFixed(4)}.`;
    return 'ISS position data is not available yet.';
  }
  if (q.includes('longitude') || q.includes('lon')) {
    if (issCurrent) return `The ISS is currently at longitude ${issCurrent.lon.toFixed(4)}.`;
    return 'ISS position data is not available yet.';
  }
  if (q.includes('position') || q.includes('location') || q.includes('where')) {
    if (issCurrent) {
      return `The ISS is currently at latitude ${issCurrent.lat.toFixed(4)} and longitude ${issCurrent.lon.toFixed(4)}.`;
    }
    return 'ISS position data is not available yet.';
  }

  // Speed questions
  if (q.includes('speed') || q.includes('fast') || q.includes('velocity') || q.includes('km/h')) {
    const speed = issSpeedHistory.length > 0 ? issSpeedHistory[issSpeedHistory.length - 1].speed : 0;
    return `The ISS is traveling at approximately ${speed.toFixed(1)} km/h.`;
  }

  // Tracked positions
  if (q.includes('tracked') || q.includes('positions') || q.includes('how many') || q.includes('count')) {
    if (q.includes('iss')) {
      return `We have tracked ${issPositions.length} ISS positions so far.`;
    }
  }

  // Astronaut questions
  if (q.includes('astronaut') || q.includes('people in space') || q.includes('humans') || q.includes('crew')) {
    if (astrosData?.people?.length) {
      return `There are currently ${astrosData.number} people in space: ${astrosData.people.map((p) => p.name).join(', ')}.`;
    }
    return 'Astronaut data is not available yet.';
  }

  // News questions
  if (q.includes('news') || q.includes('article') || q.includes('headline') || q.includes('story')) {
    if (newsData?.length) {
      const titles = newsData.slice(0, 3).map((n) => `"${n.title}" (${n.source?.name || 'Unknown'})`).join(', ');
      return `Here are some recent news headlines: ${titles}. We have ${newsData.length} articles in total.`;
    }
    return 'No news articles are available yet.';
  }

  // Greeting
  if (q.match(/^(hi|hello|hey|greetings)/)) {
    return 'Hello! I am the ISS Intelligence Assistant. I can tell you about the ISS position, speed, astronauts in space, and latest news. What would you like to know?';
  }

  // Help
  if (q.includes('help') || q.includes('what can you do') || q.includes('capabilities')) {
    return 'I can answer questions about:\n- ISS current position (latitude/longitude)\n- ISS speed\n- Number of tracked positions\n- People currently in space\n- Latest news articles\n\nAsk me anything about these topics!';
  }

  // Default fallback
  return 'I can only answer using the current ISS and news dashboard data.';
}

export default function ChatWindow({ onClose }) {
  const { issCurrent, issSpeedHistory, issPositions, astrosData, newsData, chatMessages, addChatMessage, clearChat } = useAppContext();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [usingLocalMode, setUsingLocalMode] = useState(!HF_TOKEN);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input.trim() };
    addChatMessage(userMessage);
    setInput('');
    setIsTyping(true);

    // Small delay to show typing indicator
    await new Promise((r) => setTimeout(r, 600));

    try {
      const ctx = { issCurrent, issSpeedHistory, issPositions, astrosData, newsData };

      if (usingLocalMode || !HF_TOKEN) {
        // Rule-based local mode
        const reply = getRuleBasedAnswer(userMessage.content, ctx);
        addChatMessage({ role: 'assistant', content: reply });
      } else {
        // Try Hugging Face API first
        const context = buildContext(ctx);
        try {
          const reply = await askHuggingFace(HF_TOKEN, userMessage.content, context);
          addChatMessage({ role: 'assistant', content: reply });
        } catch (hfErr) {
          console.warn('HF API failed, falling back to rule-based:', hfErr.message);
          setUsingLocalMode(true);
          const reply = getRuleBasedAnswer(userMessage.content, ctx);
          addChatMessage({ role: 'assistant', content: reply + '\n\n(Switched to local mode due to API error)' });
        }
      }
    } catch (err) {
      console.error('Chatbot error:', err);
      addChatMessage({
        role: 'assistant',
        content: 'I can only answer using the current ISS and news dashboard data.',
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    clearChat();
    toast.success('Chat cleared');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="glass-strong w-80 sm:w-96 h-[28rem] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-[var(--color-accent)]" />
          <span className="font-semibold text-[var(--text-primary)] text-sm">ISS Assistant</span>
          {usingLocalMode && (
            <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-400/10 text-amber-400 text-[10px]" title="Running in local rule-based mode">
              <Cpu className="w-3 h-3" />
              Local
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleClear}
            className="p-1.5 rounded-lg hover:bg-[var(--card-bg)] transition-colors"
            title="Clear chat"
          >
            <Trash2 className="w-4 h-4 text-[var(--text-muted)]" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[var(--card-bg)] transition-colors"
          >
            <X className="w-4 h-4 text-[var(--text-muted)]" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatMessages.length === 0 && (
          <div className="text-center text-[var(--text-muted)] text-sm py-8">
            Ask me about ISS position, speed, astronauts, or news!
          </div>
        )}
        {chatMessages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--color-accent)] flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="glass px-4 py-2.5 rounded-2xl rounded-bl-md">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-[var(--text-muted)] animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-[var(--text-muted)] animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-[var(--text-muted)] animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-[var(--border-color)]">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about ISS data..."
            className="flex-1 px-3 py-2 rounded-lg bg-[var(--bg-gradient-from)] border border-[var(--border-color)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50 text-sm"
          />
          <button
            onClick={handleSend}
            disabled={isTyping || !input.trim()}
            className="p-2 rounded-lg bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] transition-colors disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

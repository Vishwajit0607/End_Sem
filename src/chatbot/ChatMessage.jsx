import { Bot, User } from 'lucide-react';
import { formatTime } from '../utils/formatters';

export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isUser ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-accent)]'
        }`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <Bot className="w-4 h-4 text-white" />
        )}
      </div>
      <div
        className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
          isUser
            ? 'bg-[var(--color-primary)] text-white rounded-br-md'
            : 'glass text-[var(--text-primary)] rounded-bl-md'
        }`}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
        <div
          className={`text-xs mt-1 ${isUser ? 'text-blue-100' : 'text-[var(--text-muted)]'}`}
        >
          {message.timestamp ? formatTime(message.timestamp) : ''}
        </div>
      </div>
    </div>
  );
}

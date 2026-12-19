import React, { useState } from 'react';
import { Bot, Check, Copy, ThumbsDown, ThumbsUp, User } from 'lucide-react';
import { ChatMessage as ChatMessageType, FeedbackType } from '../types/chat';

interface ChatMessageProps {
  message: ChatMessageType;
  onFeedback: (messageId: string, feedback: FeedbackType) => void;
  onCopy: (text: string) => void;
}

function formatMessageLine(line: string, lineIndex: number): React.ReactNode {
  // Parse **bold** and URLs
  const parts = line.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s]+)/g);
  return (
    <React.Fragment key={lineIndex}>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('http://') || part.startsWith('https://')) {
          return (
            <a
              key={idx}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-indigo-400 underline-offset-2 hover:text-indigo-500"
            >
              {part}
            </a>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </React.Fragment>
  );
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  onFeedback,
  onCopy,
}) => {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleCopy = () => {
    onCopy(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const lines = message.content.split('\n');

  return (
    <div
      className={`flex items-start gap-3 ${
        isUser ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl shadow-sm ${
          isUser
            ? 'bg-slate-800 text-white dark:bg-slate-700'
            : 'bg-gradient-to-br from-blue-600 to-purple-600 text-white'
        }`}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      <div
        className={`group flex max-w-[82%] flex-col sm:max-w-[75%] ${
          isUser ? 'items-end' : 'items-start'
        }`}
      >
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
            isUser
              ? 'rounded-tr-sm bg-gradient-to-br from-blue-600 to-indigo-600 text-white'
              : 'rounded-tl-sm border border-slate-200/80 bg-white text-slate-800 dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-100'
          }`}
        >
          <div className="space-y-1.5">
            {lines.map((line, i) => {
              if (line.trim() === '---') {
                return (
                  <hr
                    key={i}
                    className="my-2 border-slate-200 dark:border-slate-700"
                  />
                );
              }
              if (line.trim() === '') {
                return <div key={i} className="h-1" />;
              }
              return (
                <p key={i} className="whitespace-pre-wrap break-words">
                  {formatMessageLine(line, i)}
                </p>
              );
            })}
          </div>
        </div>

        <div className="mt-1.5 flex items-center gap-2 px-1 text-[11px] text-slate-400 dark:text-slate-500">
          <span>{formattedTime}</span>

          {!isUser && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleCopy}
                title="Copy response"
                className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Copied
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  onFeedback(
                    message.id,
                    message.feedback === 'helpful' ? null : 'helpful'
                  )
                }
                title="Helpful"
                className={`rounded-md p-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 ${
                  message.feedback === 'helpful'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                <ThumbsUp className="h-3 w-3" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onFeedback(
                    message.id,
                    message.feedback === 'not_helpful' ? null : 'not_helpful'
                  )
                }
                title="Not Helpful"
                className={`rounded-md p-1 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 ${
                  message.feedback === 'not_helpful'
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                <ThumbsDown className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Menu,
  MessageSquarePlus,
  Trash2,
  PanelRightOpen,
  PanelRightClose,
  Sun,
  Moon,
  Sparkles,
  LogIn,
} from 'lucide-react';
import { ChatMessage as ChatMessageType, FeedbackType } from '../types/chat';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { WelcomeScreen } from './WelcomeScreen';
import { TypingIndicator } from './TypingIndicator';

interface ChatWindowProps {
  selectedCompanyName: string;
  messages: ChatMessageType[];
  isLoading: boolean;
  isDark: boolean;
  isInfoPanelOpen: boolean;
  onToggleTheme: () => void;
  onOpenMobileSidebar: () => void;
  onToggleInfoPanel: () => void;
  onNewChat: () => void;
  onRequestClearChat: () => void;
  onSendMessage: (text: string) => void;
  onFeedback: (messageId: string, feedback: FeedbackType) => void;
  onCopyMessage: (text: string) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  selectedCompanyName,
  messages,
  isLoading,
  isDark,
  isInfoPanelOpen,
  onToggleTheme,
  onOpenMobileSidebar,
  onToggleInfoPanel,
  onNewChat,
  onRequestClearChat,
  onSendMessage,
  onFeedback,
  onCopyMessage,
}) => {
  const navigate = useNavigate();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="chat-bg-aesthetic flex h-full flex-1 flex-col">
      {/* Top Bar */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md dark:border-white/10 dark:bg-[#070F22]/70">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Ayka Chatbot
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Online
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Context: <span className="font-medium text-indigo-600 dark:text-indigo-400">{selectedCompanyName}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onNewChat}
            title="New Chat"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">New Chat</span>
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={onRequestClearChat}
              title="Clear conversation"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-rose-600 shadow-sm transition-colors hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-800 dark:text-rose-400 dark:hover:bg-rose-950/40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleInfoPanel}
            title={isInfoPanelOpen ? 'Hide company info' : 'Show company info'}
            className="hidden rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-100 xl:inline-flex dark:text-slate-400 dark:hover:bg-slate-800"
          >
            {isInfoPanelOpen ? (
              <PanelRightClose className="h-4 w-4" />
            ) : (
              <PanelRightOpen className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('/login')}
            title="Login"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-400 ring-1 ring-amber-400/30 transition-colors hover:bg-amber-500/25"
          >
            <LogIn className="h-3.5 w-3.5" />
            Login
          </button>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {messages.length === 0 ? (
          <WelcomeScreen
            selectedCompanyName={selectedCompanyName}
            onSelectSuggestion={onSendMessage}
          />
        ) : (
          <div className="mx-auto max-w-3xl space-y-5">
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                message={msg}
                onFeedback={onFeedback}
                onCopy={onCopyMessage}
              />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <ChatInput onSend={onSendMessage} isLoading={isLoading} />
    </div>
  );
};

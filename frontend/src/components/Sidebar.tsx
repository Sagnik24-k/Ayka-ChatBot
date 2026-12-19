import React from 'react';
import { Bot, Plus, X } from 'lucide-react';
import { CompanyContextId } from '../types/company';
import { Conversation } from '../types/chat';
import { CompanyList } from './CompanyList';
import { ChatHistory } from './ChatHistory';

interface SidebarProps {
  selectedCompany: CompanyContextId;
  conversations: Conversation[];
  activeConversationId: string | null;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onNewChat: () => void;
  onSelectCompany: (companyId: CompanyContextId) => void;
  onSelectConversation: (conversation: Conversation) => void;
  onRenameConversation: (id: string, newTitle: string) => void;
  onRequestDeleteConversation: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  selectedCompany,
  conversations,
  activeConversationId,
  isMobileOpen,
  onCloseMobile,
  onNewChat,
  onSelectCompany,
  onSelectConversation,
  onRenameConversation,
  onRequestDeleteConversation,
}) => {
  const content = (
    <aside className="flex h-full w-72 flex-col border-r border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      {/* Brand Section */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/20">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
              Ayka Chatbot
            </h1>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Your Smart Company Assistant
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* New Chat Button */}
      <button
        type="button"
        onClick={() => {
          onNewChat();
          onCloseMobile();
        }}
        className="mb-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20 transition-all hover:from-blue-700 hover:to-indigo-700"
      >
        <Plus className="h-4 w-4" />
        New Chat
      </button>

      {/* Five Companies Section */}
      <div className="mb-5">
        <CompanyList
          selectedCompany={selectedCompany}
          onSelectCompany={(id) => {
            onSelectCompany(id);
            onCloseMobile();
          }}
        />
      </div>

      {/* Recent Conversations */}
      <ChatHistory
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={(conv) => {
          onSelectConversation(conv);
          onCloseMobile();
        }}
        onRenameConversation={onRenameConversation}
        onRequestDeleteConversation={onRequestDeleteConversation}
      />
    </aside>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden h-full lg:block">{content}</div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
};

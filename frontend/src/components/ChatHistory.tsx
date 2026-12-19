import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Search,
  Pencil,
  Trash2,
  Check,
  X,
  ArrowRight,
} from 'lucide-react';
import { Conversation } from '../types/chat';

interface ChatHistoryProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (conversation: Conversation) => void;
  onRenameConversation: (id: string, newTitle: string) => void;
  onRequestDeleteConversation: (id: string) => void;
}

export const ChatHistory: React.FC<ChatHistoryProps> = ({
  conversations,
  activeConversationId,
  onSelectConversation,
  onRenameConversation,
  onRequestDeleteConversation,
}) => {
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');

  const filtered = conversations.filter((conv) => {
    const q = search.toLowerCase();
    const lastMsg = conv.messages[conv.messages.length - 1]?.content ?? '';
    return (
      conv.title.toLowerCase().includes(q) ||
      lastMsg.toLowerCase().includes(q)
    );
  });

  const startRename = (conv: Conversation, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(conv.id);
    setDraftTitle(conv.title);
  };

  const commitRename = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (draftTitle.trim()) {
      onRenameConversation(id, draftTitle.trim());
    }
    setEditingId(null);
  };

  const cancelRename = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(null);
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Recent Conversations
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-slate-400 dark:text-slate-500">
            {conversations.length}
          </span>
          <Link
            to="/history"
            title="View all conversation details"
            className="rounded p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div className="relative mb-2">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search chat history..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-700 placeholder-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:placeholder-slate-500"
        />
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto pr-0.5">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 px-3 py-6 text-center dark:border-slate-800">
            <MessageSquare className="mx-auto mb-1.5 h-5 w-5 text-slate-300 dark:text-slate-600" />
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {conversations.length === 0
                ? 'No conversations yet'
                : 'No matching conversations'}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
              {conversations.length === 0
                ? 'Start a chat to save it here'
                : 'Try a different search term'}
            </p>
          </div>
        ) : (
          filtered.map((conv) => {
            const isActive = conv.id === activeConversationId;
            const lastMsg =
              conv.messages[conv.messages.length - 1]?.content ?? '';
            const formattedDate = new Date(conv.updatedAt).toLocaleDateString(
              [],
              { month: 'short', day: 'numeric' }
            );
            const formattedTime = new Date(conv.updatedAt).toLocaleTimeString(
              [],
              { hour: '2-digit', minute: '2-digit' }
            );

            return (
              <div
                key={conv.id}
                onClick={() => onSelectConversation(conv)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onSelectConversation(conv);
                }}
                className={`group relative cursor-pointer rounded-xl px-2.5 py-2 transition-all ${
                  isActive
                    ? 'bg-indigo-50/90 text-indigo-900 ring-1 ring-indigo-500/25 dark:bg-indigo-950/50 dark:text-indigo-100'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                {editingId === conv.id ? (
                  <div
                    className="flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="text"
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') commitRename(conv.id);
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      autoFocus
                      className="w-full rounded-lg border border-indigo-400 bg-white px-2 py-1 text-xs text-slate-800 focus:outline-none dark:bg-slate-900 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={(e) => commitRename(conv.id, e)}
                      className="rounded p-1 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950"
                      title="Save"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={cancelRename}
                      className="rounded p-1 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                      title="Cancel"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {conv.title}
                      </p>
                      <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={(e) => startRename(conv, e)}
                          title="Rename conversation"
                          className="rounded p-1 text-slate-400 hover:bg-white hover:text-indigo-600 dark:hover:bg-slate-700 dark:hover:text-indigo-400"
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRequestDeleteConversation(conv.id);
                          }}
                          title="Delete conversation"
                          className="rounded p-1 text-slate-400 hover:bg-white hover:text-rose-600 dark:hover:bg-slate-700 dark:hover:text-rose-400"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {lastMsg || 'Empty conversation'}
                    </p>

                    <p className="mt-1 text-[10px] text-slate-400 dark:text-slate-500">
                      {formattedDate} • {formattedTime}
                    </p>
                  </>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

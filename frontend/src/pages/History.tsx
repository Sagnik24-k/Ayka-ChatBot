import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  MessageSquare,
  Search,
  Trash2,
  Clock,
  Building2,
} from 'lucide-react';
import { useChatHistory } from '../hooks/useChatHistory';
import { Conversation } from '../types/chat';
import { getCompanyById } from '../data/companies';

export const History: React.FC = () => {
  const { conversations, deleteConversation } = useChatHistory();
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(
    conversations[0]?.id ?? null
  );

  const filtered = conversations.filter((conv) => {
    const q = search.toLowerCase();
    const lastMsg = conv.messages[conv.messages.length - 1]?.content ?? '';
    return (
      conv.title.toLowerCase().includes(q) ||
      lastMsg.toLowerCase().includes(q)
    );
  });

  const selected: Conversation | undefined =
    filtered.find((c) => c.id === selectedId) ?? filtered[0];

  const handleDelete = (id: string) => {
    deleteConversation(id);
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  return (
    <div className="flex h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            title="Back to chat"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-lg font-bold leading-tight">
              Conversation History
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {conversations.length} saved{' '}
              {conversations.length === 1 ? 'conversation' : 'conversations'}
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left List */}
        <aside className="flex w-full max-w-sm flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-200 p-4 dark:border-slate-800">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-700 placeholder-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:placeholder-slate-500"
              />
            </div>
          </div>

          <div className="flex-1 space-y-1.5 overflow-y-auto p-3">
            {filtered.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 px-4 py-10 text-center dark:border-slate-800">
                <MessageSquare className="mx-auto mb-2 h-6 w-6 text-slate-300 dark:text-slate-600" />
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {conversations.length === 0
                    ? 'No conversations yet'
                    : 'No matching conversations'}
                </p>
              </div>
            ) : (
              filtered.map((conv) => {
                const isActive = selected?.id === conv.id;
                const company =
                  conv.companyContext && conv.companyContext !== 'all'
                    ? getCompanyById(conv.companyContext)?.name
                    : 'All Companies';

                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => setSelectedId(conv.id)}
                    className={`w-full rounded-xl p-3 text-left transition-all ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-900 ring-1 ring-indigo-500/30 dark:bg-indigo-950/50 dark:text-indigo-100'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="truncate text-sm font-semibold">
                        {conv.title}
                      </p>
                      <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        {conv.messages.length} msgs
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                      {conv.messages[conv.messages.length - 1]?.content ||
                        'Empty conversation'}
                    </p>
                    <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-400 dark:text-slate-500">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-3 w-3" />
                        {company || 'All Companies'}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(conv.updatedAt).toLocaleDateString([], {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Detail Panel */}
        <main className="flex flex-1 flex-col overflow-hidden bg-slate-50 dark:bg-slate-950">
          {selected ? (
            <>
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900/60">
                <div>
                  <h2 className="text-base font-bold">{selected.title}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Updated{' '}
                    {new Date(selected.updatedAt).toLocaleString([], {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}{' '}
                    • {selected.messages.length} messages
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  className="flex items-center gap-1.5 rounded-xl border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400 dark:hover:bg-rose-950/60"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-6">
                {selected.messages.length === 0 ? (
                  <p className="text-center text-sm text-slate-400">
                    No messages in this conversation.
                  </p>
                ) : (
                  selected.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.role === 'user' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <span className="mb-1 text-[11px] font-medium text-slate-400">
                        {msg.role === 'user' ? 'You' : 'Ayka Assistant'} •{' '}
                        {new Date(msg.timestamp).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      <div
                        className={`max-w-2xl whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-indigo-600 text-white'
                            : 'border border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center text-slate-400">
              <MessageSquare className="mb-3 h-10 w-10 opacity-40" />
              <p className="text-sm font-medium">
                Select a conversation to view its details
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

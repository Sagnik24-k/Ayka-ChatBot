import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { ChatWindow } from '../components/ChatWindow';
import { CompanyInfoPanel } from '../components/CompanyInfoPanel';
import { useChatHistory } from '../hooks/useChatHistory';
import { useChat } from '../hooks/useChat';
import { getCompanyById } from '../data/companies';
import { ToastMessage } from '../types/chat';
import { CompanyContextId } from '../types/company';

export const Dashboard: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = window.localStorage.getItem('ayka_theme');
    return saved ? saved === 'dark' : true;
  });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isInfoPanelOpen, setIsInfoPanelOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('ayka_theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('ayka_theme', 'light');
    }
  }, [isDark]);

  const addToast = (type: ToastMessage['type'], message: string) => {
    const id = `toast_${Date.now()}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const {
    conversations,
    saveConversation,
    renameConversation,
    deleteConversation,
  } = useChatHistory();

  const {
    activeConversationId,
    selectedCompany,
    setSelectedCompany,
    messages,
    isLoading,
    startNewChat,
    loadConversation,
    clearCurrentChat,
    sendMessage,
    setMessageFeedback,
  } = useChat({
    onSaveConversation: saveConversation,
    onError: (msg) => addToast('error', msg),
  });

  const selectedCompanyName =
    selectedCompany === 'all'
      ? 'All Companies'
      : getCompanyById(selectedCompany)?.name ?? 'All Companies';

  const handleSelectCompany = (companyId: CompanyContextId) => {
    setIsInfoPanelOpen(companyId !== 'all');
    if (companyId !== selectedCompany) {
      startNewChat(companyId);
    } else {
      setSelectedCompany(companyId);
    }
  };

  const handleCopyMessage = (text: string) => {
    navigator.clipboard.writeText(text).then(
      () => addToast('success', 'Response copied to clipboard'),
      () => addToast('error', 'Failed to copy text')
    );
  };

  const handleConfirmClear = () => {
    clearCurrentChat();
    setConfirmClearOpen(false);
    addToast('info', 'Conversation cleared');
  };

  const handleConfirmDelete = () => {
    if (!deleteTargetId) return;
    deleteConversation(deleteTargetId);
    if (activeConversationId === deleteTargetId) {
      clearCurrentChat();
    }
    setDeleteTargetId(null);
    addToast('info', 'Conversation deleted');
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#050B18] dark:text-slate-100">
      <Sidebar
        selectedCompany={selectedCompany}
        conversations={conversations}
        activeConversationId={activeConversationId}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onNewChat={() => startNewChat()}
        onSelectCompany={handleSelectCompany}
        onSelectConversation={loadConversation}
        onRenameConversation={(id, title) => {
          renameConversation(id, title);
          addToast('success', 'Conversation renamed');
        }}
        onRequestDeleteConversation={(id) => setDeleteTargetId(id)}
      />

      <ChatWindow
        selectedCompanyName={selectedCompanyName}
        messages={messages}
        isLoading={isLoading}
        isDark={isDark}
        isInfoPanelOpen={isInfoPanelOpen}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        onToggleInfoPanel={() => setIsInfoPanelOpen((prev) => !prev)}
        onNewChat={() => startNewChat()}
        onRequestClearChat={() => setConfirmClearOpen(true)}
        onSendMessage={sendMessage}
        onFeedback={setMessageFeedback}
        onCopyMessage={handleCopyMessage}
      />

      <CompanyInfoPanel
        selectedCompany={selectedCompany}
        isOpen={isInfoPanelOpen}
      />

      {/* Clear Chat Confirmation Modal */}
      {confirmClearOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Clear conversation?
            </h3>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              This will clear the current chat window. Saved history in the sidebar will remain
              available.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmClear}
                className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Clear Chat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Conversation Confirmation Modal */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Delete conversation?
            </h3>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              This action cannot be undone. The conversation will be permanently removed from your
              history.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTargetId(null)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-xl px-4 py-2.5 text-xs font-medium text-white shadow-lg transition-all ${
              toast.type === 'error'
                ? 'bg-rose-600'
                : toast.type === 'success'
                ? 'bg-emerald-600'
                : 'bg-slate-800'
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
};

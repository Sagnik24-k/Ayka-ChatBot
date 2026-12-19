import { useState, useCallback, useEffect } from 'react';
import { Conversation } from '../types/chat';
import { historyService } from '../services/historyService';

export function useChatHistory() {
  const [conversations, setConversations] = useState<Conversation[]>(() =>
    historyService.getAll()
  );

  useEffect(() => {
    setConversations(historyService.getAll());
  }, []);

  const saveConversation = useCallback((conversation: Conversation) => {
    const updated = historyService.upsert(conversation);
    setConversations(updated);
  }, []);

  const renameConversation = useCallback((id: string, newTitle: string) => {
    const updated = historyService.rename(id, newTitle);
    setConversations(updated);
  }, []);

  const deleteConversation = useCallback((id: string) => {
    const updated = historyService.delete(id);
    setConversations(updated);
  }, []);

  return {
    conversations,
    saveConversation,
    renameConversation,
    deleteConversation,
  };
}

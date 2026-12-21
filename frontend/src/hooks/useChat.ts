import { useState, useCallback } from 'react';
import { ChatMessage, Conversation, FeedbackType } from '../types/chat';
import { CompanyContextId } from '../types/company';
import { generateChatResponse } from '../services/chatService';
import { historyService } from '../services/historyService';

interface UseChatOptions {
  onSaveConversation: (conversation: Conversation) => void;
  onError?: (message: string) => void;
}

export function useChat({ onSaveConversation, onError }: UseChatOptions) {
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<CompanyContextId>('all');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const startNewChat = useCallback((companyId?: CompanyContextId) => {
    setActiveConversationId(null);
    setMessages([]);
    if (companyId) {
      setSelectedCompany(companyId);
    }
  }, []);

  const loadConversation = useCallback((conversation: Conversation) => {
    setActiveConversationId(conversation.id);
    setSelectedCompany(conversation.companyId);
    setMessages(conversation.messages);
  }, []);

  const clearCurrentChat = useCallback(() => {
    setMessages([]);
    setActiveConversationId(null);
  }, []);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading) return;

      const now = new Date().toISOString();
      const userMessage: ChatMessage = {
        id: `msg_${Date.now()}_user`,
        role: 'user',
        content: trimmed,
        timestamp: now,
        companyContext: selectedCompany,
      };

      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);
      setIsLoading(true);

      const convId = activeConversationId ?? `conv_${Date.now()}`;
      if (!activeConversationId) {
        setActiveConversationId(convId);
      }

      try {
        const result = await generateChatResponse(trimmed, selectedCompany, messages);
        const botMessage: ChatMessage = {
          id: `msg_${Date.now()}_bot`,
          role: 'assistant',
          content: result.content,
          timestamp: new Date().toISOString(),
          companyContext: selectedCompany,
          feedback: null,
          sources: result.sources,
        };

        const finalMessages = [...nextMessages, botMessage];
        setMessages(finalMessages);

        const title =
          messages.length === 0
            ? historyService.generateTitle(trimmed)
            : historyService.generateTitle(finalMessages[0].content);

        onSaveConversation({
          id: convId,
          title,
          companyId: selectedCompany,
          messages: finalMessages,
          createdAt: messages.length === 0 ? now : finalMessages[0].timestamp,
          updatedAt: new Date().toISOString(),
        });
      } catch (err) {
        onError?.(
          err instanceof Error
            ? err.message
            : 'Unable to process your request. Please try again.'
        );
      } finally {
        setIsLoading(false);
      }
    },
    [activeConversationId, isLoading, messages, onError, onSaveConversation, selectedCompany]
  );

  const setMessageFeedback = useCallback(
    (messageId: string, feedback: FeedbackType) => {
      setMessages((prev) => {
        const updated = prev.map((m) =>
          m.id === messageId ? { ...m, feedback } : m
        );
        if (activeConversationId && updated.length > 0) {
          onSaveConversation({
            id: activeConversationId,
            title: historyService.generateTitle(updated[0].content),
            companyId: selectedCompany,
            messages: updated,
            createdAt: updated[0].timestamp,
            updatedAt: new Date().toISOString(),
          });
        }
        return updated;
      });
    },
    [activeConversationId, onSaveConversation, selectedCompany]
  );

  return {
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
  };
}

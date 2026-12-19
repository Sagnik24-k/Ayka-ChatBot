import { Conversation } from '../types/chat';
import { storage } from '../utils/storage';

const CONVERSATIONS_KEY = 'ayka_chatbot_conversations_v1';

/**
 * Service for managing chat history persistence.
 * Currently backed by localStorage for the frontend prototype;
 * structured to be swapped for authenticated backend endpoints in production.
 */
export const historyService = {
  getAll(): Conversation[] {
    const items = storage.get<Conversation[]>(CONVERSATIONS_KEY, []);
    return [...items].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  },

  saveAll(conversations: Conversation[]): void {
    storage.set(CONVERSATIONS_KEY, conversations);
  },

  upsert(conversation: Conversation): Conversation[] {
    const existing = this.getAll();
    const index = existing.findIndex((c) => c.id === conversation.id);
    const updated =
      index >= 0
        ? existing.map((c) => (c.id === conversation.id ? conversation : c))
        : [conversation, ...existing];
    this.saveAll(updated);
    return this.getAll();
  },

  rename(id: string, newTitle: string): Conversation[] {
    const trimmed = newTitle.trim();
    if (!trimmed) return this.getAll();
    const updated = this.getAll().map((c) =>
      c.id === id ? { ...c, title: trimmed, updatedAt: new Date().toISOString() } : c
    );
    this.saveAll(updated);
    return updated;
  },

  delete(id: string): Conversation[] {
    const updated = this.getAll().filter((c) => c.id !== id);
    this.saveAll(updated);
    return updated;
  },

  generateTitle(firstMessage: string): string {
    const cleaned = firstMessage.trim().replace(/\s+/g, ' ');
    if (cleaned.length <= 42) return cleaned;
    return `${cleaned.slice(0, 42)}...`;
  },
};

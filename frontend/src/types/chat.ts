import { CompanyContextId } from './company';

export type MessageRole = 'user' | 'assistant';

export type FeedbackType = 'helpful' | 'not_helpful' | null;

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  companyContext: CompanyContextId;
  feedback?: FeedbackType;
  sources?: string[];
}

export interface Conversation {
  id: string;
  title: string;
  companyId: CompanyContextId;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

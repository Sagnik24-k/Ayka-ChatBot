import { CompanyContextId } from '../types/company';
import { ChatMessage } from '../types/chat';

export const FALLBACK_RESPONSE =
  "I'm sorry, but I don't currently have that information in my knowledge base. Please contact the relevant company for further assistance.";

export interface ChatResponseResult {
  content: string;
  sources: string[];
}

/**
 * Sends a customer question strictly scoped to the selected mode ('all' or 'individual')
 * and companyId to the backend /api/chat middleware.
 */
export async function generateChatResponse(
  question: string,
  companyContext: CompanyContextId,
  history: ChatMessage[] = []
): Promise<ChatResponseResult> {
  const trimmed = question.trim();
  if (!trimmed) {
    return { content: FALLBACK_RESPONSE, sources: [] };
  }

  const mode = companyContext === 'all' ? 'all' : 'individual';
  const companyId = mode === 'individual' ? companyContext : null;

  // Include only messages that belong to the current company context
  const scopedHistory = history
    .filter(
      (m) =>
        m.companyContext === companyContext &&
        (m.role === 'user' || m.role === 'assistant') &&
        m.content.trim().length > 0
    )
    .map((m) => ({
      role: m.role,
      content: m.content.trim(),
    }));

  const messages = [...scopedHistory, { role: 'user' as const, content: trimmed }];

  const apiRes = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mode,
      companyId,
      messages,
    }),
  });

  const data = await apiRes.json().catch(() => null);
  if (!apiRes.ok) {
    throw new Error(data?.error || `OpenRouter API error (HTTP ${apiRes.status})`);
  }

  const sourceLabel =
    mode === 'all'
      ? 'All Companies Knowledge Base'
      : `${data?.companyName || companyId} Knowledge Base`;

  return {
    content: data?.reply || FALLBACK_RESPONSE,
    sources: [sourceLabel],
  };
}

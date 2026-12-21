import { getKnowledgeByContext } from '../data/knowledgeBase';
import { CompanyContextId, CompanyKnowledge } from '../types/company';
import contextText from '../../context.txt?raw';

export const FALLBACK_RESPONSE =
  "I'm sorry, but I don't currently have that information in my knowledge base. Please contact the relevant company for further assistance.";

export interface ChatResponseResult {
  content: string;
  sources: string[];
}

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'may', 'might', 'can', 'to', 'of', 'in', 'for', 'on', 'with',
  'at', 'by', 'from', 'about', 'as', 'into', 'like', 'through', 'after',
  'over', 'between', 'out', 'against', 'during', 'without', 'before',
  'under', 'around', 'among', 'me', 'my', 'i', 'you', 'your', 'we', 'our',
  'they', 'their', 'it', 'its', 'this', 'that', 'these', 'those', 'what',
  'which', 'who', 'whom', 'where', 'when', 'why', 'how', 'tell', 'give',
  'please', 'hi', 'hello', 'hey', 'company', 'companies',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word));
}

function formatCompanyOverview(knowledge: CompanyKnowledge): string {
  return `**${knowledge.companyName}**\n${knowledge.introduction}\n• Website: ${knowledge.websiteUrl}\n• Support: ${knowledge.contact.email} (${knowledge.contact.supportHours})`;
}

function formatServices(knowledge: CompanyKnowledge): string {
  const list = knowledge.services
    .map((s) => `• **${s.name}**: ${s.description}`)
    .join('\n');
  return `**${knowledge.companyName} — Available Services**\n${list}`;
}

function formatProducts(knowledge: CompanyKnowledge): string {
  const list = knowledge.products
    .map((p) => `• **${p.name}**${p.price ? ` (${p.price})` : ''}: ${p.description}`)
    .join('\n');
  return `**${knowledge.companyName} — Products & Solutions**\n${list}`;
}

function formatPricing(knowledge: CompanyKnowledge): string {
  const list = knowledge.pricing
    .map((tier) => `• **${tier.plan}** — ${tier.price}\n  ${tier.features.join(', ')}`)
    .join('\n');
  return `**${knowledge.companyName} — Pricing Plans**\n${list}`;
}

function formatContact(knowledge: CompanyKnowledge): string {
  return [
    `**${knowledge.companyName} — Contact & Address**`,
    `• Email: ${knowledge.contact.email}`,
    `• Phone: ${knowledge.contact.phone}`,
    `• Support Hours: ${knowledge.contact.supportHours}`,
    `• Website: ${knowledge.contact.website}`,
    `• Address: ${knowledge.address}`,
  ].join('\n');
}

function formatPolicies(knowledge: CompanyKnowledge): string {
  const list = knowledge.policies
    .map((p) => `• **${p.title}**: ${p.summary}`)
    .join('\n');
  return `**${knowledge.companyName} — Policies**\n${list}`;
}

function searchCompanyKnowledge(
  query: string,
  knowledge: CompanyKnowledge
): { score: number; response: string } | null {
  const q = query.toLowerCase();
  const tokens = tokenize(query);

  // Direct intent matching against structured sections
  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('phone') ||
    q.includes('address') ||
    q.includes('location') ||
    q.includes('support hours') ||
    q.includes('reach')
  ) {
    return { score: 10, response: formatContact(knowledge) };
  }

  if (q.includes('price') || q.includes('pricing') || q.includes('cost') || q.includes('plan')) {
    if (knowledge.pricing.length > 0) {
      return { score: 10, response: formatPricing(knowledge) };
    }
  }

  const isSpecificCapabilityQuery =
    /\b(does|do|is|are|can)\b.*\b(provide|offer|have|do|support|include)\b/.test(q);

  if (q.includes('service') && !isSpecificCapabilityQuery) {
    return { score: 10, response: formatServices(knowledge) };
  }

  if ((q.includes('product') || q.includes('solution')) && !isSpecificCapabilityQuery) {
    return { score: 10, response: formatProducts(knowledge) };
  }

  if (q.includes('policy') || q.includes('policies') || q.includes('refund') || q.includes('privacy') || q.includes('hipaa') || q.includes('security')) {
    return { score: 10, response: formatPolicies(knowledge) };
  }

  if (
    q.includes('about') ||
    q.includes('overview') ||
    q.includes('tell me about') ||
    q.includes('who are you') ||
    q.includes('what is')
  ) {
    return { score: 8, response: `${formatCompanyOverview(knowledge)}\n\n${knowledge.aboutUs}` };
  }

  // Search FAQs
  for (const faq of knowledge.faqs) {
    const faqText = `${faq.question} ${faq.answer}`.toLowerCase();
    const matches = tokens.filter((t) => faqText.includes(t));
    if (matches.length >= 2 || (tokens.length === 1 && faqText.includes(tokens[0]))) {
      return {
        score: 9,
        response: `**${knowledge.companyName} — FAQ**\n**Q:** ${faq.question}\n${faq.answer}`,
      };
    }
  }

  // Keyword match across all fields
  if (tokens.length === 0) {
    return null;
  }

  const matchedSections: string[] = [];
  let totalScore = 0;

  for (const product of knowledge.products) {
    const text = `${product.name} ${product.description}`.toLowerCase();
    const hits = tokens.filter((t) => text.includes(t)).length;
    if (hits > 0) {
      totalScore += hits * 2;
      matchedSections.push(`• **${product.name}**${product.price ? ` (${product.price})` : ''}: ${product.description}`);
    }
  }

  for (const service of knowledge.services) {
    const text = `${service.name} ${service.description}`.toLowerCase();
    const hits = tokens.filter((t) => text.includes(t)).length;
    if (hits > 0) {
      totalScore += hits * 2;
      matchedSections.push(`• **${service.name}**: ${service.description}`);
    }
  }

  for (const info of knowledge.additionalInfo) {
    const hits = tokens.filter((t) => info.toLowerCase().includes(t)).length;
    if (hits > 0) {
      totalScore += hits;
      matchedSections.push(`• ${info}`);
    }
  }

  if (matchedSections.length === 0) {
    const overviewText = `${knowledge.companyName} ${knowledge.introduction} ${knowledge.aboutUs} ${knowledge.address}`.toLowerCase();
    const hits = tokens.filter((t) => overviewText.includes(t)).length;
    if (hits > 0) {
      totalScore += hits;
      matchedSections.push(`${knowledge.introduction}\n${knowledge.aboutUs}`);
    }
  }

  if (matchedSections.length > 0 && totalScore >= 1) {
    return {
      score: totalScore,
      response: `**${knowledge.companyName}**\n${matchedSections.join('\n')}`,
    };
  }

  return null;
}

/**
 * Processes a customer question strictly against the TypeScript knowledge base.
 * Never invents or extrapolates information outside the supplied data files.
 */
export async function generateChatResponse(
  question: string,
  companyContext: CompanyContextId
): Promise<ChatResponseResult> {
  // Simulate realistic network/processing delay for typing indicator
  await new Promise((resolve) => setTimeout(resolve, 650));

  const trimmed = question.trim();
  if (!trimmed) {
    return { content: FALLBACK_RESPONSE, sources: [] };
  }

  const selectedCompany =
    companyContext === 'all' ? null : getCompanyById(companyContext);

  // Reply strictly through OpenRouter API (/api/chat middleware)
  const apiRes = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      companyContext,
      companyName: selectedCompany?.name || 'All Companies',
      messages: [{ role: 'user', content: trimmed }],
    }),
  });

  const data = await apiRes.json().catch(() => null);
  if (!apiRes.ok) {
    throw new Error(data?.error || `OpenRouter API error (HTTP ${apiRes.status})`);
  }

  return {
    content: data?.reply || FALLBACK_RESPONSE,
    sources: ['OpenRouter AI (context.txt)'],
  };

  const knowledgeList = getKnowledgeByContext(companyContext);
  const results: { companyName: string; score: number; response: string }[] = [];

  for (const knowledge of knowledgeList) {
    const match = searchCompanyKnowledge(trimmed, knowledge);
    if (match) {
      results.push({
        companyName: knowledge.companyName,
        score: match.score,
        response: match.response,
      });
    }
  }

  if (results.length === 0) {
    const tokens = tokenize(trimmed);
    if (tokens.length > 0 && contextText) {
      const blocks = contextText
        .split(/\r?\n\s*\r?\n/)
        .map((b) => b.trim())
        .filter((b) => b.length > 20);

      const scoredBlocks = blocks
        .map((block) => {
          const lower = block.toLowerCase();
          const hits = tokens.filter((t) => lower.includes(t)).length;
          return { block, hits };
        })
        .filter((item) => item.hits > 0)
        .sort((a, b) => b.hits - a.hits)
        .slice(0, 3);

      if (scoredBlocks.length > 0) {
        return {
          content: scoredBlocks.map((s) => s.block).join('\n\n'),
          sources: ['Ayka Group Knowledge Base (context.txt)'],
        };
      }
    }

    return {
      content: FALLBACK_RESPONSE,
      sources: [],
    };
  }

  results.sort((a, b) => b.score - a.score);

  if (companyContext === 'all') {
    const combined = results.map((r) => r.response).join('\n\n---\n\n');
    return {
      content: combined,
      sources: results.map((r) => r.companyName),
    };
  }

  return {
    content: results[0].response,
    sources: [results[0].companyName],
  };
}

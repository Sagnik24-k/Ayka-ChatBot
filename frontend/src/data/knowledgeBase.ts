import { CompanyContextId, CompanyKnowledge, SpecificCompanyId } from '../types/company';
import { companyOneKnowledge } from './companyOne';
import { companyTwoKnowledge } from './companyTwo';
import { companyThreeKnowledge } from './companyThree';
import { companyFourKnowledge } from './companyFour';
import { companyFiveKnowledge } from './companyFive';
import { companySixKnowledge } from './companySix';

export const KNOWLEDGE_BASE: Record<SpecificCompanyId, CompanyKnowledge> = {
  'company-one': companyOneKnowledge,
  'company-two': companyTwoKnowledge,
  'company-three': companyThreeKnowledge,
  'company-four': companyFourKnowledge,
  'company-five': companyFiveKnowledge,
  'company-six': companySixKnowledge,
};

export const ALL_COMPANIES_KNOWLEDGE: CompanyKnowledge[] = [
  companyOneKnowledge,
  companyTwoKnowledge,
  companyThreeKnowledge,
  companyFourKnowledge,
  companyFiveKnowledge,
  companySixKnowledge,
];

export function getKnowledgeByContext(context: CompanyContextId): CompanyKnowledge[] {
  if (context === 'all') {
    return ALL_COMPANIES_KNOWLEDGE;
  }
  return [KNOWLEDGE_BASE[context]];
}

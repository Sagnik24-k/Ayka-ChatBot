import { CompanyContextId, CompanyKnowledge, SpecificCompanyId } from '../types/company';
import { nexonPowerKnowledge } from './nexonPower';
import { companyTwoKnowledge } from './companyTwo';
import { companyThreeKnowledge } from './companyThree';
import { aykaEngitechKnowledge } from './aykaEngitech';
import { aykaGreenKnowledge } from './aykaGreen';
import { companySixKnowledge } from './companySix';

export const KNOWLEDGE_BASE: Record<SpecificCompanyId, CompanyKnowledge> = {
  'company-one': nexonPowerKnowledge,
  'company-two': companyTwoKnowledge,
  'company-three': companyThreeKnowledge,
  'company-four': aykaEngitechKnowledge,
  'company-five': aykaGreenKnowledge,
  'company-six': companySixKnowledge,
};

export const ALL_COMPANIES_KNOWLEDGE: CompanyKnowledge[] = [
  nexonPowerKnowledge,
  companyTwoKnowledge,
  companyThreeKnowledge,
  aykaEngitechKnowledge,
  aykaGreenKnowledge,
  companySixKnowledge,
];

export function getKnowledgeByContext(context: CompanyContextId): CompanyKnowledge[] {
  if (context === 'all') {
    return ALL_COMPANIES_KNOWLEDGE;
  }
  return [KNOWLEDGE_BASE[context]];
}

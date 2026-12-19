import { CompanyKnowledge } from '../types/company';

export const companyFiveKnowledge: CompanyKnowledge = {
  companyId: 'company-five',
  companyName: 'Company Five',
  websiteUrl: 'https://companyfive.example.com',
  introduction:
    'Company Five is a modern business banking and FinTech platform offering business checking, corporate expense cards, and automated bookkeeping.',
  aboutUs:
    'Headquartered in Chicago, Company Five helps startups and growing businesses manage cash flow, issue team cards, and automate international payments.',
  products: [
    {
      name: 'FiveBusiness Checking',
      description: 'FDIC-insured business checking account with zero monthly maintenance fees.',
      price: '$0/month',
    },
    {
      name: 'FiveCard Corporate',
      description: 'Physical and virtual corporate cards with custom spending limits and 1.5% cashback.',
      price: 'Included with FiveBusiness account',
    },
    {
      name: 'FiveBooks Auto',
      description: 'Automated receipt matching and two-way sync with QuickBooks and Xero.',
      price: 'Starting at $25/month',
    },
  ],
  services: [
    {
      name: 'Business Checking & Savings',
      description: 'High-yield treasury accounts and instant ACH transfers.',
    },
    {
      name: 'Corporate Expense Cards',
      description: 'Issue unlimited virtual cards for SaaS subscriptions and team travel.',
    },
    {
      name: 'Automated Bookkeeping',
      description: 'Real-time expense categorization and tax-ready exports.',
    },
    {
      name: 'International Wire Transfers',
      description: 'Send wires in 40+ currencies with transparent FX rates.',
    },
  ],
  pricing: [
    {
      plan: 'Standard Business',
      price: '$0/month',
      features: ['FDIC-Insured Checking', 'Free ACH Transfers', 'Unlimited Virtual Cards', '1.5% Cashback'],
    },
    {
      plan: 'Growth Treasury',
      price: '$25/month',
      features: ['Everything in Standard', 'FiveBooks Auto Sync', 'Free Domestic Wires', '4.25% APY Treasury'],
    },
    {
      plan: 'Enterprise Finance',
      price: 'Custom Pricing',
      features: ['Dedicated Account Manager', 'Custom Approval Workflows', 'API & ERP Integration', 'Discounted FX Rates'],
    },
  ],
  contact: {
    email: 'support@companyfive.example.com',
    phone: '+1 (312) 555-0175',
    supportHours: 'Monday – Friday, 7:00 AM – 10:00 PM EST',
    website: 'https://companyfive.example.com',
  },
  address: '233 South Wacker Drive, Suite 3100, Chicago, IL 60606, USA',
  faqs: [
    {
      question: 'Are deposits FDIC insured?',
      answer: 'Yes, deposits are FDIC-insured up to $2,000,000 through our partner bank network.',
    },
    {
      question: 'Is there a minimum balance requirement?',
      answer: 'No, Company Five has no minimum balance requirements and no monthly maintenance fees on Standard Business.',
    },
  ],
  policies: [
    {
      title: 'Security & Fraud Protection',
      summary: 'Two-factor authentication, instant card freeze, and zero-liability fraud protection.',
    },
    {
      title: 'Account Closure Policy',
      summary: 'You may close your account at any time with zero closure fees.',
    },
  ],
  additionalInfo: [
    'Account opening takes under 10 minutes online for US-registered businesses.',
  ],
};

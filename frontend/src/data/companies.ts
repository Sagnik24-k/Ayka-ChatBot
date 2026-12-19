import { CompanyInfo } from '../types/company';

/**
 * Master configuration for the five connected companies.
 * Replace placeholder names, URLs, descriptions, and services with your actual company data.
 */
export const COMPANIES: CompanyInfo[] = [
  {
    id: 'company-one',
    name: 'Nexon Power',
    tagline: 'Enterprise Cloud & Infrastructure',
    icon: 'Building2',
    accentGradient: 'from-blue-600 to-indigo-600',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
    websiteUrl: 'https://companyone.example.com',
    description:
      'Company One provides scalable cloud hosting, managed Kubernetes, and enterprise DevOps automation for modern engineering teams.',
    services: [
      'Managed Cloud Hosting',
      'Kubernetes Orchestration',
      '24/7 Infrastructure Monitoring',
      'Disaster Recovery & Backups',
    ],
    quickInfo: [
      { label: 'Support Hours', value: '24/7 Enterprise Support' },
      { label: 'Headquarters', value: 'San Francisco, CA' },
      { label: 'Email', value: 'support@companyone.example.com' },
    ],
  },
  {
    id: 'company-two',
    name: 'Ayka One',
    tagline: 'AI Analytics & Data Intelligence',
    icon: 'Cpu',
    accentGradient: 'from-indigo-600 to-purple-600',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
    websiteUrl: 'https://companytwo.example.com',
    description:
      'Company Two delivers real-time business intelligence, predictive analytics, and automated data pipelines for data-driven organizations.',
    services: [
      'Predictive Analytics',
      'Custom BI Dashboards',
      'ETL Data Pipelines',
      'Data Warehouse Consulting',
    ],
    quickInfo: [
      { label: 'Support Hours', value: 'Mon–Fri, 8:00 AM – 8:00 PM EST' },
      { label: 'Headquarters', value: 'New York, NY' },
      { label: 'Email', value: 'hello@companytwo.example.com' },
    ],
  },
  {
    id: 'company-three',
    name: 'Kavaz',
    tagline: 'Omnichannel E-Commerce Solutions',
    icon: 'ShoppingBag',
    accentGradient: 'from-purple-600 to-fuchsia-600',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800',
    websiteUrl: 'https://companythree.example.com',
    description:
      'Company Three powers online storefronts, inventory synchronization, and global payment processing for retail brands.',
    services: [
      'Headless Storefront Builder',
      'Inventory & Order Sync',
      'Global Payment Gateway',
      'Customer Loyalty Programs',
    ],
    quickInfo: [
      { label: 'Support Hours', value: 'Mon–Sat, 9:00 AM – 9:00 PM PST' },
      { label: 'Headquarters', value: 'Austin, TX' },
      { label: 'Email', value: 'care@companythree.example.com' },
    ],
  },
  {
    id: 'company-four',
    name: 'Ayka Engitech',
    tagline: 'Digital Health & Telemedicine',
    icon: 'HeartPulse',
    accentGradient: 'from-sky-600 to-blue-600',
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
    websiteUrl: 'https://companyfour.example.com',
    description:
      'Company Four connects patients with licensed healthcare professionals through secure video consultations and digital prescriptions.',
    services: [
      '24/7 Virtual Urgent Care',
      'Specialist Consultations',
      'Digital Prescriptions',
      'Electronic Health Records',
    ],
    quickInfo: [
      { label: 'Support Hours', value: '24/7 Patient Care Line' },
      { label: 'Headquarters', value: 'Boston, MA' },
      { label: 'Email', value: 'patients@companyfour.example.com' },
    ],
  },
  {
    id: 'company-five',
    name: 'Ayka Green',
    tagline: 'Modern Business Banking & FinTech',
    icon: 'Landmark',
    accentGradient: 'from-violet-600 to-indigo-600',
    badgeColor: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
    websiteUrl: 'https://companyfive.example.com',
    description:
      'Company Five offers business checking accounts, corporate cards, automated expense tracking, and international wire transfers.',
    services: [
      'Business Checking & Savings',
      'Corporate Expense Cards',
      'Automated Bookkeeping',
      'International Wire Transfers',
    ],
    quickInfo: [
      { label: 'Support Hours', value: 'Mon–Fri, 7:00 AM – 10:00 PM EST' },
      { label: 'Headquarters', value: 'Chicago, IL' },
      { label: 'Email', value: 'support@companyfive.example.com' },
    ],
  },
  {
    id: 'company-six',
    name: 'BuraQ',
    tagline: 'Connected Website',
    icon: 'Building2',
    accentGradient: 'from-cyan-600 to-teal-600',
    badgeColor: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800',
    websiteUrl: 'https://buraq.example.com',
    description:
      'BuraQ is a connected website in the Ayka Chatbot workspace. Update this placeholder description and details with your actual BuraQ information.',
    services: [
      'Service One',
      'Service Two',
      'Service Three',
    ],
    quickInfo: [
      { label: 'Support Hours', value: 'Contact for hours' },
      { label: 'Email', value: 'support@buraq.example.com' },
    ],
  },
];

export function getCompanyById(id: string): CompanyInfo | undefined {
  return COMPANIES.find((c) => c.id === id);
}

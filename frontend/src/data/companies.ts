import { CompanyInfo } from '../types/company';

/**
 * Master configuration for the five connected companies.
 * Replace placeholder names, URLs, descriptions, and services with your actual company data.
 */
export const COMPANIES: CompanyInfo[] = [
  {
    id: 'company-one',
    name: 'Nexon Power',
    tagline: 'Energy Management & Power Monitoring',
    icon: 'Zap',
    accentGradient: 'from-blue-700 to-cyan-500',
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
    websiteUrl: 'https://nexonpower.com/',
    description:
      'Nexon Power is an energy management and power monitoring software platform designed to help businesses monitor, analyze, control and optimize electrical power systems.',
    services: [
      'Energy Management System',
      'Real-Time Power Monitoring',
      'Predictive Analytics',
      'Energy Cost Optimization',
    ],
    quickInfo: [
      { label: 'Parent Company', value: 'Ayka Engitech Private Limited' },
      { label: 'Support', value: '24/7 Support' },
      { label: 'Email', value: 'info@aykaengitech.com' },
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
    name: 'AYKA Engitech',
    tagline: 'Engineering, EPC & Electrical Manufacturing',
    icon: 'Factory',
    accentGradient: 'from-slate-800 to-emerald-700',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    websiteUrl: 'https://aykaengitech.com/',
    description:
      'AYKA Engitech is an engineering and technology company providing turnkey EPC solutions, electrical infrastructure, industrial manufacturing, solar energy systems, defense infrastructure and smart automation solutions.',
    services: [
      'EPC and Infrastructure Solutions',
      'Electrical Panels & Switchgear Manufacturing',
      'Solar Energy and Renewable EPC',
      'Defense Technology & Smart Automation',
    ],
    quickInfo: [
      { label: 'Headquarters', value: 'Kolkata, West Bengal, India' },
      { label: 'Manufacturing', value: 'Murshidabad, West Bengal' },
      { label: 'Email', value: 'info@aykaengitech.com' },
    ],
  },
  {
    id: 'company-five',
    name: 'Ayka Green',
    tagline: 'Renewable Energy & Solar Engineering',
    icon: 'Sun',
    accentGradient: 'from-emerald-600 to-green-600',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    websiteUrl: 'https://green.aykaengitech.com/',
    description:
      'Ayka Green provides solar energy solutions, engineering services, solar plant installation, commissioning, operation and maintenance, automation, testing, and solar EPC solutions across India.',
    services: [
      'Solar Plant O&M',
      'Solar Plant Installation & Commissioning',
      'Solar Plant Design & Engineering',
      'Solar EPC Solutions',
    ],
    quickInfo: [
      { label: 'Parent Company', value: 'Ayka Engitech Private Limited' },
      { label: 'Headquarters', value: 'Kolkata, West Bengal, India' },
      { label: 'Email', value: 'info@aykaengitech.com' },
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

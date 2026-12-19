import { CompanyKnowledge } from '../types/company';

export const companyThreeKnowledge: CompanyKnowledge = {
  companyId: 'company-three',
  companyName: 'Company Three',
  websiteUrl: 'https://companythree.example.com',
  introduction:
    'Company Three is an omnichannel e-commerce platform helping retail brands launch fast online storefronts, manage inventory, and accept global payments.',
  aboutUs:
    'Based in Austin, Texas, Company Three supports over 12,000 merchants worldwide with headless commerce tools and unified order management.',
  products: [
    {
      name: 'ThreeStorefront',
      description: 'Drag-and-drop and headless storefront builder optimized for mobile conversion.',
      price: 'Starting at $39/month',
    },
    {
      name: 'ThreeSync Inventory',
      description: 'Real-time stock synchronization across web, POS, and marketplaces.',
      price: 'Included in Growth & Scale plans',
    },
    {
      name: 'ThreePay Checkout',
      description: 'One-click checkout supporting 135+ currencies, Apple Pay, and Google Pay.',
      price: '2.4% + $0.30 per transaction',
    },
  ],
  services: [
    {
      name: 'Headless Storefront Builder',
      description: 'Custom themes, fast page loads, and SEO-ready product pages.',
    },
    {
      name: 'Inventory & Order Sync',
      description: 'Centralized warehouse, shipping label, and return management.',
    },
    {
      name: 'Global Payment Gateway',
      description: 'Built-in fraud protection and multi-currency settlement.',
    },
    {
      name: 'Customer Loyalty Programs',
      description: 'Points, referrals, and VIP tiers to boost repeat purchases.',
    },
  ],
  pricing: [
    {
      plan: 'Basic Store',
      price: '$39/month',
      features: ['Unlimited Products', '2 Staff Accounts', 'Standard Checkout', '2.9% + $0.30 Card Rate'],
    },
    {
      plan: 'Growth',
      price: '$105/month',
      features: ['10 Staff Accounts', 'ThreeSync Inventory', 'Abandoned Cart Recovery', '2.6% + $0.30 Card Rate'],
    },
    {
      plan: 'Scale',
      price: '$349/month',
      features: ['Unlimited Staff', 'Headless API Access', 'Loyalty & VIP Tiers', '2.4% + $0.30 Card Rate'],
    },
  ],
  contact: {
    email: 'care@companythree.example.com',
    phone: '+1 (512) 555-0193',
    supportHours: 'Monday – Saturday, 9:00 AM – 9:00 PM PST',
    website: 'https://companythree.example.com',
  },
  address: '600 Congress Avenue, Suite 1400, Austin, TX 78701, USA',
  faqs: [
    {
      question: 'Does Company Three charge transaction fees?',
      answer: 'When using ThreePay Checkout, there are zero additional platform transaction fees beyond standard card processing.',
    },
    {
      question: 'Can I migrate my existing store?',
      answer: 'Yes, we provide free CSV and API migration tools for products, customers, and order history.',
    },
  ],
  policies: [
    {
      title: 'Merchant Payout Policy',
      summary: 'Payouts are deposited automatically to your bank account within 2 business days.',
    },
    {
      title: 'Return & Chargeback Protection',
      summary: 'Built-in chargeback evidence automation is included on Growth and Scale plans.',
    },
  ],
  additionalInfo: [
    'Integrates with ShipStation, Klaviyo, QuickBooks, and major shipping carriers.',
  ],
};

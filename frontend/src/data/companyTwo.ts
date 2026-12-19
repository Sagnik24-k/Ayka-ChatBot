import { CompanyKnowledge } from '../types/company';

export const companyTwoKnowledge: CompanyKnowledge = {
  companyId: 'company-two',
  companyName: 'Company Two',
  websiteUrl: 'https://companytwo.example.com',
  introduction:
    'Company Two is an AI analytics and data intelligence platform that transforms raw business data into real-time dashboards and predictive forecasts.',
  aboutUs:
    'Headquartered in New York City, Company Two empowers product, finance, and operations teams to unify data from 150+ sources without writing complex SQL.',
  products: [
    {
      name: 'TwoSight BI',
      description: 'Interactive self-service dashboards with natural-language querying.',
      price: 'Starting at $49/month',
    },
    {
      name: 'TwoFlow ETL',
      description: 'No-code data connectors syncing CRMs, databases, and ad platforms.',
      price: 'Starting at $79/month',
    },
    {
      name: 'TwoPredict AI',
      description: 'Automated churn prediction, demand forecasting, and anomaly detection.',
      price: 'Starting at $199/month',
    },
  ],
  services: [
    {
      name: 'Predictive Analytics',
      description: 'Custom machine learning models for revenue, retention, and inventory forecasting.',
    },
    {
      name: 'Custom BI Dashboards',
      description: 'Executive and operational reporting tailored to your KPIs.',
    },
    {
      name: 'ETL Data Pipelines',
      description: 'Automated extraction, transformation, and loading into Snowflake, BigQuery, or Redshift.',
    },
    {
      name: 'Data Warehouse Consulting',
      description: 'Architecture review and query optimization.',
    },
  ],
  pricing: [
    {
      plan: 'Team',
      price: '$49/month',
      features: ['Up to 5 Users', '10 Data Connectors', 'Daily Data Sync', 'Standard Dashboards'],
    },
    {
      plan: 'Business',
      price: '$199/month',
      features: ['Up to 25 Users', 'Unlimited Connectors', 'Hourly Data Sync', 'TwoPredict AI Forecasting'],
    },
    {
      plan: 'Enterprise',
      price: 'Custom Pricing',
      features: ['Unlimited Users', 'Real-Time Streaming', 'SSO & Role-Based Access', 'Dedicated Data Engineer'],
    },
  ],
  contact: {
    email: 'hello@companytwo.example.com',
    phone: '+1 (212) 555-0182',
    supportHours: 'Monday – Friday, 8:00 AM – 8:00 PM EST',
    website: 'https://companytwo.example.com',
  },
  address: '350 Fifth Avenue, Floor 22, New York, NY 10118, USA',
  faqs: [
    {
      question: 'Which data warehouses does Company Two support?',
      answer: 'Company Two natively supports Snowflake, Google BigQuery, Amazon Redshift, and PostgreSQL.',
    },
    {
      question: 'Is there a free plan?',
      answer: 'We offer a 14-day free trial on the Team and Business plans.',
    },
  ],
  policies: [
    {
      title: 'Data Privacy Policy',
      summary: 'Company Two never sells customer data and is fully GDPR and CCPA compliant.',
    },
    {
      title: 'Cancellation Policy',
      summary: 'Cancel anytime from your billing settings; access continues until the end of the billing cycle.',
    },
  ],
  additionalInfo: [
    'Includes pre-built templates for SaaS metrics, e-commerce cohorts, and marketing attribution.',
  ],
};

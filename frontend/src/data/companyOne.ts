import { CompanyKnowledge } from '../types/company';

export const companyOneKnowledge: CompanyKnowledge = {
  companyId: 'company-one',
  companyName: 'Company One',
  websiteUrl: 'https://companyone.example.com',
  introduction:
    'Company One is an enterprise cloud infrastructure provider specializing in managed cloud hosting, Kubernetes orchestration, and high-availability DevOps automation.',
  aboutUs:
    'Founded in 2019 in San Francisco, Company One helps engineering teams deploy, scale, and secure mission-critical applications with 99.99% uptime SLA.',
  products: [
    {
      name: 'OneCloud Compute',
      description: 'Dedicated and auto-scaling virtual machines with NVMe SSD storage.',
      price: 'Starting at $29/month',
    },
    {
      name: 'OneKube Managed',
      description: 'Fully managed Kubernetes clusters with automated upgrades and zero-downtime scaling.',
      price: 'Starting at $99/month',
    },
    {
      name: 'OneVault Backups',
      description: 'Encrypted, geo-redundant daily snapshots and instant point-in-time recovery.',
      price: 'Starting at $15/month',
    },
  ],
  services: [
    {
      name: 'Managed Cloud Hosting',
      description: 'End-to-end server provisioning, OS patching, and performance tuning.',
    },
    {
      name: 'Kubernetes Orchestration',
      description: 'Cluster architecture, CI/CD pipeline integration, and autoscaling setup.',
    },
    {
      name: '24/7 Infrastructure Monitoring',
      description: 'Real-time alerting, log aggregation, and incident response.',
    },
    {
      name: 'Disaster Recovery & Backups',
      description: 'Multi-region failover testing and automated backup verification.',
    },
  ],
  pricing: [
    {
      plan: 'Starter Cloud',
      price: '$29/month',
      features: ['2 vCPU, 4 GB RAM', '80 GB NVMe Storage', '2 TB Bandwidth', 'Email Support'],
    },
    {
      plan: 'Growth Pro',
      price: '$99/month',
      features: ['4 vCPU, 16 GB RAM', '250 GB NVMe Storage', 'Managed Kubernetes', '24/7 Priority Support'],
    },
    {
      plan: 'Enterprise',
      price: 'Custom Pricing',
      features: ['Dedicated Hardware', '99.99% Uptime SLA', 'Dedicated Solutions Architect', 'SOC 2 & HIPAA Compliance'],
    },
  ],
  contact: {
    email: 'support@companyone.example.com',
    phone: '+1 (415) 555-0141',
    supportHours: '24/7 Enterprise Support',
    website: 'https://companyone.example.com',
  },
  address: '548 Market Street, Suite 400, San Francisco, CA 94104, USA',
  faqs: [
    {
      question: 'What is Company One uptime SLA?',
      answer: 'Company One guarantees a 99.99% uptime SLA on all Growth Pro and Enterprise plans.',
    },
    {
      question: 'Do you offer a free trial?',
      answer: 'Yes, new accounts receive a 14-day free trial with $100 in cloud credits.',
    },
  ],
  policies: [
    {
      title: 'Refund Policy',
      summary: 'Full refund within 14 days of initial subscription if you are not satisfied.',
    },
    {
      title: 'Security & Compliance',
      summary: 'All data is encrypted at rest (AES-256) and in transit (TLS 1.3). SOC 2 Type II certified.',
    },
  ],
  additionalInfo: [
    'Data centers available in US-West, US-East, EU-Central, and Asia-Pacific.',
  ],
};

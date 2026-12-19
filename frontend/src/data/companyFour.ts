import { CompanyKnowledge } from '../types/company';

export const companyFourKnowledge: CompanyKnowledge = {
  companyId: 'company-four',
  companyName: 'Company Four',
  websiteUrl: 'https://companyfour.example.com',
  introduction:
    'Company Four is a digital health and telemedicine platform providing 24/7 virtual urgent care, specialist consultations, and digital prescriptions.',
  aboutUs:
    'Founded in Boston, Massachusetts, Company Four partners with board-certified physicians and clinics to make quality healthcare accessible from home.',
  products: [
    {
      name: 'FourCare Virtual Visit',
      description: 'On-demand HD video consultations with licensed doctors in under 15 minutes.',
      price: '$49 per visit (or covered by insurance)',
    },
    {
      name: 'FourRx Digital Pharmacy',
      description: 'Electronic prescriptions sent directly to your local pharmacy or delivered to your door.',
      price: 'Included with consultations',
    },
    {
      name: 'FourHealth Portal',
      description: 'Secure patient portal for lab results, visit summaries, and care plans.',
      price: 'Free for registered patients',
    },
  ],
  services: [
    {
      name: '24/7 Virtual Urgent Care',
      description: 'Treatment for common illnesses, allergies, infections, and minor injuries.',
    },
    {
      name: 'Specialist Consultations',
      description: 'Scheduled video appointments for dermatology, mental health, and nutrition.',
    },
    {
      name: 'Digital Prescriptions',
      description: 'Fast prescription renewals and pharmacy routing.',
    },
    {
      name: 'Electronic Health Records',
      description: 'HIPAA-compliant medical history and lab result sharing.',
    },
  ],
  pricing: [
    {
      plan: 'Pay-Per-Visit',
      price: '$49/visit',
      features: ['24/7 Urgent Care', '15-Minute Average Wait', 'Digital Prescription Included', 'No Monthly Fee'],
    },
    {
      plan: 'Individual Membership',
      price: '$19/month',
      features: ['Unlimited Urgent Care Visits', 'Discounted Specialist Visits', '24/7 Nurse Chat', 'Lab Order Discounts'],
    },
    {
      plan: 'Family Membership',
      price: '$39/month',
      features: ['Up to 5 Family Members', 'Unlimited Urgent Care', 'Pediatric & Adult Care', 'Priority Scheduling'],
    },
  ],
  contact: {
    email: 'patients@companyfour.example.com',
    phone: '+1 (617) 555-0164',
    supportHours: '24/7 Patient Care Line',
    website: 'https://companyfour.example.com',
  },
  address: '100 Federal Street, Suite 1900, Boston, MA 02110, USA',
  faqs: [
    {
      question: 'Does Company Four accept health insurance?',
      answer: 'Yes, Company Four accepts most major US health insurance plans as well as HSA/FSA cards.',
    },
    {
      question: 'How fast can I see a doctor?',
      answer: 'For virtual urgent care, the average wait time is under 15 minutes, 24 hours a day.',
    },
  ],
  policies: [
    {
      title: 'HIPAA Privacy Policy',
      summary: 'All video visits and medical records are strictly HIPAA-compliant and end-to-end encrypted.',
    },
    {
      title: 'Emergency Disclaimer',
      summary: 'Company Four is not for life-threatening emergencies. Please call 911 for medical emergencies.',
    },
  ],
  additionalInfo: [
    'Available across all 50 US states with multilingual support.',
  ],
};

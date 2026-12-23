import { CompanyKnowledge } from '../types/company';

export type EngitechIconName =
  | 'Building2'
  | 'Cpu'
  | 'Sun'
  | 'Zap'
  | 'Settings'
  | 'Shield'
  | 'Radio'
  | 'Activity'
  | 'Server'
  | 'Wrench'
  | 'Factory'
  | 'Cable'
  | 'TowerControl'
  | 'Gauge'
  | 'Compass';

export interface EngitechServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  icon: EngitechIconName;
  details: string[];
}

export interface EngitechProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: EngitechIconName;
}

export const AYKA_ENGITECH_PROFILE = {
  companyName: 'AYKA Engitech Private Limited',
  tagline: 'Industrial Engineering, Automation, Electrical & Solar EPC Solutions',
  website: 'https://aykaengitech.com/',
  officialWebsite: 'https://aykaengitech.com/',
  headquarters:
    '18, Rabindra Sarani, Gate No. 2, 7th Floor, Suite No. 710, Poddar Court, Kolkata, West Bengal 700001, India',
  manufacturingFacility: 'Kolkata & Howrah Industrial Region, West Bengal, India',
  overview:
    'AYKA Engitech Private Limited is an engineering and industrial solutions company providing electrical and electronic products, industrial automation, solar energy solutions, AI and IoT technologies, GPS-based monitoring, energy management systems, and industrial machinery installation and maintenance services.',
  description:
    'AYKA Engitech Private Limited is an engineering and industrial solutions company providing electrical and electronic products, industrial automation, solar energy solutions, AI and IoT technologies, GPS-based monitoring, energy management systems, and industrial machinery installation and maintenance services.',
  industries: [
    'Industrial Engineering',
    'Electrical and Electronic Systems',
    'Solar Energy',
    'Industrial Automation',
    'AI and IoT Solutions',
    'Industrial Digitization',
    'Engineering and Manufacturing',
  ],
  contact: {
    company: 'AYKA Engitech Private Limited',
    website: 'https://aykaengitech.com/',
    email: 'info@aykaengitech.com',
    hrEmail: 'hr@aykaengitech.com',
    phone: '+91 1800 123 4567',
    address:
      '18, Rabindra Sarani, Gate No. 2, 7th Floor, Suite No. 710, Poddar Court, Terita Bazar, Tiretti, Kolkata, West Bengal 700001, India',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=18+Rabindra+Sarani+Poddar+Court+Kolkata+700001',
    businessHours: 'Monday to Saturday, 9:00 AM to 6:00 PM',
  },
  services: [
    {
      id: 'solar-panel-services',
      number: '01',
      title: 'Solar Panel Services & Maintenance',
      summary: 'Comprehensive solar panel services, inspection, and maintenance.',
      description:
        'Comprehensive solar panel services, inspection, and preventive/corrective maintenance for rooftop, ground-mounted, and floating solar plants.',
      icon: 'Sun' as EngitechIconName,
      details: [
        'Solar panel inspection & cleaning',
        'Preventive & corrective maintenance',
        'Performance monitoring & fault diagnostics',
      ],
    },
    {
      id: 'industrial-digitization',
      number: '02',
      title: 'Industrial Digitization',
      summary: 'Digitization of industrial workflows and operational data.',
      description:
        'Digitization of industrial workflows, equipment monitoring, and operational data for real-time visibility.',
      icon: 'Cpu' as EngitechIconName,
      details: [
        'Digital plant workflow transformation',
        'Real-time operational data capture',
        'Legacy system integration',
      ],
    },
    {
      id: 'industrial-automation',
      number: '03',
      title: 'Industrial Automation',
      summary: 'End-to-end industrial automation using PLC, SCADA, and IoT.',
      description:
        'End-to-end industrial automation solutions using PLC, SCADA, and IoT monitoring.',
      icon: 'Settings' as EngitechIconName,
      details: [
        'PLC programming & integration',
        'SCADA deployment & visualization',
        'Automated process control',
      ],
    },
    {
      id: 'export-import-electronics',
      number: '04',
      title: 'Export & Import of Industrial Electronics and Electricals',
      summary: 'Global sourcing, export, and import of industrial electronics.',
      description:
        'Global sourcing, export, and import of industrial-grade electronic and electrical components.',
      icon: 'Zap' as EngitechIconName,
      details: [
        'International procurement & import',
        'Export of electrical & electronic equipment',
        'Quality verification',
      ],
    },
    {
      id: 'ai-iot-solutions',
      number: '05',
      title: 'AI and IoT Solutions',
      summary: 'Intelligent AI and IoT solutions for smart industrial operations.',
      description:
        'Intelligent AI and IoT solutions for predictive insights, remote monitoring, and smart industrial operations.',
      icon: 'Activity' as EngitechIconName,
      details: [
        'IoT sensor & edge device deployment',
        'AI-driven analytics & anomaly detection',
        'Remote telemetry & automated alerts',
      ],
    },
    {
      id: 'gps-monitoring',
      number: '06',
      title: 'Cloud-Based Platform for Real-Time Data Monitoring Using GPS',
      summary: 'Cloud-based GPS telemetry for real-time tracking and geofencing.',
      description:
        'Cloud-based GPS telemetry platform for real-time tracking, geofencing, fuel monitoring, and asset visibility.',
      icon: 'Radio' as EngitechIconName,
      details: [
        'Real-Time GPS Tracking',
        'Geofencing & route monitoring',
        'Fuel & asset tracking',
      ],
    },
    {
      id: 'energy-monitoring',
      number: '07',
      title: 'Advanced Energy Monitoring System',
      summary: 'Energy Management Systems (EMS) for real-time power tracking.',
      description:
        'Comprehensive Energy Management Systems (EMS) to track power consumption and improve efficiency.',
      icon: 'Server' as EngitechIconName,
      details: [
        'Real-time power consumption tracking',
        'Load analysis & power quality monitoring',
        'Energy efficiency reporting',
      ],
    },
    {
      id: 'panel-building',
      number: '08',
      title: 'Electrical and Electronic Panel Building',
      summary: 'Design and fabrication of MCC, PCC, APFC, VFD, and HT/LT panels.',
      description:
        'Design, fabrication, and assembly of MCC, PCC, APFC, VFD, Distribution/Feeder Panels, and HT/LT Switchboards.',
      icon: 'Shield' as EngitechIconName,
      details: [
        'MCC, PCC, APFC & VFD Panels',
        'Distribution & Feeder Panels',
        'HT/LT Switchboards',
      ],
    },
    {
      id: 'heavy-machine-installation',
      number: '09',
      title: 'Industrial Heavy Electrical and Electronic Machine Installation and Service',
      summary: 'Installation, commissioning, and servicing for heavy machinery.',
      description:
        'Professional installation, commissioning, and lifecycle servicing for heavy industrial machinery.',
      icon: 'Wrench' as EngitechIconName,
      details: [
        'On-site installation & alignment',
        'Electrical integration & commissioning',
        'Preventive maintenance & repair',
      ],
    },
  ] as EngitechServiceItem[],
  products: [
    {
      id: 'mcc-pcc-panels',
      name: 'MCC & PCC Panels',
      category: 'Electrical Panels',
      description: 'Motor Control Center and Power Control Center panels for industrial power distribution.',
      icon: 'Shield' as EngitechIconName,
    },
    {
      id: 'apfc-vfd-panels',
      name: 'APFC & VFD Panels',
      category: 'Electrical Panels',
      description: 'Automatic Power Factor Correction and Variable Frequency Drive panels.',
      icon: 'Zap' as EngitechIconName,
    },
    {
      id: 'ht-lt-switchboards',
      name: 'HT/LT Switchboards & Feeder Panels',
      category: 'Electrical Panels',
      description: 'High Tension / Low Tension switchboards and distribution feeder panels.',
      icon: 'Server' as EngitechIconName,
    },
    {
      id: 'cable-trays-high-mast',
      name: 'Cable Trays & High Mast Lighting Towers',
      category: 'Industrial Products',
      description: 'Heavy-duty cable management trays and high mast highway/industrial lighting towers.',
      icon: 'Factory' as EngitechIconName,
    },
    {
      id: 'solar-mounting-earthing',
      name: 'Solar Mounting Structures & Chemical Earthing',
      category: 'Solar & Earthing',
      description: 'Durable solar mounting structures and chemical earthing systems.',
      icon: 'Sun' as EngitechIconName,
    },
  ] as EngitechProductItem[],
};

export const aykaEngitechKnowledge: CompanyKnowledge = {
  companyId: 'company-four',
  companyName: 'AYKA Engitech Private Limited',
  websiteUrl: 'https://aykaengitech.com/',
  introduction: AYKA_ENGITECH_PROFILE.overview,
  aboutUs: AYKA_ENGITECH_PROFILE.overview,
  products: AYKA_ENGITECH_PROFILE.products.map((p) => ({
    name: p.name,
    description: p.description,
  })),
  services: AYKA_ENGITECH_PROFILE.services.map((s) => ({
    name: s.title,
    description: s.description,
    details: s.details.join(' '),
  })),
  pricing: [],
  contact: {
    email: AYKA_ENGITECH_PROFILE.contact.email,
    phone: AYKA_ENGITECH_PROFILE.contact.phone,
    supportHours: AYKA_ENGITECH_PROFILE.contact.businessHours,
    website: 'https://aykaengitech.com/',
  },
  address: AYKA_ENGITECH_PROFILE.contact.address,
  faqs: [
    {
      question: 'What is AYKA Engitech?',
      answer: AYKA_ENGITECH_PROFILE.overview,
    },
    {
      question: 'How can I contact AYKA Engitech?',
      answer: `Email: ${AYKA_ENGITECH_PROFILE.contact.email} (HR: ${AYKA_ENGITECH_PROFILE.contact.hrEmail}), Phone: ${AYKA_ENGITECH_PROFILE.contact.phone}, Address: ${AYKA_ENGITECH_PROFILE.contact.address}.`,
    },
  ],
  policies: [],
  additionalInfo: [
    'Founded in 2021.',
    'Headquarters: Kolkata, West Bengal, India.',
    'Manufacturing facility: Murshidabad, West Bengal, India.',
  ],
};

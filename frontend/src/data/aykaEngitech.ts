import { CompanyKnowledge } from '../types/company';

export type EngitechIconName =
  | 'Building2'
  | 'Shield'
  | 'Sun'
  | 'Cpu'
  | 'Zap'
  | 'Cable'
  | 'TowerControl'
  | 'Radio'
  | 'Activity'
  | 'Gauge'
  | 'Factory'
  | 'Compass';

export interface EngitechServiceCategory {
  id: string;
  number: number;
  title: string;
  summary: string;
  icon: EngitechIconName;
  details: string[];
}

export interface EngitechProductItem {
  id: string;
  name: string;
  category: string;
  icon: EngitechIconName;
}

export const AYKA_ENGITECH_PROFILE = {
  companyName: 'AYKA Engitech Private Limited',
  shortName: 'AYKA Engitech',
  industries: [
    'Engineering and EPC',
    'Electrical Manufacturing',
    'Renewable Energy',
    'Defense Technology',
    'IT and Industrial Automation',
    'Industrial Infrastructure',
  ],
  officialWebsite: 'https://aykaengitech.com/',
  headquarters:
    '18, Rabindra Sarani, Gate No. 2, 7th Floor, Suite No. 710, Poddar Court, Terita Bazar, Tiretti, Kolkata, West Bengal – 700001, India.',
  manufacturingFacility: 'Murshidabad, West Bengal.',
  description:
    'AYKA Engitech is an engineering and technology company providing turnkey EPC solutions, electrical infrastructure, industrial manufacturing, solar energy systems, defense infrastructure and smart automation solutions.',
  contact: {
    company: 'AYKA Engitech Private Limited',
    address:
      '18, Rabindra Sarani, Gate No. 2, 7th Floor, Suite No. 710, Poddar Court, Terita Bazar, Tiretti, Kolkata, West Bengal – 700001, India.',
    phone: '+91 1800 123 4567',
    email: 'info@aykaengitech.com',
    businessHours: 'Monday to Saturday, 9:00 AM – 6:00 PM.',
    website: 'https://aykaengitech.com/',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=18+Rabindra+Sarani+Poddar+Court+Kolkata+West+Bengal+700001+India',
  },
  services: [
    {
      id: 'epc-infra',
      number: 1,
      title: 'EPC and Infrastructure Solutions',
      summary:
        'Turnkey Engineering, Procurement, and Construction (EPC) for industrial, electrical, and civil infrastructure projects.',
      icon: 'Building2' as EngitechIconName,
      details: [
        'End-to-end project engineering, procurement, and site execution.',
        'Industrial and utility-grade infrastructure development.',
      ],
    },
    {
      id: 'defense-tech',
      number: 2,
      title: 'Defense Technology',
      summary:
        'Ruggedized systems, defense infrastructure, and mission-critical engineering solutions.',
      icon: 'Shield' as EngitechIconName,
      details: [
        'Defense infrastructure and ruggedized electrical/electronic systems.',
        'High-reliability engineering for strategic applications.',
      ],
    },
    {
      id: 'solar-epc',
      number: 3,
      title: 'Solar Energy and Renewable EPC',
      summary:
        'Turnkey solar energy systems, PV plant engineering, and renewable power infrastructure.',
      icon: 'Sun' as EngitechIconName,
      details: [
        'Solar PV plant design, procurement, and commissioning.',
        'Module mounting structures and renewable grid integration.',
      ],
    },
    {
      id: 'smart-it-automation',
      number: 4,
      title: 'Smart IT and Industrial Automation',
      summary:
        'Industrial automation, SCADA/PLC integration, IoT monitoring, and smart control systems.',
      icon: 'Cpu' as EngitechIconName,
      details: [
        'Automated industrial control and real-time telemetry.',
        'IT-enabled operational monitoring and process optimization.',
      ],
    },
    {
      id: 'panels-switchgear',
      number: 5,
      title: 'Electrical Panels and Switchgear Manufacturing',
      summary:
        'Custom-engineered MCC, PCC, APFC, and VFD panels built for industrial power distribution.',
      icon: 'Zap' as EngitechIconName,
      details: [
        'Motor Control Centers (MCC) and Power Control Centers (PCC).',
        'APFC and VFD panels for power quality and motor control.',
      ],
    },
    {
      id: 'cable-management',
      number: 6,
      title: 'Cable Management Systems',
      summary:
        'Heavy-duty perforated, ladder, and wire mesh cable trays for industrial and commercial routing.',
      icon: 'Cable' as EngitechIconName,
      details: [
        'Perforated Cable Trays, Ladder Cable Trays, and Wire Mesh Cable Trays.',
        'Engineered for safe, organized power and data cabling.',
      ],
    },
    {
      id: 'high-mast-lighting',
      number: 7,
      title: 'High Mast Lighting and Tower Manufacturing',
      summary:
        'High mast lighting towers and octagonal poles for highways, industrial yards, and public infrastructure.',
      icon: 'TowerControl' as EngitechIconName,
      details: [
        'High Mast Lighting Towers and Octagonal Poles.',
        'Designed for highway, port, stadium, and industrial illumination.',
      ],
    },
    {
      id: 'earthing-lightning',
      number: 8,
      title: 'Earthing, Grounding and Lightning Protection',
      summary:
        'Comprehensive earthing, grounding, and lightning protection systems for plant and personnel safety.',
      icon: 'Radio' as EngitechIconName,
      details: [
        'Industrial earthing and grounding systems.',
        'Surge and lightning protection for substations and facilities.',
      ],
    },
    {
      id: 'substation-grid',
      number: 9,
      title: 'Power Substation and Grid Infrastructure',
      summary:
        'Turnkey substation EPC, grid connectivity, and high-voltage power distribution infrastructure.',
      icon: 'Activity' as EngitechIconName,
      details: [
        'Turnkey substation engineering, erection, and commissioning.',
        'Grid infrastructure and power distribution networks.',
      ],
    },
    {
      id: 'ems-smart-grid',
      number: 10,
      title: 'Energy Management and Smart Grid Solutions',
      summary:
        'Smart grid technologies and Energy Management Systems (EMS) for real-time load and efficiency control.',
      icon: 'Gauge' as EngitechIconName,
      details: [
        'Energy Management Systems (EMS) for industrial facilities.',
        'Smart grid monitoring and power optimization.',
      ],
    },
    {
      id: 'industrial-fabrication',
      number: 11,
      title: 'Industrial Manufacturing and Fabrication',
      summary:
        'Precision structural fabrication and electrical manufacturing at the Murshidabad facility.',
      icon: 'Factory' as EngitechIconName,
      details: [
        'Heavy structural fabrication and custom industrial assemblies.',
        'Quality-controlled manufacturing in Murshidabad, West Bengal.',
      ],
    },
    {
      id: 'engineering-consulting',
      number: 12,
      title: 'Engineering Design and Technical Consulting',
      summary:
        'Detailed engineering design, feasibility studies, and technical advisory for complex projects.',
      icon: 'Compass' as EngitechIconName,
      details: [
        'Electrical and structural design engineering.',
        'Technical consulting for EPC and industrial modernization.',
      ],
    },
  ] as EngitechServiceCategory[],
  products: [
    { id: 'mcc', name: 'MCC Panels', category: 'Electrical Panels', icon: 'Zap' },
    { id: 'pcc', name: 'PCC Panels', category: 'Electrical Panels', icon: 'Zap' },
    { id: 'apfc', name: 'APFC Panels', category: 'Power Quality', icon: 'Gauge' },
    { id: 'vfd', name: 'VFD Panels', category: 'Motor Control', icon: 'Cpu' },
    { id: 'mms', name: 'Solar Module Mounting Structures', category: 'Solar Infrastructure', icon: 'Sun' },
    { id: 'perforated-tray', name: 'Perforated Cable Trays', category: 'Cable Management', icon: 'Cable' },
    { id: 'ladder-tray', name: 'Ladder Cable Trays', category: 'Cable Management', icon: 'Cable' },
    { id: 'wire-mesh-tray', name: 'Wire Mesh Cable Trays', category: 'Cable Management', icon: 'Cable' },
    { id: 'high-mast', name: 'High Mast Lighting Towers', category: 'Lighting & Towers', icon: 'TowerControl' },
    { id: 'octagonal-poles', name: 'Octagonal Poles', category: 'Lighting & Towers', icon: 'TowerControl' },
    { id: 'earthing', name: 'Earthing and Grounding Systems', category: 'Safety & Protection', icon: 'Radio' },
    { id: 'ems', name: 'Energy Management Systems', category: 'Smart Grid & EMS', icon: 'Activity' },
  ] as EngitechProductItem[],
};

export const aykaEngitechKnowledge: CompanyKnowledge = {
  companyId: 'company-four',
  companyName: 'AYKA Engitech Private Limited',
  websiteUrl: 'https://aykaengitech.com/',
  introduction:
    'AYKA Engitech is an engineering and technology company providing turnkey EPC solutions, electrical infrastructure, industrial manufacturing, solar energy systems, defense infrastructure and smart automation solutions.',
  aboutUs:
    'Headquartered in Kolkata, West Bengal with a manufacturing facility in Murshidabad, West Bengal, AYKA Engitech Private Limited operates across Engineering and EPC, Electrical Manufacturing, Renewable Energy, Defense Technology, IT and Industrial Automation, and Industrial Infrastructure.',
  products: AYKA_ENGITECH_PROFILE.products.map((p) => ({
    name: p.name,
    description: `${p.category} manufactured/supplied by AYKA Engitech Private Limited.`,
  })),
  services: AYKA_ENGITECH_PROFILE.services.map((s) => ({
    name: s.title,
    description: `${s.summary} ${s.details.join(' ')}`,
  })),
  pricing: [],
  contact: {
    email: 'info@aykaengitech.com',
    phone: '+91 1800 123 4567',
    supportHours: 'Monday to Saturday, 9:00 AM – 6:00 PM.',
    website: 'https://aykaengitech.com/',
  },
  address:
    '18, Rabindra Sarani, Gate No. 2, 7th Floor, Suite No. 710, Poddar Court, Terita Bazar, Tiretti, Kolkata, West Bengal – 700001, India.',
  faqs: [
    {
      question: 'Where is AYKA Engitech located?',
      answer:
        'AYKA Engitech Private Limited is headquartered at 18, Rabindra Sarani, Gate No. 2, 7th Floor, Suite No. 710, Poddar Court, Terita Bazar, Tiretti, Kolkata, West Bengal – 700001, India, with a manufacturing facility in Murshidabad, West Bengal.',
    },
    {
      question: 'What is the official website of AYKA Engitech?',
      answer: 'The official website is https://aykaengitech.com/.',
    },
    {
      question: 'What are the business hours of AYKA Engitech?',
      answer: 'Monday to Saturday, 9:00 AM – 6:00 PM.',
    },
  ],
  policies: [],
  additionalInfo: [
    'Industries: Engineering and EPC, Electrical Manufacturing, Renewable Energy, Defense Technology, IT and Industrial Automation, Industrial Infrastructure.',
    'Manufacturing Facility: Murshidabad, West Bengal.',
  ],
};

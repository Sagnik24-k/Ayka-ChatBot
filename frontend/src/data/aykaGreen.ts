import { CompanyKnowledge } from '../types/company';

export type AykaGreenServiceIcon =
  | 'Wrench'
  | 'Sun'
  | 'Compass'
  | 'Layers'
  | 'Package'
  | 'Cpu'
  | 'FlaskConical'
  | 'FileCheck2'
  | 'Gauge'
  | 'Building2'
  | 'Lightbulb'
  | 'ShieldCheck';

export interface AykaGreenServiceCategory {
  id: string;
  number: number;
  title: string;
  summary: string;
  icon: AykaGreenServiceIcon;
  items: string[];
}

export interface AykaGreenProfile {
  companyName: string;
  shortName: string;
  parentCompany: string;
  industry: string;
  overviewIndustry: string;
  officialWebsite: string;
  headquarters: string;
  description: string;
  contact: {
    officeAddress: string;
    email: string;
    tollFree: string;
    unverifiedNumbers: string[];
    website: string;
    googleMapsUrl: string;
  };
  services: AykaGreenServiceCategory[];
}

export const AYKA_GREEN_PROFILE: AykaGreenProfile = {
  companyName: 'Ayka Green Energy',
  shortName: 'Ayka Green',
  parentCompany: 'Ayka Engitech Private Limited',
  industry: 'Renewable Energy, Solar Power and Industrial Solar Engineering.',
  overviewIndustry: 'Solar Energy and Renewable Energy.',
  officialWebsite: 'https://green.aykaengitech.com/',
  headquarters: 'Kolkata, West Bengal, India',
  description:
    'Ayka Green provides solar energy solutions, engineering services, solar plant installation, commissioning, operation and maintenance, automation, testing, and solar EPC solutions across India.',
  contact: {
    officeAddress: '18, Rabindra Sarani, Kolkata, West Bengal – 700001, India.',
    email: 'info@aykaengitech.com',
    tollFree: '1800 833 8255',
    unverifiedNumbers: ['+91 (000) 123-4567', '+91 (000) 765-4321'],
    website: 'https://green.aykaengitech.com/',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=18+Rabindra+Sarani+Kolkata+West+Bengal+700001+India',
  },
  services: [
    {
      id: 'om',
      number: 1,
      title: 'Solar Plant Operation and Maintenance (O&M)',
      summary:
        'End-to-end preventive, corrective, and SCADA-backed O&M to maximize solar plant uptime and energy yield.',
      icon: 'Wrench',
      items: [
        'Solar panel inspection and cleaning.',
        'Preventive and corrective maintenance.',
        'Performance Ratio optimization.',
        'CUF improvement.',
        '24/7 SCADA monitoring.',
        'Drone-based thermal scanning.',
        'Fault detection and rectification.',
        'Inverter inspection and maintenance.',
      ],
    },
    {
      id: 'installation',
      number: 2,
      title: 'Solar Plant Installation and Commissioning',
      summary:
        'Complete mechanical and electrical installation, testing, and commissioning for rooftop, ground-mounted, and floating solar plants.',
      icon: 'Sun',
      items: [
        'Rooftop solar installation.',
        'Ground-mounted solar installation.',
        'Floating solar installation.',
        'Electrical equipment installation.',
        'Solar plant commissioning.',
        'Testing and verification before handover.',
      ],
    },
    {
      id: 'design-engineering',
      number: 3,
      title: 'Solar Plant Design and Engineering',
      summary:
        'Precision solar plant layout, 3D modelling, shadow analysis, and customized electrical engineering.',
      icon: 'Compass',
      items: [
        'Solar plant layout design.',
        'Electrical system design.',
        'Technical drawings.',
        '3D modelling.',
        'Site feasibility analysis.',
        'Shadow analysis.',
        'Customized solar project planning.',
      ],
    },
    {
      id: 'structural-manufacturing',
      number: 4,
      title: 'Manufacturing of Structural Materials',
      summary:
        'In-house manufacturing of Module Mounting Structures, LT Power Distribution Panels, and GI/Perforated Cable Trays.',
      icon: 'Layers',
      items: [
        'Solar Module Mounting Structures (MMS).',
        'LT Power Distribution Panels.',
        'GI Ladder Cable Trays.',
        'Perforated Cable Trays.',
        'Solar installation structural materials.',
      ],
    },
    {
      id: 'import-assembly',
      number: 5,
      title: 'Solar Plant Material Import and Assembly',
      summary:
        'Global procurement, supplier sourcing, component assembly, logistics, warehousing, and Factory Acceptance Testing (FAT).',
      icon: 'Package',
      items: [
        'Material procurement.',
        'Supplier sourcing.',
        'Material planning.',
        'Component assembly.',
        'Transportation and logistics.',
        'Warehousing and distribution.',
        'Factory Acceptance Testing (FAT).',
      ],
    },
    {
      id: 'automation',
      number: 6,
      title: 'Solar Plant Automation',
      summary:
        'PLC, SCADA, and IoT-based real-time plant monitoring with digital fault detection and automated safety systems.',
      icon: 'Cpu',
      items: [
        'PLC automation.',
        'SCADA systems.',
        'IoT-based monitoring.',
        'Real-time plant monitoring.',
        'Digital fault detection.',
        'Automated safety systems.',
        'Remote performance monitoring.',
      ],
    },
    {
      id: 'testing',
      number: 7,
      title: 'Solar Module and Equipment Testing',
      summary:
        'Comprehensive quality assurance and performance testing for solar modules, transformers, inverters, and structures.',
      icon: 'FlaskConical',
      items: [
        'Solar module testing.',
        'Transformer testing.',
        'Inverter testing.',
        'Electrical equipment testing.',
        'Structural testing.',
        'Performance testing.',
        'Quality assurance.',
      ],
    },
    {
      id: 'cea-approval',
      number: 8,
      title: 'Solar Plant Drawing and CEA Approval Services',
      summary:
        'Technical drawings, engineering documentation, and Central Electricity Authority (CEA) approval-related services.',
      icon: 'FileCheck2',
      items: [
        'Solar plant technical drawings.',
        'Engineering documentation.',
        'CEA approval-related services.',
      ],
    },
    {
      id: 'calibration',
      number: 9,
      title: 'MFM and Energy Meter Calibration',
      summary:
        'Accurate MFM and energy meter calibration along with NABL certification-related services.',
      icon: 'Gauge',
      items: [
        'MFM calibration.',
        'Energy meter calibration.',
        'NABL certification-related services.',
      ],
    },
    {
      id: 'epc',
      number: 10,
      title: 'Solar EPC Solutions',
      summary:
        'Turnkey Solar EPC solutions for rooftop, ground-mounted, floating, industrial, utility-scale, and residential smart solar.',
      icon: 'Building2',
      items: [
        'Rooftop Solar PV Plants.',
        'Ground-Mounted Solar PV Plants.',
        'Floating Solar PV Plants.',
        'Industrial and Utility-Scale Solar.',
        'Residential Smart Solar Systems.',
      ],
    },
    {
      id: 'consulting',
      number: 11,
      title: 'Energy Consulting and System Upgrades',
      summary:
        'Strategic solar energy consulting, feasibility studies, system modernization, and efficiency upgrades.',
      icon: 'Lightbulb',
      items: [
        'Solar energy consulting.',
        'Customized energy strategies.',
        'Site inspection and feasibility studies.',
        'Solar system modernization.',
        'Solar system upgrades.',
        'Efficiency improvement.',
      ],
    },
    {
      id: 'safety',
      number: 12,
      title: 'Plant Safety and Zero-Harm Solutions',
      summary:
        'Comprehensive HSE compliance, PPE & LOTO protocols, fire mitigation, IR thermography, and surge/lightning protection.',
      icon: 'ShieldCheck',
      items: [
        'Personnel safety and PPE protocols.',
        'Lock-Out Tag-Out (LOTO) procedures.',
        'Fire mitigation and thermal safety.',
        'Drone-based IR thermography.',
        'AI/SCADA-based fault detection.',
        'Structural and wind-load safety.',
        'Electrical surge and lightning protection.',
        'HSE compliance.',
      ],
    },
  ],
};

export const aykaGreenKnowledge: CompanyKnowledge = {
  companyId: 'company-five',
  companyName: 'Ayka Green Energy',
  websiteUrl: 'https://green.aykaengitech.com/',
  introduction:
    'Ayka Green Energy (parent company: Ayka Engitech Private Limited) operates in Renewable Energy, Solar Power and Industrial Solar Engineering.',
  aboutUs:
    'Ayka Green provides solar energy solutions, engineering services, solar plant installation, commissioning, operation and maintenance, automation, testing, and solar EPC solutions across India. Headquartered in Kolkata, West Bengal, India.',
  products: [
    {
      name: 'Rooftop Solar PV Plants',
      description: 'Turnkey rooftop solar PV plant EPC and installation solutions.',
    },
    {
      name: 'Ground-Mounted Solar PV Plants',
      description: 'Utility and industrial-scale ground-mounted solar PV plant solutions.',
    },
    {
      name: 'Floating Solar PV Plants',
      description: 'Specialized floating solar PV plant design, installation, and EPC.',
    },
    {
      name: 'Residential Smart Solar Systems',
      description: 'Smart residential solar PV systems engineered for efficiency.',
    },
    {
      name: 'Solar Module Mounting Structures (MMS) & Panels',
      description:
        'Manufactured Solar Module Mounting Structures (MMS), LT Power Distribution Panels, GI Ladder Cable Trays, and Perforated Cable Trays.',
    },
  ],
  services: AYKA_GREEN_PROFILE.services.map((s) => ({
    name: s.title,
    description: `${s.summary} Includes: ${s.items.join(' ')}`,
  })),
  pricing: [],
  contact: {
    email: 'info@aykaengitech.com',
    phone: '1800 833 8255 (Toll-Free)',
    supportHours: 'Contact via toll-free 1800 833 8255 or email info@aykaengitech.com',
    website: 'https://green.aykaengitech.com/',
  },
  address: '18, Rabindra Sarani, Kolkata, West Bengal – 700001, India.',
  faqs: [
    {
      question: 'Where is Ayka Green located?',
      answer:
        "Ayka Green's office is located at 18, Rabindra Sarani, Kolkata, West Bengal – 700001, India.",
    },
    {
      question: 'What is the contact email for Ayka Green?',
      answer: 'You can contact Ayka Green at info@aykaengitech.com.',
    },
    {
      question: 'Does Ayka Green provide rooftop solar installation?',
      answer:
        'Yes, Ayka Green lists rooftop solar installation and rooftop Solar PV plant solutions among its services.',
    },
    {
      question: 'Who is the parent company of Ayka Green Energy?',
      answer: 'Ayka Green Energy is a company under Ayka Engitech Private Limited.',
    },
    {
      question: 'What is the official website of Ayka Green?',
      answer: 'The official website is https://green.aykaengitech.com/.',
    },
  ],
  policies: [
    {
      title: 'Plant Safety and Zero-Harm Solutions',
      summary:
        'Strict HSE compliance, personnel safety and PPE protocols, Lock-Out Tag-Out (LOTO) procedures, fire mitigation, and electrical surge and lightning protection.',
    },
  ],
  additionalInfo: [
    'Parent Company: Ayka Engitech Private Limited.',
    'Industry: Renewable Energy, Solar Power and Industrial Solar Engineering.',
    'Headquarters: Kolkata, West Bengal, India.',
    'Toll-Free Number: 1800 833 8255.',
  ],
};

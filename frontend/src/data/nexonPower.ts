import { CompanyKnowledge } from '../types/company';

export type NexonIconName =
  | 'Zap'
  | 'Activity'
  | 'TrendingUp'
  | 'Bell'
  | 'DollarSign'
  | 'Leaf'
  | 'Sliders'
  | 'FileSpreadsheet'
  | 'BarChart3'
  | 'Eye'
  | 'Server'
  | 'Cpu'
  | 'ShieldCheck'
  | 'Building2'
  | 'Wrench'
  | 'Layers';

export const NEXON_POWER_PROFILE = {
  companyName: 'Nexon Power',
  parentCompany: 'Ayka Engitech Private Limited',
  industries: [
    'Energy Management',
    'Power Monitoring',
    'Industrial Automation',
    'Smart Grid Technology',
    'Energy Analytics',
    'Power System Management',
  ],
  officialWebsite: 'https://nexonpower.com/',
  description:
    'Nexon Power is an energy management and power monitoring software platform designed to help businesses monitor, analyze, control and optimize electrical power systems.',
  stats: [
    { label: 'Happy Clients', value: '1,000+' },
    { label: 'Installations', value: '200+' },
    { label: 'Support', value: '24/7' },
  ],
  services: [
    {
      id: 'ems',
      number: 1,
      title: 'Energy Management System',
      summary: 'Centralized platform to monitor, analyze, and optimize electrical energy consumption across facilities.',
      icon: 'Zap' as NexonIconName,
      details: ['Unified energy visibility across sites and feeders.', 'Supports operational efficiency and load balancing.'],
    },
    {
      id: 'realtime-monitoring',
      number: 2,
      title: 'Real-Time Power Monitoring',
      summary: 'Continuous live tracking of voltage, current, power factor, frequency, and load parameters.',
      icon: 'Activity' as NexonIconName,
      details: ['Live electrical parameter dashboards.', 'Immediate visibility into distribution network health.'],
    },
    {
      id: 'predictive-analytics',
      number: 3,
      title: 'Predictive Analytics',
      summary: 'Data-driven analytics to forecast demand, detect anomalies, and support predictive maintenance.',
      icon: 'TrendingUp' as NexonIconName,
      details: ['Trend analysis for load and equipment behavior.', 'Early identification of potential power system issues.'],
    },
    {
      id: 'smart-alerts',
      number: 4,
      title: 'Smart Alerts and Notifications',
      summary: 'Automated threshold alerts and notifications for abnormal power events and equipment faults.',
      icon: 'Bell' as NexonIconName,
      details: ['Configurable alert rules for critical parameters.', 'Faster incident response to minimize downtime.'],
    },
    {
      id: 'cost-optimization',
      number: 5,
      title: 'Energy Cost Optimization',
      summary: 'Energy analysis and cost optimization capabilities to help businesses identify energy inefficiencies.',
      icon: 'DollarSign' as NexonIconName,
      details: ['Pinpoint high-consumption zones and peak demand drivers.', 'Reduce energy waste through actionable insights.'],
    },
    {
      id: 'carbon-tracking',
      number: 6,
      title: 'Carbon Footprint Tracking',
      summary: 'Track energy-related emissions and support corporate sustainability reporting.',
      icon: 'Leaf' as NexonIconName,
      details: ['Monitor carbon impact alongside kWh consumption.', 'Support ESG and sustainability initiatives.'],
    },
    {
      id: 'remote-control',
      number: 7,
      title: 'Remote Device Control',
      summary: 'Secure remote monitoring and control of connected electrical assets and distribution devices.',
      icon: 'Sliders' as NexonIconName,
      details: ['Remote operational control for authorized personnel.', 'Streamlined management of distributed assets.'],
    },
    {
      id: 'tariff-management',
      number: 8,
      title: 'Tariff Management',
      summary: 'Manage utility tariff structures, time-of-use rates, and billing reconciliation.',
      icon: 'FileSpreadsheet' as NexonIconName,
      details: ['Track energy costs against utility tariff slabs.', 'Support accurate cost allocation and budgeting.'],
    },
    {
      id: 'custom-reports',
      number: 9,
      title: 'Customizable Reports and Dashboards',
      summary: 'Flexible reporting and role-based dashboards tailored for operations and management teams.',
      icon: 'BarChart3' as NexonIconName,
      details: ['Configurable KPIs and scheduled energy reports.', 'Clear executive and engineering views.'],
    },
    {
      id: 'data-visualization',
      number: 10,
      title: 'Data and Asset Visualization',
      summary: 'Interactive visual representations of power networks, meters, and facility assets.',
      icon: 'Eye' as NexonIconName,
      details: ['Visualizing complex electrical distribution data.', 'Simplified asset-level performance tracking.'],
    },
  ],
  products: [
    {
      id: 'voltstream',
      name: 'VoltStream Analytics',
      category: 'Power Monitoring & EMS',
      description: 'Advanced power monitoring and energy management software for real-time visibility and control of electrical distribution systems.',
      icon: 'Zap' as NexonIconName,
      details: 'Provides real-time visibility, load analysis, and centralized control across electrical distribution networks.',
    },
    {
      id: 'gridcore',
      name: 'GridCore Operations',
      category: 'SCADA & Distribution',
      description: 'SCADA system for monitoring and controlling power distribution networks.',
      icon: 'Server' as NexonIconName,
      details: 'Supervisory control and data acquisition (SCADA) platform engineered for power distribution network operations.',
    },
    {
      id: 'microverse',
      name: 'MicroVerse Energy',
      category: 'Microgrid Management',
      description: 'Intelligent microgrid energy management software for distributed energy resources and grid resilience.',
      icon: 'Layers' as NexonIconName,
      details: 'Coordinates distributed energy resources (DERs) to improve microgrid stability and resilience.',
    },
    {
      id: 'commissionai',
      name: 'CommissionAI',
      category: 'Digital Commissioning',
      description: 'Digital commissioning tool for electrical system testing and documentation.',
      icon: 'Wrench' as NexonIconName,
      details: 'Streamlines electrical system testing workflows and digital commissioning documentation.',
    },
    {
      id: 'datapulse',
      name: 'DataPulse Guardian',
      category: 'Data Center DCIM',
      description: 'Data Center Infrastructure Management software for critical facilities.',
      icon: 'ShieldCheck' as NexonIconName,
      details: 'Monitors critical facility power and infrastructure to support high-availability data centers.',
    },
    {
      id: 'ionlogic',
      name: 'IonLogic Enterprise',
      category: 'Enterprise Power Management',
      description: 'Enterprise-level power management platform for energy analysis and reporting.',
      icon: 'Cpu' as NexonIconName,
      details: 'Designed for multi-site enterprise energy analysis, benchmarking, and consolidated reporting.',
    },
    {
      id: 'facilitysmart',
      name: 'FacilitySmart Hub',
      category: 'Building Management',
      description: 'Building management software for comfort, efficiency and sustainability.',
      icon: 'Building2' as NexonIconName,
      details: 'Integrates building energy and operational controls for occupant comfort and sustainability.',
    },
    {
      id: 'powermatrix',
      name: 'PowerMatrix Suite',
      category: 'Predictive Maintenance',
      description: 'Software suite for power system monitoring, analysis and predictive maintenance.',
      icon: 'Activity' as NexonIconName,
      details: 'Combines power system monitoring, diagnostics, and predictive maintenance analytics.',
    },
  ],
  features: [
    { id: 'f1', title: 'Real-Time Monitoring', short: 'Live tracking of electrical parameters.', detail: 'Continuous visibility into voltage, current, power factor, and load across your facility.', icon: 'Activity' as NexonIconName },
    { id: 'f2', title: 'Predictive Analytics', short: 'Forecast demand and detect anomalies.', detail: 'Analyze historical and live trends to anticipate equipment issues before failures occur.', icon: 'TrendingUp' as NexonIconName },
    { id: 'f3', title: 'Smart Alerts', short: 'Instant notifications on threshold breaches.', detail: 'Automated alerts help engineering teams respond rapidly to power quality or load events.', icon: 'Bell' as NexonIconName },
    { id: 'f4', title: 'Cost Optimization', short: 'Identify and reduce energy waste.', detail: 'Pinpoint inefficiencies and peak demand drivers to lower overall electricity expenses.', icon: 'DollarSign' as NexonIconName },
    { id: 'f5', title: 'Carbon Footprint Tracking', short: 'Monitor energy-related emissions.', detail: 'Track carbon metrics alongside energy usage to support sustainability goals.', icon: 'Leaf' as NexonIconName },
    { id: 'f6', title: 'Remote Device Control', short: 'Manage connected assets remotely.', detail: 'Authorized operators can monitor and control electrical distribution devices from anywhere.', icon: 'Sliders' as NexonIconName },
    { id: 'f7', title: 'Tariff Management', short: 'Align usage with utility tariff slabs.', detail: 'Track time-of-use rates and utility billing structures for accurate cost control.', icon: 'FileSpreadsheet' as NexonIconName },
    { id: 'f8', title: 'Customizable Reports and Dashboards', short: 'Tailored KPIs and scheduled reports.', detail: 'Build custom views for facility managers, engineers, and executive leadership.', icon: 'BarChart3' as NexonIconName },
    { id: 'f9', title: 'Data and Asset Visualization', short: 'Clear visual network & asset views.', detail: 'Interactive dashboards that make complex power distribution data easy to interpret.', icon: 'Eye' as NexonIconName },
  ],
  faqs: [
    {
      question: 'What is Nexon Power?',
      answer: 'Nexon Power is an Energy Management System designed to help businesses monitor, analyze and optimize their energy consumption in real time.',
    },
    {
      question: 'How does the system help in cost reduction?',
      answer: 'Nexon Power provides energy analysis, tariff management, and cost optimization capabilities to help businesses identify energy inefficiencies and reduce waste.',
    },
    {
      question: 'Is the system compatible with existing hardware?',
      answer: "Sorry, I don't currently have this information in my knowledge base. Please contact Nexon Power for further assistance.",
    },
    {
      question: 'Do you offer cloud-based or on-premise solutions?',
      answer: "Sorry, I don't currently have this information in my knowledge base. Please contact Nexon Power for further assistance.",
    },
    {
      question: 'How secure is my energy data?',
      answer: "Sorry, I don't currently have this information in my knowledge base. Please contact Nexon Power for further assistance.",
    },
  ],
  contact: {
    company: 'Nexon Power',
    parentCompany: 'Ayka Engitech Private Limited',
    address:
      '18, Rabindra Sarani, Terita Bazar, Poddar Court, near Tea Board of India, Kolkata, West Bengal – 700001, India.',
    mainPhones: ['+91 7044442886', '+91 1800 833 8255'],
    footerPhone: '+91 1800 123 4567',
    mainEmails: ['info@aykaengitech.com', 'support@aykaengitech.com'],
    footerEmail: 'info@nexonpower.com',
    businessHours: 'Monday to Saturday: 10:00 AM – 7:00 PM. Sunday: Closed.',
    website: 'https://nexonpower.com/',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=18+Rabindra+Sarani+Poddar+Court+Tea+Board+of+India+Kolkata+700001+India',
  },
};

export const nexonPowerKnowledge: CompanyKnowledge = {
  companyId: 'company-one',
  companyName: 'Nexon Power',
  websiteUrl: 'https://nexonpower.com/',
  introduction:
    'Nexon Power is an Energy Management System designed to help businesses monitor, analyze and optimize their energy consumption in real time.',
  aboutUs:
    'Nexon Power (parent company: Ayka Engitech Private Limited) is an energy management and power monitoring software platform with 1,000+ Happy Clients, 200+ Installations, and 24/7 Support.',
  products: NEXON_POWER_PROFILE.products.map((p) => ({
    name: p.name,
    description: p.description,
  })),
  services: NEXON_POWER_PROFILE.services.map((s) => ({
    name: s.title,
    description: `${s.summary} ${s.details.join(' ')}`,
  })),
  pricing: [],
  contact: {
    email: 'info@aykaengitech.com, support@aykaengitech.com (Footer: info@nexonpower.com)',
    phone: '+91 7044442886, +91 1800 833 8255 (Footer: +91 1800 123 4567)',
    supportHours: 'Monday to Saturday: 10:00 AM – 7:00 PM. Sunday: Closed.',
    website: 'https://nexonpower.com/',
  },
  address:
    '18, Rabindra Sarani, Terita Bazar, Poddar Court, near Tea Board of India, Kolkata, West Bengal – 700001, India.',
  faqs: NEXON_POWER_PROFILE.faqs,
  policies: [],
  additionalInfo: [
    'Parent Company: Ayka Engitech Private Limited.',
    'Website Statistics: 1,000+ Happy Clients, 200+ Installations, 24/7 Support.',
    'Industries: Energy Management, Power Monitoring, Industrial Automation, Smart Grid Technology, Energy Analytics, Power System Management.',
  ],
};

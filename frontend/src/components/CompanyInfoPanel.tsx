import React, { useState } from 'react';
import {
  ExternalLink,
  Globe,
  CheckCircle2,
  Info,
  Sun,
  Layers,
  Mail,
  Maximize2,
  Minimize2,
  Factory,
  Package,
  Zap,
} from 'lucide-react';
import { COMPANIES, getCompanyById } from '../data/companies';
import { CompanyContextId } from '../types/company';
import { CompanyOverview } from './CompanyOverview';
import { CompanyServices } from './CompanyServices';
import { CompanyContact } from './CompanyContact';
import { EngitechOverview } from './EngitechOverview';
import { EngitechServices } from './EngitechServices';
import { EngitechProducts } from './EngitechProducts';
import { EngitechContact } from './EngitechContact';
import { NexonOverview } from './NexonOverview';
import { NexonServices } from './NexonServices';
import { NexonProducts } from './NexonProducts';
import { NexonFeatures } from './NexonFeatures';
import { NexonFaqs } from './NexonFaqs';
import { NexonContact } from './NexonContact';

type AykaGreenTab = 'overview' | 'services' | 'contact';
type EngitechTab = 'overview' | 'services' | 'products' | 'contact';
type NexonTab = 'overview' | 'services' | 'products' | 'features' | 'faqs' | 'contact';

interface CompanyInfoPanelProps {
  selectedCompany: CompanyContextId;
  isOpen: boolean;
}

export const CompanyInfoPanel: React.FC<CompanyInfoPanelProps> = ({
  selectedCompany,
  isOpen,
}) => {
  const [activeTab, setActiveTab] = useState<AykaGreenTab>('overview');
  const [engitechTab, setEngitechTab] = useState<EngitechTab>('overview');
  const [nexonTab, setNexonTab] = useState<NexonTab>('overview');
  const [isExpanded, setIsExpanded] = useState(false);

  if (!isOpen) return null;

  const company = selectedCompany === 'all' ? null : getCompanyById(selectedCompany);

  // Dedicated Nexon Power experience with 6 navigation tabs
  if (selectedCompany === 'company-one') {
    const tabs: { id: NexonTab; label: string }[] = [
      { id: 'overview', label: 'Overview' },
      { id: 'services', label: 'Services' },
      { id: 'products', label: 'Products' },
      { id: 'features', label: 'Features' },
      { id: 'faqs', label: 'FAQs' },
      { id: 'contact', label: 'Contact Us' },
    ];

    return (
      <aside
        className={`fixed inset-y-0 right-0 z-40 flex h-full w-full flex-col border-l border-slate-200 bg-slate-50 shadow-xl transition-all duration-200 sm:w-[440px] xl:static xl:z-auto xl:shadow-none dark:border-slate-800 dark:bg-slate-900 ${
          isExpanded ? 'xl:w-[660px]' : 'xl:w-[430px]'
        } shrink-0`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-4 py-3 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 text-slate-950">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold">Nexon Power</h3>
              <p className="text-[10px] font-medium text-cyan-300">
                Ayka Engitech Private Limited
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            title={isExpanded ? 'Collapse panel' : 'Expand panel'}
            className="hidden rounded-lg border border-slate-700 p-1.5 text-slate-300 transition-colors hover:bg-slate-800 xl:inline-flex"
          >
            {isExpanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>

        <div className="flex flex-wrap gap-1 border-b border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setNexonTab(tab.id)}
              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
                nexonTab === tab.id
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {nexonTab === 'overview' && (
            <NexonOverview
              onNavigateToServices={() => setNexonTab('services')}
              onNavigateToProducts={() => setNexonTab('products')}
            />
          )}
          {nexonTab === 'services' && (
            <NexonServices onNavigateToContact={() => setNexonTab('contact')} />
          )}
          {nexonTab === 'products' && <NexonProducts />}
          {nexonTab === 'features' && <NexonFeatures />}
          {nexonTab === 'faqs' && <NexonFaqs />}
          {nexonTab === 'contact' && <NexonContact />}
        </div>
      </aside>
    );
  }

  // Dedicated AYKA Engitech experience with Overview, Services, Products, and Contact Us
  if (selectedCompany === 'company-four') {
    return (
      <aside
        className={`fixed inset-y-0 right-0 z-40 flex h-full w-full flex-col border-l border-slate-200 bg-slate-50 shadow-xl transition-all duration-200 sm:w-[440px] xl:static xl:z-auto xl:shadow-none dark:border-slate-800 dark:bg-slate-900 ${
          isExpanded ? 'xl:w-[640px]' : 'xl:w-[420px]'
        } shrink-0`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-4 py-3 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <Factory className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold">AYKA Engitech</h3>
              <p className="text-[10px] font-medium text-emerald-300">
                AYKA Engitech Private Limited
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            title={isExpanded ? 'Collapse panel' : 'Expand panel'}
            className="hidden rounded-lg border border-slate-700 p-1.5 text-slate-300 transition-colors hover:bg-slate-800 xl:inline-flex"
          >
            {isExpanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>

        <div className="grid grid-cols-4 gap-1 border-b border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setEngitechTab('overview')}
            className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[11px] font-semibold transition-all ${
              engitechTab === 'overview'
                ? 'bg-slate-900 text-white dark:bg-emerald-600'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Info className="h-3.5 w-3.5" />
            Overview
          </button>
          <button
            type="button"
            onClick={() => setEngitechTab('services')}
            className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[11px] font-semibold transition-all ${
              engitechTab === 'services'
                ? 'bg-slate-900 text-white dark:bg-emerald-600'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Services
          </button>
          <button
            type="button"
            onClick={() => setEngitechTab('products')}
            className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[11px] font-semibold transition-all ${
              engitechTab === 'products'
                ? 'bg-slate-900 text-white dark:bg-emerald-600'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Package className="h-3.5 w-3.5" />
            Products
          </button>
          <button
            type="button"
            onClick={() => setEngitechTab('contact')}
            className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[11px] font-semibold transition-all ${
              engitechTab === 'contact'
                ? 'bg-slate-900 text-white dark:bg-emerald-600'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Mail className="h-3.5 w-3.5" />
            Contact
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {engitechTab === 'overview' && (
            <EngitechOverview
              onNavigateToServices={() => setEngitechTab('services')}
              onNavigateToProducts={() => setEngitechTab('products')}
            />
          )}
          {engitechTab === 'services' && (
            <EngitechServices onNavigateToContact={() => setEngitechTab('contact')} />
          )}
          {engitechTab === 'products' && <EngitechProducts />}
          {engitechTab === 'contact' && <EngitechContact />}
        </div>
      </aside>
    );
  }

  // Dedicated Ayka Green experience with Overview, Services, and Contact Us
  if (selectedCompany === 'company-five') {
    return (
      <aside
        className={`fixed inset-y-0 right-0 z-40 flex h-full w-full flex-col border-l border-emerald-200/80 bg-gradient-to-b from-white to-emerald-50/30 shadow-xl transition-all duration-200 sm:w-[440px] xl:static xl:z-auto xl:shadow-none dark:border-emerald-900/40 dark:from-slate-900 dark:to-slate-900 ${
          isExpanded ? 'xl:w-[620px]' : 'xl:w-[420px]'
        } shrink-0`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-emerald-100 bg-white/90 px-4 py-3 backdrop-blur-sm dark:border-emerald-900/40 dark:bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-green-600 text-white shadow-sm">
              <Sun className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Ayka Green
              </h3>
              <p className="text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                Ayka Green Energy
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            title={isExpanded ? 'Collapse panel' : 'Expand panel'}
            className="hidden rounded-lg border border-slate-200 p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 xl:inline-flex dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            {isExpanded ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Three Dedicated Navigation Options: Overview, Services, Contact Us */}
        <div className="grid grid-cols-3 gap-1 border-b border-emerald-100 bg-emerald-50/50 p-1.5 dark:border-emerald-900/40 dark:bg-slate-800/50">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-all ${
              activeTab === 'overview'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-white hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Info className="h-3.5 w-3.5" />
            Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('services')}
            className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-all ${
              activeTab === 'services'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-white hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Services
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('contact')}
            className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-all ${
              activeTab === 'contact'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-white hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Mail className="h-3.5 w-3.5" />
            Contact Us
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === 'overview' && (
            <CompanyOverview onNavigateToServices={() => setActiveTab('services')} />
          )}
          {activeTab === 'services' && (
            <CompanyServices onNavigateToContact={() => setActiveTab('contact')} />
          )}
          {activeTab === 'contact' && <CompanyContact />}
        </div>
      </aside>
    );
  }

  return (
    <aside className="hidden h-full w-80 shrink-0 flex-col overflow-y-auto border-l border-slate-200/80 bg-white p-5 xl:flex dark:border-slate-800 dark:bg-slate-900">
      {company ? (
        <div className="space-y-5">
          <div>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${company.badgeColor}`}
            >
              Connected Company
            </span>
            <h3 className="mt-2.5 text-lg font-bold text-slate-900 dark:text-white">
              {company.name}
            </h3>
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              {company.tagline}
            </p>
          </div>

          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {company.description}
          </p>

          <a
            href={company.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Globe className="h-3.5 w-3.5" />
            Visit Website
            <ExternalLink className="h-3 w-3" />
          </a>

          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Available Services
            </h4>
            <ul className="space-y-2">
              {company.services.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Quick Information
            </h4>
            <div className="space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-800/60">
              {company.quickInfo.map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
                    {item.label}
                  </p>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Info className="h-3 w-3" />
              Multi-Company Mode
            </span>
            <h3 className="mt-2.5 text-lg font-bold text-slate-900 dark:text-white">
              All Companies
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Ayka is currently searching across all six connected companies. Select a specific
              company in the left sidebar to focus on its dedicated knowledge base.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Connected Websites
            </h4>
            {COMPANIES.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {c.name}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {c.tagline}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

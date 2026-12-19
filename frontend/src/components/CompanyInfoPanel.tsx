import React from 'react';
import { ExternalLink, Globe, CheckCircle2, Info } from 'lucide-react';
import { COMPANIES, getCompanyById } from '../data/companies';
import { CompanyContextId } from '../types/company';

interface CompanyInfoPanelProps {
  selectedCompany: CompanyContextId;
  isOpen: boolean;
}

export const CompanyInfoPanel: React.FC<CompanyInfoPanelProps> = ({
  selectedCompany,
  isOpen,
}) => {
  if (!isOpen) return null;

  const company = selectedCompany === 'all' ? null : getCompanyById(selectedCompany);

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
              Ayka is currently searching across all five connected companies. Select a specific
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

import React, { useState } from 'react';
import {
  Building2,
  Cpu,
  ShoppingBag,
  HeartPulse,
  Landmark,
  Sun,
  Factory,
  Zap,
  Globe,
  Search,
} from 'lucide-react';
import { COMPANIES } from '../data/companies';
import { CompanyContextId, CompanyIconName } from '../types/company';

interface CompanyListProps {
  selectedCompany: CompanyContextId;
  onSelectCompany: (companyId: CompanyContextId) => void;
}

const ICON_MAP: Record<CompanyIconName, React.FC<{ className?: string }>> = {
  Building2,
  Cpu,
  ShoppingBag,
  HeartPulse,
  Landmark,
  Sun,
  Factory,
  Zap,
};

export const CompanyList: React.FC<CompanyListProps> = ({
  selectedCompany,
  onSelectCompany,
}) => {
  const [search, setSearch] = useState('');

  const filteredCompanies = COMPANIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.tagline.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-1">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Connected Companies
        </span>
      </div>

      {/* Searchable company input */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter companies..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-700 placeholder-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:placeholder-slate-500"
        />
      </div>

      <div className="space-y-1">
        {/* All Companies Option */}
        <button
          type="button"
          onClick={() => onSelectCompany('all')}
          className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-all ${
            selectedCompany === 'all'
              ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10 text-indigo-700 ring-1 ring-indigo-500/30 dark:from-blue-500/20 dark:to-purple-500/20 dark:text-indigo-300'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
          }`}
        >
          <div
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
              selectedCompany === 'all'
                ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white'
                : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">All Companies</p>
            <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
              Search across all 6 companies
            </p>
          </div>
          {selectedCompany === 'all' && (
            <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />
          )}
        </button>

        {/* Five Companies */}
        {filteredCompanies.map((company) => {
          const Icon = ICON_MAP[company.icon];
          const isActive = selectedCompany === company.id;

          return (
            <button
              key={company.id}
              type="button"
              onClick={() => onSelectCompany(company.id)}
              className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10 text-indigo-700 ring-1 ring-indigo-500/30 dark:from-blue-500/20 dark:to-purple-500/20 dark:text-indigo-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
              }`}
            >
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  isActive
                    ? `bg-gradient-to-br ${company.accentGradient} text-white`
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{company.name}</p>
                <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                  {company.tagline}
                </p>
              </div>
              {isActive && (
                <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

import React from 'react';
import {
  Building2,
  ExternalLink,
  Factory,
  Globe,
  Leaf,
  MapPin,
  Sun,
} from 'lucide-react';
import { AYKA_GREEN_PROFILE } from '../data/aykaGreen';

interface CompanyOverviewProps {
  onNavigateToServices?: () => void;
}

export const CompanyOverview: React.FC<CompanyOverviewProps> = ({
  onNavigateToServices,
}) => {
  const profile = AYKA_GREEN_PROFILE;

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Hero Banner */}
      <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 p-5 text-white shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Sun className="h-6 w-6 text-amber-200" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-50">
                <Leaf className="h-3 w-3" />
                Renewable Energy
              </span>
              <h2 className="mt-1 text-lg font-bold tracking-tight">
                {profile.companyName}
              </h2>
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-emerald-50/95">
          {profile.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={profile.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            <Globe className="h-3.5 w-3.5" />
            Visit Official Website
            <ExternalLink className="h-3 w-3" />
          </a>
          {onNavigateToServices && (
            <button
              type="button"
              onClick={onNavigateToServices}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-white/20"
            >
              Explore 12 Services
            </button>
          )}
        </div>
      </div>

      {/* Key Company Details */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-white p-3.5 shadow-sm dark:border-emerald-900/40 dark:bg-slate-800/60">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <Building2 className="h-3.5 w-3.5" />
            Company Name
          </div>
          <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
            {profile.companyName}
          </p>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-white p-3.5 shadow-sm dark:border-emerald-900/40 dark:bg-slate-800/60">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <Building2 className="h-3.5 w-3.5" />
            Parent Company
          </div>
          <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
            {profile.parentCompany}
          </p>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-white p-3.5 shadow-sm dark:border-emerald-900/40 dark:bg-slate-800/60">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <Factory className="h-3.5 w-3.5" />
            Industry
          </div>
          <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
            {profile.overviewIndustry}
          </p>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-white p-3.5 shadow-sm dark:border-emerald-900/40 dark:bg-slate-800/60">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <MapPin className="h-3.5 w-3.5" />
            Headquarters
          </div>
          <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
            {profile.headquarters}
          </p>
        </div>
      </div>

      {/* Official Website Link Card */}
      <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Official Website
        </p>
        <a
          href={profile.officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 underline decoration-emerald-400/60 underline-offset-2 hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
        >
          {profile.officialWebsite}
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
};

import React from 'react';
import { Building2, ExternalLink, Globe, Zap } from 'lucide-react';
import { NEXON_POWER_PROFILE } from '../data/nexonPower';

interface NexonOverviewProps {
  onNavigateToProducts?: () => void;
  onNavigateToServices?: () => void;
}

export const NexonOverview: React.FC<NexonOverviewProps> = ({
  onNavigateToProducts,
  onNavigateToServices,
}) => {
  const profile = NEXON_POWER_PROFILE;

  return (
    <div className="space-y-4">
      {/* Hero Banner */}
      <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-blue-950 to-cyan-900 p-5 text-white shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-300">
            <Zap className="h-6 w-6" />
          </div>
          <div>
            <span className="inline-flex items-center rounded-full bg-cyan-400/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
              Energy Management Platform
            </span>
            <h2 className="mt-1 text-base font-bold tracking-tight">
              {profile.companyName}
            </h2>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-200">
          {profile.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={profile.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-sm transition-colors hover:bg-cyan-400"
          >
            <Globe className="h-3.5 w-3.5" />
            Visit Official Website
            <ExternalLink className="h-3 w-3" />
          </a>
          {onNavigateToServices && (
            <button
              type="button"
              onClick={onNavigateToServices}
              className="rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              10 Services
            </button>
          )}
          {onNavigateToProducts && (
            <button
              type="button"
              onClick={onNavigateToProducts}
              className="rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              8 Products
            </button>
          )}
        </div>
      </div>

      {/* Website Statistics */}
      <div className="grid grid-cols-3 gap-2.5">
        {profile.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm dark:border-slate-800 dark:bg-slate-800/60"
          >
            <p className="text-base font-extrabold text-blue-700 dark:text-cyan-400">
              {stat.value}
            </p>
            <p className="mt-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Parent Company */}
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
          <Building2 className="h-3.5 w-3.5" />
          Parent Company
        </div>
        <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
          {profile.parentCompany}
        </p>
      </div>

      {/* Industries */}
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
        <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
          Industries
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {profile.industries.map((ind) => (
            <span
              key={ind}
              className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-blue-800 dark:border-sky-800 dark:bg-sky-950/40 dark:text-cyan-300"
            >
              {ind}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

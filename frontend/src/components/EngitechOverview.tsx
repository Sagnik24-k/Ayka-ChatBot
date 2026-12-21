import React from 'react';
import {
  Building2,
  ExternalLink,
  Factory,
  Globe,
  MapPin,
  Briefcase,
} from 'lucide-react';
import { AYKA_ENGITECH_PROFILE } from '../data/aykaEngitech';

interface EngitechOverviewProps {
  onNavigateToServices?: () => void;
  onNavigateToProducts?: () => void;
}

export const EngitechOverview: React.FC<EngitechOverviewProps> = ({
  onNavigateToServices,
  onNavigateToProducts,
}) => {
  const profile = AYKA_ENGITECH_PROFILE;

  return (
    <div className="space-y-4">
      {/* Hero Banner (Navy Blue, Green & White) */}
      <div className="rounded-2xl border border-slate-700/40 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 p-5 text-white shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
            <Factory className="h-6 w-6" />
          </div>
          <div>
            <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-200">
              Engineering &amp; EPC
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
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-500"
          >
            <Globe className="h-3.5 w-3.5" />
            Visit Official Website
            <ExternalLink className="h-3 w-3" />
          </a>
          {onNavigateToServices && (
            <button
              type="button"
              onClick={onNavigateToServices}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              12 Services
            </button>
          )}
          {onNavigateToProducts && (
            <button
              type="button"
              onClick={onNavigateToProducts}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              12 Products
            </button>
          )}
        </div>
      </div>

      {/* Industries */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-emerald-400">
          <Briefcase className="h-3.5 w-3.5 text-emerald-600" />
          Industries
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {profile.industries.map((ind) => (
            <span
              key={ind}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {ind}
            </span>
          ))}
        </div>
      </div>

      {/* Locations */}
      <div className="grid grid-cols-1 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-emerald-400">
            <MapPin className="h-3.5 w-3.5 text-emerald-600" />
            Headquarters
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
            {profile.headquarters}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-emerald-400">
            <Building2 className="h-3.5 w-3.5 text-emerald-600" />
            Manufacturing Facility
          </div>
          <p className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-200">
            {profile.manufacturingFacility}
          </p>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Cpu,
  FileCheck2,
  FlaskConical,
  Gauge,
  Layers,
  Lightbulb,
  Mail,
  Package,
  ShieldCheck,
  Sun,
  Wrench,
} from 'lucide-react';
import { AYKA_GREEN_PROFILE, AykaGreenServiceIcon } from '../data/aykaGreen';

interface CompanyServicesProps {
  onNavigateToContact: () => void;
}

const SERVICE_ICON_MAP: Record<AykaGreenServiceIcon, React.FC<{ className?: string }>> = {
  Wrench,
  Sun,
  Compass,
  Layers,
  Package,
  Cpu,
  FlaskConical,
  FileCheck2,
  Gauge,
  Building2,
  Lightbulb,
  ShieldCheck,
};

export const CompanyServices: React.FC<CompanyServicesProps> = ({
  onNavigateToContact,
}) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    om: true,
    installation: true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
        <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
          Solar &amp; Renewable Energy Services
        </h3>
        <p className="mt-1 text-xs text-emerald-800/80 dark:text-emerald-300/80">
          Comprehensive solar engineering, EPC, O&amp;M, automation, testing, and safety solutions across India.
        </p>
      </div>

      {/* Responsive Grid of 12 Service Cards */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {AYKA_GREEN_PROFILE.services.map((service) => {
          const Icon = SERVICE_ICON_MAP[service.icon];
          const isExpanded = !!expandedIds[service.id];

          return (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-emerald-100 bg-white p-4 shadow-sm transition-all hover:border-emerald-300 hover:shadow-md dark:border-emerald-900/40 dark:bg-slate-800/60 dark:hover:border-emerald-700"
            >
              <div>
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Service {service.number}
                      </span>
                      <h4 className="text-xs font-bold leading-snug text-slate-900 dark:text-white">
                        {service.title}
                      </h4>
                    </div>
                  </div>
                </div>

                <p className="mt-2.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.summary}
                </p>

                {isExpanded && (
                  <ul className="mt-3 space-y-1.5 border-t border-emerald-100/80 pt-2.5 dark:border-emerald-900/30">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-1.5 text-[11px] text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggleExpand(service.id)}
                className="mt-3 inline-flex items-center gap-1 self-start text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                {isExpanded ? (
                  <>
                    Show less <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    View {service.items.length} capabilities{' '}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Bottom Contact Us CTA */}
      <div className="rounded-xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50 p-4 text-center dark:border-emerald-900/50 dark:from-emerald-950/40 dark:to-green-950/40">
        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
          Need a customized solar engineering or EPC solution?
        </p>
        <button
          type="button"
          onClick={onNavigateToContact}
          className="mt-2.5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
        >
          <Mail className="h-3.5 w-3.5" />
          Contact Us
        </button>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  Activity,
  Building2,
  Cable,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Cpu,
  Factory,
  Gauge,
  Mail,
  Radio,
  Server,
  Settings,
  Shield,
  Sun,
  TowerControl,
  Wrench,
  Zap,
} from 'lucide-react';
import { AYKA_ENGITECH_PROFILE, EngitechIconName } from '../data/aykaEngitech';

interface EngitechServicesProps {
  onNavigateToContact: () => void;
}

const ICON_MAP: Record<EngitechIconName, React.FC<{ className?: string }>> = {
  Building2,
  Shield,
  Sun,
  Cpu,
  Zap,
  Cable,
  TowerControl,
  Radio,
  Activity,
  Gauge,
  Factory,
  Compass,
  Server,
  Settings,
  Wrench,
};

export const EngitechServices: React.FC<EngitechServicesProps> = ({
  onNavigateToContact,
}) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'epc-infra': true,
    'panels-switchgear': true,
  });

  const toggle = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-slate-900 p-3.5 text-white">
        <h3 className="text-sm font-bold">Engineering &amp; EPC Services</h3>
        <p className="mt-1 text-xs text-slate-300">
          12 core capabilities spanning turnkey EPC, electrical manufacturing, defense, solar, and smart grid automation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {AYKA_ENGITECH_PROFILE.services.map((service) => {
          const Icon = ICON_MAP[service.icon];
          const isOpen = !!expanded[service.id];

          return (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-emerald-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/60"
            >
              <div>
                <div className="flex items-start gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-emerald-400 dark:bg-emerald-950">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      Service {service.number}
                    </span>
                    <h4 className="text-xs font-bold leading-snug text-slate-900 dark:text-white">
                      {service.title}
                    </h4>
                  </div>
                </div>

                <p className="mt-2.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.summary}
                </p>

                {isOpen && (
                  <ul className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2.5 dark:border-slate-700">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-1.5 text-[11px] text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggle(service.id)}
                className="mt-3 inline-flex items-center gap-1 self-start text-[11px] font-semibold text-slate-700 hover:text-emerald-700 dark:text-emerald-400"
              >
                {isOpen ? (
                  <>
                    Show less <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    View details <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/50">
        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
          Planning an industrial, electrical, or EPC project?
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

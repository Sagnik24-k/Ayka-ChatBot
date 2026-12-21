import React from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  Building2,
  Cpu,
  DollarSign,
  Eye,
  FileSpreadsheet,
  Layers,
  Leaf,
  Server,
  ShieldCheck,
  Sliders,
  TrendingUp,
  Wrench,
  Zap,
} from 'lucide-react';
import { NEXON_POWER_PROFILE, NexonIconName } from '../data/nexonPower';

const ICON_MAP: Record<NexonIconName, React.FC<{ className?: string }>> = {
  Zap,
  Activity,
  TrendingUp,
  Bell,
  DollarSign,
  Leaf,
  Sliders,
  FileSpreadsheet,
  BarChart3,
  Eye,
  Server,
  Cpu,
  ShieldCheck,
  Building2,
  Wrench,
  Layers,
};

export const NexonFeatures: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-cyan-500/30 bg-slate-900 p-3.5 text-white">
        <h3 className="text-sm font-bold">Platform Features</h3>
        <p className="mt-1 text-xs text-slate-300">
          9 core platform capabilities for real-time energy intelligence and operational control.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {NEXON_POWER_PROFILE.features.map((feat) => {
          const Icon = ICON_MAP[feat.icon];
          return (
            <div
              key={feat.id}
              className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition-colors hover:border-cyan-400 dark:border-slate-800 dark:bg-slate-800/60"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-950 text-cyan-400">
                  <Icon className="h-4 w-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                  {feat.title}
                </h4>
              </div>
              <p className="mt-2 text-[11px] font-medium text-blue-700 dark:text-cyan-400">
                {feat.short}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                {feat.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

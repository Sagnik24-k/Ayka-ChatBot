import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  Building2,
  ChevronDown,
  ChevronUp,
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

export const NexonProducts: React.FC = () => {
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-cyan-500/30 bg-slate-900 p-3.5 text-white">
        <h3 className="text-sm font-bold">Nexon Power Software Suite</h3>
        <p className="mt-1 text-xs text-slate-300">
          8 specialized software products for power monitoring, SCADA, microgrids, DCIM, and predictive maintenance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {NEXON_POWER_PROFILE.products.map((product) => {
          const Icon = ICON_MAP[product.icon];
          const isOpen = !!openDetails[product.id];

          return (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-cyan-400 dark:border-slate-800 dark:bg-slate-800/60"
            >
              <div>
                <div className="flex items-start gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-blue-700 dark:bg-blue-950 dark:text-cyan-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                      {product.category}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      {product.name}
                    </h4>
                  </div>
                </div>
                <p className="mt-2.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {product.description}
                </p>
                {isOpen && (
                  <p className="mt-2 rounded-lg bg-slate-50 p-2.5 text-[11px] text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    {product.details}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggle(product.id)}
                className="mt-3 inline-flex items-center gap-1 self-start text-[11px] font-semibold text-blue-700 hover:text-cyan-700 dark:text-cyan-400"
              >
                {isOpen ? (
                  <>
                    Hide Details <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    View Details <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

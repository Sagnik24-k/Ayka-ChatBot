import React from 'react';
import {
  Activity,
  Building2,
  Cable,
  Compass,
  Cpu,
  Factory,
  Gauge,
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

export const EngitechProducts: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-slate-900 p-3.5 text-white">
        <h3 className="text-sm font-bold">Manufactured &amp; Supplied Products</h3>
        <p className="mt-1 text-xs text-slate-300">
          Core electrical panels, cable management systems, lighting towers, earthing, and smart grid products.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {AYKA_ENGITECH_PROFILE.products.map((product) => {
          const Icon = ICON_MAP[product.icon];
          return (
            <div
              key={product.id}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition-colors hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-800/60"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h4 className="truncate text-xs font-bold text-slate-900 dark:text-white">
                  {product.name}
                </h4>
                <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                  {product.category}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { NEXON_POWER_PROFILE } from '../data/nexonPower';

export const NexonFaqs: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-cyan-500/30 bg-slate-900 p-3.5 text-white">
        <h3 className="text-sm font-bold">Frequently Asked Questions</h3>
        <p className="mt-1 text-xs text-slate-300">
          Verified answers from the Nexon Power knowledge base.
        </p>
      </div>

      <div className="space-y-2">
        {NEXON_POWER_PROFILE.faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
              className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-800/60"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-2 p-3.5 text-left"
              >
                <span className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                  <HelpCircle className="h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-cyan-400" />
                  {faq.question}
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                )}
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 px-3.5 py-3 text-xs leading-relaxed text-slate-600 dark:border-slate-700 dark:text-slate-300">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

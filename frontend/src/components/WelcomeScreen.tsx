import React from 'react';
import { Sparkles, Building2, Briefcase, PhoneCall, Layers } from 'lucide-react';

interface WelcomeScreenProps {
  selectedCompanyName: string;
  onSelectSuggestion: (question: string) => void;
}

const SUGGESTIONS = [
  {
    icon: Building2,
    title: 'Tell me about our companies.',
    subtitle: 'Overview & mission',
  },
  {
    icon: Briefcase,
    title: 'What services do you provide?',
    subtitle: 'Explore capabilities',
  },
  {
    icon: PhoneCall,
    title: 'How can I contact your company?',
    subtitle: 'Email, phone & hours',
  },
  {
    icon: Layers,
    title: 'What products or solutions are available?',
    subtitle: 'Products & pricing',
  },
];

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  selectedCompanyName,
  onSelectSuggestion,
}) => {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-10 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25">
        <Sparkles className="h-7 w-7" />
      </div>

      <span className="mb-3 inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
        Active Context: {selectedCompanyName}
      </span>

      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        Hello! Welcome to Ayka Chatbot.
      </h1>

      <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
        I&apos;m your intelligent company assistant. I can help you find information about our five
        connected companies. Ask me anything about our services, products, policies, pricing, or
        other available information.
      </p>

      <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
        {SUGGESTIONS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => onSelectSuggestion(item.title)}
              className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-950/70 dark:text-indigo-400">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {item.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

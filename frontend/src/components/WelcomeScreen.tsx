import React from 'react';
import { Sparkles } from 'lucide-react';

interface WelcomeScreenProps {
  selectedCompanyName: string;
  onSelectSuggestion: (question: string) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  selectedCompanyName,
}) => {
  return (
    <div className="mx-auto flex h-full min-h-full w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-10 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25">
        <Sparkles className="h-7 w-7" />
      </div>

      <span className="mb-3 inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
        Active Context: {selectedCompanyName}
      </span>

      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        Hello! Welcome to AykaRobo.
      </h1>
    </div>
  );
};

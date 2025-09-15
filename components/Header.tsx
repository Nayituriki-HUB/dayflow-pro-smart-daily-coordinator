
import React from 'react';
import { SparklesIcon } from './icons';

interface HeaderProps {
  isPro: boolean;
  onUpgradeClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isPro, onUpgradeClick }) => {
  return (
    <header className="flex justify-between items-center p-4 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-10">
      <div className="flex items-center space-x-3">
         <div className="p-2 bg-violet-600 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        </div>
        <h1 className="text-2xl font-bold text-white">DayFlow Pro</h1>
      </div>
      <div>
        {isPro ? (
          <span className="inline-flex items-center px-4 py-2 bg-green-500/10 text-green-400 text-sm font-medium rounded-full">
            <SparklesIcon className="w-5 h-5 mr-2" />
            Pro Member
          </span>
        ) : (
          <button
            onClick={onUpgradeClick}
            className="inline-flex items-center px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg shadow-lg transition-transform transform hover:scale-105"
          >
            <SparklesIcon className="w-5 h-5 mr-2" />
            Upgrade to Pro — $500
          </button>
        )}
      </div>
    </header>
  );
};


import React, { useState } from 'react';
import { SparklesIcon } from './icons';

interface ProModalProps {
  onClose: () => void;
  onUpgrade: () => void;
}

const ProFeature: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-center space-x-3">
        <SparklesIcon className="w-5 h-5 text-violet-400 flex-shrink-0" />
        <span className="text-slate-300">{children}</span>
    </li>
);

export const ProModal: React.FC<ProModalProps> = ({ onClose, onUpgrade }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      onUpgrade();
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl shadow-2xl w-full max-w-3xl border border-slate-700 transform transition-all duration-300 ease-out scale-95 animate-scale-in">
        <div className="p-8">
          <div className="flex justify-between items-start">
            <div>
                <h2 className="text-3xl font-bold text-white">Upgrade to DayFlow Pro</h2>
                <p className="text-slate-400 mt-1">Unlock your full potential with lifetime access.</p>
            </div>
            <button onClick={onClose} className="text-slate-500 hover:text-white">&times;</button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Features List */}
            <div className="bg-slate-900/50 p-6 rounded-lg">
                <h3 className="font-semibold text-lg text-white mb-4">Pro Features Include:</h3>
                <ul className="space-y-3">
                    <ProFeature>Unlimited Tasks & Projects</ProFeature>
                    <ProFeature>Advanced AI Suggestions & Wellness Tips</ProFeature>
                    <ProFeature>Unlimited Collaboration Groups</ProFeature>
                    <ProFeature>AI "Reschedule Assistant"</ProFeature>
                    <ProFeature>Productivity Reports & Analytics</ProFeature>
                    <ProFeature>Priority Support (24h response)</ProFeature>
                    <ProFeature>Export to PDF/Excel & Cloud Backup</ProFeature>
                </ul>
            </div>

            {/* Payment Form */}
            <div>
              <div className="text-center mb-6">
                <p className="text-slate-300">One-time payment</p>
                <p className="text-5xl font-extrabold text-white">$500</p>
                <p className="text-slate-400">Lifetime Access</p>
              </div>

              <form onSubmit={handlePayment} className="space-y-4">
                <input type="text" placeholder="Name on Card" required className="w-full bg-slate-700 text-white p-3 rounded-md border border-slate-600 focus:ring-2 focus:ring-violet-500 focus:outline-none" />
                <input type="email" placeholder="Email for Receipt" required className="w-full bg-slate-700 text-white p-3 rounded-md border border-slate-600 focus:ring-2 focus:ring-violet-500 focus:outline-none" />
                {/* Dummy Credit Card element */}
                <div className="p-3 bg-slate-700 rounded-md border border-slate-600 text-slate-400">Card Details (mock)</div>
                <button type="submit" disabled={isProcessing} className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-lg disabled:bg-violet-800 disabled:cursor-not-allowed transition-colors">
                  {isProcessing ? 'Processing...' : 'Pay $500 & Unlock Pro'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scale-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in { animation: scale-in 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};


import React, { useState, useEffect } from 'react';
import { getWellnessTip } from '../services/geminiService';
import { SparklesIcon } from './icons';

export const WellnessTip: React.FC = () => {
    const [tip, setTip] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchTip = async () => {
            setLoading(true);
            const wellnessTip = await getWellnessTip();
            setTip(wellnessTip);
            setLoading(false);
        };
        fetchTip();

        const interval = setInterval(fetchTip, 60000); // Fetch a new tip every minute
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-lg mt-4">
            <h3 className="text-sm font-semibold text-violet-400 mb-2 flex items-center">
                <SparklesIcon className="w-4 h-4 mr-2" />
                AI Wellness Tip
            </h3>
            {loading ? (
                <p className="text-slate-400 text-sm italic">Generating a fresh tip for you...</p>
            ) : (
                <p className="text-slate-300 text-sm">{tip}</p>
            )}
        </div>
    );
};

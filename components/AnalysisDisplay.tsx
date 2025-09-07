
import React from 'react';
import type { AnalysisResult } from '../types';
import { SentimentIndicator } from './SentimentIndicator';

interface AnalysisDisplayProps {
  result: AnalysisResult;
  topic: string;
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ result, topic }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg animate-slide-in-up space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 border-b-2 border-gray-200 dark:border-gray-700 pb-3">
            Analysis for: <span className="text-secondary">{topic}</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-light dark:bg-gray-700 p-5 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-3">Summary</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {result.summary}
                </p>
            </div>
            <div className="bg-light dark:bg-gray-700 p-5 rounded-lg flex flex-col items-center justify-center">
                <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">Overall Sentiment</h3>
                <SentimentIndicator sentiment={result.sentiment} />
            </div>
        </div>
    </div>
  );
};

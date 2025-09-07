
import React, { useState, useCallback } from 'react';
import type { AnalysisResult } from '../types';
import { TopicInput } from './TopicInput';
import { AnalysisDisplay } from './AnalysisDisplay';
import { analyzeTrend } from '../services/geminiService';
import { WelcomeMessage } from './WelcomeMessage';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';

export const Dashboard: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = useCallback(async () => {
    if (!topic.trim()) {
      setError('Please enter a topic to analyze.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const analysis = await analyzeTrend(topic);
      setResult(analysis);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [topic]);

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (error) {
      return <ErrorMessage message={error} />;
    }
    if (result) {
      return <AnalysisDisplay result={result} topic={topic} />;
    }
    return <WelcomeMessage />;
  };

  return (
    <div className="space-y-8">
      <TopicInput
        topic={topic}
        setTopic={setTopic}
        onAnalyze={handleAnalysis}
        isLoading={isLoading}
      />
      <div className="mt-6 transition-all duration-500">
        {renderContent()}
      </div>
    </div>
  );
};
